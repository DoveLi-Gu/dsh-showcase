// Both functions are embedded in the offline report. Keep them free of module state.
export function indexRecords(records, tests) {
  const fold = value => String(value ?? "").toLowerCase().replaceAll("\\", "/");
  const entries = records.map((item, index) => ({
    item, index,
    failed: tests && (item.status === "failed" || Number(item.exitCode || 0) !== 0),
    label: tests ? fold(item.command) : fold(item.path) + "\n" + fold(item.previousPath),
  }));
  const failures = entries.filter(row => row.failed).length;
  if (failures) entries.sort((a, b) => Number(b.failed) - Number(a.failed));
  function search(value, failedOnly) {
    const query = fold(value.trim());
    return entries.filter(row => (!failedOnly || row.failed) && row.label.includes(query));
  }
  return { entries, failures, search };
}

export function enableReportFilters(payload, buildIndex) {
  const en = document.documentElement?.lang === "en";
  const fish = document.querySelector(".fish-brief");
  const pageSize = 8;
  let report;
  const element = (tag, text = "", className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  function button(label) {
    const node = element("button", label);
    node.type = "button";
    return node;
  }

  for (const kind of ["changes", "tests"]) {
    const section = document.getElementById((fish ? "fish-" : "ed-") + kind);
    const list = section?.querySelector?.(":scope > ul, :scope > ol");
    if (!list || list.querySelector("[data-empty-state]")) continue;
    if (list.children.length < 6 && !list.querySelector(".manifest-untracked")) continue;
    const tests = kind === "tests";
    if (!report) {
      try { report = JSON.parse(payload.textContent).report; } catch { return; }
      if (!report) return;
    }
    const records = tests ? report.tests : report.git?.files;
    if (!Array.isArray(records) || records.length < 6 ||
        records.some(item => typeof item?.[tests ? "command" : "path"] !== "string")) continue;
    const { entries, failures, search } = buildIndex(records, tests);
    const controls = element("div", "", "record-tools");
    controls.dataset.filter = kind;
    const label = tests ? (en ? "Search commands" : "搜索测试命令") : (en ? "Search files or paths" : "搜索文件名或路径");
    const input = element("input");
    input.type = "search";
    input.placeholder = label;
    input.setAttribute("aria-label", label);
    input.autocomplete = "off";
    input.spellcheck = false;
    const reset = button(en ? "Reset" : "重置");
    reset.setAttribute("aria-label", en ? "Reset " + (tests ? "test filters" : "file search") : (tests ? "重置测试筛选" : "重置文件搜索"));
    const only = button((en ? "Failed only" : "只看失败") + " · " + failures);
    const result = element("output");
    result.setAttribute("aria-live", "polite");
    const prev = button(en ? "Previous" : "上一页");
    const next = button(en ? "Next" : "下一页");
    const nav = element("div", "", "record-pages");
    controls.append(input);
    if (failures) controls.append(only);
    controls.append(reset);
    nav.append(result, prev, next);
    const container = element("div", "", "record-browser");
    container.setAttribute("role", "group");
    container.setAttribute("aria-label", label);
    const rows = element("div", "", "record-list");
    container.append(controls, nav, rows);
    list.before(container);
    const originals = [list, ...section.querySelectorAll(":scope > .ed-diff-panel, :scope > .ed-more, :scope > .fish-more")];
    originals.forEach(node => node.setAttribute("data-unfiltered", ""));
    if (fish && !tests) document.querySelector(".fish-detail-columns > section")?.setAttribute("data-unfiltered", "");
    let page = 0, failedOnly = false;
    let filtered = entries;

    function detail(row, first) {
      const { item, index } = row;
      const detail = element("details");
      const head = element("summary");
      const title = tests ? item.command : item.previousPath ? item.previousPath + " → " + item.path : item.path;
      const state = row.failed ? "failed" : item.status === "skipped" ? "skipped" : "passed";
      const description = en ? { failed: "Failed", skipped: "Skipped", passed: "Passed" }
        : { failed: "失败", skipped: "已跳过", passed: "通过" };
      const duration = item.duration || (Number.isFinite(item.durationMs) ? item.durationMs < 1000 ? item.durationMs + "ms" : (item.durationMs / 1000).toFixed(1) + "s" : "");
      const info = tests ? [description[state], duration, (en ? "exit " : "退出码 ") + Number(item.exitCode ?? 0)].filter(Boolean).join(" · ")
        : "+" + (Number(item.additions) || 0) + " / −" + (Number(item.deletions) || 0);
      detail.dataset.record = String(index);
      if (tests) detail.dataset.status = state;
      head.append(element("code", title), element("b", info));
      detail.append(head);
      const open = first && (row.failed || filtered.length === 1);
      function populate() {
        if (detail.childElementCount > 1) return;
        appendContent(detail, item);
      }
      if (open) populate();
      else detail.addEventListener("toggle", populate, { once: true });
      detail.open = open;
      return detail;
    }

    function appendContent(detail, item) {
      let content = tests ? item.output : item.diff;
      const limit = tests ? 4000 : 16000;
      let truncated = tests ? item.outputTruncated : item.diffTruncated;
      if (content?.length > limit) {
        content = tests ? content.slice(0, 1998) + "\n…\n" + content.slice(-1999) : content.slice(0, limit);
        truncated = true;
      }
      if (!tests && content && !fish) {
        const patch = element("pre", "", "ed-diff-code");
        for (const line of content.split(/\r?\n/)) {
          const tone = line.startsWith("@@") ? "hunk" : /^\+(?!\+\+)/.test(line) ? "addition" : /^-(?!--)/.test(line) ? "deletion" : "";
          patch.append(element("code", line + "\n", "ed-diff-line " + tone));
        }
        detail.append(patch);
      } else if (content) detail.append(element("pre", content));
      else {
        let reason = tests ? (en ? "No output recorded." : "没有记录命令输出。") : (en ? "No diff retained." : "未保留逐行差异。");
        if (!tests && item.diffUnavailable === "binary") reason = en ? "Binary file." : "二进制文件，不展示文本差异。";
        if (!tests && item.diffUnavailable === "untracked") reason = en ? "Untracked file." : "未跟踪文件，未纳入 Git 差异。";
        if (!tests && ["limit", "oversize"].includes(item.diffUnavailable)) reason = en ? "Diff omitted by capture limits." : "受采集限制，未保存此文件的差异。";
        detail.append(element("p", reason));
      }
      if (truncated) detail.append(element("p", en ? "Only part of the record is shown." : "内容已截断，仅显示部分记录。"));
    }
    function render() {
      const start = page * pageSize;
      const visible = filtered.slice(start, start + pageSize);
      const count = filtered.length;
      const active = !!input.value || failedOnly;
      only.setAttribute("aria-pressed", String(failedOnly));
      reset.disabled = !active;
      prev.hidden = next.hidden = count <= pageSize;
      prev.disabled = page === 0;
      next.disabled = start + pageSize >= count;
      result.textContent = count ? (count > pageSize ? (start + 1) + "–" + (start + visible.length) + " / " : "") +
        count + (en ? (active ? " matches" : " records") : (active ? " 条匹配" : " 条记录"))
        : (en ? "No matches. Try another search." : "没有匹配项，试试其他关键词。");
      rows.replaceChildren(...visible.map((row, i) => detail(row, i === 0)));
    }
    function filter() {
      filtered = search(input.value, failedOnly);
      page = 0;
      render();
    }
    input.oninput = filter;
    only.onclick = () => { failedOnly = !failedOnly; filter(); };
    reset.onclick = () => { input.value = ""; failedOnly = false; filter(); input.focus(); };
    prev.onclick = () => { page--; render(); if (prev.disabled) next.focus(); };
    next.onclick = () => { page++; render(); if (next.disabled) prev.focus(); };
    render();
  }
}

export const recordCss = `
[data-unfiltered],.record-browser [hidden]{display:none!important}
.record-browser{--edge:var(--muted);--accent:var(--signal);--button-ink:#101110;--round:0;--field:var(--surface);--text:var(--ink);margin:12px 0 4px}
.manifest-block .record-browser{--edge:#496886;--accent:#0a59c7;--button-ink:#fff;--round:10px;--field:#fff;--text:var(--navy)}
.record-tools,.record-pages{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.record-browser :is(button,input){color:var(--text);border:1px solid var(--edge);background:transparent;border-radius:var(--round);min-height:44px}
.record-browser .record-tools input{font:inherit;font-size:16px;background:var(--field);padding:6px 10px;flex:1 1 146px;width:100%}
.record-tools input::placeholder{color:var(--edge);opacity:1;font-size:14px}
.record-browser .record-tools button,.record-browser .record-pages button{padding:6px 10px;font-size:13px;font-weight:600;line-height:1.4}
.record-browser{container:records / inline-size}
.record-browser:lang(en) .record-tools input{flex-basis:178px}
@container records (max-width:305px){
  .record-browser .record-tools:has([aria-pressed]) input{flex-basis:100%}
  .record-tools [aria-pressed]{flex:1}
  .record-pages button{flex:1}
  .record-pages output:has(~ button:not([hidden])){flex-basis:100%}
}
@container records (max-width:380px){
  .record-browser:lang(en) .record-tools:has([aria-pressed]) input{flex-basis:100%}
  .record-browser:lang(en) .record-tools [aria-pressed]{flex:1}
}
.record-browser button:disabled{opacity:.5;cursor:default}
.record-browser button:enabled:hover,.record-browser button[aria-pressed=true]{color:var(--button-ink);background:var(--accent);border-color:var(--text)}
.record-browser :is(button,input,summary):focus-visible{outline:2px solid var(--text);outline-offset:1px}
.record-pages{min-height:44px;margin:6px 0}
.record-pages output{margin-right:auto;color:var(--edge);font-size:13px;font-weight:600}
.record-list details{border-top:1px solid var(--line)}
.manifest-block .record-list details{border-top-style:dashed;border-color:#adc9df}
.record-list summary{min-height:48px;display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;cursor:pointer;padding:10px 4px;list-style:none}
.record-list summary::-webkit-details-marker{display:none}
.record-list summary:before{content:'+';font:600 18px/1 var(--mono)}
.record-list details[open]>summary:before{content:'−'}
.record-list summary code{font:600 14px/1.6 var(--mono);flex:1 1 11em;overflow-wrap:anywhere}
.record-list details[data-status] summary code{flex-basis:13em}
.record-list summary b{margin-inline-start:auto;color:var(--edge);font-size:12px;overflow-wrap:anywhere}
.record-list summary:hover,.record-list [open] summary{background:var(--inset,#def1ff)}
.record-list [data-status=failed] b{background:var(--accent);color:var(--button-ink);padding:3px 7px;border-radius:var(--round)}
.manifest-block .record-list [data-status=failed] b{background:#a41d40}
.record-list p{font-size:14px;line-height:1.6;color:var(--edge);margin:8px 4px 14px}
.record-list pre{margin:0 0 12px;padding:12px;background:var(--field);color:var(--text);font:13px/1.65 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere;max-height:280px;overflow:auto;border-radius:var(--round)}
.ed-ledger .record-list details[open]>pre{animation:ed-lateral-reveal .24s ease-out}
.record-list details[open]>summary{margin-bottom:4px}
.manifest-block .record-list details[open]>summary{border-radius:8px}
.manifest-block .record-list details[open][data-status=failed]>summary{background:#fbdfe6}
.manifest-block .record-list pre{background:#0a2d60;color:#f4faff}
.fish-detail-columns:has(>[data-unfiltered]){grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
@media(max-width:760px){.fish-detail-columns:has(>[data-unfiltered]){grid-template-columns:1fr}}
@media print{.record-tools,.record-pages button{display:none}.record-list pre{max-height:none}}
`;

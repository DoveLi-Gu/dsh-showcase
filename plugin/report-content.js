import { redact } from "./redaction.js";
import { enableReportFilters, indexRecords, recordCss } from "./report-filter.js";

export function formatReportDuration(milliseconds, locale = "zh-CN") {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) return locale === "en" ? "Not recorded" : "未记录";
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return locale === "en"
    ? `${hours ? `${hours}h ` : ""}${minutes % 60}m ${seconds % 60}s`
    : `${hours ? `${hours} 小时 ` : ""}${minutes % 60} 分 ${seconds % 60} 秒`;
}

// Pair only the same page and viewport. Never align unrelated captures by position.
export function findComparisonPair(shots) {
  for (const after of shots) {
    if (after.kind !== "after" || after.captureMode === "region") continue;
    const before = shots.find((shot) => {
      if (shot.kind !== "before" || shot.captureMode === "region") return false;
      if (after.theme && shot.theme && after.theme !== shot.theme) return false;
      const a = after.viewport, b = shot.viewport;
      if (!a || !b || a.width !== b.width || a.height !== b.height) return false;
      if ((after.captureMode ?? "viewport") !== (shot.captureMode ?? "viewport")) return false;
      if (after.imageWidth && shot.imageWidth && after.imageWidth * shot.imageHeight !== shot.imageWidth * after.imageHeight) return false;
      if (after.comparisonId || shot.comparisonId) return Boolean(after.comparisonId && after.comparisonId === shot.comparisonId);
      return Boolean(after.url && shot.url && after.url === shot.url);
    });
    if (before) return { before, after };
  }
  return undefined;
}

export function relativeReportPath(value) {
  const path = String(value ?? "").replace(/\\/g, "/").replace(/[\x60\r\n]+/g, "").trim();
  if (!path || path.startsWith("/") || /^[a-z]:/i.test(path) || path.split("/").includes("..")) return "[path omitted]";
  return redact(path).text;
}

export function sanitizeReportExport(report) {
  const fields = ["version", "generatedAt", "project", "task", "git", "tests", "screenshots", "redaction", "warnings", "demo", "evidenceReview"];
  const sanitize = (value) => {
    if (typeof value === "string") return redact(value).text;
    if (Array.isArray(value)) return value.map(sanitize);
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [redact(key).text, sanitize(item)]));
    return value;
  };
  const result = Object.fromEntries(fields.filter((key) => report?.[key] !== undefined).map((key) => [key, sanitize(report[key])]));
  // The searchable list can include files beyond the static poster's first 20.
  if (Array.isArray(result.git?.files)) {
    result.git.files.forEach((file, index) => {
      if (!file || typeof file !== "object") return;
      const source = report.git.files[index];
      file.path = relativeReportPath(source.path);
      if (source.previousPath != null) file.previousPath = relativeReportPath(source.previousPath);
    });
  }
  if (Array.isArray(result.screenshots)) {
    for (const shot of result.screenshots) {
      if (!shot || typeof shot !== "object") continue;
      delete shot.image;
      if (!shot.url) continue;
      try {
        const url = new URL(shot.url);
        if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) delete shot.url;
      } catch {
        delete shot.url;
      }
    }
  }
  return result;
}

export function reportMarkdown(report, locale = "zh-CN") {
  const en = locale === "en";
  const md = (value) => String(value ?? "").replace(/[\\`*_[\]<>]/g, "\\$&").replace(/[\r\n]+/g, " ");
  const files = report.git?.files ?? [];
  const tests = report.tests ?? [];
  return [
    `# ${md(report.project?.name || (en ? "Delivery report" : "交付报告"))}`,
    "", ...(report.demo ? [en ? "> Demo data, not a verified project delivery." : "> 演示数据，不代表当前项目实测交付结果。", ""] : []),
    md(report.task?.goal), "",
    `- ${en ? "Status" : "状态"}: ${md(report.task?.status)}`,
    `- ${en ? "Duration" : "耗时"}: ${formatReportDuration(report.task?.durationMs, locale)}`,
    `- ${en ? "Revision" : "比较范围"}: ${md(report.git?.baseRef)}..${md(report.git?.headRef)}`,
    "", `## ${en ? "Changes" : "变更清单"}`,
    ...files.map((file) => `- ${md(file.path)}: +${Number(file.additions) || 0} / -${Number(file.deletions) || 0}`),
    "", `## ${en ? "Verification" : "验证回执"}`,
    ...tests.map((test) => `- ${md(test.command)}: ${md(test.status)} (exit ${Number(test.exitCode) || 0})`),
    "", `## ${en ? "Privacy review" : "隐私审查"}`,
    ...Object.entries(report.redaction?.replacements ?? {}).map(([name, count]) => `- ${md(name)}: ${Number(count) || 0}`),
    "", `## ${en ? "Review queue" : "复核事项"}`, ...(report.warnings ?? []).map((warning) => `- ${md(warning)}`), "",
  ].join("\n");
}

export function serializeInlineJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function exportPayload(data, status, screenshots) {
  const report = sanitizeReportExport(data.reportData ?? {
    version: 1, generatedAt: data.generatedAt, demo: Boolean(data.demo), project: { name: data.projectName },
    task: { goal: data.task, status: status.key, durationMs: data.durationMs },
    git: { files: data.gitFiles ?? [], summary: { changedFiles: data.fileCount, additions: data.additions, deletions: data.deletions } },
    tests: data.testReceipts ?? [], screenshots: screenshots.map(({ image, ...shot }) => shot),
    redaction: { totalReplacements: data.redactionCount, replacements: Object.fromEntries((data.redactionDetails ?? []).map(item => [item.name, item.count])) },
    warnings: data.freshnessWarnings ?? [],
  });
  report.demo = data.demo === true;
  report.task = { ...report.task, status: status.key };
  return serializeInlineJson({ report, markdown: data.summaryMarkdown ?? reportMarkdown(report, data.locale) });
}

const iconPaths = {
  task: '<path d="M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5"/>',
  changes: '<path d="M6 3v10a4 4 0 0 0 4 4h5M6 11h6a5 5 0 0 0 5-5"/><circle cx="6" cy="18" r="2.5"/><circle cx="17" cy="4" r="2.5"/><circle cx="18" cy="17" r="2.5"/>',
  tests: '<path d="m12 2 8 3v6q0 6-8 11-8-5-8-11V5zM8 11l3 3 5-6"/>',
  captures: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 22h8m-4-4v4M5 14l4-4 4 4 3-3 3 3"/>',
  outputs: '<path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6"/>',
  privacy: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
};

export function reportIcon(name) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${iconPaths[name] ?? ""}</svg>`;
}

// Enhance existing thumbnails in place so offline exports embed every image once.
export const captureViewerCss = `
${recordCss}
:is(.ed-shot,.shot) img[role=button]{cursor:zoom-in}
:is(.ed-shot,.shot) img[role=button]:focus-visible{outline:3px solid #1687dc;outline-offset:-3px}
html:has(.capture-viewer[open]){overflow:hidden}
.capture-viewer{
  width:min(96vw,1920px);height:94svh;max-width:none;max-height:none;
  border:0;padding:0;background:var(--paper);color:var(--ink);margin:auto;
}
.capture-viewer::backdrop{background:#070d19d9}
.capture-viewer[open]{display:grid;grid-template-rows:auto minmax(0,1fr)}
.capture-viewer header{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 16px;border-bottom:1px solid var(--line)}
.capture-viewer strong{flex:1 1 12rem;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:14px}
.capture-viewer button{min-height:44px;padding:0 15px;cursor:pointer;font:inherit;font-size:14px;font-weight:600;border:1px solid var(--line);color:inherit;background:none}
.capture-viewer button:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.capture-viewer button:hover,.capture-viewer button:last-child{background:var(--signal);color:#101110}
.capture-viewer div{overflow:auto;overscroll-behavior:contain;background:var(--inset)}
.capture-viewer img{display:block;margin:auto;width:100%;height:100%;object-fit:contain;cursor:zoom-in}
.capture-viewer[data-original] img{width:auto;height:auto;max-width:none;max-height:none;cursor:zoom-out;flex:none}
.capture-viewer[data-original] div{display:flex;align-items:safe center}
.capture-viewer[data-fish]{--ink:#0a2d60;--paper:white;--signal:#bceaff;--inset:#edf7ff;border-radius:16px}
.capture-viewer[data-fish] button{border-radius:24px}
@media(max-width:560px){.capture-viewer strong{flex-basis:100%}.capture-viewer header{padding:8px 12px}.capture-viewer button:last-child{margin-left:auto}}
@media print{.capture-viewer[open]{display:none}}
`;

function enableCaptureViewer() {
  const images = document.querySelectorAll('.ed-shot img, .shot img');
  if (!images.length || !window.HTMLDialogElement?.prototype.showModal) return;
  const en = document.documentElement.lang === 'en';
  const openLabel = en ? 'View capture' : '查看截图';
  const dialog = document.createElement('dialog');
  dialog.className = 'capture-viewer';
  dialog.toggleAttribute('data-fish', !!document.querySelector('.fish-brief'));
  dialog.setAttribute('aria-labelledby', 'capture-title');
  const toolbar = document.createElement('header');
  const title = document.createElement('strong');
  title.id = 'capture-title';
  const zoom = document.createElement('button');
  const close = document.createElement('button');
  close.type = zoom.type = 'button';
  close.autofocus = true;
  toolbar.append(title, zoom, close);
  const viewport = document.createElement('div');
  viewport.tabIndex = 0;
  const full = document.createElement('img');
  dialog.append(toolbar, viewport);
  document.body.append(dialog);
  close.textContent = en ? 'Close' : '关闭';
  close.onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    full.remove();
    full.removeAttribute('src');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientY < box.top || event.clientX > box.right || event.clientY > box.bottom) dialog.close();
  });
  function scale(original) {
    dialog.toggleAttribute('data-original', original);
    zoom.textContent = original ? (en ? 'Fit to window' : '适应窗口') : (en ? 'Actual size' : '原始尺寸');
    viewport.scrollTop = viewport.scrollLeft = 0;
  }
  zoom.onclick = full.onclick = () => scale(!dialog.hasAttribute('data-original'));
  images.forEach((img, index) => {
    const label = img.alt || openLabel + ' ' + (index + 1);
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
    img.setAttribute('aria-label', openLabel + ' · ' + label);
    img.title = openLabel;
    img.addEventListener('click', () => {
      title.textContent = label;
      full.alt = label;
      full.src = img.src;
      viewport.append(full);
      scale(false);
      dialog.showModal();
    });
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); img.click(); }
    });
  });
}

export const exportScript = `(()=>{
  (${enableCaptureViewer.toString()})();
  const payloadNode=document.getElementById('ed-export-data');
  if (payloadNode) (${enableReportFilters.toString()})(payloadNode, ${indexRecords.toString()});
  function save(name,contents,type){
    const url=URL.createObjectURL(new Blob([contents],{type}));
    const anchor=document.createElement('a');anchor.href=url;anchor.download=name;anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  document.querySelectorAll('[data-ed-export]').forEach(button=>button.addEventListener('click',()=>{
    const payload=JSON.parse(payloadNode.textContent);
    const json=button.dataset.edExport==='json';
    save((payload.report.demo?'delivery-demo-report':'delivery-report')+(json?'.json':'.md'),json?JSON.stringify(payload.report,null,2):payload.markdown,json?'application/json':'text/markdown');
  }));
  document.querySelectorAll('[data-ed-download]').forEach(button=>button.addEventListener('click',()=>{
    const clone=document.documentElement.cloneNode(true);
    clone.querySelector('.loader')?.remove();
    clone.querySelector('.capture-viewer')?.remove();
    clone.querySelectorAll('.record-browser').forEach(node=>node.remove());
    clone.querySelectorAll('[data-unfiltered]').forEach(node=>node.removeAttribute('data-unfiltered'));
    const cue=clone.querySelector('[data-resting-cue]');
    if(cue)cue.textContent=cue.dataset.restingCue;
    clone.dataset.loaderReady='true';
    clone.querySelectorAll('[data-ed-derived]').forEach(node=>node.replaceChildren());
    clone.querySelectorAll('[data-fish-source]').forEach(node=>node.removeAttribute('src'));
    clone.querySelector('.ed-settings')?.removeAttribute('open');
    clone.querySelectorAll('[inert]').forEach(node=>node.removeAttribute('inert'));
    clone.querySelectorAll('[data-fish-active]').forEach(node=>node.removeAttribute('data-fish-active'));
    clone.querySelector('.fish-brief')?.removeAttribute('style');
    clone.querySelectorAll('[data-fish-attention]').forEach(node=>node.removeAttribute('data-fish-attention'));
    save((clone.querySelector('.dijiang-console')?'dijiang':'fish')+'-delivery.html','<!doctype html>'+clone.outerHTML,'text/html');
  }));
  document.querySelectorAll('[data-ed-capture]').forEach(button=>button.addEventListener('click',()=>{
    const image=document.getElementById(button.dataset.edCapture);if(!image)return;
    const anchor=document.createElement('a');anchor.href=image.src;anchor.download=button.dataset.edCapture+'.'+(image.src.match(/^data:image\\/(png|jpeg|webp)/)?.[1]||'png');anchor.click();
  }));
  const links = [...document.querySelectorAll('.ed-stages a, .route-nodes a')];
  if (!links.length) return;
  const sections = links.map(link => ({ link, node: document.getElementById(link.hash.slice(1)) })).filter(item => item.node);
  const privacy = document.querySelector('#ed-privacy, #fish-privacy');
  const outputs = links.find(link => link.hash.endsWith('-outputs'));
  if (privacy && outputs) sections.push({ link: outputs, node: privacy });
  const files = links.find(link => link.hash.endsWith('-changes'));
  const diff = document.querySelector('.fish-detail-columns > section:first-child:not([data-unfiltered])');
  if (files && diff) sections.push({ link: files, node: diff });
  const nodes = [...document.querySelectorAll('.ed-node')];
  const priority = nodes.find(node => node.hasAttribute('data-priority'));
  let selected, requested, frame = 0;
  function mark(link) {
    if (!link || link === selected) return;
    selected = link;
    for (const item of links) {
      if (item === link) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    }
    const focus = priority || nodes.find(item => item.hash === link.hash) || nodes[0];
    nodes.forEach(item => item.toggleAttribute('data-highlight', item === focus));
  }
  function sync() {
    frame = 0;
    const line = Math.max(134, Math.min(220, innerHeight * .3));
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let best = links[0], last = -Infinity;
    for (const { link, node } of sections) {
      const { top } = node.getBoundingClientRect();
      if (top <= line && top > last + 1) { best = link; last = top; }
    }
    if (requested && scrollY > 1) {
      const box = requested.node.getBoundingClientRect();
      // At the end, honor a short section that cannot scroll to the top.
      // A gallery scrolled past its heading must yield to the output stage.
      if (bottom ? box.top >= -1 && box.top < innerHeight : box.top <= line && box.bottom > 70) {
        mark(requested.link);
        return;
      }
    }
    mark(scrollY < 2 ? links[0] : bottom && outputs ? outputs : best);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(sync); }
  function follow(hash) {
    const id = hash.slice(1);
    const node = document.getElementById(id);
    const link = id.startsWith('fish-file-') ? files : sections.find(item => item.node === node)?.link;
    requested = node && link ? {node, link} : null;
    if (requested) mark(link);
    else schedule();
  }
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (link && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey) follow(link.hash);
    const file = event.target.closest?.('[data-ed-file]');
    if (file) follow('#ed-changes');
  });
  document.addEventListener('focusin', event => {
    const section = event.target.closest?.('.record-browser')?.closest('[id]');
    if (section) follow('#' + section.id);
  });
  addEventListener('hashchange', () => follow(location.hash));
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  document.addEventListener('toggle', schedule, true);
  follow(location.hash);
  sync();
})();`;

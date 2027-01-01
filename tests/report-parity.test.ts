import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { exportScript, findComparisonPair, formatReportDuration, sanitizeReportExport, serializeInlineJson } from "../plugin/report-content.js";
import { createStyledPosterHtml } from "../plugin/poster-html.js";
import { indexRecords } from "../plugin/report-filter.js";
import { reportSchema } from "../src/core/report-schema";
import { demoReport } from "../src/core/demo-fixture";
import { solidPng } from "./png-fixture";

const image = solidPng(64, 64).toString("base64");
const shot = (kind: string, overrides = {}) => ({ kind, url: "http://localhost/page", viewport: { width: 1000, height: 900 }, captureMode: "viewport", mimeType: "image/png", image, label: kind, ...overrides });

describe("report content parity", () => {
  it("searches all exported names, including old paths beyond the static preview", () => {
    const files = Array.from({ length: 36 }, (_, i) => ({ path: "src/item-" + i }));
    const data = sanitizeReportExport({ git: { files: [
      ...files, { path: "src/中文/Pay.ts", previousPath: "src/Legacy/账单.ts" },
      { path: "/private/project/hidden.ts", previousPath: "..\\hidden.ts" },
    ] } });
    const index = indexRecords(data.git.files, false);
    expect(index.search(" SRC\\legacy\\账单 ", false).map((row: { index: number }) => row.index)).toEqual([36]);
    expect(index.search("中文/pay", false)).toHaveLength(1);
    expect(index.search("hidden", false)).toHaveLength(0);
    expect(index.entries[37].item).toEqual({ path: "[path omitted]", previousPath: "[path omitted]" });
  });

  it("prioritizes failures, handles conflicting exits and leaves the original receipt order intact", () => {
    const receipts = Array.from({ length: 27 }, (_, i) => ({
      command: "suite " + i, status: i === 3 ? "failed" : i === 6 ? "skipped" : "passed", exitCode: i === 26 ? 1 : 0,
    }));
    const index = indexRecords(receipts, true);
    expect(index.failures).toBe(2);
    expect(index.entries[0].index).toBe(3);
    expect(index.search("SUITE 2", true)).toMatchObject([{ index: 26 }]);
    expect(index.search("suite 6", true)).toEqual([]);
    expect(index.search("", false)).toHaveLength(27);
    expect(receipts[0].command).toBe("suite 0");
  });

  it.each(["ed", "fish"])("updates %s navigation when scrolling past the gallery to delivery", prefix => {
    const events: Record<string, () => void> = {};
    let current = "";
    const links = ["changes", "captures", "outputs"].map(stage => ({
      hash: "#" + prefix + "-" + stage,
      setAttribute() { current = stage; },
      removeAttribute() {},
    }));
    const nodes = links.map((_, i) => ({
      getBoundingClientRect(): { top: number; bottom: number } {
        return { top: [0, 1100, 2000][i] - context.scrollY, bottom: [1050, 1950, 2400][i] - context.scrollY };
      },
    }));
    const context = {
      location: { hash: links[1].hash },
      innerHeight: 800, scrollY: 1000,
      requestAnimationFrame(callback: () => void) { callback(); return 0; },
      addEventListener(name: string, callback: () => void) { events[name] = callback; },
      document: {
        documentElement: { scrollHeight: 2400 },
        addEventListener() {},
        querySelector() { return null; },
        querySelectorAll(selector: string) { return selector.includes(".ed-stages") ? links : []; },
        getElementById(id: string) {
          const i = links.findIndex(link => link.hash === "#" + id);
          return nodes[i] ?? null;
        },
      },
    };
    runInNewContext(exportScript, context);
    expect(current).toBe("captures");
    context.scrollY = 1600;
    events.scroll();
    expect(current).toBe("outputs");
    // On a tall display, an explicit gallery jump is already at the bottom.
    context.innerHeight = 1500;
    context.scrollY = 900;
    events.hashchange();
    events.scroll();
    expect(current).toBe("captures");
  });

  it("pairs only matching pages, viewports, themes and image proportions", () => {
    const before = shot("before"), after = shot("after");
    expect(findComparisonPair([after, before])).toEqual({ before, after });
    expect(findComparisonPair([after, shot("before", { url: "http://localhost/unrelated" })])).toBeUndefined();
    expect(findComparisonPair([shot("after", { url: "http://local/#/home" }), shot("before", { url: "http://local/#/settings" })])).toBeUndefined();
    expect(findComparisonPair([shot("after", { url: undefined }), shot("before", { url: undefined })])).toBeUndefined();
    expect(findComparisonPair([after, shot("before", { viewport: { width: 390, height: 844 } })])).toBeUndefined();
    expect(findComparisonPair([after, shot("before", { captureMode: "region" })])).toBeUndefined();
    expect(findComparisonPair([shot("after", { theme: "frontier-signal" }), shot("before", { theme: "blue-big-fish" })])).toBeUndefined();
    expect(findComparisonPair([shot("after", { imageWidth: 1000, imageHeight: 900 }), shot("before", { imageWidth: 1000, imageHeight: 1500 })])).toBeUndefined();
    expect(findComparisonPair([shot("after", { comparisonId: "release" }), shot("before", { comparisonId: "release", url: "http://localhost/old" })])).toBeDefined();
  });

  it("preserves optional diff evidence without invalidating older reports", () => {
    const report = structuredClone(demoReport);
    expect(reportSchema.parse(report).git.files[0].diff).toContain("@@");
    delete report.git.files[0].diff;
    expect(reportSchema.parse(report).git.files[0].diff).toBeUndefined();
    report.git.files[0].diff = "x".repeat(65_537);
    expect(() => reportSchema.parse(report)).toThrow();
  });

  it("exports only report fields and redacts nested diff and command output", () => {
    const secret = "sk-fake012345678901234567890";
    const clean = sanitizeReportExport({ ...demoReport, privateHostData: secret, git: { files: [{ path: "src/main.ts", diff: "+api_key=" + secret }] }, tests: [{ command: "verify", output: "token=private-test-value" }] });
    expect(clean).not.toHaveProperty("privateHostData");
    expect(JSON.stringify(clean)).not.toContain(secret);
    expect(JSON.stringify(clean)).not.toContain("private-test-value");
    const script = serializeInlineJson({ task: "</script><script>alert(1)</script>\u2028" });
    expect(script).not.toContain("</script>");
    expect(JSON.parse(script).task).toContain("</script>");
  });

  it("renders the complete Dijiang evidence modules and export payload", () => {
    const html = createStyledPosterHtml({ theme: "frontier-signal", locale: "zh-CN", demo: true, projectName: "parity", task: demoReport.task.goal,
      taskStatus: "partial", durationMs: demoReport.task.durationMs, additions: 144, deletions: 12,
      gitFiles: demoReport.git.files, fileCount: 2, testReceipts: demoReport.tests,
      redactionCount: 3, redactionDetails: [{ name: "令牌", count: 1 }, { name: "本机路径", count: 2 }],
      reportData: { ...demoReport, demo: true }, posterScreenshots: [shot("after"), shot("before")] });
    for (const label of ["交付摘要", "28 分 0 秒", "逐行差异", "前后对比", "隐私审查", "令牌", "本机路径", "下载 JSON", "下载 Markdown"]) expect(html).toContain(label);
    expect(html).toContain('data-ed-file="1"');
    expect(html).toContain('id="ed-diff-1" hidden');
    expect(html).toContain("&lt;main&gt;Ready&lt;/main&gt;");
    expect(html).toContain('class="ed-diff-line addition"');
    expect(html).toContain('class="ed-diff-line deletion"');
    expect(html).not.toContain('\\n</code>');
    expect(html).toContain('data-ed-comparison');
    expect(html.match(/data:image\/png;base64,/g)).toHaveLength(2);
    const payload = JSON.parse(html.match(/<script id="ed-export-data" type="application\/json">([\s\S]*?)<\/script>/)![1]);
    expect(payload.report.git.files).toHaveLength(2);
    expect(payload.report.demo).toBe(true);
    expect(payload.markdown).toContain("演示数据");
  });

  it.each(["frontier-signal", "blue-big-fish"])("keeps %s navigation, exports and failed receipts consistent", (theme) => {
    const html = createStyledPosterHtml({
      theme, taskStatus: "completed", taskStatusLabel: "已验证", passedTests: 1, testCount: 1,
      stages: ["提示", "构建", "捕获", "验证", "交付"],
      testReceipts: [{ command: "verify", exitCode: 1, status: "passed", statusLabel: "已通过" }],
      reportData: { ...demoReport, screenshots: [{ url: "http://local/?signature=private-code", image: "raw-bytes" }] },
      posterScreenshots: [shot("after")],
    });
    const nav = html.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)![1];
    expect([...nav.matchAll(/href="#(?:fish|ed)-(\w+)"/g)].map(match => match[1]))
      .toEqual([theme === "frontier-signal" ? "task" : "summary", "changes", "captures", "tests", "outputs"]);
    expect(html).toContain('aria-label="状态：执行失败"');
    expect(html).toContain('data-ed-capture="');
    expect(html).not.toContain("private-code");
    expect(html).not.toContain("raw-bytes");
    const payload = JSON.parse(html.match(/<script id="ed-export-data" type="application\/json">([\s\S]*?)<\/script>/)![1]);
    expect(payload.report.task.status).toBe("failed");
    expect(payload.report.demo).toBe(false);
  });

  it("shows explicit missing evidence instead of inventing a diff or a comparison", () => {
    const html = createStyledPosterHtml({ theme: "frontier-signal", gitFiles: [{ path: "plain.txt", additions: 1, deletions: 0 }],
      posterScreenshots: [shot("after")], redactionCount: 3 });
    expect(html).toContain("报告未保留逐行 Diff");
    expect(html).toContain("尚无相同页面、相同视口");
    expect(html).toContain("未记录脱敏分类明细");
    expect(html).not.toContain('data-ed-comparison data-before');
    expect(formatReportDuration(undefined)).toBe("未记录");
    expect(formatReportDuration(3_661_000, "en")).toBe("1h 1m 1s");
  });
});

import { renderDijiangDocument } from "./dijiang-layout.js";
import { fishVisualCss } from "./fish-visual.js";
import { fishMotionScript } from "./fish-motion.js";
import { whaleGirlChibiUri, whaleGirlChibiNotice } from "./assets/whale-girl-chibi-b64.js";
import { fishCompanionUris } from "./assets/fish-companions.js";
import { findComparisonPair, formatReportDuration, exportPayload, exportScript, reportIcon, captureViewerCss } from "./report-content.js";

const POSTER_RECORD_LIMIT = 20;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

// The renderer runs in Node and the browser, and exported posters stay offline.
function fishPortraitUri(image, fallback = whaleGirlChibiUri) {
  const value = typeof image === "string" ? image.trim() : "";
  if (/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)) return value;
  if (/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return "data:image/webp;base64," + value;
  return fallback;
}

function fishCompanionMarkup(data, status) {
  const en = data.locale === "en";
  const poses = {
    completed: { idle: "awake", response: "chibi", target: "fish-outputs", cue: en ? "Ready! Let's see the delivery." : "交付好啦！", action: en ? "View delivery artifacts" : "查看交付产物" },
    partial: { idle: "focus", response: "awake", target: "fish-tests", cue: en ? "Let's check the receipts." : "一起看回执吧", action: en ? "Review verification receipts" : "查看待复核的验证回执" },
    failed: { idle: "rest", response: "focus", target: "fish-tests", cue: en ? "Let's inspect what failed." : "看看哪里出错了", action: en ? "Inspect failed verification" : "查看未通过的验证" },
  };
  const pose = poses[status.key] || poses.partial;
  const reply = status.key === "completed" ? (en ? "See your files!" : "来收报告啦！")
    : status.key === "failed" ? (en ? "Let's check the log." : "一起查日志吧")
    : en ? "Check the details?" : "陪你核对一下";
  const response = pose.response === "chibi" ? whaleGirlChibiUri : fishCompanionUris[pose.response];
  return '<aside class="portrait-field"><a class="fish-companion" data-fish-region="companion" href="#' + pose.target + '" data-reply="' + escapeHtml(reply) + '" aria-label="' + escapeHtml(pose.action) + '"><span class="fish-companion__body" aria-hidden="true"><img class="art" src="' + fishPortraitUri(data.image, fishCompanionUris[pose.idle]) + '" data-pose="' + pose.idle + '" alt=""><img class="art-response" src="' + fishPortraitUri(data.image, response) + '" data-pose="' + pose.response + '" alt=""></span><span class="fish-companion__cue" aria-hidden="true">' + escapeHtml(pose.cue) + '</span></a></aside>';
}

function stageDestination(stage, index) {
  if (/提示|规划|prompt|plan/i.test(stage)) return "task";
  if (/测试|验证|test|verif/i.test(stage)) return "tests";
  if (/捕获|截图|capture|screen/i.test(stage)) return "captures";
  if (/交付|导出|deliver|ship|export/i.test(stage)) return "outputs";
  if (/构建|改动|build|change/i.test(stage)) return "changes";
  return ["task", "changes", "tests", "captures", "outputs"][index];
}

function posterText(locale) {
  return locale === "zh-CN" ? {
    title: "布局证据海报",
    untitledProject: "未命名项目",
    taskNotRecorded: "任务未记录",
    fieldTheme: "终末地帝江号",
    fishTheme: "蓝色大肥鱼",
    fieldKicker: "任务完成 / 交付通告",
    fishKicker: "证据新鲜出炉",
    verified: "已验证",
    verifiedAll: "全部验证完成",
    deliverable: "可交付",
    done: "交付完成!",
    local: "本地生成",
    files: "改动文件",
    filesClean: "工作区无改动",
    filesLocal: "本地文件模式",
    tests: "通过测试",
    testsUnconfiguredMetric: "测试未配置",
    testsFailedMetric: "测试含失败",
    redactions: "已脱敏",
    evidence: "响应式证据",
    captured: "个视口已采集",
    captureMatched: "主题匹配",
    captureIsolated: "跨主题截图已隔离",
    captureIsolatedDetail: "保留采集记录，但不将其他视觉主题嵌入当前海报。",
    captureUnclassified: "未标注主题的截图未嵌入",
    captureUnclassifiedDetail: "缺少主题标注的截图不会归入当前海报。",
    captureFiltered: "非匹配截图未嵌入",
    captureFilteredDetail: "跨主题截图已隔离，未标注主题的截图不会归入当前海报。",
    capturePending: "当前主题暂无匹配截图",
    capturePendingDetail: "没有可嵌入的当前主题截图；采集记录仍保留在本地报告中。",
    captureIsolatedState: "已隔离 / 图像未嵌入",
    captureUnclassifiedState: "待标注 / 图像未嵌入",
    captureQueue: "重新采集当前主题",
    captureQueueDetail: "重新运行这些响应式视口；匹配截图会自动替换本面板。",
    captureQueueCount: "待补视口",
    captureActionLabel: "建议操作",
    captureActionEmpty: "在 DSH 中运行当前主题响应式采集",
    captureActionEmptyDetail: "采集桌面、平板和移动视口后重新生成本地海报。",
    captureActionIsolated: "切换海报主题或重新采集当前主题",
    captureActionIsolatedDetail: "当前记录属于其他主题；切换主题可查看，重新采集可生成匹配证据。",
    captureActionUnclassified: "补充截图主题标注",
    captureActionUnclassifiedDetail: "为记录补充 theme: frontier-signal 或 theme: blue-big-fish 后重新生成海报。",
    captureActionInvalid: "修复截图路径或格式",
    captureActionInvalidDetail: "确认图片仍在项目内且为 PNG、JPEG 或 WebP 后重新生成海报。",
    captureInvalid: "当前主题有不可读证据未嵌入",
    captureInvalidDetail: "记录存在，但图像未通过格式、尺寸或路径校验。",
    captureInvalidState: "不可读 / 图像未嵌入",
    captureNoRecord: "报告中没有可显示的截图记录",
    captureNoRecordDetail: "运行当前主题采集后，这里会生成可核验的响应式画面。",
    captureOptional: "此项目无需界面截图",
    captureOptionalDetail: "未发现视觉界面源码；截图证据不作为本次交付的必需项。",
    captureOptionalRecord: "非视觉项目 / 截图非必需",
    captureOptionalRecordDetail: "命令行、库或后端项目可通过 Git 与测试回执完成核验。",
    captureOptionalMeta: "截图非必需",
    footer: "仅在本地生成 / 不会上传",
    loading: "正在汇聚交付证据",
    status: "状态",
    ready: "可交付",
    route: "交付潮线",
    routeMeta: "从提示到交付的核验轨迹",
    manifest: "核验记录",
    manifestMeta: "Git 改动 / 测试回执 / 本地输出",
    manifestChecked: "项已核验",
    manifestChanges: "变更潮汐",
    manifestUntracked: "未追踪目录",
    manifestFolders: "个",
    manifestReceipts: "验证回执",
    manifestOutput: "本地产物",
    manifestReport: "采集报告",
    manifestSummary: "布局摘要",
    manifestPoster: "交付海报",
    manifestLocal: "仅在本地生成 / 不会上传",
    manifestRedactions: "已脱敏",
    exit: "退出码",
    manifestScope: "凭据覆盖",
    scopeGit: "Git 改动",
    scopeTests: "测试回执",
    scopeScreens: "响应式截图",
    scopeScreensOptional: "截图非必需",
    scopePrivacy: "隐私审查",
    scopeExport: "本地导出",
    scopeLocalFiles: "本地文件",
    scopeTestsUnconfigured: "测试未配置",
    noRecords: "暂无记录",
    gitUnavailableTitle: "未检测到 Git 仓库",
    gitUnavailableDetail: "已切换为本地文件凭据模式；本区不显示提交范围。",
    gitUnavailableMeta: "本地文件凭据模式",
    gitCleanTitle: "Git 工作区无改动",
    gitCleanDetail: "当前采集未发现已跟踪或未追踪文件变更。",
    gitChangedMissingTitle: "检测到改动，但缺少文件明细",
    gitChangedMissingDetail: "报告记录了 Git 改动状态，但没有可展示的文件路径。",
    testsUnconfiguredTitle: "未配置验证命令",
    testsUnconfiguredDetail: "本次报告没有测试回执；请结合任务状态人工复核。",
    testsUnconfiguredMeta: "未配置",
    testsMissingTitle: "缺少验证回执明细",
    testsMissingDetail: "报告包含验证状态，但没有可展示的命令回执。",
    outputsMissingTitle: "未生成本地产物",
    outputsMissingDetail: "报告、摘要或海报路径均未提供。",
    status: {
      completed: { badge: "已验证", summary: "全部验证完成", deliverable: "可交付", fieldKicker: "任务完成 / 交付通告", fishKicker: "证据新鲜出炉", receipt: "已通过", manifest: "项已核验", output: "可交付", symbol: "✓" },
      passed: { badge: "已通过", summary: "测试已通过", deliverable: "可交付", fieldKicker: "测试通过 / 交付通告", fishKicker: "测试证据已通过", receipt: "已通过", manifest: "项已核验", output: "可交付", symbol: "✓" },
      partial: { badge: "需要复核", summary: "部分完成 / 需要复核", deliverable: "待复核", fieldKicker: "任务部分完成 / 复核通告", fishKicker: "证据待复核", receipt: "需要复核", manifest: "项待复核", output: "待复核", symbol: "!" },
      failed: { badge: "执行失败", summary: "验证失败 / 不可交付", deliverable: "未通过", fieldKicker: "任务失败 / 诊断通告", fishKicker: "验证未通过", receipt: "执行失败", manifest: "项含失败", output: "不可交付", symbol: "×" },
      skipped: { badge: "已跳过", summary: "存在跳过项", deliverable: "待复核", fieldKicker: "任务待复核 / 跳过项", fishKicker: "证据存在跳过项", receipt: "已跳过", manifest: "项含跳过", output: "待复核", symbol: "–" },
    },
  } : {
    title: "Layout evidence poster",
    untitledProject: "Untitled project",
    taskNotRecorded: "Task not recorded",
    fieldTheme: "Dijiang",
    fishTheme: "Blue Big Fish",
    fieldKicker: "TASK COMPLETE / DELIVERY NOTICE",
    fishKicker: "FRESH DELIVERY EVIDENCE",
    verified: "VERIFIED",
    verifiedAll: "VERIFIED / ALL CHECKS PASSED",
    deliverable: "READY",
    done: "DELIVERED!",
    local: "LOCAL ONLY",
    files: "FILES",
    filesClean: "WORKSPACE CLEAN",
    filesLocal: "LOCAL FILE MODE",
    tests: "TESTS",
    testsUnconfiguredMetric: "TESTS NOT CONFIGURED",
    testsFailedMetric: "TESTS INCLUDE FAILURES",
    redactions: "REDACTED",
    evidence: "RESPONSIVE EVIDENCE",
    captured: "VIEWPORTS CAPTURED",
    captureMatched: "THEME-MATCHED",
    captureIsolated: "CROSS-THEME CAPTURES ISOLATED",
    captureIsolatedDetail: "Capture records are retained, but another visual theme is not embedded in this poster.",
    captureUnclassified: "UNCLASSIFIED CAPTURES NOT EMBEDDED",
    captureUnclassifiedDetail: "Captures without theme metadata are not assigned to this poster.",
    captureFiltered: "NON-MATCHING CAPTURES NOT EMBEDDED",
    captureFilteredDetail: "Cross-theme captures are isolated and unclassified captures are not assigned to this poster.",
    capturePending: "NO MATCHING THEME CAPTURES",
    capturePendingDetail: "No current-theme captures could be embedded; capture records remain in the local report.",
    captureIsolatedState: "ISOLATED / IMAGE NOT EMBEDDED",
    captureUnclassifiedState: "NEEDS LABEL / IMAGE NOT EMBEDDED",
    captureQueue: "RECAPTURE CURRENT THEME",
    captureQueueDetail: "Run these responsive viewports again; matching captures will replace this panel automatically.",
    captureQueueCount: "VIEWPORTS DUE",
    captureActionLabel: "NEXT ACTION",
    captureActionEmpty: "RUN CURRENT-THEME RESPONSIVE CAPTURE",
    captureActionEmptyDetail: "Capture desktop, tablet, and mobile viewports, then regenerate the local poster.",
    captureActionIsolated: "SWITCH POSTER THEME OR RECAPTURE CURRENT THEME",
    captureActionIsolatedDetail: "These records belong to another theme; switch themes to inspect them or recapture to create matching evidence.",
    captureActionUnclassified: "ADD CAPTURE THEME METADATA",
    captureActionUnclassifiedDetail: "Add theme: frontier-signal or theme: blue-big-fish to the record, then regenerate the poster.",
    captureActionInvalid: "REPAIR CAPTURE PATH OR FORMAT",
    captureActionInvalidDetail: "Confirm the image stays inside the project and uses PNG, JPEG, or WebP before regenerating the poster.",
    captureInvalid: "UNREADABLE CURRENT-THEME CAPTURES NOT EMBEDDED",
    captureInvalidDetail: "The record exists, but its image failed format, size, or path validation.",
    captureInvalidState: "UNREADABLE / IMAGE NOT EMBEDDED",
    captureNoRecord: "NO DISPLAYABLE CAPTURE RECORDS",
    captureNoRecordDetail: "Run a current-theme capture to populate this section with verifiable responsive evidence.",
    captureOptional: "UI CAPTURES NOT REQUIRED",
    captureOptionalDetail: "No visual interface source was detected, so screenshot evidence is optional for this delivery.",
    captureOptionalRecord: "NON-VISUAL PROJECT / CAPTURES OPTIONAL",
    captureOptionalRecordDetail: "CLI, library, and backend projects can be verified through Git and test receipts.",
    captureOptionalMeta: "CAPTURES OPTIONAL",
    footer: "LOCAL ONLY / NO UPLOAD",
    loading: "ASSEMBLING DELIVERY EVIDENCE",
    status: "STATUS",
    ready: "READY",
    route: "Delivery current",
    routeMeta: "VERIFIED FLOW FROM PROMPT TO SHIP",
    manifest: "Verification log",
    manifestMeta: "GIT CHANGES / TEST RECEIPTS / LOCAL OUTPUT",
    manifestChecked: "CHECKS VERIFIED",
    manifestChanges: "Change current",
    manifestUntracked: "Untracked folders",
    manifestFolders: "folders",
    manifestReceipts: "Verification receipts",
    manifestOutput: "Local artifacts",
    manifestReport: "Capture report",
    manifestSummary: "Layout summary",
    manifestPoster: "Delivery poster",
    manifestLocal: "GENERATED LOCALLY / NO UPLOAD",
    manifestRedactions: "REDACTED",
    exit: "exit",
    manifestScope: "Evidence coverage",
    scopeGit: "Git changes",
    scopeTests: "Test receipts",
    scopeScreens: "Responsive captures",
    scopeScreensOptional: "Captures optional",
    scopePrivacy: "Privacy review",
    scopeExport: "Local export",
    scopeLocalFiles: "Local files",
    scopeTestsUnconfigured: "Tests not configured",
    noRecords: "No records",
    gitUnavailableTitle: "NOT A GIT REPOSITORY",
    gitUnavailableDetail: "Local file evidence mode is active; no commit range is shown here.",
    gitUnavailableMeta: "LOCAL FILE EVIDENCE MODE",
    gitCleanTitle: "GIT WORKSPACE CLEAN",
    gitCleanDetail: "No tracked or untracked file changes were found in this capture.",
    gitChangedMissingTitle: "CHANGES DETECTED WITHOUT FILE DETAILS",
    gitChangedMissingDetail: "The report records a Git change state, but no displayable file paths were provided.",
    testsUnconfiguredTitle: "NO VERIFICATION COMMANDS CONFIGURED",
    testsUnconfiguredDetail: "This report has no test receipts; review the task status manually.",
    testsUnconfiguredMeta: "NOT CONFIGURED",
    testsMissingTitle: "VERIFICATION RECEIPTS UNAVAILABLE",
    testsMissingDetail: "The report includes a verification state, but no displayable command receipts.",
    outputsMissingTitle: "NO LOCAL ARTIFACTS GENERATED",
    outputsMissingDetail: "No report, summary, or poster path was provided.",
    status: {
      completed: { badge: "VERIFIED", summary: "VERIFIED / ALL CHECKS PASSED", deliverable: "READY", fieldKicker: "TASK COMPLETE / DELIVERY NOTICE", fishKicker: "FRESH DELIVERY EVIDENCE", receipt: "PASSED", manifest: "CHECKS VERIFIED", output: "READY", symbol: "✓" },
      passed: { badge: "PASSED", summary: "CHECK PASSED", deliverable: "READY", fieldKicker: "CHECK PASSED / DELIVERY NOTICE", fishKicker: "CHECK EVIDENCE PASSED", receipt: "PASSED", manifest: "CHECKS VERIFIED", output: "READY", symbol: "✓" },
      partial: { badge: "NEEDS REVIEW", summary: "PARTIAL / REVIEW REQUIRED", deliverable: "REVIEW", fieldKicker: "TASK PARTIALLY COMPLETE / REVIEW NOTICE", fishKicker: "EVIDENCE NEEDS REVIEW", receipt: "NEEDS REVIEW", manifest: "CHECKS NEED REVIEW", output: "REVIEW", symbol: "!" },
      failed: { badge: "FAILED", summary: "VERIFICATION FAILED", deliverable: "BLOCKED", fieldKicker: "TASK FAILED / DIAGNOSTIC NOTICE", fishKicker: "VERIFICATION FAILED", receipt: "FAILED", manifest: "CHECKS INCLUDE FAILURES", output: "BLOCKED", symbol: "×" },
      skipped: { badge: "SKIPPED", summary: "SKIPPED CHECKS PRESENT", deliverable: "REVIEW", fieldKicker: "TASK NEEDS REVIEW / SKIPPED CHECKS", fishKicker: "SKIPPED EVIDENCE PRESENT", receipt: "SKIPPED", manifest: "CHECKS INCLUDE SKIPS", output: "REVIEW", symbol: "-" },
    },
  };
}

function defaultStages(locale) {
  return locale === "zh-CN" ? ["提示", "构建", "测试", "捕获", "交付"] : ["PROMPT", "BUILD", "TEST", "CAPTURE", "SHIP"];
}

function normalizePosterData(value) {
  const data = value && typeof value === "object" ? value : {};
  const locale = data.locale === "en" ? "en" : "zh-CN";
  const text = posterText(locale);
  const stages = Array.isArray(data.stages)
    ? data.stages.filter((stage) => typeof stage === "string" && stage.trim()).slice(0, 5)
    : [];
  const gitFiles = Array.isArray(data.gitFiles) ? data.gitFiles : [];
  const testReceipts = (Array.isArray(data.testReceipts) ? data.testReceipts : []).map(test => {
    const status = normalizeReceiptStatus(test.status, test.exitCode);
    return { ...test, status, statusLabel: status === test.status ? test.statusLabel : undefined };
  });
  const failed = testReceipts.some(test => test.status === "failed");
  const testCount = Number(data.testCount ?? testReceipts.length) || 0;
  const passed = testReceipts.filter(test => test.status === "passed").length;
  return {
    ...data,
    gitFiles,
    testReceipts,
    fileCount: Number(data.fileCount ?? gitFiles.length) || 0,
    testCount,
    passedTests: testCount === testReceipts.length ? passed : Number(data.passedTests ?? passed) || 0,
    taskStatus: failed ? "failed" : data.taskStatus,
    taskStatusLabel: failed && data.taskStatus !== "failed" ? undefined : data.taskStatusLabel,
    testState: failed ? "failed" : data.testState,
    demo: data.demo === true,
    locale,
    theme: data.theme === "blue-big-fish" ? "blue-big-fish" : "frontier-signal",
    projectName: String(data.projectName ?? "").trim() || text.untitledProject,
    task: String(data.task ?? "").trim() || text.taskNotRecorded,
    stages: stages.length ? stages : defaultStages(locale),
    image: typeof data.image === "string" ? data.image : "",
  };
}

function normalizeTaskStatus(value) {
  const status = String(value ?? "partial");
  return ["completed", "partial", "failed"].includes(status) ? status : "partial";
}

function normalizeReceiptStatus(value, exitCode) {
  const status = String(value ?? "");
  if (typeof exitCode === "number" && exitCode !== 0) return "failed";
  if (["passed", "failed", "skipped"].includes(status)) return status;
  return Number(exitCode) === 0 ? "passed" : "failed";
}

function statusPresentation(data, text) {
  const key = normalizeTaskStatus(data.taskStatus);
  const copy = text.status[key] ?? text.status.partial;
  const demoBadge = data.demo === true ? (data.locale === "en"
    ? { completed: "Demo status: complete", partial: "Demo status: review required", failed: "Demo status: failed" }
    : { completed: "演示状态：已完成", partial: "演示状态：待复核", failed: "演示状态：未通过" })[key] : undefined;
  return {
    key,
    badge: demoBadge ?? (data.taskStatusLabel || copy.badge),
    summary: demoBadge ?? copy.summary,
    deliverable: copy.deliverable,
    fieldKicker: copy.fieldKicker,
    fishKicker: copy.fishKicker,
    receipt: copy.receipt,
    manifest: copy.manifest,
    output: copy.output,
    symbol: copy.symbol,
  };
}

function receiptPresentation(receipt, text) {
  const key = normalizeReceiptStatus(receipt.status, receipt.exitCode);
  const copy = text.status[key] ?? text.status.failed;
  return { key, label: receipt.statusLabel || copy.receipt, symbol: copy.symbol };
}

function posterMetrics(data, text) {
  const fileCount = data.fileCount;
  const testCount = data.testCount;
  const passedTests = data.passedTests;
  const inferredGitState = String(data.gitRange ?? "").includes("NO_GIT") ? "unavailable" : fileCount ? "changed" : "clean";
  const gitState = ["unavailable", "clean", "changed"].includes(data.gitState) ? data.gitState : inferredGitState;
  const inferredTestState = testCount ? "configured" : "unconfigured";
  const testState = ["unconfigured", "failed", "configured"].includes(data.testState) ? data.testState : inferredTestState;
  const fileValue = gitState === "unavailable" ? "--" : String(fileCount);
  const fileLabel = gitState === "unavailable" ? text.filesLocal : gitState === "clean" ? text.filesClean : text.files;
  const testValue = testState === "unconfigured" ? "--" : `${passedTests}/${testCount}`;
  const testLabel = testState === "unconfigured" ? text.testsUnconfiguredMetric : testState === "failed" ? text.testsFailedMetric : text.tests;
  return [
    { key: "changes", state: gitState, value: fileValue, label: fileLabel },
    { key: "tests", state: testState, value: testValue, label: testLabel },
    { key: "privacy", state: "available", value: Number(data.redactionCount) || 0, label: text.redactions },
  ];
}

function fishMetricsMarkup(data, text) {
  const hints = data.locale === "en"
    ? { changes: "See changes", tests: "Read checks", privacy: "See redactions" }
    : { changes: "看看改了哪些文件", tests: "打开验证回执", privacy: "看看脱敏记录" };
  const failures = data.testReceipts.some(test => test.status === "failed");
  if (failures) hints.tests = data.locale === "en" ? "Inspect failed checks" : "看看失败的测试";
  else if (data.testState === "unconfigured") hints.tests = data.locale === "en" ? "No checks yet" : "还没配置测试";
  else if (data.testCount && data.passedTests === data.testCount) hints.tests = data.locale === "en" ? "All checks passed!" : "测试全通过啦！";
  return posterMetrics(data, text).map(({ key, state, value, label }) =>
    `<a href="#fish-${key}" class="metric" data-fish-hint="${hints[key]}" data-metric-state="${state}"><b>${value}</b><small>${escapeHtml(label)}</small></a>`
  ).join("");
}

function statusAriaLabel(locale, label) {
  return locale === "zh-CN" ? "状态：" + label : "Status: " + label;
}

function posterScreenshotItems(data) {
  const candidates = Array.isArray(data.posterScreenshots)
    ? data.posterScreenshots
    : Array.isArray(data.evidenceImages)
      ? data.evidenceImages
      : [];
  return candidates.filter((item) => item
    && typeof item.image === "string"
    && /^[A-Za-z0-9+/]+={0,2}$/.test(item.image)
    && typeof item.mimeType === "string"
    && /^image\/(?:png|jpeg|webp)$/i.test(item.mimeType));
}

function posterScreenshotCount(data) {
  const items = posterScreenshotItems(data);
  if (items.length || Array.isArray(data.posterScreenshots) || Array.isArray(data.evidenceImages)) return items.length;
  if (Array.isArray(data.evidenceViewports)) return data.evidenceViewports.filter(Boolean).length;
  return Array.isArray(data.viewports) ? data.viewports.filter(Boolean).length : 0;
}

function evidenceIntegrityMarkup(data, text, compact = false) {
  const isolatedViewports = Array.isArray(data.isolatedEvidenceViewports) ? data.isolatedEvidenceViewports : [];
  const unclassifiedViewports = Array.isArray(data.unclassifiedEvidenceViewports) ? data.unclassifiedEvidenceViewports : [];
  const invalidViewports = Array.isArray(data.invalidEvidenceViewports) ? data.invalidEvidenceViewports : [];
  const matchingCount = posterScreenshotCount(data);
  const totalCount = matchingCount + isolatedViewports.length + unclassifiedViewports.length + invalidViewports.length;
  const screenshotOptional = data.visualProject === false;
  const hasRecords = totalCount > 0;
  const isolatedItems = isolatedViewports.map((viewport, index) => [
    '<li data-state="isolated"><b>', String(index + 1).padStart(2, "0"), '</b><span>', escapeHtml(viewport), '</span><small>', escapeHtml(text.captureIsolatedState), '</small></li>',
  ].join("")).join("");
  const unclassifiedItems = unclassifiedViewports.map((viewport, index) => [
    '<li data-state="unclassified"><b>U', String(index + 1).padStart(2, "0"), '</b><span>', escapeHtml(viewport), '</span><small>', escapeHtml(text.captureUnclassifiedState), '</small></li>',
  ].join("")).join("");
  const invalidItems = invalidViewports.map((viewport, index) => [
    '<li data-state="invalid"><b>I', String(index + 1).padStart(2, "0"), '</b><span>', escapeHtml(viewport), '</span><small>', escapeHtml(text.captureInvalidState), '</small></li>',
  ].join("")).join("");
  const hasIsolated = isolatedViewports.length > 0;
  const hasUnclassified = unclassifiedViewports.length > 0;
  const hasInvalid = invalidViewports.length > 0;
  const title = screenshotOptional
    ? text.captureOptional
    : !hasRecords
      ? text.captureNoRecord
    : hasInvalid && !hasIsolated && !hasUnclassified
    ? text.captureInvalid
    : hasIsolated && (hasUnclassified || hasInvalid)
    ? text.captureFiltered
    : hasUnclassified && hasInvalid
      ? text.captureFiltered
    : hasIsolated
      ? text.captureIsolated
      : hasUnclassified
        ? text.captureUnclassified
        : text.capturePending;
  const detail = screenshotOptional
    ? (hasRecords ? text.captureOptionalRecordDetail : text.captureOptionalDetail)
    : !hasRecords
      ? text.captureNoRecordDetail
    : hasInvalid && !hasIsolated && !hasUnclassified
    ? text.captureInvalidDetail
    : hasIsolated && (hasUnclassified || hasInvalid)
    ? text.captureFilteredDetail
    : hasUnclassified && hasInvalid
      ? text.captureFilteredDetail
    : hasIsolated
      ? text.captureIsolatedDetail
      : hasUnclassified
        ? text.captureUnclassifiedDetail
        : text.capturePendingDetail;
  const pendingCount = isolatedViewports.length + unclassifiedViewports.length + invalidViewports.length;
  const captureState = screenshotOptional
    ? "optional"
    : !hasRecords
      ? "pending"
      : hasInvalid && !hasIsolated && !hasUnclassified
        ? "invalid"
        : hasUnclassified && !hasIsolated && !hasInvalid
          ? "unclassified"
          : hasIsolated && !hasUnclassified && !hasInvalid
            ? "isolated"
            : "filtered";
  const emptyState = screenshotOptional
    ? (hasRecords ? "capture-optional-records" : "capture-optional")
    : !hasRecords
      ? "capture-empty"
      : "capture-pending";
  const records = isolatedItems || unclassifiedItems || invalidItems
    ? '<ol class="evidence-page__guard-list">' + invalidItems + isolatedItems + unclassifiedItems + '</ol>'
    : '<div class="evidence-page__guard-empty" data-empty-state="' + emptyState + '" role="note"><span>CAPTURE SLOT / 00</span><b>' + escapeHtml(screenshotOptional ? text.captureOptionalRecord : text.captureNoRecord) + '</b><small>' + escapeHtml(screenshotOptional ? (hasRecords ? text.captureOptionalRecordDetail : text.captureOptionalDetail) : text.captureNoRecordDetail) + '</small></div>';
  const actionKind = !hasRecords
    ? "empty"
    : hasInvalid
      ? "invalid"
      : hasUnclassified
        ? "unclassified"
        : "isolated";
  const actionTitle = actionKind === "invalid"
    ? text.captureActionInvalid
    : actionKind === "unclassified"
      ? text.captureActionUnclassified
      : actionKind === "isolated"
        ? text.captureActionIsolated
        : text.captureActionEmpty;
  const actionDetail = actionKind === "invalid"
    ? text.captureActionInvalidDetail
    : actionKind === "unclassified"
      ? text.captureActionUnclassifiedDetail
      : actionKind === "isolated"
        ? text.captureActionIsolatedDetail
        : text.captureActionEmptyDetail;
  const actionCount = pendingCount || (matchingCount === 0 ? Math.max(1, Number(data.expectedViewportCount) || 3) : 0);
  const queue = compact || screenshotOptional ? "" : [
    '<div class="evidence-page__guard-action" data-action="', actionKind, '" role="note"><div><small>', escapeHtml(text.captureActionLabel), '</small><strong>', escapeHtml(actionKind === "empty" ? text.captureQueue : actionTitle), '</strong><span>', escapeHtml(data.evidenceThemeName), ' / ', escapeHtml(actionKind === "empty" ? text.captureQueueDetail : actionDetail), '</span></div>',
    '<b>', String(actionCount).padStart(2, "0"), '<small>', escapeHtml(text.captureQueueCount), '</small></b></div>',
  ].join("");
  return [
    '<article class="evidence-page__guard', compact ? ' evidence-page__guard--compact' : '', '" data-capture-state="', captureState, '" data-capture-reason="', escapeHtml(emptyState), '" data-capture-legacy-label="', escapeHtml(text.capturePending), '" role="note"><div class="evidence-page__guard-copy"><small>DSH / THEME INTEGRITY</small><b>', escapeHtml(title), '</b><p>', escapeHtml(detail), '</p></div>',
    '<div class="evidence-page__guard-meta"><span>', escapeHtml(data.evidenceThemeName), '</span><strong>', String(matchingCount).padStart(2, "0"), ' / ', String(totalCount).padStart(2, "0"), '</strong><small>', escapeHtml(screenshotOptional ? text.captureOptionalMeta : text.captureMatched), '</small></div>',
    records, queue, '</article>',
  ].join("");
}

function evidenceMarkup(data, text) {
  const items = posterScreenshotItems(data);
  const hasExcludedEvidence = (data.isolatedEvidenceViewports?.length ?? 0) + (data.unclassifiedEvidenceViewports?.length ?? 0) + (data.invalidEvidenceViewports?.length ?? 0) > 0;
  if (items.length) {
    const figures = items.map((item, index) => [
      '<figure class="evidence-page__item"><div class="shot"><img id="fish-shot-', index, '" loading="lazy" src="data:', item.mimeType, ';base64,', item.image, '" alt="', escapeHtml(item.label), '"></div>',
      '<figcaption><b>', String(index + 1).padStart(2, "0"), '</b><span>', escapeHtml(item.label), '</span><button type="button" data-ed-capture="fish-shot-', index, '">', reportIcon("outputs"), data.locale === "en" ? "Download original" : "下载原图", '</button></figcaption></figure>',
    ].join("")).join("");
    return figures + (hasExcludedEvidence ? evidenceIntegrityMarkup(data, text, true) : "");
  }
  return evidenceIntegrityMarkup(data, text);
}

function evidencePageMarkup(data, text) {
  const matchingCount = posterScreenshotCount(data);
  const totalCount = matchingCount + (data.isolatedEvidenceViewports?.length ?? 0) + (data.unclassifiedEvidenceViewports?.length ?? 0) + (data.invalidEvidenceViewports?.length ?? 0);
  const screenshotOptional = data.visualProject === false && matchingCount === 0;
  return [
    '<section class="evidence-page" id="fish-captures" aria-label="', escapeHtml(text.evidence), '">',
    '<div class="evidence-page__frame"><header class="evidence-page__head"><div class="fish-evidence-title">', data.theme === "blue-big-fish" ? '<img class="fish-evidence-companion" src="' + fishCompanionUris[matchingCount ? "awake" : "rest"] + '" alt="" aria-hidden="true">' : '', '<div><small>DSH / SHOWCASE</small><h2>', escapeHtml(text.evidence), '</h2></div></div>',
    '<span>', String(matchingCount).padStart(2, "0"), ' / ', String(totalCount).padStart(2, "0"), ' ', escapeHtml(screenshotOptional ? text.captureOptionalMeta : text.captureMatched), '</span></header>',
    '<div class="evidence-page__grid">', evidenceMarkup(data, text), '</div></div>',
    '</section>',
  ].join("");
}

function currentRouteMarkup(stages, text) {
  const nodes = stages.map((stage, index) => [
    '<span><a href="#', "fish-" + stageDestination(stage, index).replace("task", "summary"), '"><b>', String(index + 1).padStart(2, "0"), '</b><em>', escapeHtml(stage), '</em></a></span>',
  ].join("")).join("");
  return [
    '<section class="current-route" data-fish-region="route" aria-label="', escapeHtml(text.route), '"><header><small>', escapeHtml(text.routeMeta), '</small><b>', escapeHtml(text.route), '</b></header>',
    '<nav class="route-nodes" aria-label="', escapeHtml(text.route), '">', nodes, '</nav></section>',
  ].join("");
}

function manifestEmptyMarkup(kind, title, detail) {
  return [
    '<li class="manifest-empty" data-empty-state="', escapeHtml(kind), '" role="note"><span><strong>', escapeHtml(title), '</strong><small>', escapeHtml(detail), '</small></span></li>',
  ].join("");
}

function fishDetailLedgerMarkup(data, text) {
  const en = data.locale === "en";
  const files = (Array.isArray(data.gitFiles) ? data.gitFiles : []).slice(0, POSTER_RECORD_LIMIT);
  const totals = {
    additions: data.additions == null ? files.reduce((sum, file) => sum + (Number(file.additions) || 0), 0) : Number(data.additions) || 0,
    deletions: data.deletions == null ? files.reduce((sum, file) => sum + (Number(file.deletions) || 0), 0) : Number(data.deletions) || 0,
  };
  const screenshots = posterScreenshotItems(data);
  const pair = findComparisonPair(screenshots);
  const redactionDetails = Array.isArray(data.redactionDetails) ? data.redactionDetails : [];
  const copy = en ? {
    label: "Evidence detail ledger",
    summary: "Delivery summary",
    duration: "Duration",
    delta: "Line changes",
    captures: "Captures",
    diff: "Line diff",
    diffMissing: "No line diff retained in this report.",
    diffBinary: "Binary file; no text diff.",
    diffUntracked: "Untracked file; not included in the Git patch.",
    diffOmitted: "Patch omitted by capture limits.",
    diffTruncated: "Only part of the diff is retained.",
    privacy: "Privacy review",
    noPrivacy: "No redaction breakdown recorded.",
    compare: "Before / after comparison",
    before: "Before",
    after: "After",
    noCompare: "No matching before and after viewport pair.",
  } : {
    label: "证据明细台账",
    summary: "交付摘要",
    duration: "任务耗时",
    delta: "增删总量",
    captures: "截图记录",
    diff: "逐行差异",
    diffMissing: "报告未保留逐行 Diff。",
    diffBinary: "二进制文件，不展示文本 Diff。",
    diffUntracked: "未跟踪文件，尚未纳入 Git 差异。",
    diffOmitted: "受采集大小或数量限制，此文件未保留 Diff。",
    diffTruncated: "仅保留部分 Diff，内容已截断。",
    privacy: "隐私审查",
    noPrivacy: "未记录脱敏分类明细。",
    compare: "改版前后对比",
    before: "改版前",
    after: "改版后",
    noCompare: "尚无相同页面、相同视口的改版前后截图。",
  };
  const diffPanels = files.length
    ? files.map((file, index) => {
      const unavailable = file.diffUnavailable === "binary"
        ? copy.diffBinary
        : file.diffUnavailable === "untracked"
          ? copy.diffUntracked
          : ["oversize", "limit"].includes(file.diffUnavailable)
            ? copy.diffOmitted
            : copy.diffMissing;
      const diff = file.diff === undefined
        ? '<p class="fish-detail-empty">' + escapeHtml(unavailable) + '</p>'
        : '<pre class="fish-detail-diff">' + escapeHtml(file.diff) + '</pre>';
      return '<details class="fish-detail-file" id="fish-file-' + index + '"' + (index === 0 ? ' open' : '') + '><summary><span>' + escapeHtml(file.path) + '</span><b>+' + (Number(file.additions) || 0) + ' / -' + (Number(file.deletions) || 0) + '</b></summary>' + diff + (file.diffTruncated ? '<small>' + escapeHtml(copy.diffTruncated) + '</small>' : '') + '</details>';
    }).join("")
    : '<p class="fish-detail-empty">' + escapeHtml(copy.diffMissing) + '</p>';
  const privacy = redactionDetails.length
    ? redactionDetails.map((item) => '<li><span>' + escapeHtml(item.name) + '</span><b>' + (Number(item.count) || 0) + '</b></li>').join("")
    : '<li class="fish-detail-empty">' + escapeHtml(copy.noPrivacy) + '</li>';
  const comparison = pair
    ? '<div class="fish-detail-comparison" data-fish-comparison><header><b>' + escapeHtml(copy.compare) + '</b><small>' + escapeHtml(pair.after.label || pair.before.label || "") + '</small></header><div><figure><img data-fish-source="fish-shot-' + screenshots.indexOf(pair.before) + '" alt="' + escapeHtml(copy.before) + '"><figcaption>' + escapeHtml(copy.before) + '</figcaption></figure><figure><img data-fish-source="fish-shot-' + screenshots.indexOf(pair.after) + '" alt="' + escapeHtml(copy.after) + '"><figcaption>' + escapeHtml(copy.after) + '</figcaption></figure></div></div>'
    : '<div class="fish-detail-comparison fish-detail-comparison--empty"><header><b>' + escapeHtml(copy.compare) + '</b></header><p>' + escapeHtml(copy.noCompare) + '</p></div>';
  return '<section class="fish-detail-ledger" aria-label="' + escapeHtml(copy.label) + '"><header class="fish-detail-ledger__head"><span>' + escapeHtml(copy.label) + '</span><b>' + escapeHtml(copy.summary) + '</b></header><dl class="fish-detail-overview"><div><dt>' + escapeHtml(copy.duration) + '</dt><dd>' + escapeHtml(formatReportDuration(data.durationMs, data.locale)) + '</dd></div><div><dt>' + escapeHtml(copy.delta) + '</dt><dd><strong>+' + totals.additions + '</strong><i>−' + totals.deletions + '</i></dd></div><div><dt>' + escapeHtml(copy.captures) + '</dt><dd>' + screenshots.length + '</dd></div></dl><div class="fish-detail-columns"><section><h3>' + escapeHtml(copy.diff) + '</h3>' + diffPanels + '</section><section id="fish-privacy"><h3>' + escapeHtml(copy.privacy) + '</h3><ul class="fish-detail-privacy">' + privacy + '</ul></section>' + comparison + '</div></section>';
}

function deliveryManifestMarkup(data, text, exports) {
  const status = statusPresentation(data, text);
  const rawGitFiles = (Array.isArray(data.gitFiles) ? data.gitFiles : []).slice(0, POSTER_RECORD_LIMIT);
  const untrackedDirectories = rawGitFiles.filter((file) => String(file.path ?? "").endsWith("/") && !(Number(file.additions) || Number(file.deletions)));
  const changedGitFiles = rawGitFiles.filter((file) => !untrackedDirectories.includes(file));
  const inferredGitState = String(data.gitRange ?? "").includes("NO_GIT") ? "unavailable" : data.fileCount ? "changed" : "clean";
  const gitState = ["unavailable", "clean", "changed"].includes(data.gitState) ? data.gitState : inferredGitState;
  const changedGitItems = [
    ...changedGitFiles.map((file) => [
      '<li><a href="#fish-file-', rawGitFiles.indexOf(file), '">', escapeHtml(file.path), '</a><b>+', Number(file.additions) || 0, ' / -', Number(file.deletions) || 0, '</b></li>',
    ].join("")),
    ...(untrackedDirectories.length ? [[
      '<li class="manifest-untracked"><span>', escapeHtml(text.manifestUntracked), '</span><b>', String(untrackedDirectories.length).padStart(2, "0"), ' ', escapeHtml(text.manifestFolders), '</b></li>',
    ].join("")] : []),
  ].join("");
  const gitItems = gitState === "unavailable"
    ? manifestEmptyMarkup("git-unavailable", text.gitUnavailableTitle, text.gitUnavailableDetail)
    : gitState === "clean"
      ? manifestEmptyMarkup("git-clean", text.gitCleanTitle, text.gitCleanDetail)
      : changedGitItems || manifestEmptyMarkup("git-details-missing", text.gitChangedMissingTitle, text.gitChangedMissingDetail);
  const gitMeta = gitState === "unavailable" ? text.gitUnavailableMeta : String(data.gitRange ?? "");

  const rawReceipts = (Array.isArray(data.testReceipts) ? data.testReceipts : []).slice(0, POSTER_RECORD_LIMIT);
  const inferredTestState = data.testCount ? "configured" : "unconfigured";
  const testState = ["unconfigured", "failed", "configured"].includes(data.testState) ? data.testState : inferredTestState;
  const firstFailure = rawReceipts.findIndex(item => item.status === "failed");
  const receiptItems = rawReceipts.map((receipt, index) => {
    const receiptState = receiptPresentation(receipt, text);
    const exitCode = Number(receipt.exitCode) || 0;
    const ariaLabel = String(receipt.command ?? "") + ": " + receiptState.label + ", " + text.exit + " " + exitCode;
    const output = String(receipt.output ?? "");
    const outputDetails = output
      ? '<details class="manifest-receipt-output"' + (index === firstFailure ? ' open' : '') + '><summary>' + escapeHtml(data.locale === "en" ? "View output" : "查看输出") + '</summary><pre>' + escapeHtml(output) + '</pre>' + (receipt.outputTruncated ? '<small>' + escapeHtml(data.locale === "en" ? "Output truncated." : "输出已截断。") + '</small>' : '') + '</details>'
      : '';
    return [
      '<li data-status="', receiptState.key, '" aria-label="', escapeHtml(ariaLabel), '"><span>', escapeHtml(receipt.command), '</span><b><span aria-hidden="true">', escapeHtml(receiptState.symbol), '</span> ', escapeHtml(receiptState.label), receipt.duration ? ' · ' + escapeHtml(receipt.duration) : '', ' · ', escapeHtml(text.exit), ' ', exitCode, '</b>', outputDetails, '</li>',
    ].join("");
  }).join("");
  const receipts = receiptItems || (testState === "unconfigured"
    ? manifestEmptyMarkup("tests-unconfigured", text.testsUnconfiguredTitle, text.testsUnconfiguredDetail)
    : manifestEmptyMarkup("test-receipts-missing", text.testsMissingTitle, text.testsMissingDetail));
  const testMeta = testState === "unconfigured"
    ? text.testsUnconfiguredMeta
    : String(data.passedTests || 0) + "/" + String(data.testCount || 0) + " " + text.tests;

  const outputEntries = [
    { label: text.manifestReport, path: data.reportPath },
    { label: text.manifestSummary, path: data.summaryPath },
    { label: text.manifestPoster, path: data.posterPath },
  ].filter((entry) => Boolean(entry.path));
  const outputLine = outputEntries.map((entry) => entry.path).join(" → ");
  const outputState = outputEntries.length ? "available" : "empty";
  const outputSteps = outputEntries.length
    ? outputEntries.map((entry) => [
      '<span><i>', escapeHtml(entry.label), '</i><strong>', escapeHtml(entry.path), '</strong></span>',
    ].join("")).join("")
    : '<div class="manifest-output__empty" data-empty-state="outputs-missing" role="note"><strong>' + escapeHtml(text.outputsMissingTitle) + '</strong><small>' + escapeHtml(text.outputsMissingDetail) + '</small></div>';

  const screenshotRecordCount = posterScreenshotCount(data)
    + (data.isolatedEvidenceViewports?.length ?? 0)
    + (data.unclassifiedEvidenceViewports?.length ?? 0)
    + (data.invalidEvidenceViewports?.length ?? 0);
  const screenshotOptional = data.visualProject === false && screenshotRecordCount === 0;
  const more = (total, count) => total > count
    ? '<p class="fish-more">' + (data.locale === "en" ? `Showing ${count} of ${total}. See the full report for the rest.` : `显示 ${count} / ${total} 条，其余见采集报告。`) + '</p>' : "";
  const scopeItems = [
    { label: gitState === "unavailable" ? text.scopeLocalFiles : text.scopeGit, state: gitState },
    { label: testState === "unconfigured" ? text.scopeTestsUnconfigured : text.scopeTests, state: testState },
    { label: screenshotOptional ? text.scopeScreensOptional : text.scopeScreens, state: screenshotOptional ? "optional" : "required" },
    { label: text.scopePrivacy, state: "available" },
    { label: text.scopeExport, state: outputState },
  ];
  const scope = scopeItems.map((item) => '<span data-scope-state="' + escapeHtml(item.state) + '">' + escapeHtml(item.label) + '</span>').join("");
  const manifestAriaLabel = text.manifest + " / " + status.badge;
  return [
    '<section class="route-evidence delivery-manifest" data-status="', status.key, '" data-git-state="', gitState, '" data-test-state="', testState, '" data-output-state="', outputState, '" aria-label="', escapeHtml(manifestAriaLabel), '"><header><div><small>', escapeHtml(text.manifestMeta), '</small><b>', escapeHtml(text.manifest), '</b></div>',
    '<span>', reportIcon("time"), escapeHtml(formatReportDuration(data.durationMs, data.locale)), '</span></header>',
    '<div class="manifest-grid"><article class="manifest-block" id="fish-changes" data-block-state="', gitState, '"><div class="manifest-block__head"><span>', reportIcon("changes"), escapeHtml(text.manifestChanges), '</span><small>', escapeHtml(gitMeta), '</small></div><ul data-empty="', changedGitItems ? 'false' : 'true', '">', gitItems, '</ul>', more(data.fileCount, rawGitFiles.length), '</article>',
    '<article class="manifest-block" id="fish-tests" data-block-state="', testState, '"><div class="manifest-block__head"><span>', reportIcon("tests"), escapeHtml(text.manifestReceipts), '</span><small>', escapeHtml(testMeta), '</small></div><ul data-empty="', rawReceipts.length ? 'false' : 'true', '">', receipts, '</ul>', more(data.testCount, rawReceipts.length), '</article></div>',
    '<div class="manifest-scope"><small>', escapeHtml(text.manifestScope), '</small><div>', scope, '</div></div>',
    fishDetailLedgerMarkup(data, text), '</section>',
    evidencePageMarkup(data, text),
    '<footer class="manifest-output" id="fish-outputs" data-status="', status.key, '" data-output-state="', outputState, '"><div class="manifest-output__meta"><div class="manifest-output__label"><span>', escapeHtml(text.manifestOutput), '</span><small data-status="', status.key, '" aria-label="', escapeHtml(statusAriaLabel(data.locale, outputLine ? status.output : text.outputsMissingTitle)), '">', escapeHtml(outputLine ? status.output : text.outputsMissingTitle), '</small></div><small class="manifest-output__privacy">', Number(data.redactionCount) || 0, ' ', escapeHtml(text.manifestRedactions), ' / ', escapeHtml(text.manifestLocal), '</small></div><div class="manifest-output__path">', outputSteps, '</div>', exports, '</footer>',
    '<p class="evidence-page__footer mono">', escapeHtml(text.footer), '</p>',
  ].join("");
}

function whaleMark() {
  return '<svg class="fish-mark" viewBox="0 0 64 48" width="46" height="36" aria-hidden="true"><path fill="currentColor" d="M48 23c-6-3-12-11-24-11C11 12 4 20 3 28c5 12 15 16 26 15 13-1 23-8 24-19 7-2 10-6 10-13-5 0-9 2-12 7-2-5-5-8-11-8 0 6 2 9 8 13Z"/><path fill="white" d="M5 29q11 8 25 1l-8 6c4 2 10 2 15 0C26 44 12 39 5 29"/><circle cx="16" cy="23" r="2.2" fill="white"/><path d="M23 8q-2-5-6-5m10 4q1-4 5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
}

function tide() {
  const layers = [
    "M0 60 Q180 80 360 56 T720 55 T1080 38 T1440 32",
    "M0 74 Q180 52 360 72 T720 62 T1080 61 T1440 51",
    "M0 78 Q180 97 360 76 T720 79 T1080 76 T1440 68",
  ];
  return '<svg class="fish-tide" viewBox="0 0 1440 112" preserveAspectRatio="none" aria-hidden="true">' +
    layers.map(d => '<path d="' + d + 'V120H0Z"/>').join("") + '</svg>';
}

function whaleSchoolMarkup() {
  const whale = [
    '<path class="whale-body" d="M15 30C23 17 42 10 61 12c16 1 28 8 34 18-5 11-18 18-34 19-19 1-36-6-46-19Z"/>',
    '<path class="whale-tail" d="M91 28c8-8 17-11 25-7-1 6-5 10-12 13 7 1 11 5 12 11-10 2-18-1-25-8Z"/>',
    '<path class="whale-fin" d="M49 41c8 1 14 6 18 12-9 2-16-1-21-7Z"/>',
    '<circle class="whale-eye" cx="35" cy="27" r="1.8"/>',
    '<path class="whale-spout" d="M54 10c-1-5 2-8 6-10m-5 10c4-4 8-4 11-2"/>',
  ].join("");
  return [
    '<div class="whale-school" aria-hidden="true">',
    '<svg class="whale whale-one" viewBox="0 0 122 56">', whale, '</svg>',
    '<svg class="whale whale-two" viewBox="0 0 122 56">', whale, '</svg>',
    '<svg class="whale whale-three" viewBox="0 0 122 56">', whale, '</svg>',
    '</div>',
  ].join("");
}

function bubbleMarkup() {
  return '<div class="bubbles" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div>';
}

function loadingMarkup(text, projectName) {
  return [
    '<div class="loader loader--fish" role="status" aria-label="', escapeHtml(text.loading), '">',
    '<div class="load-whale">', whaleMark(), '</div>',
    '<div class="load-brand"><strong>', escapeHtml(projectName), '</strong><small>', escapeHtml(text.loading), '</small></div>',
    '<div class="load-progress" aria-hidden="true"></div>',
    `<script>(function(){
      const node=document.querySelector('.loader');
      const root=document.documentElement;
      root.dataset.loaderReady='false';
      node.setAttribute('aria-busy','true');
      let done=false;
      function remove(){
        if(done)return;
        done=true;
        node.removeEventListener('animationend',onExit);
        node.removeEventListener('animationcancel',onExit);
        node.setAttribute('aria-busy','false');
        document.querySelectorAll('[data-fish-loading]').forEach(area=>{
          area.removeAttribute('inert');
          area.removeAttribute('data-fish-loading');
        });
        root.dataset.loaderReady='true';
        node.remove();
      }
      function onExit(event){if(event.target===node)remove()}
      node.addEventListener('animationend',onExit);
      node.addEventListener('animationcancel',onExit);
      const style=getComputedStyle(node);
      const seconds=(parseFloat(style.animationDuration)||0)+(parseFloat(style.animationDelay)||0);
      setTimeout(remove,Math.ceil(seconds*1000)+400);
    })()</script>`,
    '</div>',
  ].join("");
}

function dijiangLoaderInstrumentMarkup() {
  const ticks = Array.from({ length: 24 }, (_, index) => {
    const major = index % 6 === 0;
    const end = major ? 34 : 27;
    return '<line class="instrument-tick' + (major ? ' instrument-tick--major' : '') + '" x1="160" y1="18" x2="160" y2="' + String(end) + '" transform="rotate(' + String(index * 15) + ' 160 160)" />';
  }).join("");
  return [
    '<svg class="field-loader-instrument" viewBox="0 0 320 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true">',
    '<circle class="instrument-halo" cx="160" cy="160" r="148" />',
    '<circle class="instrument-ring instrument-ring--outer" cx="160" cy="160" r="136" />',
    '<circle class="instrument-ring instrument-ring--inner" cx="160" cy="160" r="106" />',
    '<circle class="instrument-ring instrument-ring--core" cx="160" cy="160" r="54" />',
    '<g class="instrument-ticks">', ticks, '</g>',
    '<path class="instrument-cross" d="M160 38V282M38 160H282" />',
    '<path class="instrument-sweep" d="M160 160L160 31" />',
    '<circle class="instrument-node" cx="160" cy="160" r="9" />',
    '<circle class="instrument-node instrument-node--signal" cx="160" cy="31" r="4" />',
    '<text class="instrument-label instrument-label--top" x="160" y="78">D-0017</text>',
    '<text class="instrument-label instrument-label--bottom" x="160" y="248">LINK / 04</text>',
    '</svg>',
  ].join("");
}

function createDijiangPoster(data) {
  const text = posterText(data.locale);
  const status = statusPresentation(data, text);
  return renderDijiangDocument(data, text, status, {
    instrument: dijiangLoaderInstrumentMarkup(),
    metrics: posterMetrics(data, text),
    destinations: data.stages.map(stageDestination),
    integrity: evidenceIntegrityMarkup(data, text),
  });
}

function createFishPoster(data) {
  const text = posterText(data.locale);
  const status = statusPresentation(data, text);
  const en = data.locale === "en";
  const warnings = data.freshnessWarnings ?? [];
  const exports = data.reportData ? `<div class="fish-exports">
    <button type="button" data-ed-download>${reportIcon("outputs")} ${en ? "Save HTML" : "保存报告"}</button>
    <button type="button" data-ed-export="json">JSON</button>
    <button type="button" data-ed-export="md">Markdown</button>
  </div>` : "";
  const warningList = warnings.length
    ? `<aside class="evidence-warnings" role="note"${data.demo ? "" : " data-review"}><b>${data.demo ? (en ? "Demo" : "演示说明") : (en ? "Evidence needs review" : "证据需要复核")}</b><ul>${warnings.map(w => `<li>${escapeHtml(w)}</li>`).join("")}</ul></aside>`
    : "";
  return `<!doctype html><html lang="${data.locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${escapeHtml(data.projectName)} · ${text.fishTheme}</title><style>${fishVisualCss}${captureViewerCss}</style>${whaleGirlChibiNotice}</head><body>
    ${loadingMarkup(text, data.projectName)}
    <article class="poster" data-theme="blue-big-fish" data-status="${status.key}">
      <div class="poster-layout">
        <section class="copy" id="fish-summary">
          <div class="fish-mast">
            <a href="#fish-summary" class="fish-brand">${whaleMark()}<b>${text.fishTheme}</b><span>DSH SHOWCASE</span></a>
            <div class="fish-actions"><label class="fish-motion-control" hidden><input type="checkbox" data-fish-motion-toggle><span>${en ? "Motion" : "动效"}</span></label>
            <a class="fish-jump" href="#fish-outputs">${reportIcon("outputs")}<span>${en ? "Export" : "导出"}<span class="fish-export-extra">${en ? " report" : "报告"}</span></span></a></div>
          </div>
          <div class="fish-brief">
            ${fishCompanionMarkup(data, status)}
            <div class="fish-brief__message">
              <div class="fish-status-wrap" data-fish-region="status"><span class="fish-kind">${en ? "Voyage log" : "航行日志"}</span>
              <div class="verified" data-status="${status.key}" role="status" aria-label="${escapeHtml(statusAriaLabel(data.locale, status.badge))}"><span aria-hidden="true">${status.symbol}</span> ${escapeHtml(status.summary)}</div></div>
              <h1 class="title" data-long="${data.projectName.length>20}">${escapeHtml(data.projectName)}</h1>
              <p class="task" data-fish-region="task">${escapeHtml(data.task)}</p>
            </div>
            <section class="metrics" data-fish-region="metrics">${fishMetricsMarkup(data, text)}</section>
            <div class="shoal" aria-hidden="true">${bubbleMarkup()}${whaleSchoolMarkup()}</div>
          </div>
          ${tide()}
        </section>
        ${currentRouteMarkup(data.stages,text)}
        ${warningList}
        ${deliveryManifestMarkup(data, text, exports)}
      </div></article>
    <script id="ed-export-data" type="application/json">${exportPayload(data, status, posterScreenshotItems(data))}</script>
    <script>
    if(document.querySelector('.loader--fish')){
      document.querySelectorAll('.poster').forEach(area=>{
        area.setAttribute('data-fish-loading','');
        area.setAttribute('inert','');
      });
    }
    ${fishMotionScript}
    document.querySelectorAll('[data-fish-source]').forEach(image=>{
      const source=document.getElementById(image.dataset.fishSource);
      if(source)image.src=source.src;
    });
    document.querySelectorAll('.manifest-block a[href^="#fish-file-"]').forEach(link=>link.addEventListener('click',()=>{
      const target=document.getElementById(link.hash.slice(1));if(target)target.open=true;
    }));
    ${exportScript}</script></body></html>`;
}

export function createStyledPosterHtml(data) {
  const report = normalizePosterData(data);
  return report.theme === "blue-big-fish" ? createFishPoster(report) : createDijiangPoster(report);
}

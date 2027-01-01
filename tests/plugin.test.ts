import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { apply, Config } from "../plugin/index.js";
import type { LayoutSummaryResult } from "../plugin/layout-summary.js";

const clientUrl = new URL("../plugin/client.js", import.meta.url);

describe("showcase layout summary plugin", () => {
  it("registers the 0.2 tool definition with strict renderable output", async () => {
    const definitions: unknown[] = [];
    apply({
      settings: {
        describe() {
          return [{ ns: "showcase-layout-summary", value: { theme: "blue-big-fish", generatePoster: true }, revision: 0 }];
        },
      },
      tools: { register(definition) { definitions.push(definition); } },
    }, { theme: "blue-big-fish", generatePoster: true });

    expect(definitions).toHaveLength(1);
    const tool = definitions[0] as {
      name: string;
      parameters: { properties: { locale: { enum: string[]; default: string }; generatePoster: { type: string } } };
      execute: (args: { projectPath: string; generatePoster?: boolean }) => Promise<unknown>;
      output: { schema: { required: string[] }; render: (args: unknown, value: { locale: "zh-CN" | "en"; outputPath: string; posterPath?: string; posterGenerated: boolean; sections: string[]; theme: string; themeKey: string; freshnessWarnings: string[]; breakpoints: string[]; stages: string[]; testCount: number; redactionCount: number }) => Array<{ type: string; text: string }> };
    };
    expect(tool.name).toBe("showcase_layout_summary");
    expect(tool.parameters.properties.locale).toMatchObject({ enum: ["zh-CN", "en"], default: "zh-CN" });
    expect(tool.parameters.properties.generatePoster).toMatchObject({ type: "boolean" });
    expect(tool.output.schema.required).toContain("posterGenerated");
    expect(tool.output.schema.required).not.toContain("taskStatus");
    expect(tool.output.schema).toMatchObject({ properties: { taskStatus: { enum: ["completed", "partial", "failed"] } } });

    const blocks = tool.output.render({}, {
      locale: "zh-CN",
      outputPath: ".showcase/layout-summary.md",
      posterPath: ".showcase/layout-poster.html",
      posterGenerated: true,
      sections: ["项目与任务"],
      theme: "蓝色大肥鱼",
      themeKey: "blue-big-fish",
      freshnessWarnings: [],
      breakpoints: ["max-width: 640px"],
      stages: ["提示"],
      testCount: 1,
      redactionCount: 2,
    });
    expect(blocks).toEqual([expect.objectContaining({ type: "text", text: expect.stringContaining("本地布局产物已生成") })]);
    expect(blocks[0].text).toContain("阶段: 提示");
    expect(blocks[0].text).not.toContain("undefined");

    const englishBlocks = tool.output.render({}, {
      locale: "en",
      outputPath: ".showcase/layout-summary.en.md",
      posterPath: ".showcase/layout-poster.en.html",
      posterGenerated: true,
      sections: ["Project and task"],
      theme: "Dijiang",
      themeKey: "frontier-signal",
      freshnessWarnings: [],
      breakpoints: ["max-width: 640px"],
      stages: ["PROMPT"],
      testCount: 1,
      redactionCount: 2,
    });
    expect(englishBlocks).toEqual([expect.objectContaining({ type: "text", text: expect.stringContaining("Local layout artifacts generated") })]);
    expect(englishBlocks[0].text).toContain("Stages: PROMPT");
    await expect(tool.execute({ projectPath: ".", generatePoster: "yes" as never })).rejects.toThrow(/generatePoster.*must be a boolean/);
  });

  it("exposes a single theme choice in plugin settings", () => {
    expect(Config({}).theme.get()).toBe("frontier-signal");
    expect(Config({}).generatePoster.get()).toBe(false);
    expect(Config({ theme: "blue-big-fish", generatePoster: true })).toMatchObject({ theme: expect.objectContaining({ get: expect.any(Function) }), generatePoster: expect.objectContaining({ get: expect.any(Function) }) });
    expect(Config({ theme: "blue-big-fish", generatePoster: true }).theme.get()).toBe("blue-big-fish");
  });

  it("uses the active DSH workspace, settings and report verdict with each call", async ({ onTestFinished }) => {
    const cwd = await mkdtemp(join(tmpdir(), "showcase-host-"));
    onTestFinished(() => rm(cwd, { recursive: true, force: true }));
    await mkdir(join(cwd, ".showcase"));
    const now = new Date().toISOString();
    await writeFile(join(cwd, ".showcase/report.json"), JSON.stringify({
      version: 1, generatedAt: now,
      task: { id: "host", goal: "Verify DSH workspace", status: "completed", startedAt: now, durationMs: 0 },
      git: { baseRef: "HEAD", headRef: "main", files: [], summary: { changedFiles: 0, additions: 0, deletions: 0 } },
      tests: [{ command: "verify", status: "failed", exitCode: 1 }], screenshots: [], redaction: {},
    }));
    let current = { theme: "frontier-signal", generatePoster: false };
    let workspace: string | undefined;
    let tool!: {
      execute(args: { projectPath: string; locale: string }, exec: unknown): Promise<LayoutSummaryResult>;
      output: { render(args: unknown, result: LayoutSummaryResult): Array<{ text: string }> };
    };
    let registrations = 0;
    apply({
      get: () => workspace ? { get: () => workspace } : undefined,
      settings: {
        register() { registrations++; throw new Error("Unexpected duplicate registration"); },
        describe() {
          return [{ ns: "showcase-layout-summary", value: current, revision: 4 }];
        },
      },
      tools: { register(definition) { tool = definition as typeof tool; } },
    });
    const exec = { agent: { session: { header: { cwd }, meta: { cwd: join(cwd, "old") } } } };
    expect(registrations).toBe(0);
    const first = await tool.execute({ projectPath: ".", locale: "zh-CN" }, exec);
    expect(first).toMatchObject({ themeKey: "frontier-signal", posterGenerated: false, taskStatus: "failed" });
    expect(tool.output.render({}, first)[0].text).toContain("执行失败");
    current = { theme: "blue-big-fish", generatePoster: true };
    workspace = cwd;
    exec.agent.session.header.cwd = join(cwd, "original");
    const second = await tool.execute({ projectPath: ".", locale: "en" }, exec);
    expect(second).toMatchObject({ themeKey: "blue-big-fish", posterGenerated: true });
    expect(tool.output.render({}, second)[0].text).toContain("FAILED");
    expect(await readFile(join(cwd, second.posterPath!), "utf8")).toContain("Verify DSH workspace");
    workspace = "relative";
    await expect(tool.execute({ projectPath: ".", locale: "en" }, exec)).rejects.toThrow(/absolute projectPath/);
  });

  it("shows the host's loading and read-only states without offering a broken retry", async () => {
    let Card!: React.ComponentType<{ t: (key: string) => string; form: { state: unknown } }>;
    runInNewContext(await readFile(clientUrl, "utf8"), {
      document: { getElementById: () => true },
      window: { __ModuleLoader__: { load({ factory }: { factory: (require: () => typeof React) => { apply: (ctx: unknown) => void } }) {
        factory(() => React).apply({
          effect() {},
          slots: {
            inject(_name: string, build: () => void) { build(); },
            register(_slot: unknown, component: typeof Card) { Card = component; },
          },
        });
      } } },
    });
    const render = (state: unknown) => renderToStaticMarkup(React.createElement(Card, { t: key => key, form: { state } }));
    expect(render({ status: "loading" })).toContain('data-load-state="loading"');
    const unavailable = render({ status: "unavailable" });
    expect(unavailable).toContain('data-load-state="unavailable"');
    expect(unavailable).not.toContain("<button");
    const snapshot = render({ status: "ready", value: { theme: "blue-big-fish" }, writable: false });
    expect(snapshot).toMatch(/role="radio" aria-checked="true"[^>]*disabled/);
    expect(snapshot).toMatch(/role="switch" aria-checked="false"[^>]*disabled/);
  });

  it("keeps the tool available when persisted settings cannot be registered", async () => {
    const definitions: unknown[] = [];
    apply({
      settings: {
        register() {
          throw new Error("persisted generatePoster must be a boolean");
        },
      },
      tools: { register(definition) { definitions.push(definition); } },
    });

    expect(definitions).toHaveLength(1);
  });

  it("renders a clear Markdown-only status when the poster is disabled", () => {
    const definitions: unknown[] = [];
    apply({
      settings: { register(_namespace, _schema, options) { return { get: () => options.base, async update() {} }; } },
      tools: { register(definition) { definitions.push(definition); } },
    });
    const tool = definitions[0] as { output: { render: (args: unknown, value: { locale: "zh-CN"; outputPath: string; posterGenerated: boolean; sections: string[]; theme: string; themeKey: string; freshnessWarnings: string[]; breakpoints: string[]; stages: string[]; testCount: number; redactionCount: number }) => Array<{ type: string; text: string }> } };
    const [block] = tool.output.render({}, {
      locale: "zh-CN",
      outputPath: ".showcase/layout-summary.md",
      posterGenerated: false,
      sections: [],
      theme: "终末地帝江号",
      themeKey: "frontier-signal",
      freshnessWarnings: [],
      breakpoints: [],
      stages: [],
      testCount: 0,
      redactionCount: 0,
    });
    expect(block.text).toContain("海报: 本次未生成");
  });

  it("keeps the plugin settings card bounded in narrow host layouts", async () => {
    const client = await readFile(clientUrl, "utf8");

    expect(client).toContain(".dsh-showcase-settings__toggle-row{align-items:flex-start;flex-direction:column;gap:8px}");
    expect(client).toContain("@media(max-width:480px)");
    expect(client).toContain(".dsh-showcase-settings__hint{display:none}");
    expect(client).toContain(".dsh-showcase-settings__toggle-copy{max-width:100%;overflow-wrap:anywhere}");
  });

  it("adds stateful micro-interactions without changing layout or using glass effects", async () => {
    const client = await readFile(clientUrl, "utf8");

    expect(client).toContain('ctx.slots.inject("plugins.row.config"');
    expect(client).toContain('key: "dsh-showcase#showcase-layout-summary"');
    expect(client).toContain("form?.state");
    expect(client).not.toContain('settings.plugin.item');
    expect(client).toContain('choice("frontier-signal", "dijiang", "dijiangHint")');
    expect(client).not.toContain('choice("frontier-signal", "field", "fieldHint")');
    expect(client).toContain('"data-save-state": saveState');
    expect(client).toContain('"aria-busy": disabled');
    expect(client).toContain("dsh-showcase-settings__choice:not(:disabled):active");
    expect(client).toContain("dsh-showcase-settings__toggle[aria-checked=true]:not(:disabled):active::after");
    expect(client).toContain("dsh-showcase-settings__loading-choices");
    expect(client).toContain("@media(prefers-reduced-motion:reduce)");
    expect(client).not.toMatch(/backdrop-filter|blur\(/);
  });

  it("supports roving focus and arrow-key selection for the theme radio group", async () => {
    const client = await readFile(clientUrl, "utf8");

    expect(client).toContain("tabIndex: theme === value ? 0 : -1");
    expect(client).toContain('event.key === "ArrowRight" || event.key === "ArrowDown"');
    expect(client).toContain('event.key === "ArrowLeft" || event.key === "ArrowUp"');
    expect(client).toContain('event.key === "Home"');
    expect(client).toContain('event.key === "End"');
    expect(client).toContain("choiceRefs.current[nextTheme]?.focus()");
  });
});

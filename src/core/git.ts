import { execFile } from "node:child_process";
import { inspectWorkspace, runGit } from "../../plugin/git-workspace.js";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
import type { GitChange } from "./report-schema";

const execFileAsync = promisify(execFile);
type GitFile = GitChange["files"][number];
type CollectedChange = GitChange & { captureWarnings?: string[] };
export type CollectGitOptions = { baseRef?: string; includeDiff?: boolean };

function parseNumstat(output: string) {
  const result = new Map<string, Pick<GitFile, "additions" | "deletions">>();
  const entries = output.split("\0");
  for (let i = 0; i < entries.length && entries[i]; i++) {
    const match = /^(\d+|-)\t(\d+|-)\t([\s\S]*)$/.exec(entries[i]);
    if (!match) throw new Error("Invalid Git numstat record.");
    let path = match[3];
    if (!path) { i++; path = entries[++i]; }
    result.set(path, { additions: match[1] === "-" ? 0 : Number(match[1]), deletions: match[2] === "-" ? 0 : Number(match[2]) });
  }
  return result;
}

async function collectFileDiff(cwd: string, baseCommit: string, file: GitFile): Promise<Partial<GitFile>> {
  if (file.status === "untracked") return { diffUnavailable: "untracked" };
  try {
    const paths = [...new Set([file.path, file.previousPath].filter((path): path is string => {
      if (!path || isAbsolute(path)) return false;
      const local = relative(cwd, resolve(cwd, path));
      return local !== ".." && !local.startsWith(`..${sep}`) && !isAbsolute(local);
    }))];
    if (!paths.length) return { diffUnavailable: "unavailable" };
    const { stdout } = await execFileAsync("git", ["diff", "--no-ext-diff", "--no-textconv", "--no-color", "--relative", "--find-renames", "--unified=3", baseCommit, "--", ...paths.map((path) => `:(literal)${path}`)], {
      cwd, encoding: "utf8", windowsHide: true, timeout: 5_000, maxBuffer: 128 * 1024, env: { ...process.env, LC_ALL: "C" },
    });
    if (/^Binary files /m.test(stdout)) return { diffUnavailable: "binary" };
    return { diff: stdout.slice(0, 16_000), diffTruncated: stdout.length > 16_000 };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    return { diffUnavailable: code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER" ? "oversize" : "unavailable" };
  }
}

export async function collectGitChange(cwd: string, options: CollectGitOptions = {}): Promise<CollectedChange> {
  try {
    if ((await runGit(cwd, ["rev-parse", "--is-inside-work-tree"])).trim() !== "true") throw new Error("Not a worktree");
  } catch {
    return { baseRef: "NO_GIT", headRef: "NO_GIT", files: [], summary: { changedFiles: 0, additions: 0, deletions: 0 } };
  }
  const { args, changes, warnings, baseRef, headRef, baseCommit, headCommit, fingerprint } = await inspectWorkspace(cwd, options.baseRef);
  const stats = parseNumstat(await runGit(cwd, ["diff", "--numstat", "-z", ...args]));
  const files: GitFile[] = [...changes].sort(([a], [b]) => a.localeCompare(b)).map(([path, value]) => ({ path, ...value, ...(stats.get(path) ?? { additions: 0, deletions: 0 }) }));
  // Patch capture is opt-in: fingerprint-only checks remain cheap and unchanged.
  if (options.includeDiff) {
    for (const [index, file] of files.entries()) {
      Object.assign(file, index < 20 ? await collectFileDiff(cwd, baseCommit, file) : { diffUnavailable: "limit" });
    }
  }
  return {
    baseRef, headRef, baseCommit, ...(headCommit ? { headCommit } : {}), fingerprint, files,
    ...(warnings.length ? { captureWarnings: warnings } : {}),
    summary: { changedFiles: files.length, additions: files.reduce((sum, f) => sum + f.additions, 0), deletions: files.reduce((sum, f) => sum + f.deletions, 0) },
  };
}

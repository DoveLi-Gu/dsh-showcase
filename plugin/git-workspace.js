import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { lstat, readlink } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const scope = ["--", ".", ":(exclude).showcase"];

// Capture and render must inspect exactly the same paths, index and content.
export async function runGit(cwd, args, signal) {
  const pending = execFileAsync("git", ["--no-optional-locks", "-c", "core.fsmonitor=false", ...args], {
    cwd, signal, encoding: "utf8", windowsHide: true, timeout: 30_000, maxBuffer: 32 * 1024 * 1024,
    env: { ...process.env, GIT_NO_LAZY_FETCH: "1", GIT_TERMINAL_PROMPT: "0" },
  });
  pending.child.stdin?.end();
  return (await pending).stdout;
}

function state(code) {
  if (/[RC]/.test(code)) return "renamed";
  if (code.includes("D")) return "deleted";
  if (code.includes("A")) return "added";
  return "modified";
}

function mergeStatus(output, prefix, changes) {
  const pathFields = { "1": 8, "2": 9, u: 10, "?": 1 };
  const paths = new Set();
  const warnings = new Set();
  const entries = output.split("\0");
  for (let i = 0; i < entries.length && entries[i]; i++) {
    // Porcelain v2 includes index object IDs. Preserve spaces in the final path field.
    const fields = entries[i].split(" ");
    const [kind, code] = fields;
    const start = pathFields[kind];
    if (!start || fields.length <= start) throw new Error("Invalid Git status record.");
    const name = fields.slice(start).join(" ");
    if (kind === "2") i++; // NUL-delimited original path.
    if (!name.startsWith(prefix)) continue;
    const path = name.slice(prefix.length);
    paths.add(path);
    if (kind === "u") {
      warnings.add("Unresolved Git conflicts. Resolve them and rerun capture.");
    } else if (kind === "?") {
      if (changes.has(path)) warnings.add("A tracked deletion also has an untracked copy. Review both versions before delivery.");
      else changes.set(path, { status: "untracked" });
    } else if (code[0] !== "." && !changes.has(path)) {
      warnings.add("Some staged changes are absent from the working tree diff. Review the Git index before delivery.");
    }
  }
  return { paths, warnings: [...warnings] };
}

function parseNames(output) {
  const result = new Map();
  const entries = output.split("\0");
  for (let i = 0; i < entries.length && entries[i]; i++) {
    const status = state(entries[i]);
    const first = entries[++i];
    if (status === "renamed") result.set(entries[++i], { status, previousPath: first });
    else result.set(first, { status });
  }
  return result;
}

export async function inspectWorkspace(cwd, requestedBase, signal) {
  const git = args => runGit(cwd, args, signal);
  const prefix = (await git(["rev-parse", "--show-prefix"])).replace(/\r?\n$/, "");
  let headCommit;
  try { headCommit = (await git(["rev-parse", "--verify", "HEAD"])).trim(); } catch { /* Unborn repository. */ }
  const branch = (await git(["branch", "--show-current"])).trim();
  const baseRef = requestedBase ?? (headCommit ? "HEAD" : "UNBORN");
  const baseCommit = headCommit || requestedBase
    ? (await git(["rev-parse", "--verify", "--end-of-options", `${baseRef}^{commit}`])).trim()
    : (await git(["hash-object", "-t", "tree", "--stdin"])).trim();
  const args = ["--no-ext-diff", "--no-textconv", "--relative", "--find-renames", baseCommit, ...scope];
  const statusOutput = await git(["status", "--porcelain=v2", "-z", "--untracked-files=all", ...scope]);
  const changes = parseNames(await git(["diff", "--name-status", "-z", ...args]));
  const { paths, warnings } = mergeStatus(statusOutput, prefix, changes);
  const hash = createHash("sha256").update(headCommit ?? "UNBORN").update(statusOutput)
    .update(baseCommit).update(await git(["diff", "--raw", "-z", ...args]));
  // Stream file contents instead of buffering a potentially enormous binary diff.
  for (const name of [...new Set([...changes.keys(), ...paths])].sort()) {
    signal?.throwIfAborted();
    const path = join(cwd, name);
    hash.update(`\0${name}\0`);
    const details = await lstat(path).catch((error) => {
      if (error.code === "ENOENT") return undefined;
      throw error;
    });
    if (!details) { hash.update("deleted"); continue; }
    if (details.isSymbolicLink()) hash.update(await readlink(path));
    else if (details.isFile()) for await (const chunk of createReadStream(path, { signal })) hash.update(chunk);
  }
  return {
    args, changes, warnings, baseRef, headRef: branch || (headCommit ? "DETACHED" : "UNBORN"),
    baseCommit, headCommit, fingerprint: hash.digest("hex"),
  };
}

export async function workspaceState(cwd, captured, signal) {
  if (!/^[0-9a-f]{64}$/.test(captured.fingerprint ?? "") || !captured.baseRef || !captured.baseCommit) return "snapshot";
  try {
    // The report supplies a revision, never Git options or file paths.
    const base = captured.baseRef === "UNBORN" && !captured.headCommit ? undefined : captured.baseRef;
    const live = await inspectWorkspace(cwd, base, signal);
    return captured.headRef === live.headRef && captured.baseCommit === live.baseCommit
      && captured.headCommit === live.headCommit && captured.fingerprint === live.fingerprint
      ? "current" : "changed";
  } catch {
    signal?.throwIfAborted();
    return "snapshot";
  }
}

import type { GitChange } from "../src/core/report-schema";
type GitFile = GitChange["files"][number];
export function runGit(cwd: string, args: string[], signal?: AbortSignal): Promise<string>;
export function inspectWorkspace(cwd: string, requestedBase?: string, signal?: AbortSignal): Promise<{
  baseRef: string; headRef: string; baseCommit: string; headCommit?: string; fingerprint: string;
  args: string[]; changes: Map<string, Pick<GitFile, "status" | "previousPath">>; warnings: string[];
}>;
export function workspaceState(cwd: string, captured: GitChange, signal?: AbortSignal): Promise<"current" | "changed" | "snapshot">;

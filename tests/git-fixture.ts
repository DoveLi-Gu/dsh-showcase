import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { collectGitChange } from "../src/core/git";

// Use live provenance even when the mock receipts and UI labels are synthetic.
export async function fixtureRevision(cwd: string) {
  await promisify(execFile)("git", ["init", "-q"], { cwd, windowsHide: true });
  const { baseRef, headRef, baseCommit, fingerprint } = await collectGitChange(cwd);
  return { baseRef, headRef, baseCommit, fingerprint };
}

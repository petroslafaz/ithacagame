// Removes one preview folder (h/<name>) from gh-pages. Never touches the root.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const git = (cwd, ...a) =>
  execFileSync("git", a, { cwd, encoding: "utf8" }).trim();
const dest = process.argv[2];
if (!/^h\/[a-z0-9][a-z0-9_-]*$/.test(dest || ""))
  throw new Error("Only preview folders such as h/my-branch can be removed.");
const url = git(".", "remote", "get-url", "origin");
const work = mkdtempSync(join(tmpdir(), "pages-"));
try {
  git(work, "init", "-q");
  git(work, "remote", "add", "origin", url);
  git(work, "fetch", "-q", "--depth=1", "origin", "gh-pages");
  git(work, "checkout", "-q", "-B", "gh-pages", "FETCH_HEAD");
  if (existsSync(join(work, dest))) {
    git(work, "rm", "-rq", dest);
    git(work, "-c", "user.name=ithaca-deploy", "-c", "user.email=deploy@users.noreply.github.com", "commit", "-q", "-m", "Remove preview " + dest);
    git(work, "push", "-q", "origin", "gh-pages");
    console.log("Removed " + dest);
  } else console.log("No preview at " + dest);
} finally {
  rmSync(work, { recursive: true, force: true });
}

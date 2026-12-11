import { execFileSync } from "node:child_process";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

if (
  git("branch", "--show-current") !== "main" ||
  git("status", "--porcelain")
) {
  throw new Error(
    "Commit the game source and updated docs/index.html on main before deploying.",
  );
}
git("fetch", "origin", "gh-pages");
const parent = git("rev-parse", "FETCH_HEAD");
const tree = git("rev-parse", "HEAD:docs");
const args = ["push", "--atomic", "origin", "HEAD:refs/heads/main"];
if (tree !== git("rev-parse", parent + "^{tree}")) {
  const release = git(
    "commit-tree",
    tree,
    "-p",
    parent,
    "-m",
    "Publish Ithaca from " + git("rev-parse", "--short", "HEAD"),
  );
  args.push(release + ":refs/heads/gh-pages");
}
git(...args);

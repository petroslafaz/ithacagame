// Manual root deploy from a clean main. CI normally does this on every merge.
// Replaces only the root game page; preview folders on gh-pages stay.
import { execFileSync } from "node:child_process";
const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).trim();
if (git("branch", "--show-current") !== "main" || git("status", "--porcelain"))
  throw new Error("Commit everything on main before deploying.");
execFileSync("node", ["scripts/publish.mjs", ".", "Publish Ithaca from " + git("rev-parse", "--short", "HEAD")], { stdio: "inherit" });

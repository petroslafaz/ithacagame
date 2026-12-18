// Guard for design/design-principles.md. Wording only: it cannot judge design.
// Scans ADDED lines in src/*.ts and narrative/*.ink against a base (default origin/main),
// so existing text is not flagged. Exit 1 on a hit.
// Usage: node scripts/check-principles.mjs [base]
// Escape hatch: put "principles-ok: <reason>" on the same line (a reason is required).
import { execSync } from "node:child_process";

const base = process.argv[2] || process.env.BASE || "origin/main";
const rules = [
  [/\b(errands?|quests?|xp|score|meter|coins?|collectibles?|collectables?|achievements?)\b/i, "artificial mechanic (principle 2)"],
  [/\b\d+\s+points\b|\bpoints:/i, "points (principle 2)"],
  [/\bunlock(s|ed)?\b/i, "unlock gate (principle 2)"],
  [/[+-]\s?\d+\s*(suspicion|xenia|m[eē]tis|loyalty)/i, "visible hidden variable (principles 3, 4)"],
  [/\b(suspicion|xenia|m[eē]tis|loyalty)\s+(increased|decreased|rose|dropped|gained|lost)\b/i, "message about hidden state (principles 3, 4)"],
];

let diff = "";
try {
  const paths = "-- 'src/*.ts' 'narrative/*.ink'";
  diff = execSync(`git diff -U0 ${base}...HEAD ${paths}`, { encoding: "utf8", maxBuffer: 1 << 28 });
  diff += execSync(`git diff -U0 HEAD ${paths}`, { encoding: "utf8", maxBuffer: 1 << 28 });
} catch (e) {
  console.error(`check-principles: cannot diff against ${base}: ${e.message.split("\n")[0]}`);
  process.exit(2);
}

let file = "", hits = 0;
for (const line of diff.split("\n")) {
  if (line.startsWith("+++ ")) { file = line.slice(6); continue; }
  if (!line.startsWith("+")) continue;
  const text = line.slice(1);
  if (/principles-ok:\s*\S/.test(text)) continue;
  for (const [re, why] of rules) {
    if (re.test(text)) { console.error(`${file}: ${why}\n    ${text.trim().slice(0, 140)}`); hits++; break; }
  }
}
if (hits) {
  console.error(`\n${hits} added line(s) break design/design-principles.md. Rework the scene, or add "principles-ok: reason" if it is a false hit.`);
  process.exit(1);
}
console.log("check-principles: no banned wording in added lines.");

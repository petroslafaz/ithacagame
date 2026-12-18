import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const run = (bin, args, env = process.env) =>
  execFileSync(bin, args, { stdio: "inherit", env });
const out = "awakening/dist/island";
run("npm", ["run", "build"]);
run("node_modules/.bin/vite", ["build", "awakening", "--base", "./"]);
run("node", ["standalone.mjs"], { ...process.env, FACE_OUT: out });
const index = out + "/index.html";
writeFileSync(
  index,
  readFileSync(index, "utf8")
    .replace("<body data-face>", "<body data-face data-awakening>")
    .replace(
      "VERSION 0.13.3 · THE FACE OF A KING",
      "VERSION 0.14 · THE AWAKENING",
    ),
);
const read = (p) => readFileSync(p, "utf8");
writeFileSync(
  "awakening/dist/licenses.txt",
  ["Three", "Cinzel", "DM-Sans"]
    .map((name) => read("licenses/" + name + ".txt"))
    .concat(read("node_modules/inkjs/LICENSE.md"))
    .join("\n"),
);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "./compile.mjs";
const out = process.argv[2] || "dist/story";
const { source, json } = compile();
const read = (p) => readFileSync(p, "utf8");
const font = (name) =>
  readFileSync(
    "node_modules/@fontsource/" +
      name +
      "/files/" +
      name +
      "-latin-600-normal.woff2",
  ).toString("base64");
const runtime = read("node_modules/inkjs/dist/ink.js").split(
  "//# sourceMappingURL=",
)[0];
const licenses = [
  "licenses/Cinzel.txt",
  "licenses/DM-Sans.txt",
  "node_modules/inkjs/LICENSE.md",
]
  .map(read)
  .join("\n\n");
const html = read("player/index.html")
  .replace("CINZEL_FONT", () => font("cinzel"))
  .replace("DM_FONT", () => font("dm-sans"))
  .replace("/* ENGINE */", () => runtime)
  .replace("/* STORY */", () => json.replaceAll("<", "\\u003c"))
  .replace("/* READER */", () => read("player/reader.js"))
  .replace("<!-- CREDIT -->", () =>
    licenses.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
  );
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), html);
writeFileSync(join(out, "Ithaca.ink"), source);
writeFileSync(join(out, "Ithaca.json"), json);

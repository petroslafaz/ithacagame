import { readFileSync, writeFileSync } from "node:fs";
import { Compiler } from "inkjs/full";

const compiler = new Compiler(readFileSync("narrative/eumaeus.ink", "utf8"));
let story;
try {
  story = compiler.Compile();
} finally {
  for (const message of [...compiler.errors, ...compiler.warnings])
    console.error(message);
}
if (compiler.warnings.length) throw Error("Check Ink warnings");
const file = "narrative/eumaeus.json";
const json = story.ToJson() + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(file, "utf8") !== json)
    throw Error("Run npm run ink to refresh the compiled script.");
} else writeFileSync(file, json);

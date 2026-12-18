import { readFileSync, writeFileSync } from "node:fs";
import { Compiler } from "inkjs/full";

// Every script the game loads is compiled here, so the JSON never drifts.
const scripts = ["eumaeus", "rumour"];
const check = process.argv.includes("--check");
for (const name of scripts) {
  const compiler = new Compiler(readFileSync(`narrative/${name}.ink`, "utf8"));
  let story;
  try {
    story = compiler.Compile();
  } finally {
    for (const message of [...compiler.errors, ...compiler.warnings])
      console.error(message);
  }
  if (compiler.warnings.length) throw Error("Check Ink warnings in " + name);
  const file = `narrative/${name}.json`;
  const json = story.ToJson() + "\n";
  if (check) {
    if (readFileSync(file, "utf8") !== json)
      throw Error("Run npm run ink to refresh " + file);
  } else writeFileSync(file, json);
}

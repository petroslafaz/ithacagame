import { readFileSync } from "node:fs";
import { Compiler } from "inkjs/full";

export function compile() {
  const source = readFileSync(
    new URL("../narrative/Ithaca.ink", import.meta.url),
    "utf8",
  );
  const compiler = new Compiler(source);
  let story;
  try {
    story = compiler.Compile();
  } finally {
    if (compiler.errors.length || compiler.warnings.length)
      throw Error([...compiler.errors, ...compiler.warnings].join("\n"));
  }
  return { source, json: story.ToJson() };
}

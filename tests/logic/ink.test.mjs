import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Story } from "inkjs";
import compiled from "../../narrative/eumaeus.json" with { type: "json" };
import * as story from "../../src/story/story.ts";
import * as farm from "../../src/story/farm.ts";
import { entries } from "../../src/story/eumaeus.ts";

const ids = [
  ...readFileSync("narrative/eumaeus.ink", "utf8").matchAll(/# id:([\w-]+)/g),
].map((m) => m[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate editorial ID");
function read(s) {
  const lines = [];
  while (s.canContinue) {
    const words = s.Continue().trim();
    if (words) lines.push(words);
  }
  return lines;
}
// Run the same self-contained file an Inky user opens, with no game bindings.
for (const [index, guise] of ["masked", "bare", "late"].entries()) {
  for (const choice of [0, 1, 2]) {
    const s = new Story(compiled);
    const c = story.welcomeStart(guise === "masked" ? "masked" : "bare");
    read(s);
    s.ChooseChoiceIndex(index);
    const lines = story.episode(c).lines;
    assert.deepEqual(read(s), [...lines.map((l) => l[1]), lines[2][3]]);
    assert(lines.every((l) => ids.includes(entries.get(l).id)));
    story.advance(c);
    if (guise === "late") {
      farm.resolve(c, "shepherd", false);
      story.advance(c);
    }
    const before = structuredClone(c);
    const q = farm.options(c).find((o) => o.id === "farmer");
    s.ChooseChoiceIndex(0);
    assert.deepEqual(read(s), [q.prompt]);
    assert.deepEqual(
      s.currentChoices.map((o) => o.text),
      [q.yes, q.no, "Keep exploring"],
    );
    assert.deepEqual(c, before);
    s.ChooseChoiceIndex(choice);
    assert.deepEqual(
      read(s),
      choice === 2 ? [] : [farm.resolve(c, "farmer", choice === 1)],
    );
    assert.equal(
      c.word,
      choice === 1 && guise === "bare" ? "overheard" : "quiet",
    );
    assert.equal(c.turn, Number(choice !== 2));
    assert.equal(c.suspicion, Number(choice === 1));
    assert.equal(s.currentChoices.length, 0);
  }
}
console.log("Nine standalone Ink routes match game text and consequences.");

// Optional exact differential check against the previous build's source.
if (process.env.INK_REFERENCE) {
  const oldStory = await import(process.env.INK_REFERENCE + "/src/story.ts");
  const oldFarm = await import(process.env.INK_REFERENCE + "/src/farm.ts");
  function trace(s, f, arrival, late, action) {
    let c;
    if (arrival.startsWith("beach")) {
      c = s.freshChapter(true, true);
      if (arrival === "beach-fast") s.climbAhead(c);
      else {
        for (let i = 0; i < 3; i++) s.advance(c);
        if (arrival === "beach-open") s.climbAhead(c);
        else {
          s.advance(c);
          s.advance(c);
        }
      }
      s.advance(c, false);
    } else c = s.welcomeStart(arrival);
    const checks = [];
    const snapshot = () =>
      checks.push(
        structuredClone({
          c,
          script: s.episode(c),
          journal: s.account(c),
          options: f.options(c),
        }),
      );
    snapshot();
    s.advance(c);
    if (late) {
      f.resolve(c, "shepherd", false);
      s.advance(c);
    }
    snapshot();
    if (action !== "leave") {
      checks.push(f.resolve(c, "farmer", action === "reveal"));
      s.advance(c);
    }
    snapshot();
    f.resolve(c, "rest", false);
    s.advance(c);
    while (c.stage !== "end") {
      snapshot();
      s.advance(c, false);
      assert(checks.length < 25);
    }
    snapshot();
    return checks;
  }
  let n = 0;
  for (const start of [
    "masked",
    "bare",
    "beach-fast",
    "beach-open",
    "beach-masked",
  ]) {
    for (const late of start.includes("masked") ? [false] : [true, false]) {
      for (const action of ["tale", "reveal", "leave"]) {
        assert.deepEqual(
          trace(story, farm, start, late, action),
          trace(oldStory, oldFarm, start, late, action),
        );
        n++;
      }
    }
  }
  console.log(
    n,
    "identical farm traces through the ending, including chapter state, dialogue, options and journal.",
  );
}

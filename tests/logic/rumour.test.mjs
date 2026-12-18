// Does Ink make the same rumour decisions the TypeScript used to make?
// The oracle below is the old TypeScript, kept here only to compare against.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Story } from "inkjs";
import { Compiler } from "inkjs/full";
import { nameSpoken, actionDone, roadTaken, townNote } from "../../src/story/rumour.ts";

const words = ["quiet", "overheard", "stopped", "spread"];
const farm = (word, turn, privateClaim = false) => ({
  word,
  turn,
  privateClaim,
});

// 1. Every combination of what the farmhand knows, the clock and the earshot.
let cases = 0;
for (const word of words)
  for (const turn of [0, 1, 2, 3])
    for (const privateClaim of [false, true])
      for (const earshot of [false, true]) {
        // Old rules.
        const old = farm(word, turn, privateClaim);
        const oldHeard = earshot;
        if (oldHeard) old.word = "overheard";
        // Ink rules.
        const now = farm(word, turn, privateClaim);
        assert.equal(
          nameSpoken(now, () => earshot),
          oldHeard,
        );
        assert.equal(now.word, old.word, `name spoken ${word}/${earshot}`);

        const oldDone = farm(word, turn, privateClaim);
        let oldText = "";
        if (oldDone.turn >= 2 && oldDone.word === "overheard") {
          oldDone.word = "spread";
          oldText =
            "Too late. The lad took your name to town. A suitor watches the road.";
        } else if (oldDone.turn === 2 && oldDone.word !== "stopped")
          oldText = "The farmhand has left for town.";
        const nowDone = farm(word, turn, privateClaim);
        assert.equal(
          actionDone(nowDone),
          oldText,
          `action done ${word}/${turn}`,
        );
        assert.equal(nowDone.word, oldDone.word);

        const oldRoad = farm(word, turn, privateClaim);
        if (oldRoad.word === "overheard") oldRoad.word = "spread";
        const nowRoad = farm(word, turn, privateClaim);
        roadTaken(nowRoad);
        assert.equal(nowRoad.word, oldRoad.word);

        const oldNote =
          word === "spread"
            ? "The suitors have heard a rumour of your return."
            : word === "overheard"
              ? "The lad knows your name. Reach the skiff before dusk."
              : word === "stopped"
                ? "The farmhand agreed to keep quiet."
                : privateClaim
                  ? "Only Eumaeus heard you at the well. The road is quiet."
                  : "No word of your return has reached town.";
        assert.equal(townNote(farm(word, turn, privateClaim)), oldNote);
        cases++;
      }

// 2. The script an Inky user opens, with no game bindings, still runs.
const compiler = new Compiler(readFileSync("narrative/rumour.ink", "utf8"));
const standalone = compiler.Compile();
assert.equal(compiler.errors.length + compiler.warnings.length, 0);
const s = new Story(standalone.ToJson());
s.allowExternalFunctionFallbacks = true;
s.ChoosePathString("name_spoken");
while (s.canContinue) s.Continue();
assert.equal(s.variablesState.$("word"), "overheard");

// 3. The world can say "out of earshot" and Ink then leaves the rumour alone.
const far = farm("quiet", 0);
assert.equal(
  nameSpoken(far, () => false),
  false,
);
assert.equal(far.word, "quiet");
console.log(
  `${cases} combinations: Ink and the old TypeScript make the same rumour decisions.`,
);

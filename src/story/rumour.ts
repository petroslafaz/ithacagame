import { Story } from "inkjs";
import script from "../../narrative/rumour.json" with { type: "json" };
import type { Farm } from "./farm.ts";

// Ink decides what the farmhand heard and what his silence or his news means.
// The game owns the world: who stands within earshot, where the watcher walks.
// Each call builds a fresh story, copies the game's state in, runs one knot
// and copies "word" back. That copy is the only place the two meet, so a save
// can never hold a stale Ink cursor. Add a field here, and in agree.test.mjs.
function open(c: Farm, inEarshot: () => boolean) {
  const story = new Story(script);
  const vars = story.variablesState;
  vars.$("word", c.word);
  vars.$("turn", c.turn);
  vars.$("private_claim", c.privateClaim);
  // The world answers this one. It is safe to ask early, so lookahead is fine.
  story.BindExternalFunction("farmhand_in_earshot", inEarshot, true);
  return story;
}
function run(story: Story, knot: string, c: Farm) {
  story.ChoosePathString(knot);
  let said = "";
  while (story.canContinue) said += story.Continue() ?? "";
  c.word = story.variablesState.$("word") as Farm["word"];
  return said.replace(/\s+/g, " ").trim();
}

/** Odysseus said his name. True when the farmhand was close enough to hear. */
export function nameSpoken(c: Farm, inEarshot: () => boolean) {
  const story = open(c, inEarshot);
  run(story, "name_spoken", c);
  return story.variablesState.$("heard_now") === true;
}
/** An action ended. Returns what to add to its result, or an empty string. */
export function actionDone(c: Farm) {
  return run(
    open(c, () => false),
    "action_done",
    c,
  );
}
/** The player took the road to town before the reunion. */
export function roadTaken(c: Farm) {
  run(
    open(c, () => false),
    "road_taken",
    c,
  );
}
/** The journal line under "Word in town". */
export function townNote(c: Farm) {
  const story = open(c, () => false);
  return story.EvaluateFunction("town_note", [], true).output.trim();
}

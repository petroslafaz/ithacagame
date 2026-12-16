import assert from "node:assert/strict";
import { Story } from "inkjs";
import { compile } from "./compile.mjs";
import { endings, options, resolve, discoverWell } from "../src/farm.ts";
import { welcomeStart, advance } from "../src/story.ts";
import { outcomes } from "../src/village.ts";
import { endings07 } from "../src/palace.ts";
import { outcomes19 } from "../src/audience.ts";
import { results20 } from "../src/morning.ts";
import { results21, choices21, decide21 } from "../src/contest.ts";

const { json, source } = compile();
const book = new Story(json);
book.onError = (message) => {
  throw Error(message);
};
const get = (k) => book.variablesState.$(k);
const chapter = () => book.currentChoices[0]?.sourcePath.split(".")[0];
const labels = () => book.currentChoices.map((o) => o.text);
const outcomesByChapter = {
  farm_end: ["f_result", endings],
  village_end: ["v_arrival", outcomes],
  palace_end: ["p_fate", endings07],
  night_end: ["a_result", outcomes19],
  dawn_end: ["m_result", results20],
  outcome: ["c_result", results21],
};
const seen = new Set();
const visited = new Set();
let moves = 0;
function read() {
  const lines = book.ContinueMaximally();
  const scene = chapter();
  visited.add(scene);
  assert(!lines.includes("undefined"));
  assert(labels().every((l) => l.length > 0));
  if (outcomesByChapter[scene]) {
    const [k, results] = outcomesByChapter[scene];
    const result = get(k);
    for (const line of results[result])
      assert(lines.includes(line), scene + " " + result + " " + lines);
    seen.add(k + "." + result);
  }
  return lines;
}
function start() {
  book.ResetState();
  read();
}
function go(i) {
  moves++;
  assert(
    i >= 0 && i < labels().length,
    chapter() + " " + i + " " + labels().join(", "),
  );
  book.ChooseChoiceIndex(i);
  return read();
}
function pick(label) {
  const i = labels().findIndex(
    (s) => s === label || s.startsWith(label + " ·"),
  );
  assert.notEqual(
    i,
    -1,
    chapter() + " missing " + label + " in " + labels().join(", "),
  );
  return go(i);
}
function choose(...labels) {
  for (const text of labels) pick(text);
}
// Compare actual options and the consequences of free and paid errands to the 3D simulation.
for (const [arrival, actions] of [
  ["bare", ["farmer:2", "shoreline", "rest"]],
  ["bare", ["farmer:2", "grove", "rest"]],
  ["bare", ["shepherd", "well:2", "hearth", "rest"]],
  ["masked", ["hearth", "farmer", "rest"]],
  ["masked", ["rope", "pen", "grove", "farmer:2", "rest"]],
  ["masked", ["well:2", "hearth", "rest"]],
]) {
  const c = welcomeStart(arrival);
  advance(c);
  start();
  go(1);
  go(arrival === "bare" ? 1 : 0);
  go(0);
  for (const action of actions) {
    const [id, alt] = action.split(":");
    if (id === "well") {
      pick("Follow the stepping stones");
      discoverWell(c);
    }
    const row = options(c).find((o) => o.id === id);
    const prompt = pick(row.name);
    assert(prompt.includes(row.prompt), row.prompt + " " + prompt);
    const actual = pick(alt ? row.no : row.yes);
    const expected = resolve(c, id, !!alt);
    advance(c);
    assert(
      actual.replace(/\s+/g, " ").includes(expected),
      expected + " vs " + actual,
    );
    for (const k of [
      "turn",
      "claim",
      "suspicion",
      "word",
      "tale",
      "weaving",
      "observed",
      "heard",
      "helped",
    ])
      assert.equal(get("f_" + k), c[k], k + " after " + action);
  }
}
// Take both risky and private reveal routes all the way to the farm outcome.
for (const privateMeeting of [false, true]) {
  start();
  go(1);
  go(1);
  go(0);
  if (privateMeeting)
    choose("Follow the stepping stones", "Speak by the well", "Show my scar");
  else choose("Speak to Eumaeus", "Reveal my name");
  choose("Rest at the hut", "Rest until morning");
  for (let i = 0; i < 15 && chapter() !== "farm_end"; i++) go(0);
  assert.equal(chapter(), "farm_end");
  assert.equal(get("f_result"), privateMeeting ? "household" : "rumour");
}
start();
go(1);
go(6);
choose(
  "Visit the last miller",
  "Grind the barley",
  "Lead the heifer",
  "Take the lead",
  "Blue lane",
  "Show him the scar",
  "Take your seat",
  "Join the feast",
  "Keep your silence",
  "Find the seer",
  "Stay in the hall",
);
assert.equal(get("m_result"), "oath");
start();
choose(
  "Begin at Phorcys Bay",
  "Climb now",
  "Climb to the farm",
  "Crouch low",
  "Explore the farm",
  "Leave for town",
  "Take the road to town",
  "Walk past the goatherd",
  "Fill a water jar",
  "Fill the jar",
  "Visit the weaver",
  "Give her the jar",
  "Listen in the square",
  "Send word to my son",
);
assert.equal(get("v_message"), true);
choose(
  "Approach the main gate",
  "Go to the gate",
  "Enter the palace grounds",
  "Look by the stables",
  "Enter the courtyard",
  "Take the ash threshold",
  "Enter the hall",
  "Approach Telemachus",
  "Ask to meet privately",
  "Send a private message",
  "Send word",
);
assert.equal(get("p_fate"), "family");
start();
go(0);
for (let i = 0; i < 130 && labels().length; i++) go(0);
assert(!labels().length, "first-choice route stuck");
// Test every contest decision against the TypeScript rules from varied histories.
function checkContest() {
  const c = {};
  for (const [key, ink] of Object.entries({
    son: "son",
    pledge: "cover",
    friend: "friend",
    seen: "seen",
    people: "people",
    queenTrust: "trust",
    away: "away",
    sign: "sign",
    metHerds: "met",
    herds: "herds",
    queen: "queen",
    asked: "asked",
    heard: "heard",
    turn: "turn",
  })) {
    c[key] = get(ink === "cover" ? "m_cover" : "c_" + ink);
  }
  c.log = [];
  c.ending = null;
  const rows = choices21(c);
  assert.deepEqual(
    labels().slice(0, -1),
    rows.map((r) => r.name),
  );
  const i = random(rows.length);
  const row = rows[i];
  assert(go(i).includes(row.prompt));
  const second = row.second && random(2) === 1;
  const reply = pick(second ? row.no : row.yes);
  const expected = decide21(c, row.id, second);
  for (const [, words] of expected)
    assert(reply.replace(/\s+/g, " ").includes(words), words + " vs " + reply);
  if (c.ending) assert.equal(get("c_result"), c.ending);
}
let seed = 137;
function random(limit) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return Math.floor((seed / 4294967296) * limit);
}
for (let run = 0; run < 320; run++) {
  start();
  if (run < 8) {
    go(1);
    go(run);
  } else go(0);
  for (let i = 0; i < 230 && labels().length; i++) {
    if (chapter() === "contest_floor" && random(5) !== 0) checkContest();
    else go(random(labels().length));
  }
  assert(!labels().length, "stuck at " + chapter());
}
const missing = [];
for (const [key, results] of Object.values(outcomesByChapter)) {
  for (const result in results)
    if (!seen.has(key + "." + result)) missing.push(result);
}
console.log(
  source.split("\n").length - 1,
  "lines,",
  moves,
  "choices,",
  seen.size,
  "outcomes. Missing:",
  missing,
);
assert.deepEqual(missing, []);

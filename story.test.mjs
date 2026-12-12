import assert from "node:assert/strict";
import { account, advance, episode, freshChapter } from "./src/story.ts";
import {
  options,
  resolve,
  endings,
  confidence,
  proof,
  impressions,
} from "./src/farm.ts";

function enterFarm(called = false) {
  const c = freshChapter();
  assert.equal(account(c).length, 0);
  for (const scene of ["shore", "smile", "gifts", "disguise", "beggar"]) {
    assert.equal(c.stage, scene);
    advance(c);
  }
  assert.equal(c.stage, "dogs");
  advance(c);
  assert.equal(c.stage, "dogs");
  advance(c, called);
  advance(c);
  assert.equal(c.stage, "farm");
  assert.equal(c.called, called);
  assert.equal(account(c).length, 1);
  return c;
}
function act(c, id, second = false) {
  const copy = structuredClone(c);
  const reply = resolve(c, id, second);
  assert.ok(reply, id + " should be available");
  advance(c);
  assert.equal(c.log.length, copy.log.length + 1);
  assert.ok(c.turn <= 3);
}
function play(c, learn = false, wait = false) {
  assert.equal(c.stage, "cloak");
  for (const stage of ["cloak", "voyage", "welcome"]) {
    assert.equal(c.stage, stage);
    advance(c);
  }
  assert.equal(c.stage, "message");
  assert.equal(!!episode(c).choices, confidence(c));
  advance(c, !learn);
  if (c.stage === "bond") advance(c);
  assert.equal(c.stage, "visit");
  advance(c, wait);
  if (c.stage === "missed") {
    assert.equal(c.met, false);
    advance(c);
  } else {
    assert.equal(c.stage, "reveal");
    advance(c);
    assert(c.met);
    advance(c);
    advance(c);
  }
  assert.equal(c.stage, "end");
  assert.equal(account(c).length, 4);
  assert.ok(c.result in endings);
  assert.equal(impressions(c).length, 3);
  return c.result;
}
const truth = enterFarm();
act(truth, "farmer", true);
assert.equal(truth.word, "overheard");
const spread = structuredClone(truth);
act(spread, "grove");
assert.equal(spread.word, "spread");
assert.equal(resolve(spread, "shoreline", false), null);
act(spread, "rest");
assert.equal(play(spread), "rumour");
act(truth, "shoreline");
assert.equal(truth.word, "stopped");
act(truth, "rest");
assert.equal(play(truth), "uneasy");
const wary = enterFarm(true);
act(wary, "shoreline");
act(wary, "hearth", true);
act(wary, "farmer", true);
assert.equal(play(structuredClone(wary)), "missed");
assert.equal(play(structuredClone(wary), true), "secret");
const t = enterFarm();
act(t, "rope");
act(t, "pen");
assert.equal(t.turn, 0);
act(t, "grove");
assert.ok(proof(t));
act(t, "farmer", true);
act(t, "hearth");
assert.equal(t.claim, "known");
assert.ok(t.weaving);
assert.equal(play(t, true), "household");
const canonical = enterFarm();
act(canonical, "farmer");
act(canonical, "rest");
assert.equal(play(canonical), "secret");
assert.ok(account(canonical).every((book) => !book.alternate));

const counts = {};
function explore(c) {
  if (c.stage === "cloak") {
    for (const learn of confidence(c) ? [false, true] : [false])
      for (const wait of [false, true]) {
        const result = play(structuredClone(c), learn, wait);
        counts[result] = (counts[result] ?? 0) + 1;
      }
    return;
  }
  assert.ok(c.log.length <= 5);
  const available = options(c);
  assert.ok(available.some((a) => a.id === "rest"));
  for (const o of available) {
    if (!o.second) {
      const copy = structuredClone(c);
      assert.equal(resolve(copy, o.id, true), null);
      assert.deepEqual(c, copy);
    }
    for (const second of o.second ? [false, true] : [false]) {
      if (c.tale && o.id === "farmer" && !second) continue;
      const next = structuredClone(c);
      act(next, o.id, second);
      explore(next);
    }
  }
}
explore(enterFarm());
assert.deepEqual(Object.keys(counts).sort(), Object.keys(endings).sort());
console.log("All five outcomes reachable. Checked terminal branches", counts);

import {
  newVillage,
  atSpring,
  act as visit,
  choices,
  comparison,
  outcomes,
  watched,
} from "./src/village.ts";
function walkToTown(from, protest = false) {
  const town = newVillage(from);
  assert.equal(choices(town).length, 0);
  atSpring(town, protest);
  return town;
}
const honest = walkToTown("secret");
visit(honest, "gate");
assert.equal(honest.arrival, "guest");
assert.equal(comparison(honest).alternate, false);
const run = walkToTown("rumour");
assert(watched(run));
assert.equal(visit(run, "flock"), null);
visit(run, "crowd");
assert(choices(run).some((a) => a.id === "flock"));
const late = structuredClone(run);
visit(late, "baker");
assert.equal(visit(late, "flock"), null);
visit(run, "flock");
assert.equal(run.arrival, "shadow");
const help = walkToTown("rumour");
visit(help, "loom");
assert(!help.help && help.used === 0);
visit(help, "water");
visit(help, "loom");
assert(help.help && !help.water && help.used === 1);
visit(help, "crowd", true);
assert(!watched(help));
visit(help, "gate");
assert.equal(help.arrival, "welcome");
const brother = walkToTown("missed", true);
visit(brother, "crowd", true);
assert(brother.message);
const byDoor = walkToTown("household");
visit(byDoor, "kitchen");
assert.equal(byDoor.arrival, "bread");
const alone = walkToTown("uneasy");
visit(alone, "gate");
assert.equal(alone.arrival, "alone");
const arrivals = new Set();
function exploreTown(town) {
  if (town.arrival) {
    arrivals.add(town.arrival);
    assert.deepEqual(choices(town), []);
    return;
  }
  assert(town.used <= 2);
  const actions = choices(town);
  assert(actions.some((a) => a.id === "gate"));
  for (const a of actions) {
    if (a.id === "loom" && !town.water) continue;
    for (const second of a.second ? [false, true] : [false]) {
      const copy = structuredClone(town);
      assert(visit(copy, a.id, second));
      exploreTown(copy);
    }
  }
}
for (const farm of Object.keys(endings))
  for (const protest of [true, false]) exploreTown(walkToTown(farm, protest));
assert.deepEqual([...arrivals].sort(), Object.keys(outcomes).sort());
console.log("All five farm histories and six village arrivals passed");

import {
  palaceState,
  proceed,
  courtChoices,
  decideCourt,
  guarded,
  account07,
  scene07,
  endings07,
} from "./src/palace.ts";
const reached = new Set();
function palace(from = "secret", entry = ["gate"]) {
  const town = walkToTown(from);
  for (const step of entry) assert(visit(town, step));
  const p = palaceState(town);
  assert.deepEqual(courtChoices(p), []);
  assert.equal(scene07(p).target, "argos");
  proceed(p);
  return p;
}
function tasks(p, ...actions) {
  for (const id of actions) assert(decideCourt(p, id), "Expected " + id);
}
function finish(p, expected, now = false) {
  if (p.stage === "insult") {
    assert.equal(scene07(p).target, "chief");
    proceed(p);
    assert.equal(p.stage, "reply");
    proceed(p, now);
  }
  assert.equal(p.stage, "end");
  assert.equal(p.fate, expected);
  reached.add(p.fate);
  assert.deepEqual(courtChoices(p), []);
  assert(account07(p).journey);
}
const homer = palace();
assert(homer.companion);
assert.equal(decideCourt(homer, "side"), null);
tasks(homer, "door", "guests", "chief");
finish(homer, "dusk");
assert.equal(account07(homer).alternate, false);
const hurried = palace();
tasks(hurried, "door", "chief");
finish(hurried, "now", true);
assert(account07(hurried).alternate);
const serving = palace();
tasks(serving, "jug", "herald");
assert.equal(serving.wine, "gift");
assert.equal(decideCourt(serving, "jug"), null);
tasks(serving, "side", "passage");
finish(serving, "quiet");
const exposed = palace("rumour");
assert(guarded(exposed));
tasks(exposed, "door", "guests", "chief");
finish(exposed, "danger");
const decoy = palace("rumour");
tasks(decoy, "jug", "jars");
assert(!guarded(decoy));
assert.equal(decideCourt(decoy, "side"), null);
tasks(decoy, "door", "guests", "chief");
finish(decoy, "dusk");
const chance = palace("missed");
tasks(chance, "herald", "door");
const afterSong = structuredClone(chance);
tasks(chance, "prince", "passage");
finish(chance, "family");
tasks(afterSong, "singer", "prince");
assert.equal(decideCourt(afterSong, "passage"), null);
assert(!afterSong.meeting);
tasks(afterSong, "chief");
assert(guarded(afterSong));
const withMedon = structuredClone(afterSong);
finish(afterSong, "danger", true);
finish(withMedon, "dusk");
assert(!guarded(withMedon));
const lastVerse = palace("household", ["kitchen"]);
tasks(lastVerse, "side");
assert.equal(decideCourt(lastVerse, "passage"), null);
tasks(lastVerse, "singer", "passage");
finish(lastVerse, "quiet");
const convoy = palace("household", ["kitchen"]);
assert(!convoy.companion);
tasks(convoy, "side", "guests", "chief");
finish(convoy, "dusk");
assert.deepEqual([...reached].sort(), Object.keys(endings07).sort());
console.log("All five palace endings passed, including the Book 17 route");

const failedRequest = palace();
tasks(failedRequest, "herald", "door", "singer", "prince");
assert(!failedRequest.support);
assert.equal(decideCourt(failedRequest, "passage"), null);
const warnedSon = walkToTown("missed", true);
assert(visit(warnedSon, "crowd", true));
assert(warnedSon.message);
assert(visit(warnedSon, "gate"));
const messenger = palaceState(warnedSon);
proceed(messenger);
tasks(messenger, "door", "prince", "passage");
finish(messenger, "family");

import {
  audienceState,
  scene19,
  choices19,
  decide19,
  advance19,
  account19,
  outcomes19,
  watched19,
} from "./src/audience.ts";
function interview19(
  source,
  preparations = [],
  claim = false,
  correct = true,
  tell = false,
  last = false,
) {
  const a = audienceState(source);
  for (const id of preparations) assert(decide19(a, id, false));
  assert(decide19(a, "queen", claim));
  assert.equal(scene19(a).automatic, true);
  advance19(a, correct);
  assert.equal(scene19(a).target, "basin");
  advance19(a, tell);
  assert.equal(a.nurse, true);
  assert.equal(scene19(a).target, "queen");
  advance19(a, last);
  assert.deepEqual(choices19(a), []);
  return a;
}
assert.throws(() => audienceState(palace()));
const atDawn = interview19(homer, ["maid"]);
assert.equal(atDawn.ending, "dawn");
assert(!account19(atDawn).alternate);
assert.equal(interview19(homer, [], true).ending, "exposed");
assert.equal(interview19(homer, ["maid"], true).ending, "pact");
assert.equal(
  interview19(hurried, ["thread"], false, true, false, true).ending,
  "exposed",
);
assert.equal(
  interview19(exposed, ["maid"], false, true, false, true).ending,
  "pact",
);
assert.equal(interview19(serving, [], false, false).ending, "doubt");
assert.equal(interview19(serving, [], false, false, true).ending, "pact");
assert.equal(interview19(serving, [], false, true, true, true).ending, "delay");
assert.equal(interview19(chance, ["maid"], true).ending, "divided");
assert.equal(interview19(chance, ["kinsman", "maid"], true).ending, "pact");
const short = audienceState(hurried);
assert(watched19(short));
assert.equal(decide19(short, "thread", true), null);
assert.equal(short.left, 1);
decide19(short, "thread", false);
assert.equal(short.left, 0);
assert.equal(decide19(short, "maid", false), null);
assert.deepEqual(
  choices19(short).map((o) => o.id),
  ["queen"],
);
const endings19 = new Set();
let paths = 0;
function exploreNight(a) {
  if (a.ending) {
    assert(!a.leak || a.ending === "exposed");
    assert(a.nurse);
    assert.equal(a.stage, "end");
    endings19.add(a.ending);
    paths++;
    return;
  }
  const copy = structuredClone(a);
  assert.deepEqual(choices19(a), choices19(copy));
  if (a.stage === "prepare") {
    assert(a.left >= 0);
    const options = choices19(a);
    assert(options.some((o) => o.id === "queen"));
    for (const o of options)
      for (const second of o.second ? [false, true] : [false]) {
        const b = structuredClone(a);
        assert(decide19(b, o.id, second));
        exploreNight(b);
      }
  } else {
    assert(scene19(a).choices);
    for (const second of [true, false]) {
      const b = structuredClone(a);
      advance19(b, second);
      exploreNight(b);
    }
  }
}
for (const p of [homer, hurried, serving, exposed, chance])
  exploreNight(audienceState(p));
assert.deepEqual([...endings19].sort(), Object.keys(outcomes19).sort());
console.log("All six nightfall endings reached across", paths, "paths");

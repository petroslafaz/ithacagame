import assert from "node:assert/strict";
import { account, advance, episode, freshChapter } from "../../src/story/story.ts";
import {
  options,
  resolve,
  endings,
  confidence,
  proof,
  discoverWell,
  besideWell,
  wellSide,
  impressions,
} from "../../src/story/farm.ts";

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

// Hold the first decision and action cost constant. Change only the place.
assert.equal(besideWell(wellSide), true);
assert.equal(besideWell({ x: 10.5, z: -3.5 }), false);
const privateRun = enterFarm();
assert.equal(resolve(privateRun, "well", true), null);
assert.equal(discoverWell(privateRun), true);
assert.equal(discoverWell(privateRun), false);
assert.equal(privateRun.turn, 0);
const yard = structuredClone(privateRun);
act(yard, "farmer", true);
act(privateRun, "well", true);
assert.equal(yard.turn, privateRun.turn);
assert.equal(yard.claim, privateRun.claim);
assert.equal(yard.word, "overheard");
assert.equal(privateRun.word, "quiet");
for (const run of [yard, privateRun]) {
  act(run, "grove");
  act(run, "rest");
}
assert.equal(play(yard), "rumour");
assert.equal(play(privateRun), "uneasy");
assert.match(account(privateRun)[1].journey, /well/);
const guest = enterFarm();
act(guest, "rope");
act(guest, "pen");
discoverWell(guest);
assert.equal(guest.turn, 0);
assert.equal(guest.observed, false);
act(guest, "well", true);
assert.equal(guest.claim, "known");
assert.equal(guest.turn, 1);
act(guest, "rest");
assert.equal(play(guest), "household");
const counts = {};
function explore(c, results = counts) {
  if (c.stage === "cloak") {
    for (const learn of confidence(c) ? [false, true] : [false])
      for (const wait of [false, true]) {
        const result = play(structuredClone(c), learn, wait);
        results[result] = (results[result] ?? 0) + 1;
      }
    return;
  }
  // The early climb and a later transformation can each add one free entry.
  assert.ok(
    c.log.length <=
      (c.foundWell ? 6 : 5) + (c.rushed ? 2 : 0) + Number(!!c.welcomeAs),
  );
  const available = options(c);
  assert.ok(available.some((a) => a.id === "rest"));
  for (const o of available) {
    if (!o.second) {
      const copy = structuredClone(c);
      assert.equal(resolve(copy, o.id, true), null);
      assert.deepEqual(c, copy);
    }
    for (const second of o.second ? [false, true] : [false]) {
      if (
        (c.tale || c.claim === "doubted") &&
        ["farmer", "well"].includes(o.id) &&
        !second
      )
        continue;
      const next = structuredClone(c);
      act(next, o.id, second);
      explore(next, results);
    }
  }
}
explore(enterFarm());
const allPlaces = enterFarm();
discoverWell(allPlaces);
explore(allPlaces);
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
} from "../../src/story/village.ts";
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
} from "../../src/story/palace.ts";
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
const homerAtKitchen = structuredClone(homer);
tasks(homerAtKitchen, "side");
assert(homerAtKitchen.uninvited && guarded(homerAtKitchen));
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
const decoyAtKitchen = structuredClone(decoy);
tasks(decoyAtKitchen, "side");
assert(decoyAtKitchen.uninvited && guarded(decoyAtKitchen));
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
} from "../../src/story/audience.ts";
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

import {
  morningState,
  choices20,
  crossLane,
  decide20,
  advance20,
  account20,
  results20,
  scene20,
} from "../../src/story/morning.ts";
const mornings = [
  atDawn,
  interview19(serving, [], true, true, false, true),
  interview19(serving, [], true),
  interview19(serving, [], false, false),
  interview19(homer, [], true),
  interview19(chance, ["maid"], true),
].map(morningState);
assert.deepEqual(
  mornings.map((m) => m.from),
  ["dawn", "delay", "pact", "doubt", "exposed", "divided"],
);
assert.equal(mornings[1].left, 4);
assert(mornings[2].grain);
assert(mornings[4].exposed);
assert(!mornings[5].son);
const testDawn = structuredClone(mornings[0]);
assert(decide20(testDawn, "heifer"));
assert.deepEqual(testDawn, mornings[0]);
assert.equal(decide20(testDawn, "heir", true), null);
assert.equal(decide20(testDawn, "mill").length, 2);
assert(decide20(testDawn, "heifer"));
assert.equal(testDawn.stage, "lead");
assert.equal(decide20(testDawn, "banquet"), null);
assert.equal(crossLane(testDawn, 28.4, -111), false);
assert.equal(crossLane(testDawn, 33, -112.2), false);
function settle(lead, x, reveal = true) {
  const m = structuredClone(lead);
  assert(crossLane(m, x, -112.2));
  assert.equal(crossLane(m, 28.4, -112.3), false);
  assert.equal(scene20(m).target, "fold");
  advance20(m, reveal);
  return m;
}
function dine(source, protest = false, walkOut = false) {
  const m = structuredClone(source);
  assert(decide20(m, "banquet"));
  assert(scene20(m).automatic);
  advance20(m, protest);
  assert.equal(scene20(m).target, "seer");
  advance20(m, walkOut);
  assert.equal(m.stage, "end");
  assert.deepEqual(choices20(m), []);
  return m;
}
const blueLane = settle(testDawn, 28.4),
  redLane = settle(testDawn, 38.4);
assert(blueLane.recognised && !blueLane.exposed && !blueLane.plot);
assert(redLane.recognised && redLane.plot && redLane.exposed);
assert.equal(dine(blueLane).ending, "oath");
assert.equal(dine(redLane).ending, "watched");
assert.equal(dine(blueLane, false, true).ending, "witness");
assert.equal(dine(redLane, false, true).ending, "outside");
assert(!choices20(blueLane).some((o) => o.id === "listeners"));
assert(decide20(redLane, "heir"));
assert(!redLane.exposed);
const divided = structuredClone(mornings[5]);
assert.equal(dine(divided).ending, "stranger");
assert(decide20(divided, "listeners"));
assert(decide20(divided, "heir"));
assert(divided.son);
const poem = structuredClone(mornings[0]);
assert(decide20(poem, "drover"));
assert.equal(dine(poem).ending, "omen");
assert(!account20(dine(poem)).alternate);
assert.equal(dine(poem, true).ending, "watched");
const sign20 = structuredClone(mornings[0]);
assert(decide20(sign20, "mill", true));
assert(sign20.prayer && !sign20.grain);
assert(decide20(sign20, "drover"));
assert.equal(dine(sign20, true).ending, "omen");
assert(!account20(dine(sign20)).alternate);
const dawnResults = new Set();
let morningPaths = 0;
function exploreDawn(m) {
  if (m.ending) {
    assert(m.ending in results20);
    assert(m.left >= 0);
    dawnResults.add(m.ending);
    morningPaths++;
    return;
  }
  if (m.stage === "yard") {
    const actions = choices20(m);
    assert(actions.some((o) => o.id === "banquet"));
    if (!m.left) assert.equal(actions.length, 1);
    for (const o of actions) {
      if (o.id === "heifer" && !m.grain) continue;
      for (const second of o.second ? [true, false] : [false]) {
        const b = structuredClone(m);
        assert(decide20(b, o.id, second));
        exploreDawn(b);
      }
    }
  } else if (m.stage === "lead") {
    for (const x of [28.4, 38.4])
      for (const reveal of [true, false]) exploreDawn(settle(m, x, reveal));
  } else {
    assert(scene20(m).choices);
    for (const second of [true, false]) {
      const b = structuredClone(m);
      advance20(b, second);
      exploreDawn(b);
    }
  }
}
mornings.forEach(exploreDawn);
assert.deepEqual([...dawnResults].sort(), Object.keys(results20).sort());
console.log("All seven morning endings reached across", morningPaths, "paths");

import { climbAhead, takeRoad } from "../../src/story/story.ts";
import { passSpring } from "../../src/story/village.ts";
import {
  contestState,
  choices21,
  decide21,
  results21,
  account21,
} from "../../src/story/contest.ts";
const rushed = freshChapter();
climbAhead(rushed);
assert.equal(rushed.stage, "dogs");
assert.equal(rushed.suspicion, 1);
advance(rushed, false);
advance(rushed);
assert(resolve(rushed, "rope"));
assert.equal(rushed.suspicion, 0);
takeRoad(rushed);
assert.equal(rushed.result, "missed");
assert(account(rushed).every((b) => b.alternate));
const rumourRoad = enterFarm();
resolve(rumourRoad, "farmer", true);
takeRoad(rumourRoad);
assert.equal(rumourRoad.word, "spread");
assert(watched(newVillage(rumourRoad.result, rumourRoad.word === "spread")));
const detour = newVillage(rushed.result);
passSpring(detour);
assert(choices(detour).some((o) => o.id === "flock"));
assert.equal(detour.used, 0);
assert(visit(detour, "water"));
assert(visit(detour, "loom"));
assert(visit(detour, "crowd", true));
assert(detour.message);

const trialFrom = (morning) => contestState({ ...freshChapter(), morning });
const normal = trialFrom(dine(poem));
function contestPath(initial, ...steps) {
  const trial = structuredClone(initial);
  for (const move of steps)
    assert(decide21(trial, ...(Array.isArray(move) ? move : [move])).length);
  return trial;
}
const loyal = contestPath(normal, "signal", "herds", "appeal", "dais");
assert.equal(loyal.ending, "secret");
assert(!account21(loyal).alternate);
assert.equal(contestPath(normal, "dais").ending, "lone");
assert.equal(contestPath(normal, ["dais", true]).ending, "denied");
assert.equal(contestPath(normal, "signal", ["dais", true]).ending, "open");
assert.equal(contestPath(normal, "town").ending, "exile");
assert.equal(
  contestPath(trialFrom(dine(blueLane, false, true)), "town").ending,
  "assembly",
);
assert.equal(
  contestPath(trialFrom(dine(mornings[5])), "dais").ending,
  "denied",
);
assert.equal(
  contestPath(trialFrom(dine(poem, true)), "delay", "appeal", "dais").ending,
  "open",
);
const seen21 = new Set();
let paths21 = 0;
function exploreTrial(trial) {
  const actions = choices21(trial);
  if (trial.ending) {
    assert.equal(actions.length, 0);
    seen21.add(trial.ending);
    paths21++;
    return;
  }
  assert(actions.some((a) => a.id === "dais"));
  assert(actions.some((a) => a.id === "town"));
  assert.equal(
    actions.some((a) => a.id === "signal"),
    !trial.turn,
  );
  for (const o of actions)
    for (const second of o.second ? [false, true] : [false]) {
      exploreTrial(contestPath(trial, [o.id, second]));
    }
}
for (const morning of [
  dine(poem),
  dine(poem, true),
  dine(blueLane, false, true),
  dine(mornings[5]),
])
  exploreTrial(trialFrom(morning));
assert.deepEqual([...seen21].sort(), Object.keys(results21).sort());
console.log("All eight contest endings reached across", paths21, "paths");

// The Stranger. Camera gestures never enter the deterministic simulation.
function arrival(route) {
  const c = freshChapter(true);
  if (route === "masked" || route === "hidden") {
    for (let i = 0; i < 3; i++) advance(c);
    assert.equal(c.stage, "disguise");
    if (route === "masked") {
      advance(c);
      advance(c);
    } else climbAhead(c);
  } else climbAhead(c);
  assert.equal(c.stage, "dogs");
  assert.equal(episode(c).choices[0].includes("staff"), route === "masked");
  advance(c, false);
  assert.match(JSON.stringify(episode(c).lines), /bread/);
  advance(c);
  assert.equal(c.stage, "farm");
  if (route === "late") act(c, "shepherd");
  assert.equal(c.turn, 0);
  assert.equal(c.word, "quiet");
  return c;
}
for (const route of ["bare", "hidden", "masked", "late"]) {
  const c = arrival(route);
  const bare = c.guise === "bare";
  assert.equal(bare, ["hidden", "bare"].includes(route));
  const privateVisit = structuredClone(c);
  discoverWell(privateVisit);
  act(privateVisit, "well", true);
  assert.equal(privateVisit.word, "quiet");
  assert.equal(privateVisit.claim, "doubted");
  const yard = structuredClone(c);
  act(yard, "farmer", true);
  assert.equal(yard.word, bare ? "overheard" : "quiet");
  assert.equal(yard.claim, "doubted");
  assert.equal(yard.turn, 1);
  if (bare) {
    act(yard, "shepherd");
    assert.equal(yard.turn, 1);
    const saved = JSON.parse(JSON.stringify(yard));
    assert.equal(saved.word, "overheard");
    act(saved, "shoreline");
    assert.equal(saved.word, "stopped");
    act(yard, "grove");
    assert.equal(yard.word, "spread");
  }
  const patience = structuredClone(c);
  act(patience, "pen");
  act(patience, "farmer", true);
  assert.equal(patience.word, "quiet");
  const repaired = structuredClone(c);
  act(repaired, "rope");
  act(repaired, "pen");
  assert.equal(repaired.turn, 0);
  act(repaired, "farmer", true);
  assert.equal(repaired.word, bare ? "overheard" : "quiet");
  act(c, "rest");
  for (let i = 0; i < 3; i++) advance(c);
  advance(c, false);
  advance(c, false);
  assert.equal(c.stage, "reveal");
  assert.equal(JSON.stringify(episode(c).lines).includes("made me old"), !bare);
  advance(c);
  advance(c);
  assert.equal(JSON.stringify(episode(c).lines).includes("old again"), !bare);
  advance(c);
  assert.equal(c.stage, "end");
  assert.equal(account(c)[0].alternate, route !== "masked");
}
console.log(
  "The Stranger passed four arrivals, two claims, both repairs, interception, reload and reunion",
);

// Search from the three beach choices. The late disguise is a free action
// reachable from either bare arrival, including after a name has leaked.
for (const route of ["bare", "hidden", "masked"]) {
  const trialCounts = {};
  const start = arrival(route);
  explore(start, trialCounts);
  discoverWell(start);
  explore(start, trialCounts);
  assert.deepEqual(
    Object.keys(trialCounts).sort(),
    Object.keys(endings)
      .filter((id) => route !== "masked" || id !== "rumour")
      .sort(),
  );
  console.log("Stranger", route, trialCounts);
}

// v0.13 matched starts supply the approach, keeping the guest's first face.
import { welcomeStart } from "../../src/story/story.ts";
const seated = (guise) => {
  const c = welcomeStart(guise);
  assert.equal(c.stage, "rescue");
  assert.equal(c.guise, guise);
  assert.match(episode(c).lines[0][1], /bread/);
  assert.match(
    episode(c).lines[1][1],
    guise === "masked" ? /set a place/ : /his name/,
  );
  const [, welcome, reflection] = episode(c).lines;
  assert.equal(welcome[0], "Eumaeus");
  assert.equal(welcome[2], undefined);
  assert.equal(reflection[0], "Odysseus");
  assert.equal(reflection[2], "thought");
  assert.match(reflection[1], /^My son Telemachus/);
  assert.doesNotMatch(reflection[1], /errands|east road/);
  assert.match(reflection[3], /three errands.*east road/);
  advance(c);
  assert.match(account(c)[0].journey, /Story so far/);
  assert.equal(c.turn, 0);
  assert.equal(c.claim, "none");
  assert(c.giftsHidden && !c.called && !c.suspicion);
  return c;
};
function dawn(c) {
  act(c, "rest");
  for (let i = 0; i < 3; ++i) advance(c);
  assert.equal(c.stage, "message");
  return episode(c);
}
for (const guise of ["masked", "bare"]) {
  const byFire = seated(guise);
  assert.match(
    options(byFire).find((o) => o.id === "farmer").prompt,
    guise === "bare" ? /olives/ : /fire/,
  );
  assert.equal(byFire.claim, "none");
  act(byFire, "hearth");
  assert.equal(byFire.turn, 1);
  assert.equal(byFire.weaving, guise === "masked");
  assert.equal(byFire.observed, false);
  assert.equal(byFire.helped, false);
  if (guise === "masked") {
    assert.match(dawn(structuredClone(byFire)).choices[0], /loom/);
    act(byFire, "shoreline");
    assert.match(dawn(byFire).choices[0], /loom and ambush/);
    advance(byFire, false);
    assert.match(episode(byFire).lines[0][1], /weaving.*ship/);
  }
  const byWell = seated(guise);
  discoverWell(byWell);
  act(byWell, "well", true);
  assert.equal(byWell.turn, 1);
  assert.equal(byWell.claim, guise === "bare" ? "known" : "doubted");
  assert.equal(byWell.word, "quiet");
  assert(!byWell.observed && !byWell.helped);
  if (guise === "bare") {
    act(byWell, "shepherd");
    assert.match(dawn(byWell).lines[1][1], /trust him/);
    assert.match(episode(byWell).lines[0][1], /stranger/);
  }
  const missed = seated(guise);
  takeRoad(missed);
  assert.equal(missed.result, "missed");
  const beach = freshChapter(true, true);
  for (let i = 0; i < 3; i++) advance(beach);
  if (guise === "bare") climbAhead(beach);
  else {
    advance(beach);
    advance(beach);
  }
  advance(beach, false);
  advance(beach);
  assert.equal(beach.welcomeAs, guise);
  assert.equal(beach.suppliedArrival, false);
  assert(!account(beach)[0].journey.includes("Story so far"));
  const trialCounts = {};
  const start = seated(guise);
  explore(start, trialCounts);
  discoverWell(start);
  explore(start, trialCounts);
  assert.deepEqual(
    Object.keys(trialCounts).sort(),
    Object.keys(endings)
      .filter((id) => guise !== "masked" || id !== "rumour")
      .sort(),
  );
  console.log("Face of a King", guise, trialCounts);
}
const remembered = seated("bare");
act(remembered, "shepherd");
const resumed = JSON.parse(JSON.stringify(remembered));
assert.equal(resumed.turn, 0);
assert.equal(resumed.welcomeAs, "bare");
assert.equal(resumed.guise, "late");
assert.equal(
  options(resumed).find((o) => o.id === "hearth").yes,
  "Ask about Penelope",
);
discoverWell(resumed);
act(resumed, "well", true);
assert.equal(resumed.claim, "known");
assert.equal(resumed.word, "quiet");
const leaked = seated("bare");
act(leaked, "farmer", true);
act(leaked, "shepherd");
const later = JSON.parse(JSON.stringify(leaked));
discoverWell(later);
assert.equal(resolve(later, "well", false), null);
assert.equal(later.turn, 1);
act(later, "well", true);
assert.equal(later.claim, "known");
assert.equal(later.word, "spread");
act(later, "rest");
assert.equal(play(later), "rumour");
assert.match(account(later)[1].journey, /yard.*well/);
console.log(
  "Welcome, later disguise, proof after doubt, persistent rumour and both dawn topics passed",
);

// Each guest can still earn both advantages inside the original three errands.
for (const guise of ["masked", "bare"]) {
  const c = seated(guise);
  discoverWell(c);
  if (guise === "masked") act(c, "hearth");
  else act(c, "well", true);
  act(c, "pen");
  if (guise === "masked") act(c, "well", true);
  else act(c, "hearth");
  assert.equal(c.turn, 3);
  assert.equal(c.claim, "known");
  assert.equal(c.weaving, true);
  assert.equal(c.observed, false);
  assert.equal(play(c, true), "household");
}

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

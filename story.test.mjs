import test from "node:test";
import assert from "node:assert/strict";
import {
  freshChapter,
  goal,
  decide,
  goddess,
  swineherd,
  skiffLines,
} from "./src/story.ts";

test("The farm is accessible before the warning", () => {
  const chapter = freshChapter();
  assert.equal(swineherd(chapter, false, []).decision, undefined);
  assert.equal(goal(chapter, false).id, 5);
  skiffLines(chapter);
  assert.equal(swineherd(chapter, false, []).decision, true);
});
test("Athena, then Argos, can earn the private signal without searching the boat", () => {
  const c = freshChapter();
  goddess(c);
  decide(c, true, true);
  assert.equal(c.orders, false);
  assert.equal(c.signal, "private");
  skiffLines(c);
  assert.equal(c.sent, true);
  assert.equal(goal(c, true).id, -1);
});
test("The orders or Argos can resolve an unsupported claim", () => {
  for (const dog of [true, false]) {
    const c = freshChapter();
    goddess(c);
    decide(c, true, false);
    assert.equal(c.named, true);
    assert.equal(c.signal, null);
    assert.equal(goal(c, false).id, 1);
    if (!dog) skiffLines(c);
    assert.equal(goal(c, dog).id, 0);
    swineherd(c, dog, []);
    assert.equal(c.signal, "private");
    assert.equal(goal(c, dog).id, 1);
  }
});
test("A public warning keeps the name secret, even on a return visit", () => {
  const c = freshChapter();
  goddess(c);
  decide(c, false, true);
  swineherd(c, true, []);
  assert.equal(c.named, false);
  assert.equal(c.sent, false);
  skiffLines(c);
  const final = { ...c };
  goddess(c);
  swineherd(c, false, []);
  skiffLines(c);
  assert.equal(c.signal, "public");
  assert.deepEqual(c, final);
});

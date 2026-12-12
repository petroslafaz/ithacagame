import assert from "node:assert/strict";
import { account, advance, episode, freshChapter } from "./src/story.ts";
for (const called of [false, true])
  for (const early of [false, true]) {
    const state = freshChapter();
    assert.deepEqual(account(state), []);
    const path = [];
    for (let n = 0; n < 30 && state.stage !== "end"; n++) {
      path.push(state.stage);
      const current = episode(state);
      assert(current.lines.length);
      assert.equal(account(state).length, current.book - 13);
      if (current.choices) {
        const copy = { ...state };
        advance(state);
        assert.deepEqual(state, copy);
        advance(state, state.stage === "dogs" ? called : early);
      } else advance(state);
    }
    assert.equal(state.stage, "end");
    assert.deepEqual(path, [
      "shore",
      "smile",
      "gifts",
      "disguise",
      "beggar",
      "dogs",
      "rescue",
      "supper",
      ...(early ? ["claim", "count", "mend"] : ["tale"]),
      "cloak",
      "voyage",
      "welcome",
      "message",
      "visit",
      "reveal",
      "embrace",
      "return",
    ]);
    assert.deepEqual(
      account(state).map((b) => b.alternate),
      [false, called || early, false, early],
    );
    assert.equal(state.called, called);
    assert.equal(state.revealed, early);
    advance(state);
    assert.equal(state.stage, "end");
  }
console.log(
  "Four paths passed, including episode unlocks and alternate histories",
);

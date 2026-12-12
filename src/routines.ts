import { escort } from "./village";
import { Vector3 } from "three";
import { human } from "./actors";
import { dist } from "./navigation";
import { top, height } from "./island";
import type { Stage, Chapter } from "./story";
import { wary, trusted, type Action } from "./farm";

const chores = [
  [7.78, -5.23],
  [9.06, -6.04],
  [6.83, -5.49],
  [4.17, -6.18],
];
function move(
  actor: ReturnType<typeof human>,
  x: number,
  z: number,
  max: number,
  look: Vector3,
) {
  const p = actor.root.position;
  const d = dist(p, { x, z }),
    step = Math.min(max, d);
  const target = d > 0.05 && max ? { x, z } : look;
  actor.root.rotation.y = Math.atan2(target.x - p.x, target.z - p.z);
  if (step) {
    p.x += ((x - p.x) * step) / d;
    p.z += ((z - p.z) * step) / d;
  }
  return step;
}
export function routines() {
  const hand = human("hand"),
    h = hand.root.position;
  const farmer = human("farmer"),
    son = human("son"),
    f = farmer.root.position,
    s = son.root.position;
  let chore = 0,
    wait = 3;
  function reset() {
    h.set(9.26, top, -4.42);
    f.set(7.78, top, -5.23);
    s.set(12, top, -4.55);
    chore = 0;
    wait = 3;
  }
  reset();
  function update(
    t: number,
    dt: number,
    stage: Stage,
    hero: Vector3,
    speaker: string | undefined,
    stay: boolean,
    chapter: Chapter,
    selected?: Action,
  ) {
    if (chapter.palace) {
      for (const a of [farmer, son, hand]) {
        a.root.visible = false;
        a.pose(t, 0, dt);
      }
      return;
    }
    if (chapter.village) {
      const v = chapter.village;
      hand.root.visible = son.root.visible = false;
      hand.pose(t, 0, dt);
      son.pose(t, 0, dt);
      farmer.root.visible = escort(v);
      if (f.x < 15) f.set(18.4, top, -4.35);
      const targetX =
        !v.response && hero.x < 21.6 ? hero.x + 1.33 : hero.x - 1.31;
      const distance = dist(f, hero);
      const pace = distance > 3.2 ? 5.3 : 3.9;
      const moved = move(
        farmer,
        Math.max(16.5, targetX),
        Math.min(1, hero.z + 0.64),
        pace * dt,
        hero,
      );
      farmer.pose(t, moved, dt, false, false);
      return;
    }
    const early = wary(chapter) && !chapter.helpedSon;
    const leaving = chapter.waiting;
    hand.root.visible = stage === "farm" && chapter.turn < 2;
    if (hand.root.visible) {
      const destination =
        chapter.turn === 0
          ? [9.26, -4.42]
          : h.x > 5.2
            ? [5.17, -5.17]
            : h.x > -0.62
              ? [-0.64, 0.64]
              : [-2.64, 0.74];
      const step = move(hand, destination[0], destination[1], dt * 4.5, hero);
      h.y = height(h.x, h.z);
      hand.pose(t, step, dt, false, chapter.word === "overheard" && !step);
    } else hand.pose(t, 0, dt);
    const welcoming = stage === "welcome",
      hug = stage === "embrace";
    son.root.visible = [
      "welcome",
      "message",
      "bond",
      "missed",
      "visit",
      "reveal",
      "embrace",
      "return",
      "end",
    ].includes(stage);
    const sonX = leaving
      ? 18
      : hug
        ? hero.x + ((s.x - hero.x) / Math.max(0.01, dist(s, hero))) * 0.96
        : early && ["message", "visit", "end", "return"].includes(stage)
          ? 9
          : 7.42;
    const sonZ = hug
      ? hero.z + ((s.z - hero.z) / Math.max(0.01, dist(s, hero))) * 0.96
      : -5.02;
    if (leaving && s.x >= 17.95) son.root.visible = false;
    son.pose(
      t,
      son.root.visible
        ? move(son, sonX, sonZ, dt * 3.4, welcoming ? f : hero)
        : 0,
      dt,
      speaker === "Telemachus",
      welcoming,
      hug,
    );
    let [x, z] = chores[chore],
      speed = 1.06;
    if (
      stage === "dogs" ||
      stage === "shore" ||
      stage === "gifts" ||
      stage === "disguise" ||
      stage === "beggar" ||
      stage === "smile"
    ) {
      if (wait > 0) {
        wait -= dt;
        speed = 0;
      } else if (dist(f, { x, z }) < 0.05) {
        chore = (chore + 1) % chores.length;
        wait = 3;
      }
    } else if (stage === "rescue") {
      x = hero.x + 1.83;
      z = hero.z - 0.55;
      speed = 5;
    } else if (stage === "farm") {
      if (selected === "hearth" || trusted(chapter)) {
        x = 5.06;
        z = -6.25;
        speed = 2.75;
      } else if (chapter.suspicion > 0) {
        x = 7.1;
        z = -4.65;
        speed = 2.2;
      } else {
        if (wait > 0) {
          wait -= dt;
          speed = 0;
        } else if (dist(f, { x, z }) < 0.05) {
          chore = (chore + 1) % chores.length;
          wait = 2;
        }
      }
      if (stay || dist(f, hero) < 1.26) speed = 0;
    } else if (stage === "cloak" || stage === "voyage") {
      x = 4.92;
      z = -6.33;
      speed = 3;
    } else if (
      ["visit", "bond", "missed", "reveal", "embrace"].includes(stage)
    ) {
      x = 18;
      z = -4.8;
      speed = 4.6;
    } else {
      x = stage === "end" && chapter.result === "household" ? 5.12 : 6.22;
      z = stage === "end" && chapter.result === "household" ? -6.21 : -5.73;
      speed = stage === "return" ? 6 : 3.25;
    }
    const moved = move(
      farmer,
      x,
      z,
      speed * dt,
      welcoming || stage === "message" ? s : hero,
    );
    farmer.root.visible = f.x < 17.95;
    farmer.pose(
      t,
      moved,
      dt,
      speaker === "Eumaeus",
      stage === "rescue" ||
        welcoming ||
        (stage === "farm" && trusted(chapter) && dist(hero, f) > 2.55),
    );
  }
  return { reset, update, farmer: f, son: s };
}

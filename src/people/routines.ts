import { escort } from "../story/village";
import { Vector3 } from "three";
import { loaf } from "../world/props";
import { human } from "./actors";
import { dist, type navigator } from "../world/navigation";
import { top, height } from "../world/island";
import type { Stage, Chapter } from "../story/story";
import {
  wellGuest,
  wary,
  trusted,
  listening as inEarshot,
  type Action,
} from "../story/farm";

const chores = [
  [7.78, -5.23],
  [10.86, -5.93],
  [6.83, -5.49],
  [5.08, -6.39],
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
export const strawHat = new Vector3(10.37, top, -3.52);
const gate = new Vector3(7.78, top, -5.23);
const trough = new Vector3(11.9, top, -6.75);
export function routines(route: ReturnType<typeof navigator>) {
  const watcher = human("antinous");
  const w = watcher.root.position;
  const hostAtFire = new Vector3(7.31, top, -5.94);
  const meeting = gate.clone();
  let atWell = false;
  let arrived: number | undefined;
  let path: ReturnType<typeof route> = [];

  const hand = human("hand"),
    h = hand.root.position;
  const farmer = human("farmer"),
    son = human("son"),
    f = farmer.root.position,
    s = son.root.position;
  const bread = loaf(farmer.right);
  bread.position.set(0.13, -0.5, 0.33);
  let chore = 0,
    wait = 3;
  function reset() {
    arrived = undefined;
    h.copy(strawHat);
    w.set(16.8, top, -6);
    atWell = false;
    path = [];
    meeting.copy(gate);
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
    secondLook = false,
    breadLine = -1,
    recognition = false,
  ) {
    bread.visible = breadLine >= 0 && breadLine < 2;
    // A crimson cloak on the far road closes in only if word got out.
    watcher.root.visible =
      !chapter.village && (stage === "farm" || stage === "cloak");
    const heard = chapter.word === "spread";
    const advance = watcher.root.visible
      ? move(
          watcher,
          heard ? 11.9 : 16.13,
          heard ? -4.02 : -5.87,
          dt * 3.2,
          hero,
        )
      : 0;
    watcher.pose(t, advance, dt);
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
      const destination = inEarshot(chapter)
        ? [strawHat.x, strawHat.z]
        : h.x > 5.2
          ? [5.17, -5.17]
          : h.x > -0.62
            ? [-0.64, 0.64]
            : [-2.64, 0.74];
      const listening =
        !chapter.guise && (selected === "farmer" || dist(h, hero) < 4.9);
      const step = move(
        hand,
        destination[0],
        destination[1],
        dt * 4.5,
        listening ? hero : trough,
      );
      h.y = height(h.x, h.z);
      hand.pose(t, step, dt, false, chapter.word === "overheard" && !step);
      if (listening && chapter.turn === 0) hand.root.rotation.x = 0.16;
      else hand.root.rotation.x = 0;
      if (chapter.guise === "bare" && inEarshot(chapter)) {
        // Both variants share the same position, chores, hearing and clock.
        // Let the phone camera settle after the dogs leave the foreground.
        arrived ??= t;
        const elapsed = t - arrived;
        const glance = (begin: number, end: number) => {
          const x = Math.max(
            0,
            Math.min(1, (elapsed - begin) / 0.32, (end - elapsed) / 0.36),
          );
          return x * x * (3 - 2 * x);
        };
        const attention = secondLook
          ? glance(0.56, 1.7) + glance(1.88, 4.25)
          : 0;
        const working = 1 - attention;
        const yaw =
          Math.atan2(hero.x - h.x, hero.z - h.z) - hand.root.rotation.y;
        hand.root.rotation.y +=
          attention * Math.atan2(Math.sin(yaw), Math.cos(yaw));
        hand.root.rotation.x =
          working * (0.24 + 0.09 * Math.sin(t * 4)) - attention * 0.09;
        hand.head.rotation.x = 0.18 * working - 0.14 * attention;
        hand.arm.rotation.x =
          working * (-0.82 + 0.43 * Math.sin(t * 4)) - attention * 1.85;
        hand.arm.rotation.z = -0.58 * attention;
      }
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
      x = hero.x + (chapter.welcomeAs ? 2.08 : 1.83);
      z = hero.z - 0.55;
      speed = 5;
    } else if (stage === "farm") {
      const byFire =
        selected === "rest" || (chapter.welcomeAs && selected === "hearth");
      if (byFire) {
        x = hostAtFire.x;
        z = hostAtFire.z;
        speed = 3.5;
      } else if (selected === "hearth" || trusted(chapter)) {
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
      if (stay || (dist(f, hero) < 1.26 && !byFire)) speed = 0;
    } else if (stage === "cloak" || stage === "voyage") {
      x = hostAtFire.x;
      z = hostAtFire.z;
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
    // Use the same walkable route as the player, including on cancellation.
    const visit = selected === "well" || (atWell && !!speaker && !selected);
    if (visit !== atWell) {
      atWell = visit;
      path = route(f, visit ? wellGuest : gate);
    }
    while (path.length && dist(f, path[0]) < 0.045) path.shift();
    if (path.length) {
      ({ x, z } = path[0]);
      speed = 4.62;
    } else if (atWell) {
      x =
        wellGuest.x -
        (recognition ? 0.56 : 0) +
        (chapter.privateClaim && chapter.claim === "doubted" ? 0.54 : 0);
      z = wellGuest.z;
      speed = 1.75;
    }
    const feeding =
      stage === "farm" &&
      !selected &&
      !speaker &&
      !atWell &&
      !path.length &&
      !trusted(chapter) &&
      chapter.suspicion === 0 &&
      dist(f, trough) < 1.5;
    const moved = move(
      farmer,
      x,
      z,
      speed * dt,
      welcoming || stage === "message" ? s : feeding ? trough : hero,
    );
    meeting.copy(atWell || path.length ? gate : f);
    farmer.root.visible = f.x < 17.95;
    farmer.pose(
      t,
      moved,
      dt,
      speaker === "Eumaeus",
      (stage === "rescue" && breadLine < 0) ||
        welcoming ||
        (stage === "farm" &&
          trusted(chapter) &&
          !moved &&
          dist(hero, f) > 2.55),
      false,
      recognition,
    );
    if (bread.visible) {
      const pause = breadLine === 1 && chapter.welcomeAs === "bare";
      const serving = breadLine === 0;
      const tilt = pause ? 1.38 : serving ? 1.1 : 0.54 + 0.13 * Math.sin(3 * t);
      farmer.right.rotation.x = -tilt;
      farmer.right.rotation.z = serving ? -0.35 : 0.1;
      bread.rotation.x = tilt;
      farmer.head.rotation.x = pause ? -0.09 : serving ? 0.08 : 0.47;
      farmer.head.rotation.y = pause ? 0 : serving ? 0.15 : 0.55;
    }
    if (feeding && !moved) {
      farmer.arm.rotation.x = -1.04 + 0.32 * Math.sin(4 * t);
      farmer.head.rotation.x = 0.42;
    }
  }
  return { reset, update, farmer: f, meeting, hostAtFire, son: s, hand: h };
}

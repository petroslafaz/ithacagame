import { Vector3 } from "three";
import { human } from "./actors";
import { dist } from "./navigation";
import { top } from "./island";
import type { Stage } from "./story";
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
  const farmer = human("farmer"),
    son = human("son"),
    f = farmer.root.position,
    s = son.root.position;
  let chore = 0,
    wait = 3;
  function reset() {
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
    early: boolean,
  ) {
    const welcoming = stage === "welcome",
      hug = stage === "embrace";
    son.root.visible = [
      "welcome",
      "message",
      "visit",
      "reveal",
      "embrace",
      "return",
      "end",
    ].includes(stage);
    const sonX = hug
      ? hero.x + ((s.x - hero.x) / Math.max(0.01, dist(s, hero))) * 0.96
      : early && stage === "message"
        ? 9
        : 7.42;
    const sonZ = hug
      ? hero.z + ((s.z - hero.z) / Math.max(0.01, dist(s, hero))) * 0.96
      : -5.02;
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
    } else if (["supper", "claim", "tale", "count", "mend"].includes(stage)) {
      x = 8;
      z = -5.68;
      if (stay || dist(f, hero) < 1.38) speed = 0;
    } else if (stage === "cloak" || stage === "voyage") {
      x = 4.92;
      z = -6.33;
      speed = 3;
    } else if (["visit", "reveal", "embrace"].includes(stage)) {
      x = 18;
      z = -4.8;
      speed = 4.6;
    } else {
      x = 6.22;
      z = -5.73;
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
      stage === "rescue" || welcoming,
    );
  }
  return { reset, update, farmer: f, son: s };
}

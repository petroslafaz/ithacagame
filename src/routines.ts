import * as T from "three";
import { dist } from "./navigation";
import { top, height } from "./island";
import { human } from "./actors";

type Stop = [x: number, z: number, look: number, seconds: number];
const chores: Stop[] = [
  [7.78, -5.23, -0.42, 4],
  [9.06, -6.04, 2.29, 3],
  [6.83, -5.49, -1.32, 1],
  [4.17, -6.18, -2.89, 3],
];
const patrol: Stop[] = [
  [16.2, -9.85, -1.13, 3],
  [15.62, -5.27, -0.9, 1],
  [11.48, -4.65, -1.62, 4],
  [15.62, -5.27, 3, 2],
];
const watch: Stop[] = [
  [10, -4.83, -1, 0],
  [6.18, -4.55, -1, 0],
  [4.45, -4.45, -0.78, 0],
  [0.7, -0.7, -0.92, 1000],
];
function routine(
  actor: ReturnType<typeof human>,
  stops: Stop[],
  speed: number,
) {
  let next = 1,
    rest = 0,
    look = 0;
  const p = actor.root.position;
  function reset() {
    p.set(stops[0][0], top, stops[0][1]);
    next = 1;
    rest = stops[0][3];
    actor.root.rotation.y = look = stops[0][2];
  }
  reset();
  return {
    reset,
    change: (route: Stop[]) => {
      stops = route;
      next = 0;
      rest = 0;
    },
    move(dt: number, face?: T.Vector3, pace = 1) {
      let moved = 0;
      if (face) look = Math.atan2(face.x - p.x, face.z - p.z);
      else if (rest > 0) rest -= dt;
      else {
        const [x, z, angle, pause] = stops[next];
        const d = dist(p, { x, z });
        moved = Math.min(speed * pace * dt, d);
        look = Math.atan2(x - p.x, z - p.z);
        p.x += Math.sin(look) * moved;
        p.z += Math.cos(look) * moved;
        p.y = height(p.x, p.z);
        if (d - moved < 0.001) {
          look = angle;
          rest = pause;
          next = (next + 1) % stops.length;
        }
      }
      const a = look - actor.root.rotation.y;
      actor.root.rotation.y +=
        Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-8 * dt));
      return moved;
    },
  };
}
export function routines(farmer: ReturnType<typeof human>) {
  const worker = routine(farmer, chores, 1.07);
  const spy = human(false, true);
  const scout = routine(spy, patrol, 1.39);
  let watching = false;
  return {
    reset() {
      worker.reset();
      scout.change(patrol);
      scout.reset();
      watching = false;
    },
    update(
      t: number,
      dt: number,
      hero: T.Vector3,
      talking: boolean,
      met: boolean,
      approaching: boolean,
      publicSignal: boolean,
    ) {
      if (publicSignal !== watching) {
        watching = publicSignal;
        scout.change(watching ? watch : patrol);
      }
      const d = dist(hero, farmer.root.position);
      const moved = worker.move(
        dt,
        approaching || talking || d < 2.51 ? hero : undefined,
      );
      farmer.pose(t, moved, dt, talking, !met && d > 2.51 && d < 5.4);
      spy.pose(t, scout.move(dt, undefined, watching ? 2.1 : 1), dt);
    },
  };
}

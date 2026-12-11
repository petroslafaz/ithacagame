import {
  group,
  ball,
  stick,
  cyl,
  bake,
  shade,
  scene,
  sin,
  cos,
  clamp,
  PI,
} from "./art";
import { height } from "./island";
import { dist, pass, type navigator } from "./navigation";
import { Vector3 } from "three";

// An old hunting hound. His muzzle and eyebrows have gone white.
export function argos(route: ReturnType<typeof navigator>) {
  const root = group(scene),
    trunk = group(root),
    head = group(trunk, 0, 0.92, 0.47),
    tail = group(trunk, 0, 0.64, -0.46);
  const chest = group(trunk),
    skull = group(head),
    legs: (typeof root)[] = [],
    ears: (typeof root)[] = [];
  const cream = "#fff0c6",
    chestnut = "#b45021",
    dark = "#54291f";
  ball(chest, chestnut, 0, 0.61, -0.02, 0.296, 0.336, 0.633);
  ball(chest, dark, 0, 0.735, -0.143, 0.288, 0.234, 0.49);
  ball(chest, cream, 0, 0.586, 0.312, 0.268, 0.333, 0.29);
  stick(chest, cream, [0, 0.59, 0.31], [0, 0.99, 0.46], 0.239, 0.216);
  cyl(chest, "#206466", 0, 0.848, 0.404, 0.253, 0.262, 0.103, 12).rotation.x =
    0.27;
  ball(chest, "#f5bd50", 0, 0.77, 0.666, 0.077, 0.086, 0.032);
  ball(skull, chestnut, 0, 0.15, 0.049, 0.345, 0.335, 0.328);
  ball(skull, cream, 0, 0.175, 0.287, 0.093, 0.225, 0.12);
  ball(skull, cream, 0, 0.026, 0.323, 0.209, 0.139, 0.205);
  ball(skull, "#251c24", 0, 0.081, 0.496, 0.11, 0.068, 0.063);
  ball(skull, "#451d24", 0, -0.051, 0.322, 0.159, 0.077, 0.168);
  ball(skull, "#f77e70", 0, -0.119, 0.42, 0.068, 0.083, 0.053);
  for (const s of [-1, 1]) {
    ball(skull, "#201921", s * 0.159, 0.181, 0.318, 0.039, 0.049, 0.036);
    ball(skull, "#fffddd", s * 0.157, 0.198, 0.35, 0.013);
    ball(skull, cream, s * 0.166, 0.264, 0.274, 0.074, 0.038, 0.028);
    const ear = group(head, s * 0.279, 0.358, 0.055);
    ball(ear, dark, s * 0.057, -0.167, -0.052, 0.113, 0.246, 0.144).rotation.z =
      s * 0.3;
    bake(ear, undefined, false);
    ears.push(ear);
    for (const end of [-1, 1]) {
      const leg = group(root, s * 0.155, 0.6, end * 0.323);
      stick(leg, chestnut, [0, 0, 0], [0, -0.37, 0], 0.11, 0.07);
      stick(leg, cream, [0, -0.34, 0], [0, -0.526, 0], 0.071, 0.064);
      ball(leg, cream, 0, -0.531, 0.046, 0.089, 0.082, 0.127);
      bake(leg, undefined, false);
      legs.push(leg);
    }
  }
  stick(tail, chestnut, [0, 0, 0], [0, 0.103, -0.316], 0.087, 0.07);
  stick(tail, chestnut, [0, 0.103, -0.316], [0, 0.348, -0.46], 0.072, 0.06);
  stick(tail, cream, [0, 0.348, -0.46], [0, 0.532, -0.452], 0.074, 0.029);
  for (const part of [tail, skull, chest]) bake(part, undefined, false);
  const shadow = shade(0, 0, 0, 0.54, 0.73, 0.51);
  const spot = root.position;
  let stride = 0,
    gait = 0,
    active = false,
    nextSearch = 0;
  let queue: { x: number; z: number }[] = [];
  function reset() {
    active = false;
    nextSearch = 0;
    stride = gait = 0;
    queue = [];
    spot.set(1.68, 0, 3.93);
    root.rotation.y = -1.12;
  }
  reset();
  function update(t: number, dt: number, hero: Vector3, called: boolean) {
    const gap = dist(spot, hero);
    let moved = 0;
    if (active && !called && gap > 1.53) {
      if (pass(spot, hero)) queue = [{ x: hero.x, z: hero.z }];
      else if (t > nextSearch || !queue.length) {
        queue = route(spot, hero);
        nextSearch = t + 0.36;
      }
      const p = queue[0];
      if (p) {
        const step = dist(spot, p);
        moved = Math.min(step, gap - 1.48, dt * clamp(gap * 2.1, 2, 5.1));
        const a = Math.atan2(p.x - spot.x, p.z - spot.z);
        spot.x += sin(a) * moved;
        spot.z += cos(a) * moved;
        spot.y = height(spot.x, spot.z);
        if (step - moved < 0.01) queue.shift();
      }
    }
    const look = active && moved && queue.length ? queue[0] : hero;
    const yaw = Math.atan2(look.x - spot.x, look.z - spot.z) - root.rotation.y;
    if (active || gap < 3)
      root.rotation.y +=
        Math.atan2(sin(yaw), cos(yaw)) * (1 - Math.exp(-dt * 9));
    stride += moved * 5.1;
    gait += (Number(moved > 0) - gait) * (1 - Math.exp(-dt * 13));
    for (let i = 0; i < 4; i++) {
      const phase = stride + (i == 0 || i == 3 ? 0 : PI);
      legs[i].rotation.x = sin(phase) * 0.59 * gait;
      legs[i].position.y = 0.6 + 0.079 * Math.max(0, cos(phase)) * gait;
    }
    trunk.position.y =
      0.012 * sin(3 * t) + 0.046 * gait * Math.abs(sin(stride));
    head.rotation.x = active
      ? -0.22 + 0.1 * sin(3 * t)
      : 0.24 + 0.42 * cos(1.66 * t);
    head.rotation.y = 0.14 * sin(2.5 * t);
    head.rotation.z = called ? 0.29 * sin(3.2 * t) : 0.03;
    ears.forEach(
      (ear, i) =>
        (ear.rotation.z =
          (i ? 1 : -1) *
          ((called ? 0.75 : 0.14) + 0.24 * gait * sin(stride * 2))),
    );
    tail.rotation.x = active ? 0.12 : -0.76;
    tail.rotation.y = (active ? 0.85 : 0.18) * sin((active ? 12 : 3) * t);
    shadow.position.copy(spot);
    shadow.position.y += 0.035;
    shadow.rotation.order = "YXZ";
    shadow.rotation.y = root.rotation.y;
  }
  return {
    spot,
    reset,
    update,
    call: () => (active = true),
    get following() {
      return active;
    },
  };
}

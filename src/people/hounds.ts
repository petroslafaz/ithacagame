import { group, ball, stick, bake, shade, scene, sin, cos } from "../world/art";
import { top } from "../world/island";
import { dist } from "../world/navigation";
import type { Vector3 } from "three";
import type { Stage } from "../story/story";
const kennels = [
  [9.97, -5.5],
  [6.42, -3.07],
  [8.6, -6.16],
  [10.93, -4.72],
];
function dog(i: number) {
  const root = group(scene),
    trunk = group(root),
    head = group(trunk, 0, 0.92, 0.47),
    tail = group(trunk, 0, 0.64, -0.46);
  const chest = group(trunk),
    skull = group(head),
    legs: (typeof root)[] = [],
    ears: (typeof root)[] = [];
  const cream = "#fff0c6",
    chestnut = ["#ce7735", "#543637", "#af5c2a", "#d59962"][i],
    dark = ["#823f20", "#322531", "#54291f", "#aa582c"][i];
  ball(chest, chestnut, 0, 0.61, -0.02, 0.296, 0.336, 0.633);
  ball(chest, dark, 0, 0.735, -0.143, 0.288, 0.234, 0.49);
  ball(chest, cream, 0, 0.586, 0.312, 0.268, 0.333, 0.29);
  stick(chest, cream, [0, 0.59, 0.31], [0, 0.99, 0.46], 0.239, 0.216);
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
  root.scale.setScalar(0.68 + i * 0.035);
  const [homeX, homeZ] = kennels[i];
  function reset() {
    spot.set(homeX, top, homeZ);
  }
  reset();
  function update(
    t: number,
    dt: number,
    stage: Stage,
    rush: boolean,
    hero: Vector3,
    son: Vector3,
  ) {
    const welcome = stage === "welcome",
      fear = stage === "visit",
      angle = -1.25 + i * 0.76;
    let x = homeX,
      z = homeZ;
    if (rush) {
      x = hero.x + 1.63 * cos(angle);
      z = hero.z + 1.58 * sin(angle);
    } else if (welcome) {
      x = son.x + 1.49 * cos(i * 1.5 + 0.25);
      z = son.z + 1.37 * sin(i * 1.5 + 0.25);
    } else if (fear) {
      x = 6 + i * 1.14;
      z = -6.35 + (i % 2) * 0.27;
    }
    const distance = dist(spot, { x, z });
    const speed = Math.min(
      1,
      (dt * (rush ? 7 : 4.85)) / Math.max(distance, 0.001),
    );
    const look =
      distance > 0.25
        ? { x, z }
        : welcome
          ? son
          : rush
            ? hero
            : fear
              ? { x: 3.86, z: -5.44 }
              : { x: 5, z: -4 };
    root.rotation.y = Math.atan2(look.x - spot.x, look.z - spot.z);
    spot.x += (x - spot.x) * speed;
    spot.z += (z - spot.z) * speed;
    const moving = distance > 0.05,
      stride = moving ? sin(19 * t + i) : 0;
    trunk.position.y = fear
      ? -0.24
      : 0.095 * Math.abs(stride) + 0.014 * sin(4 * t + i);
    head.rotation.x = fear
      ? 0.53
      : rush
        ? -0.18 + 0.16 * sin(11 * t + i)
        : 0.09 * sin(2 * t + i);
    head.rotation.z = welcome ? 0.19 * sin(6 * t + i) : 0;
    tail.rotation.y = sin(t * (welcome ? 19 : 4) + i) * (welcome ? 1.2 : 0.29);
    tail.rotation.x = fear ? -1 : 0;
    ears.forEach((ear) => (ear.rotation.x = stride * 0.41));
    legs.forEach(
      (leg, j) =>
        (leg.rotation.x = fear
          ? 1
          : stride * (j === 0 || j === 3 ? 0.78 : -0.78)),
    );
    shadow.position.copy(spot);
    shadow.position.y += 0.03;
  }
  return { reset, update };
}
export const hounds = () => kennels.map((_, i) => dog(i));

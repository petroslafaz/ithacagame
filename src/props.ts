import * as T from "three";
import { group, scene, cyl, ball, stick, box, bake, cos, sin } from "./art";
import { top } from "./island";
import type { Chapter } from "./story";
export function farmProps() {
  const meal = group(scene, 12.18, top + 0.04, 3.97);
  box(meal, "#268b8c", 0, 0.024, 0, 1.94, 0.043, 1.06);
  for (const i of [-1, 1]) {
    for (const x of [0.78, 0.86])
      box(meal, "#ffe5ab", i * x, 0.049, 0, 0.046, 0.018, 1.06);
    cyl(meal, "#c6602c", 0.57 * i, 0.16, -0.16, 0.14, 0.085, 0.24);
    cyl(meal, "#7c2d22", 0.57 * i, 0.284, -0.16, 0.112, 0.112, 0.016);
  }
  cyl(meal, "#984828", 0, 0.09, 0, 0.41, 0.32, 0.09);
  ball(meal, "#ffa93a", 0, 0.19, 0, 0.36, 0.134, 0.23);
  for (const i of [-1, 0, 1])
    box(meal, "#ffe28a", i * 0.153, 0.312, 0, 0.041, 0.024, 0.194, -0.33);
  bake(meal, undefined, false);
  const coil = group(scene, 1.68, 0.08, 3.93);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI) / 7,
        b = ((i + 1) * Math.PI) / 7,
        r = 0.24 + j * 0.078;
      stick(
        coil,
        j === 1 ? "#a3541e" : "#e3a842",
        [r * cos(a), 0.03 * j, r * sin(a)],
        [r * cos(b), 0.03 * j, r * sin(b)],
        0.052,
      );
    }
  bake(coil, undefined, false);
  const latch = group(scene, 11.95, top, -6.55);
  for (let j = -1; j <= 1; j++)
    box(latch, "#ffba54", j * 0.082, 0.82, 0, 0.06, 0.44, 0.25);
  bake(latch, undefined, false);
  const fire = group(scene, 6.17, top, -6.94);
  for (let i = 0; i < 9; i++)
    ball(
      fire,
      "#ae7658",
      0.46 * cos(i * 0.7),
      0.095,
      0.46 * sin(i * 0.7),
      0.18,
      0.14,
      0.16,
    );
  bake(fire, undefined, false);
  const flames = group(fire);
  for (let i = 0; i < 5; i++)
    ball(
      flames,
      i % 2 ? "#ffdb57" : "#ff6d23",
      0.18 * cos(i * 2),
      0.26,
      0.18 * sin(i * 2),
      0.15,
      0.19 + i * 0.046,
      0.15,
    );
  bake(flames, undefined, false);
  const glow = new T.PointLight("#ff952f", 1.7, 3);
  fire.add(glow);
  glow.position.y = 0.62;
  return {
    update(t: number, c: Chapter) {
      meal.visible = c.privateClaim && c.claim === "known";
      coil.visible = c.stage === "farm" && !c.rope && !c.helped;
      latch.visible = c.helped;
      flames.scale.y = 0.85 + 0.13 * sin(t * 8) + 0.14 * sin(19 * t);
      glow.intensity = flames.scale.y * 1.72;
    },
  };
}

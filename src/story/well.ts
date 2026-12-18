import {
  land,
  group,
  box,
  cyl,
  ball,
  stick,
  shade,
  sin,
  cos,
  tau,
} from "../world/art";
import { top, solid, rocks } from "../world/island";
import { pot } from "../world/scenery";

// A little rock-cut terrace below the yard. The turn around the wall
// screens the clearing from the farmhand at the pen.
export function wellTerrace() {
  const court = group(land, 0, top, 0);
  for (let j = 0; j < 12; j++) {
    const u = j / 11,
      x = 9.65 + 1.7 * u - 0.42 * sin(u * 3.14);
    for (const i of [-1, 1])
      box(
        court,
        rocks[(j + i + 3) % 6],
        x + i * 0.33 + 0.12 * sin(j * 2),
        0.021,
        -3.51 + u * 6.17 + 0.064 * i,
        0.59 + 0.08 * sin(j),
        0.065,
        0.47,
        -0.18 + 0.16 * sin(j * 3),
      );
  }
  for (let i = 0; i < 9; i++)
    cyl(
      court,
      i % 2 ? "#f1cc86" : "#ecc078",
      12 + 0.57 * cos(i * 2.4),
      0.016,
      2.9 + 0.61 * sin(i * 2.4),
      1.52,
      1.52,
      0.026,
      8,
    );
  // A dry stone wall with a trailing vine, capped with warm limestone.
  for (let j = 0; j < 7; j++) {
    const x = 11.74 + j * 0.72,
      z = 0.54 + 0.072 * (j - 3) ** 2;
    solid(x, z, 0.38);
    for (let i = 0; i < 4; i++)
      box(
        court,
        rocks[(j * 3 + i) % 6],
        x + (i % 2) * 0.085,
        0.19 + i * 0.37,
        z,
        0.72,
        0.368,
        0.6,
        0.067 * sin(i + j),
      );
    box(court, "#ffebbd", x, 1.5, z, 0.745, 0.12, 0.7);
    if (j === 3 || j === 4) continue;
    for (let k = 0; k < 10; k++) {
      const a = j * 2 + k * 2.4,
        dx = x + 0.36 * sin(a),
        dy = 1.55 + 0.14 * cos(a) - 0.52 * (k / 10) ** 3;
      ball(
        court,
        k % 2 ? "#839332" : "#577029",
        dx,
        dy,
        z + 0.27 + 0.19 * sin(k),
        0.208,
        0.19,
        0.218,
        a,
        true,
      );
      if (k % 3 === 0)
        ball(
          court,
          k % 2 ? "#eb6083" : "#e43465",
          dx,
          dy + 0.06,
          z + 0.54,
          0.114,
          0.112,
          0.11,
          a,
          true,
        );
    }
  }
  const x = 13.95,
    z = 1.61;
  solid(x, z, 0.91);
  shade(x, top, z, 1.53, 1);
  const w = group(court, x, 0, z, -0.32);
  cyl(w, "#187884", 0, 0.78, 0, 0.77, 0.77, 0.05, 12);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const a = ((i + j * 0.5) * tau) / 12;
      box(
        w,
        rocks[(i + 3 * j) % 6],
        0.84 * sin(a),
        0.17 + j * 0.34,
        0.84 * cos(a),
        0.445,
        0.327,
        j === 2 ? 0.38 : 0.31,
        a,
      );
    }
  for (const i of [-1, 1]) {
    cyl(w, "#955022", i * 0.86, 1.54, 0, 0.091, 0.13, 2.31, 7);
    cyl(w, "#663820", i * 0.86, 2.49, 0, 0.13, 0.13, 0.145, 8);
  }
  stick(w, "#733c1e", [-1.12, 2.34, 0], [1.17, 2.34, 0], 0.15);
  for (let i = -4; i <= 4; i++)
    stick(
      w,
      "#e9ad52",
      [i * 0.068, 2.34, 0],
      [i * 0.068 + 0.057, 2.34, 0],
      0.19,
    );
  stick(w, "#8c5329", [1.16, 2.34, 0], [1.16, 2.02, 0.26], 0.067);
  stick(w, "#bb793e", [1.16, 2.02, 0.26], [1.44, 2.02, 0.26], 0.07);
  stick(w, "#e7a54c", [0, 2.34, 0.13], [0, 1.47, 0.13], 0.031);
  cyl(w, "#a55a2b", 0, 1.28, 0.13, 0.25, 0.185, 0.4);
  for (const j of [1.16, 1.44])
    cyl(
      w,
      "#5a3632",
      0,
      j,
      0.13,
      j === 1.16 ? 0.225 : 0.255,
      j === 1.16 ? 0.225 : 0.255,
      0.053,
    );
  pot(court, 15.16, 0, 2.37, 1.08);
  pot(court, 14.92, 0, 2.84, 0.67);
  for (let i = 0; i < 13; i++) {
    const a = 2.4 * i;
    const fx = 10.12 + 0.36 * sin(a),
      fz = 3.38 + 0.45 * cos(a);
    ball(court, "#91a539", fx, 0.16, fz, 0.19, 0.23, 0.12, a, true);
    ball(
      court,
      i % 3 ? "#ffae26" : "#fffbe4",
      fx,
      0.36 + 0.085 * cos(a),
      fz,
      0.083,
      0.085,
      0.084,
      a,
    );
  }
}

import * as T from "three";
import {
  scene,
  group,
  box,
  ball,
  cyl,
  stick,
  faces,
  bake,
  cos,
  sin,
  shade,
  r,
  choose,
  tau,
  clamp,
  type Point,
  type Node,
} from "../src/art";
import { shore } from "./sea";
const rock = ["#e5bfa0", "#f0d3b4", "#d69f7b", "#f7d9b2", "#bf907f"];
const limestone = ["#f5d5ae", "#edc8a1", "#ffe1b7", "#eeb895"];
const olive = [
  "#698256",
  "#657653",
  "#89944e",
  "#abb160",
  "#808d55",
  "#a4a66a",
  "#526747",
];
const bark = ["#975935", "#74412b", "#734535", "#ad6642"];
function tree(land: Node, x: number, y: number, z: number, size: number) {
  const trunk = group(land, x, y, z),
    crown = group(scene, x, y, z);
  trunk.scale.setScalar(size);
  crown.scale.setScalar(size);
  const core: Point[] = [
    [0, -0.25, 0],
    [-0.14, 0.55, 0.08],
    [0.13, 1.12, 0.13],
    [0.03, 1.55, 0.04],
    [-0.32, 2.04, -0.1],
  ];
  const radii = [0.48, 0.36, 0.32, 0.28, 0.21];
  for (let i = 0; i < 4; i++)
    stick(trunk, bark[i], core[i], core[i + 1], radii[i], radii[i + 1]);
  for (let i = 0; i < 9; i++) {
    const a = (tau * i) / 9;
    stick(
      trunk,
      choose(bark),
      [cos(a) * 0.22, 0.47, sin(a) * 0.22],
      [cos(a) * r(0.54, 0.93), -0.055, sin(a) * r(0.52, 0.94)],
      0.19,
      0.067,
    );
    let last = core[i % 3 === 0 ? 2 : 3],
      w = 0.19;
    for (let j = 0; j < 3; j++) {
      const tip: Point = [
        -0.05 + cos(a) * (0.56 + 0.41 * j),
        last[1] + r(0.22, 0.6),
        sin(a) * (0.47 + 0.43 * j),
      ];
      stick(trunk, choose(bark), last, tip, w, w * 0.65);
      if (j > 0)
        stick(
          trunk,
          choose(bark),
          last,
          [tip[0] + 0.26, tip[1] + 0.35, tip[2] - 0.31],
          w * 0.74,
          0.044,
        );
      last = tip;
      w *= 0.68;
    }
    const [bx, by, bz] = last;
    ball(crown, choose(olive), bx, by + 0.28, bz, 0.83, 0.56, 0.74, a, true);
    for (let k = 0; k < 38; k++) {
      const b = r(0, tau),
        l = r(0.39, 1.06);
      const xx = bx + l * cos(b),
        zz = bz + l * sin(b),
        yy = by + 0.39 + r(-0.48, 0.55);
      const leaf = ball(
        crown,
        choose(olive),
        xx,
        yy,
        zz,
        r(0.119, 0.206),
        r(0.19, 0.41),
        0.102,
        b,
        true,
      );
      leaf.rotation.z = r(-1.3, 1.3);
      leaf.rotation.x = r(-0.6, 0.6);
      if (k % 7 === 0) {
        stick(trunk, "#564027", [xx, yy, zz], [xx, yy - 0.28, zz], 0.014);
        ball(
          crown,
          choose(["#a9a338", "#c1a02c", "#879434"]),
          xx,
          yy - 0.28,
          zz,
          0.081,
          0.11,
          0.082,
        );
      }
    }
  }
  ball(crown, "#8f9f5f", -0.3, 3.32, 0, 1.31, 0.87, 1.27);
  bake(crown);
  shade(x, y, z, 1.8 * size, 1.5 * size, 0.44);
  return crown;
}
export const stepOrigin = new T.Vector3(0.58, 0, -2.02),
  angle = -0.52;
export const along = (x: number, z: number) =>
  (x - stepOrigin.x) * sin(-angle) - (z - stepOrigin.z) * cos(angle);
export const across = (x: number, z: number) =>
  (x - stepOrigin.x) * cos(angle) + (z - stepOrigin.z) * sin(-angle);
export const toWorld = (l: number, w = 0) =>
  new T.Vector3(w, 0, -l)
    .applyAxisAngle(new T.Vector3(0, 1, 0), angle)
    .add(stepOrigin);
export const height = (x: number, z: number) => clamp(along(x, z), 0, 8) * 0.46;
function coastRock(
  g: Node,
  x: number,
  z: number,
  w: number,
  h: number,
  base = 0,
) {
  const b = ball(
    g,
    choose(rock),
    x,
    base + h * 0.14,
    z,
    w,
    h,
    w * r(0.72, 1.29),
    r(0, tau),
    r() < 0.48,
  );
  b.rotation.z = r(-0.55, 0.55);
  b.rotation.x = r(-0.28, 0.28);
  if (w > 0.17 && base === 0 && shore(x, z) > 0)
    shade(x, 0.009, z, w * 1.58, w * 1.21, 0.35);
}
function flowers(g: Node, x: number, z: number, count: number) {
  for (let i = 0; i < count; i++) {
    const xx = x + r(-0.53, 0.53),
      zz = z + r(-0.4, 0.4),
      h = r(0.16, 0.47);
    if (shore(xx, zz) < 0.1) continue;
    for (let j = 0; j < 4; j++) {
      const a = r(0, tau),
        d = r(0.04, 0.18);
      faces(g, choose(["#929339", "#bdd067", "#e3ad44", "#81934f"]), [
        [xx - 0.04, 0, zz],
        [xx + 0.04, 0, zz + 0.03],
        [xx + d * sin(a), h * r(0.48, 1), zz + d * cos(a)],
      ]);
    }
    if (i % 3 !== 0) continue;
    stick(g, "#7a8a3a", [xx, 0, zz], [xx + 0.04, h, zz], 0.012);
    const color = choose(["#e53111", "#fc4923", "#fff8d6", "#e92a12"]);
    for (let j = 0; j < 4; j++)
      ball(
        g,
        color,
        xx + 0.04 + 0.047 * cos(1.57 * j),
        h,
        zz + 0.047 * sin(1.57 * j),
        0.064,
        0.051,
        0.061,
        j,
        true,
      );
    ball(g, "#ffa219", xx + 0.04, h + 0.036, zz, 0.037);
  }
}
export function cove() {
  const land = group(scene),
    green = group(scene);
  const leaves = tree(land, 3.23, 0, -0.52, 1.16);
  const stairs = group(land, stepOrigin.x, 0, stepOrigin.z, angle);
  const path = group(scene, stepOrigin.x, 0, stepOrigin.z, angle);
  for (let i = 0; i < 16; i++) {
    const y = (i + 1) * 0.23,
      z = -i * 0.5 - 0.25,
      seam = r(-0.54, 0.54);
    for (const s of [-1, 1]) {
      box(
        stairs,
        choose(limestone),
        (0.0 + 1.44 * s + seam) * 0.5,
        y / 2 - 0.02,
        z,
        1.437 - seam * s,
        y,
        0.502,
      );
      box(
        stairs,
        choose(limestone),
        (0.0 + 1.44 * s + seam) * 0.5,
        y - 0.035,
        z,
        1.435 - seam * s,
        0.057,
        0.535,
      );
      if (i % 2 === 0)
        box(
          stairs,
          choose(limestone),
          1.51 * s,
          y * 0.5 + 0.13,
          z - 0.25,
          0.32,
          y + 0.57,
          0.992,
        );
      if (i % 2 === 0)
        coastRock(
          stairs,
          s * r(1.96, 2.29),
          z,
          r(0.54, 1.04),
          y * 0.62 + 0.54,
          y * 0.31,
        );
    }
  }
  box(stairs, "#ce9a77", 0.38, 1.82, -9.6, 3.98, 3.66, 3.22);
  // A single sloped hit surface gives continuous walking over the stone treads.
  const hit = new T.Mesh(
    new T.PlaneGeometry(3.5, Math.hypot(8, 3.68)),
    new T.MeshBasicMaterial({ visible: false }),
  );
  hit.rotation.x = -Math.PI / 2 + Math.atan(0.46);
  hit.position.set(0, 1.84, -4);
  path.add(hit);
  const hut = group(stairs, 1.08, 3.65, -10.1);
  box(hut, "#ffe2b2", 0, 1.29, 0, 4.8, 2.58, 2.85);
  box(hut, "#684237", -0.85, 0.96, 1.44, 0.92, 1.92, 0.07);
  box(hut, "#467375", 0.83, 1.45, 1.44, 0.79, 0.91, 0.1);
  for (let k = -10; k <= 10; k++)
    stick(
      hut,
      choose(["#c56545", "#e4845b", "#d26c46"]),
      [k * 0.24, 3.25, 0],
      [k * 0.24, 2.62, 1.7],
      0.157,
    );
  for (let i = 0; i < 12; i++) {
    const x = r(1.5, 9),
      z = r(-16, -9);
    coastRock(land, x, z, 2.25, 3.7, 0);
    ball(green, "#3e6555", x, 3.68, z, 0.43, r(0.99, 2.16), 0.43);
  }
  for (let i = 0; i < 37; i++) {
    const a = (i / 37) * 2.38,
      x = 3 + cos(a) * 7,
      z = -1 - sin(a) * 7;
    if (x < 2.1) continue;
    coastRock(land, x, z, r(1.27, 2.11), r(1.1, 2.59));
    if (i % 2 === 0) ball(green, choose(olive), x, r(1.41, 2.2), z, 1, 1.17, 1);
  }
  for (let i = 0; i < 17; i++)
    coastRock(land, r(4.6, 6.4), r(-4.7, 3.6), r(0.86, 1.67), r(0.7, 2.2));
  for (const [x, z, w, h] of [
    [-1.52, -2.5, 0.66, 0.65],
    [-2.18, -3.36, 0.71, 1.13],
    [-1.09, -4, 1.02, 1.48],
    [-2.76, -1.73, 0.43, 0.44],
    [-3.6, -1.2, 0.23, 0.19],
    [-2.47, 0.52, 0.48, 0.4],
    [-1.66, 1.88, 0.32, 0.27],
    [-2.9, 3, 0.49, 0.41],
    [-3.5, 3.52, 0.19, 0.15],
    [1.43, 3.33, 0.69, 0.56],
    [2.53, 3.42, 1.15, 0.96],
    [3.47, 2.83, 0.67, 0.75],
    [3.53, 1.06, 0.56, 0.48],
    [3.24, -1.96, 0.7, 0.82],
  ])
    coastRock(land, x, z, w, h);
  for (let i = 0; i < 250; i++) {
    const x = r(-3.25, 3.85),
      z = r(-3.5, 4.19);
    if (shore(x, z) < -0.75 || Math.hypot(x, z) < 1.68) continue;
    const w = r(0.017, 0.081);
    coastRock(land, x, z, w, w * 0.61);
  }
  for (const [x, z] of [
    [-0.85, -2.14],
    [1.66, -1.55],
    [3.21, 1.61],
    [2, 2.72],
    [0.98, 3.03],
    [-1.42, 1.86],
    [2.61, -1.12],
    [-1.74, -2.13],
    [3.6, -0.3],
  ])
    flowers(green, x, z, 23);
  const bed = group(land, 0.08, 0, 0.49, -0.16);
  box(bed, "#eac093", 0, 0.035, 0, 2.92, 0.096, 1.41);
  box(bed, "#ffedc5", 0, 0.087, 0, 2.86, 0.041, 1.4);
  for (const s of [-1, 1]) {
    for (const d of [1.12, 1.21, 1.34])
      box(bed, "#ad5640", s * d, 0.082, 0, 0.041, 0.054, 1.412);
    for (let i = 0; i < 28; i++)
      box(
        bed,
        "#edcea4",
        s * 1.49,
        0.027,
        -0.66 + 0.05 * i,
        r(0.09, 0.18),
        0.046,
        0.027,
      );
  }
  ball(bed, "#ffe4b6", -1.02, 0.18, 0, 0.52, 0.162, 0.63);
  shade(0.06, 0, 0.49, 2.12, 1.11, 0.36);
  const treasure = group(scene, 2.05, 0, -0.37, -0.35);
  box(treasure, "#87401f", 0, 0.33, 0, 1.06, 0.66, 0.774);
  for (let i = 0; i < 6; i++)
    box(
      treasure,
      i % 2 ? "#a45124" : "#b36133",
      i * 0.17 - 0.425,
      0.33,
      0.391,
      0.162,
      0.59,
      0.017,
    );
  box(treasure, "#d58a32", 0, 0.63, 0, 1.12, 0.065, 0.81);
  cyl(treasure, "#b8662d", 0, 0.657, 0, 0.368, 0.368, 1.059, 12).rotation.z =
    Math.PI / 2;
  for (const s of [-0.36, 0.36]) {
    box(treasure, "#e6a83e", s, 0.36, 0, 0.105, 0.684, 0.82);
    cyl(treasure, "#ffbf51", s, 0.65, 0, 0.405, 0.405, 0.11, 12).rotation.z =
      Math.PI / 2;
    for (let i = 0; i < 3; i++)
      ball(treasure, "#ffdb75", s, 0.16 + 0.23 * i, 0.42, 0.027);
  }
  box(treasure, "#ffbf51", 0, 0.57, 0.438, 0.16, 0.23, 0.05);
  ball(treasure, "#5c412d", 0, 0.55, 0.467, 0.036);
  const pot = group(treasure, 0.91, 0, 1.47);
  box(pot, "#c99670", 0, 0.198, 0, 1, 0.39, 0.88);
  box(pot, "#ffedcf", 0, 0.41, 0, 0.72, 0.07, 0.89);
  box(pot, "#ffecc3", 0, 0.239, 0.46, 0.72, 0.41, 0.056);
  for (let i = -1; i <= 1; i += 2)
    box(pot, "#a84338", i * 0.22, 0.245, 0.46, 0.038, 0.42, 0.065);
  cyl(pot, "#bf8033", 0, 0.643, 0, 0.383, 0.232, 0.38, 16);
  cyl(pot, "#de9440", 0, 0.875, 0, 0.256, 0.39, 0.2, 16);
  cyl(pot, "#ffc466", 0, 1, 0, 0.305, 0.282, 0.06, 16);
  cyl(pot, "#45272a", 0, 1.034, 0, 0.248, 0.236, 0.01, 16);
  for (const s of [-1, 1])
    for (let j = 0; j < 9; j++) {
      const p = (k: number): Point => [
        s * (0.38 + 0.134 * cos((k * tau) / 9)),
        0.836 + 0.126 * sin((k * tau) / 9),
        0,
      ];
      stick(pot, "#efab50", p(j), p(j + 1), 0.029);
    }
  shade(1.95, 0, -0.34, 0.95, 0.69, 0.64);
  for (let i = 0; i < 9; i++)
    coastRock(land, 0.05 + i * 0.27, -5.52 - r(0, 1.4), 0.78, 1.43);
  for (let i = 0; i < 12; i++) {
    const y = 1.8 + i * 0.14,
      x = 0.45 + 0.18 * i;
    coastRock(land, x, -6.25 - i * 0.37, 1.15, y);
    ball(green, choose(olive), x, y * 1.05, -6.25 - i * 0.37, 0.58, 0.6, 0.62);
  }
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12;
    const x = 0.1 + cos(a) * 0.44,
      z = -6.3 + 0.51 * sin(a);
    ball(
      green,
      choose(olive),
      x,
      2.11 + r(-0.13, 0.11),
      z,
      0.57,
      r(0.45, 0.74),
      0.55,
      a,
      true,
    );
  }
  bake(land);
  bake(green);
  bake(treasure);
  return { treasure, leaves, hit };
}

import * as T from "three";
import {
  scene,
  group,
  box,
  ball,
  bake,
  shade,
  stick,
  cyl,
  sin,
  cos,
  r,
  choose,
  PI,
  tau,
} from "./art";
import { pot } from "./scenery";
import { top } from "./island";
import { human } from "./actors";
import { guarded, stations, type Palace } from "./palace";

const cream = "#ffe4ac",
  ocher = "#da9256",
  wine = "#8f2037",
  blue = "#12656e",
  gold = "#ffba43",
  wood = "#693428";
const stones = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];
// Olive terraces and cypresses continue past the edges of the court.
function terraces(env: T.Group) {
  box(env, "#9da245", 33, -1.05, -54, 100, 0.46, 90);
  box(env, "#995431", 33, -0.53, -53.5, 21, 0.91, 26);
  box(env, "#dd9756", 32, -0.83, -30, 4.57, 0.1, 24);
  for (let i = 0; i < 6; i++)
    box(
      env,
      stones[i % 5],
      32,
      -0.11 - i * 0.14,
      -40.52 + i * 0.43,
      4.13,
      0.32,
      0.49,
    );
  for (const s of [-1, 1]) {
    const edge = 33 + s * 10.45;
    for (let j = 0; j < 15; j++) {
      const x = edge + s * r(0.48, 1),
        z = -66 + j * 1.81;
      ball(env, choose(stones), x, -0.6, z, 1.11, 0.63, 1.32, r(), true);
      ball(
        env,
        choose(["#689343", "#759537", "#4c753e"]),
        x + s * 0.52,
        -0.12,
        z,
        1.06,
        0.8,
        1.31,
        r(),
        true,
      );
    }
    for (let j = 0; j < 8; j++) {
      const x = edge + s * r(1.8, 2.31),
        z = -63 + j * 3.13;
      const h = r(2.3, 3.45);
      cyl(env, wood, x, 0.25, z, 0.13, 0.24, 2.1);
      for (let k = 0; k < 3; k++)
        ball(
          env,
          ["#20574b", "#30735a", "#447e52"][k],
          x,
          h * (0.42 + k * 0.24),
          z,
          1.06 - k * 0.19,
          h * (0.53 - k * 0.039),
          1.02 - k * 0.19,
          k,
          true,
        );
    }
  }
  for (let j = 0; j < 88; j++) {
    const x = r(9, 57),
      z = r(-73, -27);
    if ((x > 19 && x < 47 && z < -39 && z > -68) || Math.abs(x - 32) < 3)
      continue;
    const h = r(0.91, 2.43);
    cyl(env, wood, x, 0.38, z, 0.173, 0.36, 2.42);
    for (let k = 0; k < 5; k++)
      ball(
        env,
        choose(["#6c972e", "#abb239", "#54783e", "#80a444"]),
        x + sin(1.26 * k),
        h + 0.25 * k,
        z + cos(1.26 * k),
        1.54,
        1.25,
        1.48,
        j,
        true,
      );
  }
  for (let j = 0; j < 200; j++) {
    const x = r(12, 54),
      z = r(-67, -32);
    if ((x > 22 && x < 44 && z < -40) || Math.abs(x - 32) < 2) continue;
    ball(
      env,
      choose(["#d39a36", "#ff6f47", "#dc495d", "#e6e684", "#497b3e"]),
      x,
      -0.59,
      z,
      0.31,
      0.25,
      0.29,
      j,
      true,
    );
  }
}
function build() {
  const env = group(scene, 0, top, 0);
  terraces(env);
  for (let x = 23; x < 44; x++)
    for (let z = -66; z <= -41; z++) {
      box(
        env,
        choose(stones),
        x + (z % 2) * 0.5,
        -0.076,
        z,
        0.992,
        0.15,
        0.988,
      );
    }
  function wall(x: number, z: number, w: number, h: number) {
    box(env, "#ffd49b", x, h / 2, z, w, h, 0.55);
    for (let s = 0; s < 3; s++)
      box(
        env,
        [wood, wine, blue][s],
        x,
        [0.25, h - 0.25, h - 0.64][s],
        z,
        w + 0.08,
        [0.48, 0.49, 0.21][s],
        0.62,
      );
    for (let i = 0; i < w; i++)
      box(env, "#bc5a30", x - w / 2 + 0.5 + i, h + 0.062, z, 1, 0.15, 0.71);
  }
  function column(x: number, z: number, height: number = 3.8) {
    const g = group(env, x, 0, z);
    box(g, ocher, 0, 0.148, 0, 0.94, 0.31, 0.94);
    cyl(g, "#a33a22", 0, height / 2, 0, 0.365, 0.268, height, 12);
    for (const [y, h, w, c] of [
      [0.36, 0.18, 0.37, blue],
      [0.52, 0.11, 0.36, gold],
      [height - 0.48, 0.21, 0.4, blue],
      [height - 0.3, 0.12, 0.41, gold],
      [height - 0.16, 0.19, 0.55, wood],
    ] as const)
      cyl(g, c, 0, y, 0, w, w, h, 14);
    box(g, cream, 0, height, 0, 1.11, 0.22, 1.11);
    shade(x, top, z, 1.28, 1.2, 0.59);
  }
  // Painted plaster, bands of waves, and a row of poppy-red columns.
  wall(33.5, -63, 26, 5.26);
  for (let i = 0; i < 15; i++) {
    const x = 22.8 + i * 1.54;
    box(env, i % 2 ? blue : wine, x, 2.43, -62.68, 1.47, 2.77, 0.065);
    for (let s of [1, 0.71, 0.47])
      box(
        env,
        s === 0.71 ? cream : gold,
        x,
        2.43,
        -62.62 + s * -0.035,
        0.8 * s,
        0.8 * s,
        0.064,
        0.0,
      ).rotation.z = PI / 4;
  }
  for (const x of [23, 28, 32.95, 38, 43]) column(x, -61.7, 5.33);
  for (let s of [-1, 1]) {
    const x = 33.5 + s * 10.25;
    box(env, "#e9ab73", x, 1.39, -52.5, 0.56, 2.8, 22);
    box(env, wine, x, 2.83, -52.5, 0.89, 0.35, 22);
    for (let j = 0; j < 7; j++) column(x, -61 + j * 3.03, 3.21);
  }
  // Ash threshold and the side passage.
  for (const [x, w] of [
    [24.3, 1.85],
    [29.5, 3.67],
    [39.12, 7.98],
  ]) {
    wall(x, -52, w, 1.13);
    for (let i = 0; i < w - 0.5; i++)
      box(
        env,
        blue,
        x - w / 2 + 0.74 + i,
        0.62,
        -51.63,
        0.33,
        0.33,
        0.064,
      ).rotation.z = PI / 4;
  }
  for (const x of [25.2, 27.8, 31.6, 35.24, 40.94]) column(x, -52, 3.25);
  box(env, "#b25a31", 33.41, 0.02, -52, 3.26, 0.05, 0.52);
  for (let j = 0; j < 12; j++)
    box(env, ocher, 31.89 + j * 0.27, 0.06, -52, 0.03, 0.015, 0.49);
  // A double border of gold chevrons on the royal runner.
  box(env, wine, 33.43, 0.012, -56.96, 4.31, 0.04, 9.1);
  for (let s of [-1, 1]) {
    for (let d of [1.54, 2.06])
      box(env, gold, 33.43 + s * d, 0.04, -56.96, 0.058, 0.02, 9.1);
    for (let j = 0; j < 23; j++)
      box(
        env,
        "#ffda82",
        33.43 + s * 1.79,
        0.047,
        -61.3 + j * 0.39,
        0.174,
        0.02,
        0.174,
        PI / 4,
      );
  }
  function rosette(x: number, z: number, scale: number) {
    const disk = group(env, x, 0.0, z);
    disk.scale.setScalar(scale);
    for (let j = 0; j < 5; j++)
      cyl(
        disk,
        [blue, cream, wine, ocher, blue][j],
        0,
        0.049 + j * 0.007,
        0,
        1.93 - j * 0.13,
        1.93 - j * 0.13,
        0.019,
        32,
      );
    for (let j = 0; j < 12; j++) {
      const a = (j * tau) / 12;
      ball(
        disk,
        gold,
        sin(a) * 0.82,
        0.105,
        cos(a) * 0.82,
        0.13,
        0.018,
        0.47,
        a,
      );
    }
    cyl(disk, gold, 0, 0.111, 0, 0.36, 0.36, 0.035, 12);
  }
  rosette(33.4, -57.7, 0.75);
  rosette(32.9, -48.74, 1.13);
  for (let s of [-1, 1]) {
    const x = 33.35 + s * 7.13;
    const table = group(env, x, 0, -57.9);
    for (const d of [-1, 1]) {
      for (const k of [-1, 1])
        cyl(table, wood, d * 0.54, 0.54, k * 2.52, 0.106, 0.17, 1.05);
      box(table, "#b76831", d * 1.54, 0.43, 0, 0.57, 0.19, 5.24);
      for (const k of [-1, 1])
        box(table, wood, d * 1.54, 0.2, k * 2.37, 0.37, 0.36, 0.28);
    }
    box(table, "#b55129", 0, 1.03, 0, 1.65, 0.27, 6);
    box(table, cream, 0, 1.17, 0, 1.67, 0.043, 5.92);
    box(table, blue, 0, 1.202, 0, 0.66, 0.026, 5.92);
    shade(x, top, -57.9, 2.6, 4.77, 0.63);
    for (let j = -2; j <= 2; j++) {
      const z = j * 1.13;
      cyl(table, gold, 0.24, 1.24, z, 0.41, 0.38, 0.063, 11);
      for (let k = 0; k < 6; k++)
        ball(
          table,
          j % 2 ? choose(["#592246", "#702653"]) : "#de8a36",
          0.24 + r(-0.18, 0.18),
          1.33 + r(0, 0.09),
          z + r(-0.2, 0.2),
          0.12,
          0.103,
          0.14,
          k,
        );
      cyl(table, wood, -0.46, 1.32, z + 0.23, 0.163, 0.095, 0.253);
      cyl(table, gold, -0.46, 1.46, z + 0.23, 0.167, 0.164, 0.044);
    }
  }
  // Lean-to by the stable doors. Argos rests on old straw outside.
  wall(38.7, -48.29, 5.13, 2.5);
  for (let j = 0; j < 12; j++)
    box(
      env,
      j % 2 ? "#98502a" : "#ad6033",
      36.94 + j * 0.318,
      1.11,
      -47.92,
      0.291,
      2.21,
      0.166,
    );
  for (let d of [-1, 1])
    stick(
      env,
      wood,
      [38.68, 0.23, -47.78],
      [38.68 + d * 1.76, 2.02, -47.78],
      0.101,
    );
  for (let i = 0; i < 19; i++)
    cyl(
      env,
      choose(["#db5324", "#e4672d", "#ce4824"]),
      36 + i * 0.289,
      2.57,
      -48.12,
      0.169,
      0.158,
      1.73,
      7,
    ).rotation.x = 1.33;
  for (let j = 0; j < 35; j++)
    ball(
      env,
      choose(["#785036", "#926134", "#ae773c"]),
      35.7 + r(-1.36, 1.22),
      0.018,
      -45.9 + r(-0.58, 0.62),
      0.46,
      0.17,
      0.33,
      j,
      true,
    );
  for (let j = 0; j < 128; j++)
    box(
      env,
      choose(["#efac4d", "#e8c570", "#d5994f"]),
      35.7 + r(-1.55, 1.42),
      0.162,
      -45.9 + r(-0.8, 0.74),
      0.24,
      0.023,
      0.033,
      j,
    );
  // Courtyard garden, kitchen jars and the lamps by the feast.
  for (let i = 0; i < 19; i++) {
    const x = 24 + i;
    if (x >= 30 && x <= 34) continue;
    box(env, choose(stones), x, 0.46, -41.54, 0.98, 0.91, 0.79);
    for (let j = 0; j < 5; j++)
      ball(
        env,
        choose(["#547333", "#8a9d2e", "#aeb130", "#cf3565"]),
        x + r(-0.42, 0.42),
        r(0.78, 1.19),
        -41.48 + r(-0.29, 0.33),
        0.31,
        0.33,
        0.26,
        j,
        true,
      );
  }
  for (let x of [24.6, 42.16]) {
    for (let z of [-46, -54, -61]) {
      cyl(env, wood, x, 1.19, z, 0.13, 0.29, 2.44);
      for (let j = 0; j < 14; j++)
        ball(
          env,
          choose(["#38684b", "#789237", "#97a344"]),
          x + r(-0.92, 0.92),
          r(1.98, 3.42),
          z + r(-0.77, 0.77),
          0.72,
          0.78,
          0.65,
          j,
          true,
        );
      shade(x, top, z, 2.1, 1.84, 0.56);
    }
  }
  for (const [x, z, k] of [
    [26.2, -46.9, 1.44],
    [25.6, -46.1, 0.82],
    [26.83, -46.56, 0.79],
    [40.3, -50, 1.27],
    [39.7, -50.1, 1],
    [28.5, -61, 1.02],
    [38, -47.3, 1.16],
    [39, -47.36, 0.91],
  ])
    pot(env, x, 0, z, k);
  for (let j = 0; j < 100; j++)
    ball(
      env,
      "#b76a3b",
      r(25, 41),
      0.013,
      r(-51, -42),
      0.042,
      0.018,
      0.064,
      j,
      true,
    );
  bake(
    env,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    false,
  );
  const lamps = [
    [30.32, -52.78],
    [36.54, -52.78],
    [30.08, -60.61],
    [35.92, -60.61],
    [25.34, -48.76],
    [41.47, -47.32],
  ];
  const light = lamps.map(([x, z]) => {
    const bowl = group(env, x, 0, z);
    cyl(bowl, wood, 0, 0.54, 0, 0.113, 0.263, 1.07);
    cyl(bowl, gold, 0, 1.11, 0, 0.44, 0.18, 0.31);
    bake(bowl, undefined, false);
    const flame = group(bowl, 0, 1.28, 0);
    for (let j = 0; j < 4; j++)
      ball(
        flame,
        j ? "#ffbf32" : "#ff751b",
        0.14 * sin(j * 2),
        0.11,
        0.14 * cos(j * 2),
        0.139,
        0.19 + j * 0.064,
        0.15,
        j,
        true,
      );
    bake(flame, new T.MeshBasicMaterial({ vertexColors: true }), false);
    return flame;
  });
  const gleam = new T.PointLight(0xff9238, 3.2, 6);
  scene.add(gleam);
  return (t: number, p: T.Vector3) => {
    light.forEach((l, i) => {
      l.scale.y = 0.94 + 0.19 * sin(t * 11 + i) + 0.08 * cos(23 * t);
      l.rotation.z = 0.11 * sin(t * 4 + i);
    });
    const [x, z] = lamps.reduce((a, b) =>
      Math.hypot(p.x - a[0], p.z - a[1]) < Math.hypot(p.x - b[0], p.z - b[1])
        ? a
        : b,
    );
    gleam.position.set(x, top + 1.78, z);
    gleam.intensity = 4 + 0.45 * sin(t * 13);
  };
}

function oldHound() {
  const bed = group(scene, 35.7, top + 0.19, -45.9, -1.14);
  const body = group(bed),
    neck = group(bed, 0, 0.33, 0.46),
    head = group(neck, 0, 0.05, 0.34),
    tail = group(bed, 0.04, 0.13, -0.64);
  const coat = "#b7743f",
    dark = "#64382a",
    pale = "#f0d3a3";
  ball(body, coat, 0, 0.29, -0.06, 0.38, 0.35, 0.88);
  ball(body, "#895135", -0.022, 0.398, -0.11, 0.357, 0.26, 0.77);
  ball(body, pale, 0, 0.28, 0.48, 0.335, 0.311, 0.42);
  const eyes: T.Group[] = [],
    ears: T.Group[] = [];
  for (const d of [-1, 1]) {
    stick(
      body,
      coat,
      [d * 0.19, 0.22, 0.42],
      [d * 0.226, 0.1, 1.11],
      0.124,
      0.078,
    );
    ball(body, pale, d * 0.224, 0.084, 1.14, 0.097, 0.087, 0.164);
    ball(body, coat, d * 0.289, 0.166, -0.41, 0.186, 0.161, 0.35);
    ball(body, pale, d * 0.328, 0.1, -0.14, 0.122, 0.088, 0.173);
  }
  stick(neck, coat, [0, -0.03, 0], [0, 0.085, 0.315], 0.25, 0.278);
  // The neck pivots independently. The feet never move.
  neck.remove(head);
  bake(neck, undefined, false);
  neck.add(head);
  ball(head, coat, 0, 0.095, 0.03, 0.357, 0.345, 0.34);
  ball(head, pale, 0, 0.084, 0.304, 0.139, 0.277, 0.096);
  ball(head, pale, 0, -0.015, 0.39, 0.211, 0.16, 0.24);
  ball(head, "#30232a", 0, 0.046, 0.587, 0.128, 0.075, 0.081);
  for (let s of [-1, 1])
    ball(head, pale, s * 0.161, 0.238, 0.29, 0.102, 0.041, 0.051);
  bake(head, undefined, false);
  for (let s of [-1, 1]) {
    const eye = group(head, s * 0.168, 0.153, 0.316);
    ball(eye, "#221c27", 0, 0, 0, 0.06, 0.067, 0.046);
    ball(eye, "#fff4cf", -0.013, 0.028, 0.035, 0.017);
    bake(eye, undefined, false);
    eyes.push(eye);
    const ear = group(head, s * 0.282, 0.317, 0.004);
    ball(ear, dark, s * 0.068, -0.115, -0.052, 0.134, 0.258, 0.148).rotation.z =
      s * 0.36;
    bake(ear, undefined, false);
    ears.push(ear);
  }
  stick(tail, coat, [0, 0, 0], [0, 0.03, -0.54], 0.085, 0.068);
  stick(tail, pale, [0, 0.03, -0.54], [0.17, 0.06, -0.85], 0.074, 0.053);
  bake(tail, undefined, false);
  bake(body, undefined, false);
  shade(35.7, top + 0.16, -45.9, 1.61, 0.76, 0.56);
  let raise = 0,
    alert = 0;
  return (t: number, dt: number, line: number, done: boolean) => {
    const awake = !done && line >= 0 && line < 5;
    const ease = 1 - Math.exp(-dt * 3.45);
    raise += (Number(awake) - raise) * ease;
    alert += (Number(awake && line < 2) - alert) * ease;
    neck.rotation.x = 0.32 - 1.29 * raise;
    head.rotation.x = 0.12 - 0.39 * neck.rotation.x;
    neck.position.y = 0.31 + 0.125 * raise;
    body.scale.y = 1 + (done || line === 5 ? 0 : 0.033 * sin(2.72 * t));
    for (const eye of eyes) eye.scale.y = 0.04 + 0.96 * raise;
    ears.forEach(
      (ear, i) => (ear.rotation.z = (i ? 1 : -1) * (0.22 + alert * 1.99)),
    );
    tail.rotation.y =
      !done && line >= 2 && line <= 4 ? 0.38 * sin(t * 6) * raise : 0;
  };
}
export function makeCourt(beggar: ReturnType<typeof human>) {
  const before = scene.children.length;
  const environment = build(),
    argos = oldHound();
  const men = {
    swineherd: human("farmer"),
    herald: human("medon"),
    prince: human("son"),
    chief: human("antinous"),
    guests: human("guest"),
    singer: human("bard"),
    jars: human("goatherd"),
    servant: human("servant"),
    diner: human("baker"),
  };
  const cloak = group(men.chief.root, 0, 1.2, 0.1);
  ball(cloak, "#128489", 0, 0, -0.05, 0.7, 0.8, 0.42);
  ball(cloak, "#ffb643", 0.26, 0.5, 0.2, 0.1);
  bake(cloak, undefined, false);
  const cauldron = group(scene, 35.9, top, -57.4);
  cauldron.scale.setScalar(1.5);
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3;
    stick(
      cauldron,
      "#a8692b",
      [0.4 * sin(a), 0, 0.4 * cos(a)],
      [0.2 * sin(a), 0.75, 0.2 * cos(a)],
      0.06,
    );
  }
  ball(cauldron, "#c98536", 0, 1.0, 0, 0.52, 0.4, 0.52);
  cyl(cauldron, "#e8b04a", 0, 1.32, 0, 0.5, 0.5, 0.06);
  bake(cauldron, undefined, false);
  const harp = group(men.singer.root, 0, 1.04, 0.57, -0.04);
  ball(harp, gold, 0, 0, 0, 0.45, 0.19, 0.12);
  for (let s of [-1, 1])
    stick(harp, wood, [s * 0.28, 0, 0], [s * 0.47, 0.85, 0], 0.061);
  stick(harp, gold, [-0.49, 0.78, 0], [0.49, 0.78, 0], 0.051);
  for (let j = -3; j <= 3; j++)
    stick(harp, cream, [j * 0.084, 0.057, 0], [j * 0.084, 0.78, 0], 0.012);
  bake(harp, undefined, false);
  const jug = group(beggar.root, -0.56, 0.63, 0.42);
  pot(jug, 0, 0, 0, 0.78);
  bake(jug, undefined, false);
  const stool = group(scene);
  box(stool, wood, 0, 0, 0, 0.61, 0.114, 0.49);
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      box(stool, gold, a * 0.23, -0.17, b * 0.174, 0.072, 0.32, 0.074);
  bake(stool, undefined, false);
  const root = new T.Group();
  root.add(...scene.children.slice(before));
  scene.add(root);
  let spent = 0,
    last = -2,
    previous: Palace | undefined;
  let fx = 31,
    fz = -44.7;
  return (
    p: Palace | undefined,
    t: number,
    dt: number,
    pos: T.Vector3,
    line: number,
    speaker: string | undefined,
    contest = false,
  ) => {
    root.visible = !!p;
    jug.visible = !contest && p?.wine === "held";
    cloak.visible = cauldron.visible = !!p?.exposed && !contest;
    if (!p) return;
    if (p !== previous) {
      previous = p;
      fx = p.route ? 29.34 : 31;
      fz = p.route ? -55.11 : -44.7;
      last = -2;
    }
    if (last !== line) {
      spent = 0;
      last = line;
    }
    spent += dt;
    environment(t, pos);
    const intro = p.stage === "argos",
      sorrow = intro && line >= 2;
    argos(t, dt, intro ? line : -1, !intro);
    if (contest) {
      stool.visible = false;
      for (const actor of Object.values(men)) {
        actor.root.visible = false;
        actor.pose(t, 0, dt);
      }
      return;
    }
    const hall = !!p.route;
    const walkIn = !intro || line === 5;
    const entering = walkIn && fz > -53.2 && p.stage !== "reply";
    const tx = entering
        ? 33.45
        : walkIn
          ? p.stage === "reply"
            ? 32
            : 29.34
          : pos.x - 1.4,
      tz = entering
        ? -53.8
        : walkIn
          ? p.stage === "reply"
            ? -52.45
            : -55.11
          : pos.z + 0.62;
    const d = Math.hypot(tx - fx, tz - fz),
      step = Math.min(d, dt * 3.15);
    if (d) {
      fx += (step * (tx - fx)) / d;
      fz += (step * (tz - fz)) / d;
    }
    for (const key of Object.keys(men) as (keyof typeof men)[]) {
      const actor = men[key];
      let [x, z]: readonly number[] =
        key === "swineherd"
          ? [fx, fz]
          : key === "diner"
            ? [28, -59.26]
            : key === "servant"
              ? [30.93, -57.55 + 2.39 * sin(t * 0.77)]
              : stations[key];
      if (key === "jars" && (hall || p.heard)) {
        x = p.wine === "decoy" ? 39 : 36.64;
        z = p.wine === "decoy" ? -60.86 : -54.48;
      }
      actor.root.visible =
        key !== "swineherd" || p.companion || (walkIn && fz < -52);
      actor.root.position.set(x, top, z);
      const moving =
        key === "swineherd"
          ? step
          : key === "servant"
            ? dt * 1.84 * Math.abs(cos(t * 0.77))
            : 0;
      const near = Math.hypot(pos.x - x, pos.z - z) < 3.25;
      actor.root.rotation.y =
        key === "servant"
          ? cos(t * 0.77) < 0
            ? PI
            : 0
          : key === "swineherd" && step > 0.01
            ? Math.atan2(tx - x, tz - z)
            : near ||
                (key === "jars" && guarded(p)) ||
                (key === "chief" && guarded(p))
              ? Math.atan2(pos.x - x, pos.z - z)
              : 0.12 * sin(t + z) + (x > 36 ? -1.1 : x < 31 ? 1.1 : 0);
      actor.pose(
        t,
        moving,
        dt,
        speaker ===
          {
            swineherd: "Eumaeus",
            chief: "Antinous",
            singer: "Phemius",
            guests: "A young suitor",
            herald: "Medon",
            prince: "Telemachus",
            jars: "Melanthius",
            diner: "",
            servant: "A servant",
          }[key],
        (key === "prince" && p.support) || (key === "herald" && p.herald),
      );
    }
    if (p.stage === "insult" && line === 3) men.prince.head.rotation.x = 0.37;
    if (p.stage === "insult" && line === 1)
      men.chief.arm.rotation.x = -2.25 + Math.min(1, spent * 1.6) * 2.25;
    if (p.song && p.stage === "hall")
      men.singer.arm.rotation.x = -1.23 + 0.21 * sin(7 * t);
    if (sorrow) {
      beggar.head.rotation.x = 0.32;
      beggar.head.rotation.y = -0.34;
      beggar.arm.rotation.x = -1.94 - 0.19 * sin(t * 3);
      beggar.arm.rotation.z = 0.75;
    }
    stool.visible = p.stage === "insult" && line === 1;
    if (stool.visible) {
      const k = Math.min(1, spent / 0.69);
      stool.position.set(
        37.8 + (pos.x - 37.8) * k,
        top +
          1.15 +
          sin(k * PI) * 1.2 -
          Math.min(1, Math.max(0, spent - 0.69) * 2) * 0.86,
        -59.32 + (pos.z + 59.32) * k,
      );
      stool.rotation.z = k * PI * 2.4;
    }
  };
}

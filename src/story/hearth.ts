import * as T from "three";
import {
  group,
  scene,
  box,
  ball,
  cyl,
  stick,
  bake,
  shade,
  r,
  sin,
  cos,
  PI,
  tau,
  choose,
} from "../world/art";
import { places, watched19, type Audience } from "./audience";
import { human } from "../people/actors";
import { top } from "../world/island";
import { pot } from "../world/scenery";

const brass = "#ffc356",
  wood = "#7d3926",
  ivory = "#ffedbc",
  indigo = "#233354",
  berry = "#a02652",
  teal = "#1b7787";
// Steps and rock gardens join the hall to the hillside.
function terrace(hall: T.Group) {
  const stone = ["#f2b682", "#c48069", "#cb7461", "#a57684", "#975661"];
  for (let j = 0; j < 9; j++) {
    box(
      hall,
      stone[j % 2],
      33.5,
      -0.19 - j * 0.215,
      -75.1 + j * 0.47,
      4.72,
      0.29,
      0.49,
    );
    for (const s of [-1, 1])
      box(
        hall,
        ivory,
        33.5 + s * 2.53,
        -j * 0.215,
        -75.1 + j * 0.47,
        0.39,
        0.58,
        0.5,
      );
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 15; j++) {
      const x = 33.5 + s * r(9.71, 11.43),
        z = -89 + j * 1.1;
      ball(
        hall,
        choose(stone),
        x,
        -1.97,
        z,
        2.74,
        r(1.48, 2.33),
        1.98,
        j,
        true,
      );
      ball(
        hall,
        choose(["#325748", "#457241", "#748733"]),
        x,
        -0.29,
        z,
        1.06,
        0.93,
        1.25,
        j,
        true,
      );
    }
    for (let j = 0; j < 4; j++) {
      const x = 33.5 + s * r(10.37, 11.72),
        z = -86 + j * 3.22;
      for (let k = 0; k < 3; k++)
        ball(
          hall,
          ["#194250", "#205459", "#326857"][k],
          x,
          1 + k * 0.95,
          z,
          1.16 - k * 0.26,
          2.07 - k * 0.31,
          1 - k * 0.19,
          j,
          true,
        );
    }
    for (let j = 0; j < 8; j++) {
      const x = 33.5 + s * (3.47 + j * 1.04);
      ball(
        hall,
        choose(stone),
        x,
        -1.72,
        -74.56,
        1.2,
        1.7,
        r(1.65, 2.84),
        j,
        true,
      );
      ball(
        hall,
        choose(["#436046", "#70943c"]),
        x,
        -0.08,
        -74.92,
        1.03,
        0.81,
        0.93,
        j,
        true,
      );
      if (j < 6) {
        box(hall, indigo, x, 0.24, -75.46, 1.046, 0.58, 0.43);
        box(hall, ivory, x, 0.56, -75.46, 1.051, 0.13, 0.51);
        for (let k = 0; k < 7; k++)
          ball(
            hall,
            choose(["#fe8b69", "#bb1a72", "#feeb9c", "#81963e"]),
            x + r(-0.52, 0.52),
            0.62 + r(0, 0.28),
            -75 + r(-0.42, 0.19),
            0.16,
            0.16,
            0.17,
            k,
            true,
          );
      }
    }
  }
}
function interior() {
  const hall = group(scene, 0, top, 0);
  // The open colonnade looks out onto the water below the palace.
  terrace(hall);
  const water = group(hall);
  box(water, "#12365e", 33, -2.1, -83, 125, 0.35, 100);
  for (let j = 0; j < 450; j++)
    box(
      water,
      choose(["#1e5481", "#226589", "#193f68"]),
      r(2, 64),
      -1.9,
      r(-110, -53),
      r(0.21, 1.39),
      0.026,
      r(0.03, 0.13),
    );
  for (let j = 0; j < 60; j++)
    box(
      water,
      "#7ac4d2",
      r(33, 36),
      -1.86,
      r(-106, -89),
      r(0.16, 1.2),
      0.026,
      0.048,
    );
  box(hall, wood, 33.5, -1, -82, 18.8, 1.96, 13.8);
  for (let i = 0; i < 19; i++)
    for (let k = 0; k < 14; k++)
      box(
        hall,
        choose(["#dda370", "#ebac76", "#cd865d", "#f3ba83"]),
        24.5 + i,
        -0.079,
        -88.6 + k,
        0.986,
        0.15,
        0.985,
      );
  for (const x of [25, 29.36, 33.5, 37.64, 42]) {
    for (const z of x === 25 || x === 42 ? [-88, -82, -76] : [-88]) {
      box(hall, ivory, x, 0.16, z, 1.14, 0.33, 1.14);
      cyl(hall, "#a23a31", x, 2.42, z, 0.413, 0.291, 4.29, 12);
      for (const y of [0.54, 0.82, 4.03, 4.38]) {
        cyl(hall, indigo, x, y, z, 0.456, 0.43, 0.24);
        cyl(hall, brass, x, y + 0.14, z, 0.463, 0.468, 0.068);
      }
      box(hall, ivory, x, 4.73, z, 1.2, 0.43, 1.2);
      shade(x, top, z, 1.8, 1.3, 0.6);
    }
  }
  for (const side of [-1, 1]) {
    const x = 33.5 + side * 8.61;
    box(hall, "#e9a568", x, 1, -82, 0.59, 2.05, 12);
    box(hall, indigo, x, 2.07, -82, 0.69, 0.19, 12);
    for (let j = 0; j < 14; j++) {
      const z = -87.57 + 0.87 * j;
      box(hall, teal, x - side * 0.32, 1.46, z, 0.07, 0.52, 0.52).rotation.x =
        PI / 4;
      box(hall, brass, x - side * 0.36, 1.46, z, 0.074, 0.26, 0.26).rotation.x =
        PI / 4;
    }
    for (let j = 0; j < 3; j++)
      pot(hall, x - side * r(0.52, 1), 0, -86 + j * 0.8, r(0.7, 1.36));
  }
  // Embroidered drapes, collected in folds around the column capitals.
  for (const x of [25.47, 28.65, 30.06, 36.95, 38.31, 41.26]) {
    for (let j = -3; j <= 3; j++) {
      const z = -87.88 + 0.097 * cos(j * PI),
        d = j * 0.175;
      stick(
        hall,
        j % 2 ? "#c63249" : "#852145",
        [x + d, 0.12, z],
        [x + d * 0.43, 1.78, z],
        0.115,
        0.072,
      );
      stick(
        hall,
        j % 2 ? "#cc3849" : "#a52454",
        [x + d * 0.43, 1.78, z],
        [x + d * 1.54, 4.7, z],
        0.081,
        0.176,
      );
    }
    box(hall, brass, x, 1.8, -87.74, 0.73, 0.16, 0.47);
  }
  box(hall, indigo, 33.5, 4.8, -88, 18, 0.42, 0.64);
  for (let j = 0; j < 35; j++)
    box(hall, brass, 25 + j * 0.5, 4.8, -87.66, 0.184, 0.184, 0.052, PI / 4);
  const rug = group(hall, 33.5, 0.008, -82);
  box(rug, "#5b2145", 0, 0.008, 0, 6.82, 0.036, 10.6);
  for (const side of [-1, 1]) {
    for (const x of [2.77, 3.26])
      box(rug, brass, x * side, 0.035, 0, 0.065, 0.022, 10.48);
    for (let j = 0; j < 26; j++)
      box(
        rug,
        ivory,
        3.018 * side,
        0.046,
        -5 + j * 0.4,
        0.19,
        0.018,
        0.19,
        PI / 4,
      );
    for (let j = 0; j < 40; j++)
      box(rug, ivory, -3.34 + j * 0.17, 0.019, side * 5.37, 0.073, 0.023, 0.24);
  }
  for (let j = 0; j < 4; j++)
    cyl(
      rug,
      [brass, indigo, ivory, teal][j],
      0,
      0.046 + j * 0.006,
      1.76,
      2.22 - 0.099 * j,
      2.22 - 0.099 * j,
      0.01,
      40,
    );
  for (let j = 0; j < 16; j++) {
    const a = (j * tau) / 16;
    ball(
      rug,
      brass,
      1.34 * sin(a),
      0.078,
      1.76 + 1.34 * cos(a),
      0.16,
      0.018,
      0.47,
      a,
    );
  }
  // A chair with ivory inlay, fleece and footrest.
  const seat = group(hall, 32.1, 0, -86.38);
  box(seat, wood, 0, 1.29, -0.28, 1.46, 2.51, 0.2);
  box(seat, berry, 0, 1.39, -0.151, 1.28, 2.09, 0.078);
  for (const s of [-1, 1]) {
    cyl(seat, ivory, 0.68 * s, 1.32, -0.05, 0.082, 0.077, 2.64);
    ball(seat, brass, 0.68 * s, 2.71, -0.05, 0.155);
    box(seat, wood, 0.67 * s, 0.75, 0.35, 0.18, 0.23, 0.98);
  }
  box(seat, ivory, 0, 0.5, 0.27, 1.37, 0.22, 1.14);
  for (let j = 0; j < 26; j++)
    ball(seat, ivory, r(-0.53, 0.53), 0.65, r(0.14, 0.81), 0.19, 0.118, 0.173);
  // Purple cloth on a weight loom.
  const loom = group(hall, 27.6, 0, -86.04);
  for (const s of [-1, 1]) {
    box(loom, wood, s * 1.34, 1.52, 0, 0.17, 3.02, 0.21);
    box(loom, wood, s * 1.34, 0.11, 0, 0.42, 0.18, 1.25);
  }
  box(loom, wood, 0, 2.86, 0, 3.18, 0.22, 0.19);
  box(loom, "#832680", 0, 2.07, 0, 2.51, 1.36, 0.11);
  for (let j = -6; j <= 6; j++) {
    stick(loom, ivory, [j * 0.18, 1.5, 0], [j * 0.18, 0.5, 0], 0.021);
    ball(loom, wood, j * 0.18, 0.43, 0, 0.064, 0.135, 0.064);
    box(loom, brass, j * 0.18, 1.64, 0.076, 0.12, 0.12, 0.03, PI / 4);
  }
  for (let j = 0; j < 4; j++)
    ball(loom, j % 2 ? ivory : berry, -1.12 + 0.27 * j, 0.21, 0.48, 0.211);
  for (let j = 0; j < 7; j++)
    box(hall, wood, 26.1, 0.11 * j, -80 + j * 0.51, 1.3, 0.19, 0.52);
  const fire = group(hall, 34.7, 0, -83.9);
  cyl(fire, wood, 0, 0.19, 0, 1.24, 1.3, 0.38, 16);
  cyl(fire, brass, 0, 0.41, 0, 1.12, 1.17, 0.12, 16);
  cyl(fire, "#4d2934", 0, 0.49, 0, 1, 1, 0.09, 16);
  for (let j = 0; j < 6; j++)
    box(fire, wood, 0, 0.56 + j * 0.042, 0, 1.56, 0.18, 0.19, j * 1.51);
  const wicks = group(scene, 0, top, 0);
  for (const [x, z] of [
    [27, -82.7],
    [38.44, -86.55],
    [40.72, -78.48],
    [29.97, -76.82],
  ]) {
    cyl(hall, wood, x, 0.64, z, 0.116, 0.233, 1.34);
    cyl(hall, brass, x, 1.35, z, 0.413, 0.22, 0.33);
    ball(wicks, "#ff8527", x, 1.63, z, 0.19, 0.35, 0.19);
    ball(wicks, "#fff5af", x, 1.62, z + 0.094, 0.132, 0.27, 0.132);
  }
  bake(
    hall,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    false,
  );
  const flames = group(hall, 34.7, 0.66, -83.9);
  const hot = new T.MeshBasicMaterial({ vertexColors: true });
  bake(wicks, hot, false);
  for (let j = 0; j < 11; j++) {
    const f = group(flames, 0.51 * sin(j * 2), 0, 0.51 * cos(j * 2));
    ball(f, "#fb6025", 0, 0.28, 0, 0.33, 0.55, 0.313, j, true);
    ball(f, "#ffdf68", 0, 0.18, 0.1, 0.267, 0.37, 0.324, j, true);
    bake(f, hot, false);
  }
  const glow = new T.PointLight(0xff8838, 11, 9);
  glow.position.set(34.7, top + 2.05, -83.9);
  scene.add(glow);
  return (t: number) => {
    glow.intensity = 11 + 1.34 * sin(t * 11) + 0.75 * sin(t * 17);
    flames.children.forEach((f, j) => {
      f.scale.y = 1.22 + 0.44 * sin(j + t * 8);
      f.rotation.z = 0.27 * cos(t * 6 + j * 2);
    });
  };
}

export function makeHearth() {
  const first = scene.children.length;
  const light = interior();
  const queen = human("queen"),
    maid = human("maid"),
    son = human("son"),
    nurse = human("nurse");
  const bowl = group(scene, 38, top + 0.06, -80.7);
  cyl(bowl, "#be682c", 0, 0.213, 0, 0.59, 0.36, 0.36, 16);
  cyl(bowl, brass, 0, 0.41, 0, 0.618, 0.618, 0.07, 16);
  cyl(bowl, "#793a20", 0, 0.452, 0, 0.549, 0.549, 0.024, 16);
  for (let s of [-1, 1])
    ball(bowl, brass, 0.607 * s, 0.38, 0, 0.118, 0.061, 0.179);
  bake(bowl, undefined, false);
  const water = group(scene, 38, top + 0.53, -80.7);
  cyl(water, "#87e4ee", 0, 0, 0, 0.536, 0.536, 0.018, 16);
  bake(water, undefined, false);
  const puddle = group(scene, 38, top + 0.046, -80.7);
  for (let j = 0; j < 15; j++)
    ball(
      puddle,
      "#61b6c9",
      r(-0.46, 1.12),
      0.01,
      r(-0.6, 0.72),
      0.43,
      0.025,
      0.27,
      j,
    );
  bake(puddle, undefined, false);
  const root = new T.Group();
  root.add(...scene.children.slice(first));
  scene.add(root);
  let previous: Audience | undefined,
    spill = 0,
    exit = 0,
    depart = 0;
  return (
    a: Audience | undefined,
    t: number,
    dt: number,
    pos: T.Vector3,
    line: number,
    speaker?: string,
  ) => {
    root.visible = !!a;
    if (!a) return;
    if (previous !== a) {
      previous = a;
      spill = a.nurse ? 1 : 0;
      exit = a.maidGone || a.leak ? 1 : 0;
      depart = a.visitedSon ? 1 : 0;
    }
    light(t);
    const wash = a.stage === "bath" && line >= 0;
    if (a.nurse || (wash && line >= 1)) spill = Math.min(1, spill + dt * 1.56);
    bowl.rotation.x = 1.91 * spill;
    bowl.position.z = -80.7 + spill * 0.87;
    bowl.position.y = top + 0.06 + 0.56 * Math.sin(spill * 1.86);
    water.visible = spill < 0.29;
    puddle.scale.setScalar(Math.max(0, (spill - 0.22) / 0.78));
    const seated = a.stage !== "end";
    queen.root.position.set(
      places.queen[0],
      top + (seated ? 0.46 : 0),
      places.queen[1] + (seated ? -0.18 : 0.39),
    );
    queen.root.rotation.y = wash
      ? 1.54
      : Math.atan2(pos.x - 32.1, Math.max(1, pos.z + 85.7)) * 0.61;
    queen.pose(t, 0, dt, speaker === "Penelope", false, seated);
    if (wash) queen.head.rotation.y = -0.42;
    nurse.root.position.set(38.94, top, -80.97);
    nurse.root.rotation.y = -1.36;
    nurse.pose(t, 0, dt, speaker === "Eurycleia", false, wash);
    if (wash) {
      nurse.head.rotation.x = line === 0 ? 0.44 : -0.16;
      nurse.arm.rotation.x = line === 0 ? -0.98 : -1.57;
    }
    if (a.maidGone || a.leak) exit = Math.min(1, exit + dt * 0.98);
    maid.root.visible = exit < 1;
    const listening = watched19(a) || a.stage === "test";
    maid.root.position.set(
      39.5 + exit * 0.44,
      top,
      -85.5 - 2.36 * exit + (listening ? 0 : 0.51 * sin(t * 1.62)),
    );
    maid.root.rotation.y = exit
      ? PI
      : listening
        ? -1.23
        : -0.53 + 0.59 * cos(t * 1.62);
    maid.pose(
      t,
      exit ? dt * 2 : listening ? 0 : dt * 0.7,
      dt,
      speaker === "Melantho",
    );
    if (a.visitedSon || a.stage !== "prepare")
      depart = Math.min(1, depart + dt * 0.81);
    son.root.visible = a.from === "family" && depart < 1;
    son.root.position.set(
      27.9 - depart * 1.61,
      top + depart * 0.4,
      -79.4 + depart * 1.89,
    );
    son.root.rotation.y = depart ? -0.8 : 1.64;
    son.pose(
      t,
      depart ? dt * 2 : 0,
      dt,
      speaker === "Telemachus",
      !a.visitedSon,
    );
  };
}

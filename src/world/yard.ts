import * as T from "three";
import {
  scene,
  group,
  box,
  ball,
  cyl,
  stick,
  shade,
  bake,
  r,
  choose,
  sin,
  cos,
  tau,
  PI,
} from "./art";
import { human } from "../people/actors";
import { pot } from "./scenery";
import { top } from "./island";
import { stops20, type Morning } from "../story/morning";

const milk = "#ffe8b2",
  wood = "#88442b",
  red = "#bb3823",
  blue = "#0e799b",
  honey = "#ffbe35",
  leaf = ["#719631", "#93b237", "#3e8158", "#547d2e"],
  sand = ["#eab67b", "#ffe2a4", "#fbd08b", "#f3c58b"],
  white = "#fff5d9";
function garden() {
  const env = group(scene, 0, top, 0);
  const w = group(env);
  box(w, "#249cbd", 33, -2.82, -111, 115, 0.09, 103);
  for (let j = 0; j < 470; j++)
    box(
      w,
      choose(["#54cbcc", "#77d7d3", "#2aacc7"]),
      r(-3, 68),
      -2.76,
      r(-143, -81),
      r(0.23, 1.59),
      0.012,
      r(0.034, 0.15),
    );
  box(env, "#cc8745", 33.5, -1.51, -112, 21.55, 2.93, 20.32);
  box(env, "#f2c278", 33.5, -0.067, -112, 21.7, 0.116, 20.41);
  for (let j = 0; j < 420; j++) {
    const x = r(23, 44),
      z = r(-122, -102);
    ball(
      env,
      choose(sand),
      x,
      -0.004,
      z,
      r(0.07, 0.44),
      0.011,
      r(0.05, 0.28),
      r(),
      true,
    );
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 16; j++) {
      const x = 33.5 + side * 11,
        z = -121 + j * 1.26;
      ball(w, "#4de0d3", x, -2.77, z, r(2.8, 3.87), 0.2, 2.51, j, true);
      ball(w, "#fff5d3", x, -2.65, z, r(2.21, 2.58), 0.21, 1.85, j, true);
      ball(w, choose(sand), x, -2.2, z, r(1.86, 2.29), 2.6, 1.7, j, true);
      ball(w, "#84982e", x, -0.31, z, 1.34, 0.71, 1.5, j, true);
    }
    for (let j = 0; j < 18; j++) {
      const x = 23 + j * 1.24,
        z = -112 + side * 10.32;
      ball(w, "#4de0d3", x, -2.76, z, 2.62, 0.18, r(3, 4.2), j, true);
      ball(w, "#e5ffdc", x, -2.65, z, 1.94, 0.16, r(2, 2.6), j, true);
      ball(w, choose(sand), x, -2.01, z, 1.63, 2.04, 2.28, j, true);
    }
  }
  function olive(x: number, z: number, k = 1) {
    const tree = group(env, x, 0, z);
    tree.scale.setScalar(k);
    cyl(tree, wood, 0, 0.93, 0, 0.175, 0.34, 1.91);
    for (let j = 0; j < 4; j++) {
      const a = j * 1.63;
      stick(
        tree,
        wood,
        [0, 0.96, 0],
        [0.86 * cos(a), 2.42, 0.86 * sin(a)],
        0.15,
        0.087,
      );
    }
    for (let j = 0; j < 16; j++)
      ball(
        tree,
        choose(leaf),
        r(-1.12, 1.12),
        r(2.13, 3.14),
        r(-0.9, 0.9),
        r(0.63, 1.17),
        r(0.6, 1),
        r(0.68, 1),
        j,
        true,
      );
    shade(x, top, z, k * 3.4, k * 2.6, 0.56);
  }
  for (const x of [23.6, 43.68])
    for (const z of [-120, -114, -108, -103]) olive(x, z, r(0.77, 1.22));
  for (const x of [25.25, 30.96, 35.4]) {
    olive(x, -111.98, 0.89);
  }
  for (let j = 0; j < 60; j++) {
    const x = r(23.8, 43.4),
      z = r(-103, -102.14);
    if (Math.abs(x - 33.4) < 1.65) continue;
    ball(env, choose(leaf), x, 0.2, z, 0.56, 0.43, 0.46, j, true);
    for (let i = 0; i < 3; i++)
      ball(
        env,
        choose(["#f54f4f", "#ffb70c", "#fff0bf", "#ee487e"]),
        x + r(-0.31, 0.31),
        0.58,
        z + r(-0.25, 0.25),
        0.15,
        0.15,
        0.15,
        i,
        true,
      );
  }
  for (let j = 0; j < 8; j++)
    box(
      env,
      choose(sand),
      33.4,
      -j * 0.342,
      -101.88 + j * 0.427,
      3.25,
      0.31,
      0.46,
    );
  // Blue and red tesserae lead through the two gaps in the garden wall.
  for (const [x, colour] of [
    [28.4, blue],
    [38.4, red],
  ] as const) {
    for (let j = 0; j < 10; j++) {
      box(env, colour, x, 0.022, -114.22 + j * 0.51, 2.87, 0.047, 0.497);
      for (const s of [-1, 1]) {
        box(
          env,
          milk,
          x + 1.29 * s,
          0.053,
          -114.22 + j * 0.51,
          0.087,
          0.02,
          0.497,
        );
        if (j % 2 === 0)
          box(
            env,
            honey,
            x + 0.18 * s,
            0.056,
            -114 + j * 0.51,
            0.51,
            0.028,
            0.12,
            -s * 0.62,
          );
      }
    }
  }
  for (const [x, n] of [
    [24.73, 3.63],
    [33.4, 5.85],
    [42, 3.2],
  ]) {
    box(env, "#ffdda0", x, 0.38, -112, n, 0.76, 0.84);
    box(env, wood, x, 0.78, -112, n + 0.08, 0.12, 0.91);
    for (let j = 0; j < Math.floor(n * 2); j++) {
      const k = x - n / 2 + j * 0.5 + 0.31;
      ball(env, choose(leaf), k, 0.94, -112, 0.52, 0.31, 0.43, j, true);
      ball(env, "#e7484c", k, 1.14, -111.71, 0.15, 0.12, 0.15, j, true);
    }
  }
  for (const x of [26.55, 30.24, 36.56, 40.24]) {
    box(env, milk, x, 0.86, -112, 0.518, 1.72, 0.65);
    box(env, wood, x, 1.73, -112, 0.68, 0.17, 0.77);
    box(env, x < 33 ? blue : red, x, 2.06, -112, 0.44, 0.44, 0.44, PI / 4);
  }
  // The millstone, bins of wheat, and a striped shade cloth.
  const mill = group(env, 26.49, 0, -106.82);
  cyl(mill, "#856156", 0, 0.37, 0, 0.84, 0.92, 0.73, 16);
  cyl(mill, "#eec189", 0, 0.82, 0, 0.92, 0.87, 0.18, 16);
  for (let i = 0; i < 70; i++)
    ball(
      mill,
      honey,
      r(-0.51, 0.51),
      0.94,
      r(-0.51, 0.51),
      0.064,
      0.055,
      0.037,
      i,
      true,
    );
  for (const x of [24.98, 28.83]) {
    cyl(env, wood, x, 1.43, -108.68, 0.072, 0.112, 2.84);
    ball(env, honey, x, 2.96, -108.68, 0.16);
  }
  for (let i = 0; i < 10; i++) {
    const x = 24.94 + 0.42 * i;
    box(
      env,
      i % 2 ? "#f69630" : milk,
      x,
      2.89,
      -108.84,
      0.426,
      0.097,
      1.71,
    ).rotation.x = 0.15;
    ball(env, i % 2 ? "#ee7b19" : milk, x, 2.68, -108, 0.248, 0.235, 0.083);
  }
  for (let i = 0; i < 6; i++) {
    const x = 25.1 + 0.42 * i,
      z = -105.56 + 0.74 * cos(i);
    ball(
      env,
      choose(["#d69943", "#f6c568", "#b4702a"]),
      x,
      0.38,
      z,
      0.45,
      0.56,
      0.41,
    );
    cyl(env, wood, x, 0.84, z, 0.17, 0.135, 0.14);
  }
  // Stone cloister with gold trimmed festival tables.
  for (let x = 24; x < 44; x++)
    for (let j = 0; j < 6; j++)
      box(
        env,
        choose(sand),
        x + 0.04,
        0.024,
        -121.61 + j * 0.97,
        0.987,
        0.072,
        0.955,
      );
  for (let s of [-1, 1]) {
    const x = 33.57 + s * 7.8;
    box(env, wood, x, 0.91, -118.9, 1.62, 0.24, 4.14);
    box(env, blue, x, 1.036, -118.9, 1.67, 0.077, 4.21);
    for (let j = 0; j < 4; j++) {
      const z = -120.48 + j * 1.02;
      cyl(env, honey, x, 1.12, z, 0.39, 0.36, 0.067, 12);
      for (let k = 0; k < 5; k++)
        ball(
          env,
          j % 2 ? "#75304a" : "#df8229",
          x + r(-0.21, 0.21),
          1.26,
          z + r(-0.17, 0.17),
          0.164,
          0.16,
          0.153,
          k,
          true,
        );
      cyl(env, wood, x - s * 0.568, 1.26, z, 0.14, 0.11, 0.34);
    }
    for (const k of [-1, 1])
      cyl(env, wood, x, 0.46, -118.9 + k * 1.56, 0.151, 0.27, 0.9);
  }
  box(env, "#bd512a", 33.5, 1.82, -121.77, 21.3, 3.72, 0.65);
  for (let i = 0; i < 22; i++) {
    const x = 23.44 + i * 0.96;
    box(env, i % 2 ? blue : "#732746", x, 2.06, -121.39, 0.929, 2.41, 0.09);
    box(env, honey, x, 2.18, -121.31, 0.457, 0.457, 0.08, PI / 4);
  }
  for (let j = 0; j < 7; j++) {
    const x = 23.78 + 3.24 * j;
    cyl(env, "#a92f24", x, 2.09, -120.96, 0.38, 0.306, 4.12, 14);
    for (const y of [0.24, 3.83]) {
      cyl(env, blue, x, y, -120.96, 0.493, 0.494, 0.36, 14);
      cyl(env, honey, x, y + 0.16, -120.96, 0.49, 0.49, 0.068, 14);
    }
    box(env, milk, x, 4.16, -120.96, 1.19, 0.29, 1.31);
  }
  for (let j = 0; j < 66; j++) {
    const x = 22.97 + j * 0.324;
    cyl(
      env,
      choose(["#db4821", "#ef692e", "#f77436"]),
      x,
      4.38,
      -121.93,
      0.193,
      0.19,
      2.53,
      7,
    ).rotation.x = 1.38;
  }
  for (let j = 0; j < 6; j++) {
    const x = 30.35 + j * 0.83,
      z = -117.3;
    cyl(env, wood, x, 0.58, z, 0.088, 0.13, 1.16);
  }
  for (const y of [0.43, 0.92])
    box(env, wood, 32.42, y, -117.3, 4.35, 0.126, 0.135);
  for (const [x, z] of [
    [25.3, -114.72],
    [25.92, -115.37],
    [42, -114.77],
    [41.43, -115.5],
    [34.9, -109.31],
  ])
    pot(env, x, 0, z, r(0.79, 1.24));
  bake(
    env,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    false,
  );
  const stone = group(scene, 26.49, top + 1.01, -106.82);
  cyl(stone, "#997e6e", 0, 0, 0, 0.56, 0.67, 0.25, 16);
  cyl(stone, wood, 0.47, 0.22, 0, 0.061, 0.066, 0.46);
  bake(stone, undefined, false);
  return stone;
}

function heifer() {
  const root = group(scene, 35.8, top, -106.5),
    body = group(root),
    head = group(root, 0, 1.14, 0.86),
    tail = group(root, 0, 1.21, -0.82);
  const tawny = "#ae4f26",
    nose = "#ed9891",
    dark = "#482731";
  ball(body, milk, 0, 0.97, 0, 0.56, 0.56, 1.06);
  ball(body, tawny, 0, 1.05, -0.49, 0.56, 0.49, 0.61);
  ball(body, tawny, 0, 1.02, 0.56, 0.49, 0.51, 0.63);
  for (const d of [-1, 1])
    ball(body, tawny, d * 0.46, 0.97, 0.14, 0.116, 0.232, 0.258);
  cyl(body, red, 0, 1.05, 0.877, 0.34, 0.32, 0.133);
  cyl(body, honey, 0, 0.78, 1.05, 0.09, 0.167, 0.21);
  ball(head, tawny, 0, 0.18, 0.26, 0.419, 0.434, 0.413);
  ball(head, milk, 0, 0.21, 0.56, 0.147, 0.337, 0.132);
  ball(head, nose, 0, -0.027, 0.651, 0.372, 0.218, 0.218);
  for (const s of [-1, 1]) {
    ball(head, dark, s * 0.181, 0.003, 0.833, 0.041, 0.058, 0.036);
    ball(head, dark, s * 0.259, 0.238, 0.543, 0.065, 0.089, 0.053);
    ball(head, white, s * 0.261, 0.266, 0.595, 0.019);
    ball(head, tawny, s * 0.482, 0.395, 0.209, 0.236, 0.104, 0.12).rotation.z =
      0.28 * s;
    stick(
      head,
      milk,
      [s * 0.231, 0.472, 0.256],
      [s * 0.364, 0.71, 0.167],
      0.092,
      0.013,
    );
  }
  stick(tail, tawny, [0, 0, 0], [0, -0.78, -0.256], 0.037);
  ball(tail, dark, 0, -0.79, -0.26, 0.082, 0.18, 0.09);
  for (const part of [head, body, tail]) bake(part, undefined, false);
  const legs: T.Group[] = [];
  for (const x of [-0.269, 0.269])
    for (const z of [-0.583, 0.583]) {
      const limb = group(root, x, 0.74, z);
      cyl(limb, z < 0 ? tawny : milk, 0, -0.279, 0, 0.142, 0.103, 0.57);
      cyl(limb, dark, 0, -0.633, 0.017, 0.106, 0.123, 0.168);
      bake(limb, undefined, false);
      legs.push(limb);
    }
  const shadow = shade(0, top, 0, 1.53, 2.55, 0.56);
  let stride = 0;
  const trail: T.Vector3[] = [];
  const pen = new T.Vector3(33.6, top, -116.46);
  let length = 0;
  return (
    m: Morning,
    reset: boolean,
    t: number,
    dt: number,
    pos: T.Vector3,
  ) => {
    root.visible = shadow.visible =
      m.stage === "yard" || m.stage === "lead" || m.stage === "fold";
    if (!root.visible) return;
    const p = root.position,
      follow = m.stage === "lead" || m.stage === "fold";
    if (reset) {
      trail.length = 0;
      length = 0;
      if (m.helped) p.set(33.6, top, -116.42);
      else if (m.stage === "fold") p.set(pos.x, top, pos.z + 1.83);
      else p.set(35.8, top, -106.5);
      root.rotation.y = -1.06;
    }
    // Measure the trail in world units. At low frame rates one step can
    // span several old footprints, especially as the player turns a corner.
    if (follow) {
      const distance = (trail.at(-1) ?? p).distanceTo(pos);
      if (distance > 0.06) {
        trail.push(pos.clone());
        length += distance;
      }
    } else if (m.helped && !p.equals(pen)) {
      trail.length = 0;
      trail.push(pen);
      length = p.distanceTo(pen);
    }
    let step = 0,
      budget = Math.min(4.5 * dt, Math.max(0, length - (follow ? 2.04 : 0)));
    while (budget > 0 && trail.length) {
      const goal = trail[0],
        d = p.distanceTo(goal);
      const travel = Math.min(budget, d);
      if (d > 0.001) {
        const angle = Math.atan2(goal.x - p.x, goal.z - p.z) - root.rotation.y;
        root.rotation.y +=
          Math.atan2(sin(angle), cos(angle)) * Math.min(1, dt * 10);
      }
      if (d <= budget) {
        p.copy(goal);
        trail.shift();
      } else p.lerp(goal, travel / d);
      step += travel;
      length -= travel;
      budget -= travel;
    }
    stride += step * 4.55;
    legs.forEach(
      (part, i) =>
        (part.rotation.x =
          (i === 0 || i === 3 ? 1 : -1) * sin(stride) * 0.43 * (step ? 1 : 0)),
    );
    body.position.y = step ? 0.036 * Math.abs(sin(stride)) : 0;
    head.rotation.x = follow
      ? 0.13 + 0.073 * sin(stride)
      : 0.33 + 0.24 * cos(t * 1.46);
    head.rotation.y = 0.153 * sin(t * 1.09);
    tail.rotation.z = 0.59 * sin(3 * t);
    shadow.position.set(p.x, top + 0.056, p.z);
    shadow.rotation.z = root.rotation.y;
  };
}
function sign() {
  const eagle = group(scene);
  ball(eagle, "#653625", 0, 0, 0, 0.184, 0.18, 0.54);
  ball(eagle, milk, 0, 0.12, 0.46, 0.149);
  ball(eagle, honey, 0, 0.094, 0.628, 0.092, 0.072, 0.118);
  ball(eagle, white, 0, -0.253, 0.11, 0.137, 0.151, 0.236);
  ball(eagle, white, 0.021, -0.22, 0.326, 0.092);
  bake(eagle, undefined, false);
  const wings = [-1, 1].map((s) => {
    const wing = group(eagle);
    ball(wing, "#78311e", s * 0.55, 0.014, 0, 0.65, 0.084, 0.36);
    for (let i = 0; i < 5; i++)
      ball(
        wing,
        "#402634",
        s * (1.04 + i * 0.059),
        0,
        -0.337 + i * 0.133,
        0.42,
        0.04,
        0.078,
        -s * 0.22,
      );
    bake(wing, undefined, false);
    return wing;
  });
  return (p: T.Vector3, t: number, k: number) => {
    eagle.visible = k < 1;
    eagle.position.set(
      p.x - 3.01 + 6.8 * k,
      top + 3.15 + 0.41 * sin(PI * k),
      p.z + 1.1,
    );
    eagle.rotation.y = PI * 0.49;
    wings.forEach(
      (wing, i) =>
        (wing.rotation.z = (i ? 1 : -1) * (0.29 + 0.51 * sin(t * 8))),
    );
  };
}
export function makeYard(beggar: ReturnType<typeof human>) {
  const first = scene.children.length;
  const stone = garden(),
    cow = heifer(),
    eagle = sign();
  const grain = group(beggar.root, -0.58, 0.87, 0.43);
  cyl(grain, wood, 0, 0, 0, 0.25, 0.166, 0.3);
  for (let j = 0; j < 15; j++)
    ball(
      grain,
      honey,
      r(-0.147, 0.147),
      0.144 + r(0, 0.051),
      r(-0.14, 0.14),
      0.053,
    );
  bake(grain, undefined, false);
  const people = {
    mill: human("weaver"),
    drover: human("trader"),
    heir: human("son"),
    listeners: human("guest"),
    banquet: human("guest"),
    seer: human("bard"),
    neighbour: human("goatherd"),
    worker: human("maid"),
  };
  const basket = group(people.drover.root, -0.42, 0.86, 0.64);
  cyl(basket, "#a65f2e", 0, 0, 0, 0.389, 0.276, 0.33);
  for (let j = 0; j < 6; j++)
    ball(
      basket,
      honey,
      0.18 * cos(j),
      0.21,
      0.18 * sin(j),
      0.124,
      0.112,
      0.158,
    );
  bake(basket, undefined, false);
  const hoof = group(scene);
  cyl(hoof, wood, 0, 0, 0, 0.108, 0.188, 0.42);
  ball(hoof, "#542b28", 0, -0.21, 0.068, 0.197, 0.16, 0.214);
  bake(hoof, undefined, false);
  const root = new T.Group();
  root.add(...scene.children.slice(first));
  scene.add(root);
  let previous: Morning | undefined,
    stage: Morning["stage"] | undefined,
    last = -2,
    spent = 0;
  return (
    m: Morning | undefined,
    t: number,
    dt: number,
    pos: T.Vector3,
    line: number,
    speaker?: string,
  ) => {
    root.visible = !!m;
    grain.visible =
      !!m &&
      (m.grain || m.stage === "lead" || m.stage === "fold") &&
      m.stage !== "feast" &&
      m.stage !== "vision" &&
      m.stage !== "end";
    if (!m) return;
    const reset = previous !== m;
    if (reset || line !== last || stage !== m.stage) spent = 0;
    stage = m.stage;
    spent += dt;
    previous = m;
    last = line;
    const feast = ["feast", "vision", "end"].includes(m.stage);
    const leader = m.stage === "lead" || m.stage === "fold";
    cow(m, reset, t, dt, pos);
    stone.rotation.y = m.milled || m.prayer ? 0.07 : 2.12 * t;
    eagle(pos, t, m.stage === "feast" && line === 0 ? spent / 1.94 : 2);
    const k = Math.min(1, spent / 0.52);
    hoof.visible = m.stage === "feast" && line === 3 && k < 1;
    hoof.position.set(
      38.3 + (pos.x - 38.3) * k * 1.77,
      top + 1.66 + sin(PI * k) * 0.73,
      -118.3 + (pos.z + 118.3) * k * 1.77,
    );
    hoof.rotation.z = k * 8;
    if (hoof.visible) {
      beggar.head.rotation.y = -1.1 * sin(k * PI);
      beggar.head.rotation.x = 0.47 * sin(k * PI);
    }
    if (grain.visible) beggar.arm.rotation.x = -0.91;
    for (const key of Object.keys(people) as (keyof typeof people)[]) {
      const actor = people[key];
      let [x, z]: readonly number[] =
        key === "neighbour"
          ? [27.8, -116.45]
          : key === "worker"
            ? [feast ? 30.42 : 35.12, -117.3 + 1.15 * sin(t * 0.97)]
            : stops20[key];
      if (key === "drover" && (leader || m.met || feast)) {
        x = feast ? 32.02 : 32.3;
        z = feast ? -118.79 : -116.48;
      }
      if (key === "heir" && feast) {
        x = 35.41;
        z = -119.15;
      }
      if (key === "neighbour" && !feast) {
        x = 40.98;
        z = -113.28;
      }
      if (key === "listeners" && m.used >= 2 && !leader) {
        x = 39.53;
        z = -116.42;
      }
      let walking = 0,
        heading = 0;
      if (key === "drover" && !reset) {
        const at = actor.root.position;
        if (at.z > -114 && z < -115) {
          x = 38.4;
          z = -114.5;
        }
        const dx = x - at.x,
          dz = z - at.z,
          d = Math.hypot(dx, dz);
        if (d > 0.02) {
          walking = Math.min(d, dt * 3.6);
          heading = Math.atan2(dx, dz);
          x = at.x + (walking * dx) / d;
          z = at.z + (walking * dz) / d;
        }
      }
      actor.root.position.set(x, top + 0.041, z);
      const near = Math.hypot(x - pos.x, z - pos.z) < 3.35;
      actor.root.rotation.y =
        key === "worker"
          ? cos(t * 0.97) < 0
            ? PI
            : 0
          : key === "mill" && !near
            ? -1.54
            : near || (key === "listeners" && (m.exposed || leader))
              ? Math.atan2(pos.x - x, pos.z - z)
              : x < 32
                ? 1
                : x > 36
                  ? -1
                  : 0.16;
      if (walking) actor.root.rotation.y = heading;
      actor.pose(
        t,
        key === "worker" ? dt * Math.abs(cos(t * 0.97)) : walking,
        dt,
        speaker ===
          {
            mill: "The miller",
            heir: "Telemachus",
            drover: "Philoetius",
            seer: "Theoclymenus",
            listeners: "Amphinomus",
            banquet: "Ctesippus",
            neighbour: "Eurymachus",
            worker: "",
          }[key],
        (key === "heir" && m.cover) || (key === "drover" && m.loyal),
      );
      if (key === "mill" && !m.milled && !m.prayer)
        actor.arm.rotation.x = -1.12 + 0.34 * sin(2.12 * t);
      if (key === "banquet" && hoof.visible)
        actor.arm.rotation.x = -1.81 + 1.74 * k;
      if ((key === "banquet" || key === "neighbour") && m.stage === "vision")
        actor.head.rotation.x = 0.23 + 0.17 * sin(t * 13);
    }
  };
}

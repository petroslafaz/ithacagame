import * as T from "three";
import {
  land,
  scene,
  group,
  shade,
  cyl,
  stick,
  ball,
  box,
  bake,
  sin,
  cos,
  PI,
  tau,
  r,
  choose,
} from "./art";
import { top, solid, rocks } from "./island";
import { pot } from "./scenery";
import { human } from "../people/actors";
import { escort, watched, type Village } from "../story/village";
const tile = ["#bd4820", "#d95824", "#f57b36", "#ce572a"],
  stone = ["#f2c58f", "#ffe6be", "#efbb86", "#ffdaa4"];
const wood = "#783d26",
  blue = "#087989",
  gold = "#ffbd41";
export function square() {
  const town = group(land, 0, top, 0);
  // The paved street widens below the spring.
  box(town, "#d7ab48", 45, -0.28, -4, 32, 0.55, 55);
  for (let i = 0; i < 36; i++)
    for (let j = 0; j < 23; j++) {
      const x = 19 + i * 0.76 + (j % 2) * 0.38,
        z = -12 + 0.66 * j;
      if (x < 24 && Math.abs(z + 5.2) > (x - 18) * 1.24) continue;
      box(
        town,
        choose(stone),
        x,
        -0.068 + r(0, 0.012),
        z,
        0.75,
        0.18,
        0.65,
        r(-0.02, 0.02),
      );
    }
  for (let i = 0; i < 65; i++) {
    const x = r(18, 52),
      z = i % 2 ? r(3.25, 10) : r(-21, -15);
    ball(town, choose(rocks), x, 0.4, z, 1.72, r(0.81, 2.3), 1.52, i);
    for (let j = 0; j < 3; j++)
      ball(
        town,
        choose(["#a7b432", "#7f942f", "#d1c143"]),
        x + r(-1, 1),
        0.68,
        z + r(-0.8, 0.8),
        1.14,
        r(0.9, 2.1),
        1.12,
        i,
        true,
      );
  }
  function poplar(x: number, z: number, h: number) {
    const tree = group(town, x, 0, z);
    solid(x, z, 0.38);
    cyl(tree, wood, 0, h * 0.28, 0, 0.1, 0.22, h * 0.54);
    for (let i = 0; i < 7; i++)
      ball(
        tree,
        choose(["#658841", "#789636", "#b0c447", "#90b347"]),
        0.45 * cos(i * 2),
        h * (0.45 + i * 0.064),
        0.4 * sin(i * 2),
        0.78 - i * 0.056,
        h * 0.255,
        0.65,
        i,
        true,
      );
    shade(x, top, z, 1.15);
  }
  for (const [x, z, h] of [
    [19, -8.6, 6],
    [20.3, -10.4, 7],
    [22.2, -11.4, 6.4],
    [24.6, -10.35, 7.7],
    [25.8, -8.8, 5.5],
    [18.8, 0.15, 4.46],
    [24.77, 1.52, 4.34],
    [30.1, 1.8, 4],
    [38, 1.65, 5],
    [45, -5, 7],
  ])
    poplar(x, z, h);
  // A spring running from the outcrop, with a small votive altar.
  const spring = group(town, 22.5, 0, -8.18);
  for (let i = 0; i < 10; i++)
    ball(
      spring,
      choose(rocks),
      r(-1.52, 1.52),
      0.78,
      r(-1.85, -0.4),
      0.87,
      r(1.1, 2.09),
      0.94,
      i,
    );
  cyl(spring, "#dd995f", 0, 0.22, 0.32, 1.74, 1.86, 0.47, 16);
  cyl(spring, "#11adbd", 0, 0.55, 0.32, 1.56, 1.56, 0.18, 24);
  cyl(spring, "#40d8ce", 0, 0.65, 0.32, 1.17, 1.17, 0.017, 24);
  for (let j = 0; j < 16; j++) {
    const a = (j * tau) / 16;
    box(
      spring,
      choose(stone),
      1.62 * sin(a),
      0.56,
      0.32 + 1.62 * cos(a),
      0.63,
      0.43,
      0.31,
      a,
    );
  }
  box(spring, "#cb8551", 0, 1.55, -0.36, 1.58, 2.06, 1.05);
  box(spring, "#ffe5bb", 0, 2.59, -0.46, 1.92, 0.2, 1.37);
  box(spring, blue, 0, 2.38, -0.04, 1.65, 0.14, 0.52);
  cyl(spring, "#f5c055", 0, 1.99, 0.26, 0.34, 0.34, 0.28, 10).rotation.x =
    PI / 2;
  cyl(spring, "#9f5a26", 0, 1.99, 0.48, 0.17, 0.17, 0.37, 10).rotation.x =
    PI / 2;
  cyl(spring, "#e2832d", 0, 2.93, -0.42, 0.56, 0.24, 0.34);
  for (let i = 0; i < 9; i++)
    ball(
      spring,
      i % 2 ? "#ffb444" : "#feeb9c",
      r(-0.27, 0.27),
      3.13,
      r(-0.49, -0.31),
      0.12,
    );
  pot(spring, -2.23, 0, 0.93, 0.86);
  pot(spring, 1.95, 0, 0.7, 0.65);
  for (let i = 0; i < 19; i++) {
    const a = ((i - 9) / 9) * 1.32;
    ball(
      spring,
      i % 2 ? "#68cfc8" : "#fbf5ce",
      sin(a) * 0.82,
      0.67,
      0.39 + cos(a) * 0.83,
      0.066,
      0.02,
      0.04,
    );
  }
  function house(x: number, z: number, w: number, dye: string) {
    const wall = group(town, x, 0, z);
    box(wall, "#fff0c8", 0, 1.72, 0, w, 3.48, 4.9);
    box(wall, "#d2955c", 0, 0.27, 0, w + 0.12, 0.48, 5.03);
    box(wall, dye, 0, 0.58, 0, w + 0.07, 0.13, 5.06);
    for (let s of [-1, 1]) {
      const slope = group(wall, 0, 3.5, 1.34 * s);
      slope.rotation.x = 0.34 * s;
      box(slope, "#a34526", 0, 0.26, 0, w + 0.76, 0.21, 3.14);
      for (let j = 0; j < w * 4 + 3; j++) {
        const x = j * 0.25 - w / 2 - 0.29;
        cyl(slope, choose(tile), x, 0.39, 0, 0.148, 0.141, 3.21, 7).rotation.x =
          PI / 2;
      }
    }
    box(wall, wood, 0, 1.2, 2.47, 1.55, 2.46, 0.23);
    for (let i = -2; i <= 2; i++)
      box(wall, dye, i * 0.235, 1.1, 2.62, 0.218, 2.24, 0.1);
    ball(wall, gold, 0.29, 1.06, 2.7, 0.08);
    for (let s of [-1, 1]) {
      box(wall, "#533a30", s * w * 0.32, 1.89, 2.52, 0.85, 1.12, 0.13);
      for (const j of [-1, 1])
        box(wall, dye, s * w * 0.32 + j * 0.53, 1.89, 2.61, 0.3, 1.22, 0.12);
      box(wall, "#de9f62", s * w * 0.32, 1.28, 2.72, 1.32, 0.14, 0.47);
      for (let k = 0; k < 12; k++)
        ball(
          wall,
          choose(["#6d9237", "#ba3762", "#dc3476"]),
          s * w * 0.32 + r(-0.46, 0.45),
          r(1.35, 1.7),
          2.81,
          0.16,
        );
    }
    pot(wall, -1.22, 0, 2.96, 0.87);
  }
  house(29, -13.32, 5.8, blue);
  house(22.5, -16.7, 5.8, "#bd4a25");
  house(32.75, -16.8, 5.66, "#43846f");
  house(47, -11, 5.46, blue);
  for (let j = 0; j < 7; j++) {
    const x = 26.58 + j * 0.264;
    box(town, j % 2 ? "#2479a2" : "#399ac0", x, 1.14, -9.87, 0.269, 1.97, 0.16);
    box(town, "#ffd774", x, 0.41, -9.76, 0.26, 0.127, 0.04);
  }
  for (let i = 0; i < 2; i++)
    cyl(town, wood, 26.28 + i * 2.12, 1.18, -9.87, 0.084, 0.105, 2.4);
  stick(town, wood, [26.1, 2.17, -9.87], [28.53, 2.17, -9.87], 0.083);
  function stall(x: number, z: number, colour: string) {
    const g = group(town, x, 0, z);
    for (let i = -1; i <= 1; i += 2)
      cyl(g, wood, i * 1.7, 1.27, 0, 0.082, 0.097, 2.72);
    for (let i = -4; i <= 4; i++) {
      const c = i % 2 ? colour : "#ffefcb";
      box(g, c, i * 0.435, 2.62, 0, 0.44, 0.12, 2.11).rotation.x = 0.21;
      ball(g, c, i * 0.435, 2.33, 1, 0.222, 0.27, 0.088);
    }
    box(g, wood, 0, 0.53, 0.47, 3.45, 1, 0.85);
    box(g, "#dc8b40", 0, 1, 0.5, 3.64, 0.13, 0.99);
    for (let j = 0; j < 16; j++)
      ball(
        g,
        choose(["#fbaf49", "#ffa936", "#d97c20"]),
        (j % 8) * 0.41 - 1.42,
        1.18,
        0.33 + 0.33 * (j % 2),
        0.207,
        0.152,
        0.227,
        j,
      );
    pot(g, -2, 0, 0.74, 0.85);
  }
  stall(32.05, -6.12, "#d34832");
  stall(44, -2.54, "#0d989a");
  // Woven cloth and a border of small flowers below the eaves.
  const mat = group(town, 27.35, 0.06, -8.42, -0.08);
  box(mat, blue, 0, 0, 0, 2.07, 0.02, 2.1);
  for (const d of [-1, 1]) {
    box(mat, "#ffcb65", 0, 0.013, d * 0.84, 2.05, 0.01, 0.084);
    for (let j = -3; j <= 3; j++)
      box(
        mat,
        "#fbedd2",
        j * 0.264,
        0.016,
        d * 0.61,
        0.148,
        0.017,
        0.148,
        0.785,
      );
  }
  for (const [x, z] of [
    [19.6, -7.52],
    [25.4, -7.88],
    [30.88, -9.83],
    [37.34, -9.84],
    [42.6, -9.85],
  ]) {
    pot(town, x, 0, z, 0.76);
    for (let k = 0; k < 14; k++)
      ball(
        town,
        choose(["#639440", "#db3856", "#f39640", "#82a52c"]),
        x + r(-0.31, 0.31),
        r(0.76, 1.16),
        z + r(-0.25, 0.25),
        0.172,
        0.18,
        0.13,
      );
  }
  // Palace wall and both closed approaches.
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 7; j++)
      box(
        town,
        choose(stone),
        32.44 + i * 0.91 + (j % 2) * 0.4,
        0.36 + j * 0.693,
        -12,
        0.897,
        0.68,
        1.83,
      );
  for (let i = 0; i < 16; i++)
    box(town, "#f4c387", 32.42 + i * 0.94, 5.05, -12, 0.62, 0.75, 1.79);
  function gate(x: number, w: number, h: number, color: string) {
    const g = group(town, x, 0, -10.97);
    for (const s of [-1, 1]) {
      box(g, "#ffe3ab", s * (w + 0.25), h * 0.5, 0.07, 0.58, h, 0.77);
      box(g, "#b95829", s * (w + 0.25), h - 0.21, 0.07, 0.69, 0.42, 0.9);
      for (let i = 0; i < 5; i++)
        box(
          g,
          color,
          (s * (i + 0.5) * w) / 5,
          h / 2,
          0.05,
          w / 5 - 0.016,
          h,
          0.38,
        );
      for (let i = 0; i < 3; i++)
        box(
          g,
          "#713928",
          s * w * 0.5,
          0.4 + i * h * 0.36,
          0.32,
          w - 0.035,
          0.169,
          0.11,
        );
      ball(g, gold, s * 0.26, h * 0.49, 0.43, 0.127);
    }
    box(g, "#fece88", 0, h, 0.08, 2 * w + 1.52, 0.42, 1);
    box(g, "#a23823", 0, h + 0.3, 0.08, 2 * w + 1.8, 0.24, 1.28);
  }
  gate(34.65, 0.83, 2.67, "#288877");
  gate(40, 1.68, 4.44, "#93452a");
  for (const x of [37.13, 42.85]) {
    box(town, "#a31d3a", x, 3.56, -10.64, 1.13, 3.12, 0.09);
    box(town, gold, x, 2.22, -10.56, 1.06, 0.12, 0.05);
    box(town, gold, x, 3.46, -10.55, 0.54, 0.54, 0.053).rotation.z = PI / 4;
  }
  for (let i = 0; i < 29; i++) {
    const x = 27.8 + i * 0.48,
      y = 4.35 - 1.07 * sin((i * PI) / 28);
    if (i)
      stick(
        town,
        wood,
        [x - 0.48, 4.35 - 1.07 * sin(((i - 1) * PI) / 28), -8.45],
        [x, y, -8.45],
        0.016,
      );
    if (i % 2 === 1)
      box(
        town,
        choose([blue, "#dc3850", gold]),
        x,
        y - 0.19,
        -8.45,
        0.34,
        0.34,
        0.032,
      ).rotation.z = PI / 4;
  }
  for (let j = 0; j < 37; j++) {
    const x = 18 + j * 0.74,
      z = 2.32 + 0.47 * cos(j * 0.71);
    box(town, choose(stone), x, 0.35, z, 0.76, 0.75, 0.54);
    if (j % 4 === 1) pot(town, x, 0.69, z, 0.65);
    for (let i = 0; i < 6; i++)
      ball(
        town,
        choose(["#83a731", "#c23565", "#ff6667", "#6e9429"]),
        x + r(-0.28, 0.28),
        r(0.49, 0.94),
        z + 0.3,
        0.23,
      );
  }
}
function goat(i: number) {
  const g = group(scene, 24.8 + i * 1.05, top, -4.1 + (i % 2) * 1.02),
    body = group(g);
  const wool = ["#ffebc2", "#d28a52", "#fff7df"][i],
    dark = "#613a31";
  ball(body, wool, 0, 0.69, 0, 0.34, 0.39, 0.6);
  ball(body, wool, 0, 1.02, 0.44, 0.24, 0.37, 0.243);
  ball(body, wool, 0, 1.25, 0.57, 0.246, 0.27, 0.3);
  ball(body, dark, 0, 1.14, 0.787, 0.171, 0.143, 0.135);
  ball(body, wool, 0, 0.99, 0.724, 0.072, 0.194, 0.076);
  stick(body, wool, [0, 0.84, -0.47], [0, 1.03, -0.66], 0.081);
  cyl(body, "#ba3620", 0, 0.977, 0.41, 0.248, 0.262, 0.077);
  ball(body, gold, 0, 0.89, 0.66, 0.068);
  const legs: T.Group[] = [];
  for (const s of [-1, 1]) {
    ball(body, dark, s * 0.156, 1.29, 0.75, 0.047);
    stick(
      body,
      wool,
      [s * 0.16, 1.34, 0.5],
      [s * 0.39, 1.29, 0.39],
      0.085,
      0.047,
    );
    stick(
      body,
      dark,
      [s * 0.122, 1.4, 0.545],
      [s * 0.154, 1.685, 0.41],
      0.063,
      0.044,
    );
    stick(
      body,
      dark,
      [s * 0.154, 1.685, 0.41],
      [s * 0.19, 1.68, 0.26],
      0.044,
      0.012,
    );
    for (const f of [-1, 1]) {
      const leg = group(g, s * 0.17, 0.53, f * 0.333);
      cyl(leg, wool, 0, -0.215, 0, 0.084, 0.05, 0.47);
      ball(leg, dark, 0, -0.46, 0.02, 0.075, 0.093, 0.091);
      bake(leg, undefined, false);
      legs.push(leg);
    }
  }
  bake(body, undefined, false);
  const shadeGoat = shade(0, top, 0, 0.66, 0.83);
  return (
    t: number,
    x: number,
    z: number,
    moving: boolean,
    visible: boolean,
  ) => {
    shadeGoat.visible = g.visible = visible;
    g.position.set(x, top, z);
    shadeGoat.position.set(x, top + 0.048, z);
    g.rotation.y = moving ? 1.57 : -1.19 + sin(t * 0.87 + i) * 0.43;
    body.rotation.x = 0.085 * sin(t * 3 + i) + (moving ? 0 : 0.3);
    legs.forEach(
      (l, j) =>
        (l.rotation.x = moving
          ? 0.63 * sin(14 * t + i) * (j === 0 || j === 3 ? 1 : -1)
          : 0),
    );
  };
}
export function townspeople(beggar: ReturnType<typeof human>) {
  const mel = human("goatherd"),
    woman = human("weaver"),
    baker = human("baker"),
    neighbour = human("hand"),
    visitor = human("trader"),
    keeper = human("servant");
  const flock = [0, 1, 2].map(goat);
  const jar = group(beggar.root, -0.53, 0.86, 0.42);
  pot(jar, 0, -0.26, 0, 0.68);
  bake(jar, undefined, false);
  const loaves = group(beggar.root, 0, 0.97, -0.56);
  cyl(loaves, "#b65a20", 0, 0, 0, 0.43, 0.31, 0.51);
  for (let i = -1; i <= 1; i++)
    ball(loaves, "#ffbd51", i * 0.217, 0.31, 0, 0.13, 0.31, 0.14).rotation.z =
      -i * 0.38;
  bake(loaves, undefined, false);
  const drops = Array.from({ length: 23 }, () => {
    const m = new T.Mesh(
      new T.IcosahedronGeometry(0.092),
      new T.MeshBasicMaterial({ color: "#a5fff9" }),
    );
    scene.add(m);
    return m;
  });
  let elapsed = 0,
    prev: Village | undefined;
  return (
    t: number,
    dt: number,
    v: Village | undefined,
    pos: T.Vector3,
    speaking: string | undefined,
  ) => {
    const active = !!v;
    if (prev !== v || !v?.response) elapsed = v?.response ? 6 : 0;
    else elapsed += dt;
    prev = v;
    const walk = Math.min(1, elapsed / 5.3);
    const pose = (
      a: typeof mel,
      x: number,
      z: number,
      visible = true,
      moving = false,
      wave = false,
    ) => {
      const p = a.root.position;
      p.set(x, top, z);
      a.root.visible = visible && active;
      a.root.rotation.y = moving
        ? Math.PI / 2
        : Math.atan2(pos.x - x, pos.z - z);
      a.pose(
        t,
        moving ? dt * 3 : 0,
        dt,
        a === mel && speaking === "Melanthius",
        wave,
      );
    };
    pose(
      mel,
      23.45 + 17 * walk,
      -5.12 + 1.22 * walk + sin(walk * PI) * 0.9,
      walk < 1,
      walk > 0,
    );
    pose(woman, 28.85, -9.23, true, false, !!v?.help);
    pose(baker, 32.65, -4.1, true, false, !!v?.bread);
    pose(neighbour, 36.2, -5.15, !v?.message, false, !!v?.calmed);
    pose(
      visitor,
      35.7 + 1.3 * sin(t * 0.57),
      -2.76 + 0.3 * cos(t),
      true,
      false,
      !!v?.help,
    );
    pose(keeper, 40.9, -9.09, !!v && watched(v));
    flock.forEach((f, i) =>
      f(
        t,
        24.64 + i * 1.14 + walk * 13.63,
        -3.99 + (i % 2) * 1.1 + 0.53 * walk,
        walk > 0 && walk < 1,
        active && v!.used < 2,
      ),
    );
    jar.visible = !!v?.water;
    loaves.visible = !!v?.bread;
    drops.forEach((m, i) => {
      const u = (i / drops.length + t * 1.6) % 1;
      m.visible = pos.x > 6;
      m.position.set(
        22.5 + 0.052 * sin(i * 7),
        top + 1.98 - u * u * 1.32,
        -7.53 + 0.59 * u,
      );
      m.scale.setScalar(0.72 + 0.51 * u);
    });
  };
}

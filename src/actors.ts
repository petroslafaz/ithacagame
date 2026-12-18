import {
  group,
  scene,
  box,
  ball,
  cyl,
  stick,
  faces,
  bake,
  shade,
  r,
  sin,
  cos,
  PI,
  tau,
} from "./art";
import { top } from "./island";

export function human(
  role:
    | "queen"
    | "nurse"
    | "maid"
    | "king"
    | "beggar"
    | "farmer"
    | "shepherd"
    | "son"
    | "hand"
    | "goatherd"
    | "weaver"
    | "baker"
    | "trader"
    | "servant"
    | "medon"
    | "bard"
    | "guest"
    | "antinous",
  dawn = false,
) {
  const player = role === "beggar",
    woman = role === "queen" || role === "nurse" || role === "maid",
    youth =
      woman ||
      role === "guest" ||
      role === "weaver" ||
      role === "son" ||
      role === "hand" ||
      role === "shepherd";

  const root = group(scene),
    torso = group(root),
    body = group(torso),
    head = group(torso, 0, 1.72, 0.12);
  root.name = role;
  const cloak = group(torso, 0, 1.41, 0),
    fabric = group(cloak, 0, -1.41, 0);
  const legs: ReturnType<typeof group>[] = [],
    arms: typeof legs = [];
  const skin = "#db7d42",
    tunic = {
      king: "#932f40",
      queen: "#97295e",
      nurse: "#477d86",
      maid: "#ba5727",
      medon: "#35877b",
      guest: "#97589c",
      antinous: "#751630",
      bard: "#4286ae",
      weaver: "#1489a6",
      baker: "#f5e4bd",
      goatherd: "#824040",
      trader: "#658446",
      servant: "#702c52",
      hand: "#ffc363",
      beggar: "#544575",
      farmer: "#de6321",
      son: "#ffebba",
      shepherd: "#4ba692",
    }[role],
    hems = role === "son" ? "#304079" : player ? "#242056" : "#8f411e",
    hair =
      role === "nurse"
        ? "#efe4cc"
        : role === "bard"
          ? "#ddd1a4"
          : role === "trader"
            ? "#81786e"
            : role === "farmer"
              ? "#e4dbcb"
              : player
                ? "#b5a89f"
                : role === "shepherd"
                  ? "#7d3a1f"
                  : "#332438";
  const staff = group(root);
  cyl(body, tunic, 0, 0.975, 0, 0.325, 0.463, 0.732, 11);
  cyl(body, hems, 0, 0.634, 0, 0.457, 0.475, 0.074, 11);
  cyl(body, "#f9b456", 0, 0.685, 0, 0.453, 0.457, 0.024, 11);
  ball(body, tunic, 0, 1.245, 0.006, 0.442, 0.31, 0.331);
  cyl(body, "#682f1e", 0, 0.974, 0, 0.402, 0.422, 0.133, 11);
  box(body, "#e5a144", 0, 0.994, 0.4, 0.21, 0.135, 0.057);
  ball(body, "#995428", -0.361, 0.913, 0.241, 0.16, 0.21, 0.12);
  if (player) {
    // Panels flare out behind him, with uneven gold-edged stitching
    for (let i = 0; i < 10; i++) {
      const point = (j: number, h: number): [number, number, number] => {
        const a = (j / 10 - 0.5) * 3.76;
        return [
          sin(a) * (0.47 + h * 0.16),
          1.413 - h * (1.02 + 0.093 * sin(j * 4)),
          -cos(a) * (0.352 + h * 0.3) - h * 0.136,
        ];
      };
      let A = point(i, 0),
        B = point(i + 1, 0),
        C = point(i, 1),
        D = point(i + 1, 1);
      faces(fabric, i % 3 == 1 ? "#31275d" : "#3b3277", [A, C, D, A, B, D]);
      stick(fabric, "#c18943", C, D, 0.013);
      if (i === 5)
        for (let j = 0; j < 9; j++) {
          const [x, y, z] = point(i, j / 10);
          stick(
            fabric,
            "#e89c55",
            [x - 0.044, y - 0.02, z - 0.024],
            [x + 0.05, y + 0.02, z - 0.024],
            0.01,
          );
        }
    }
  }
  if (player) bake(fabric, undefined, false);
  for (const s of [-1, 1]) {
    let leg = group(root, s * 0.185, 0.74, 0),
      arm = group(torso, s * 0.39, 1.32, 0);
    cyl(leg, skin, 0, -0.318, 0, 0.134, 0.103, 0.553);
    cyl(leg, "#713922", 0, -0.534, 0, 0.12, 0.104, 0.16);
    cyl(leg, "#d89856", 0, -0.48, 0, 0.122, 0.117, 0.039);
    ball(leg, "#522923", 0, -0.651, 0.045, 0.143, 0.102, 0.21);
    ball(leg, skin, 0, -0.625, 0.115, 0.129, 0.069, 0.145);
    box(leg, "#8d4728", 0, -0.57, 0.085, 0.244, 0.062, 0.076);
    bake(leg, undefined, false);
    legs.push(leg);
    const reach = s == 1 && player ? 0.475 : 0.197;
    stick(arm, skin, [0, 0, 0], [s * 0.114, -0.334, 0.076], 0.119, 0.108);
    stick(
      arm,
      skin,
      [s * 0.114, -0.334, 0.076],
      [s * 0.137, -0.43, reach],
      0.113,
      0.081,
    );
    ball(arm, skin, s * 0.137, -0.43, reach, 0.122, 0.126, 0.12);
    stick(arm, tunic, [0, 0.02, 0], [s * 0.07, -0.211, 0.047], 0.175, 0.15);
    if (role === "farmer" && s === -1) {
      const p = group(arm, -0.15, -0.85, 0.23);
      cyl(p, "#9c542f", 0, 0, 0, 0.24, 0.192, 0.36);
      cyl(p, "#653219", 0, 0.182, 0, 0.196, 0.19, 0.012);
      for (let i of [-1, 1]) {
        cyl(
          p,
          "#402e2b",
          0,
          0.11 * i,
          0,
          0.23 + 0.017 * i,
          0.228 + 0.017 * i,
          0.046,
        );
        stick(p, "#593522", [0.216 * i, 0.147, 0], [0, 0.42, 0], 0.026);
      }
    }
    bake(arm, undefined, false);
    if (s === 1 && (player || role === "shepherd")) {
      arm.add(staff);
      stick(
        staff,
        "#783c21",
        [0.145, -1.303, 0.56],
        [0.145, 0.176, 0.44],
        0.043,
        0.051,
      );
      stick(
        staff,
        "#874b26",
        [0.145, 0.14, 0.44],
        [0.187, 0.31, 0.482],
        0.057,
        0.062,
      );
      stick(
        staff,
        "#efac53",
        [0.145, 0.018, 0.45],
        [0.145, 0.102, 0.444],
        0.057,
      );
      if (youth) {
        stick(staff, "#874b26", [0.187, 0.31, 0.482], [0.28, 0.57, 0.48], 0.06);
        stick(staff, "#874b26", [0.28, 0.57, 0.48], [0.5, 0.52, 0.48], 0.06);
        stick(staff, "#874b26", [0.5, 0.52, 0.48], [0.53, 0.4, 0.48], 0.06);
      }
      bake(staff, undefined, false);
    }
    arms.push(arm);
  }
  ball(
    body,
    {
      king: "#ba3644",
      queen: "#ee4773",
      nurse: "#89c9be",
      maid: "#dd8b37",
      medon: "#ffcc81",
      guest: "#dab2dd",
      antinous: "#cb2c33",
      bard: "#ffe2aa",
      weaver: "#57c9cd",
      baker: "#ce6334",
      goatherd: "#b72431",
      trader: "#efa43d",
      servant: "#a53b51",
      hand: "#bc4433",
      beggar: "#574b9d",
      farmer: "#ffae30",
      shepherd: "#f1c47c",
      son: "#405193",
    }[role],
    0,
    1.432,
    0.014,
    0.524,
    0.197,
    0.464,
  );
  ball(body, "#f9c154", -0.285, 1.456, 0.368, 0.093);
  ball(head, hair, 0, 0.03, -0.053, 0.446, 0.472, 0.427);
  ball(head, skin, 0, -0.015, 0.093, 0.381, 0.403, 0.358);
  if (!youth) ball(head, hair, 0, -0.242, 0.215, 0.379, 0.337, 0.302);
  const eyes = group(head);
  for (let s of [-1, 1]) {
    ball(head, skin, s * 0.372, -0.006, 0.09, 0.086, 0.124, 0.079);
    ball(
      dawn ? eyes : head,
      "#211828",
      s * 0.157,
      0.034,
      dawn ? 0.431 : 0.41,
      dawn ? 0.05 : 0.037,
      0.065,
      0.033,
    );
    ball(
      dawn ? eyes : head,
      "#fff3c5",
      s * 0.16,
      0.06,
      dawn ? 0.467 : 0.436,
      0.011,
    );
    ball(
      head,
      role !== "farmer" ? hair : "#817060",
      s * 0.161,
      0.127,
      0.399,
      0.122,
      0.044,
      0.039,
    ).rotation.z = 0.16 * s;
    if (youth) continue;
    ball(
      head,
      role === "king" ? "#271c29" : "#ffedcb",
      s * 0.088,
      -0.154,
      0.497,
      0.143,
      0.063,
      0.066,
    ).rotation.z = -0.27 * s;
    for (let i = 0; i < 4; i++)
      ball(
        head,
        hair,
        s * (0.31 - i * 0.077),
        -0.22 - i * 0.041,
        0.322 + i * 0.037,
        0.096,
        0.16,
        0.083,
      );
  }
  ball(head, skin, 0, -0.059, 0.476, 0.087, 0.111, 0.103);
  for (let i = 0; i < 11; i++)
    ball(
      head,
      hair,
      0.341 * sin(i * 2),
      0.24 + 0.04 * sin(i * 4),
      0.32 * cos(i * 2) + 0.026,
      0.131,
      0.159,
      0.127,
    );
  if (player) {
    ball(head, "#433581", 0, 0.09, -0.126, 0.521, 0.538, 0.501);
    ball(head, "#564794", 0, 0.327, 0.04, 0.473, 0.236, 0.442);
    for (let s of [-1, 1]) {
      ball(
        head,
        "#4f408e",
        s * 0.403,
        0.026,
        0.112,
        0.109,
        0.367,
        0.197,
      ).rotation.z = s * 0.25;
    }
    for (let i = 0; i < 10; i++)
      stick(
        head,
        "#e5a04f",
        [
          -0.03,
          0.084 + 0.531 * sin(i * 0.213),
          -0.122 - 0.503 * cos(i * 0.213),
        ],
        [
          0.048,
          0.101 + 0.531 * sin(i * 0.213),
          -0.118 - 0.503 * cos(i * 0.213),
        ],
        0.012,
      );
  } else {
    if (youth) ball(head, "#933f2f", 0, -0.149, 0.423, 0.064, 0.015, 0.036);
    const mantle =
      role === "queen"
        ? "#561149"
        : role === "nurse"
          ? "#234658"
          : role === "maid"
            ? "#862426"
            : role === "antinous"
              ? "#7d1230"
              : role === "guest"
                ? "#794080"
                : role === "medon"
                  ? "#086655"
                  : role === "bard"
                    ? "#006386"
                    : role === "weaver"
                      ? "#047e9a"
                      : role === "goatherd"
                        ? "#611b39"
                        : role === "son"
                          ? "#3d4781"
                          : role === "shepherd"
                            ? "#348777"
                            : role === "king"
                              ? dawn
                                ? "#383372"
                                : "#a41235"
                              : "#b64621";
    cyl(
      head,
      role === "king" ? "#f4ac37" : mantle,
      0,
      0.225,
      0,
      0.455,
      0.461,
      0.076,
      14,
    );
    if (woman) {
      const royal = role === "queen",
        silver = role === "nurse",
        trim = royal ? "#ffcb53" : "#fff0c7";
      cyl(body, tunic, 0, 0.59, 0, 0.365, 0.55, 1.03, 14);
      cyl(body, trim, 0, 0.17, 0, 0.543, 0.56, 0.062, 14);
      ball(head, hair, 0, 0.26, -0.402, 0.347, 0.32, 0.34);
      for (const side of [-1, 1]) {
        ball(head, trim, side * 0.413, -0.1, 0.124, 0.061, 0.088, 0.062);
        if (royal)
          for (let j = 0; j < 3; j++)
            ball(
              head,
              hair,
              side * 0.389,
              -j * 0.142,
              0.016,
              0.105,
              0.132,
              0.119,
            );
      }
      cyl(head, trim, 0, 0.298, 0, 0.454, 0.481, 0.105, 16);
      if (royal) {
        ball(head, "#1ad3c2", 0, 0.3, 0.478, 0.088, 0.122, 0.05);
        for (let j = -3; j <= 3; j++)
          ball(
            head,
            trim,
            0.409 * sin(j * 0.41),
            0.39,
            0.415 * cos(j * 0.41),
            0.047,
            0.092,
            0.059,
          );
        ball(body, mantle, 0, 1.24, -0.291, 0.53, 1.04, 0.257);
      } else if (silver)
        ball(head, "#fbefca", 0, 0.36, -0.075, 0.472, 0.214, 0.461);
    }
    if (role === "weaver") {
      cyl(body, tunic, 0, 0.68, 0, 0.38, 0.51, 0.91, 11);
      ball(head, hair, 0, 0.22, -0.46, 0.28);
      ball(head, "#0995a2", 0, 0.33, -0.054, 0.481, 0.227, 0.446);
      for (let s of [-1, 1])
        ball(head, "#ffca4c", s * 0.385, -0.11, 0.136, 0.052);
    }
    if (role === "baker")
      ball(head, "#ffefd0", 0, 0.32, -0.06, 0.49, 0.25, 0.49);
    if (role === "antinous" || role === "guest") {
      cyl(head, "#ffbd3e", 0, 0.27, 0, 0.478, 0.483, 0.072, 15);
      for (let i = -3; i <= 3; i++)
        ball(
          head,
          "#ffd969",
          0.44 * sin(i * 0.38),
          0.34,
          0.44 * cos(i * 0.38),
          0.07,
          0.133,
          0.04,
        ).rotation.z = -0.68;
    }
    if (role === "goatherd" || role === "antinous") {
      for (let s of [-1, 1])
        ball(
          head,
          "#1d1321",
          s * 0.147,
          0.116,
          0.429,
          0.142,
          0.04,
          0.03,
        ).rotation.z = s * 0.34;
    }
    if (role === "hand" || role === "trader") {
      cyl(head, "#cc802d", 0, 0.305, 0, 0.62, 0.64, 0.057, 14);
      cyl(head, "#eab054", 0, 0.422, 0, 0.24, 0.44, 0.24, 12);
      cyl(head, "#9b3e23", 0, 0.375, 0, 0.385, 0.43, 0.072, 12);
    } else if (role !== "farmer") {
      ball(body, mantle, 0, 0.95, -0.334, 0.47, 0.73, 0.205);
      stick(body, mantle, [0.33, 1.43, 0.18], [-0.28, 1.05, 0.28], 0.118);
      ball(body, "#ffcc5f", 0.25, 1.41, 0.391, 0.09);
    }
    if (youth)
      root.scale.setScalar(
        role === "queen" ? 1.04 : role === "son" ? 0.94 : 0.88,
      );
  }
  const dropped = group(root, 0.78, 0.079, 0);
  if (player) {
    stick(dropped, "#773c21", [0, 0, -0.8], [0, 0, 0.8], 0.05);
    stick(dropped, "#efac53", [0, 0, 0.48], [0, 0, 0.59], 0.058);
  }
  if (player) bake(dropped, undefined, false);
  if (dawn) {
    head.remove(eyes);
    bake(eyes, undefined, false);
    for (let i = 0; i < 18; i++) {
      const a = (i * tau) / 18;
      ball(
        head,
        i % 3 ? "#362332" : "#4b2b2b",
        sin(a) * 0.325,
        0.381,
        cos(a) * 0.32,
        0.134,
        0.125,
        0.121,
      );
    }
    ball(head, hair, 0, 0.425, -0.25, 0.286, 0.235, 0.284);
    cyl(head, "#ffbd48", 0, 0.248, 0, 0.483, 0.492, 0.078, 18);
  }
  bake(body, undefined, false);
  bake(head, undefined, false);
  if (dawn) head.add(eyes);
  const shadow = shade(0, 0, 0, 0.68, 0.51, 0.55);
  let gait = 0,
    walk = 0,
    speaking = 0;
  function pose(
    t: number,
    moving: number,
    dt: number,
    talking = false,
    greeting = false,
    crouch = false,
    hug = false,
  ) {
    const ease = 1 - Math.exp(-dt * 14);
    gait += moving * 3.44;
    walk += (Number(moving > 0) - walk) * ease;
    speaking += (Number(talking) - speaking) * ease;
    const beat = sin(gait);
    const lift = cos(gait);
    torso.position.y = 0.018 * sin(2.61 * t) + 0.061 * Math.abs(lift) * walk;
    torso.rotation.x = player ? 0.084 + 0.062 * walk : 0.007;
    torso.rotation.y = 0.07 * beat * walk;
    torso.rotation.z = 0.027 * beat * walk;
    head.rotation.y = 0.124 * sin(t * 1.52) * (1 - speaking);
    head.rotation.x =
      0.042 * cos(t * 2.38) + speaking * 0.105 * sin(t * 7) - walk * 0.074;
    cloak.rotation.x =
      0.067 + 0.21 * walk + 0.053 * sin(t * 3) + 0.053 * lift * walk;
    cloak.rotation.z = 0.047 * sin(3 * t) + 0.088 * beat * walk;
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      legs[i].rotation.x = side * beat * 0.59 * walk;
      legs[i].position.y =
        0.74 +
        0.097 * Math.max(0, -lift * side) * walk -
        0.083 * beat * beat * walk;
      const free = player ? i === 0 : i === 1;
      const gesture = free ? speaking * (0.8 + 0.33 * sin(4 * t)) : 0;
      arms[i].rotation.x =
        -side * beat * (free ? 0.43 : 0.154) * walk - gesture;
      arms[i].rotation.z = side * gesture * 0.32;
    }
    if (greeting) {
      const wave = 0.5 + 0.5 * sin(t * 2);
      arms[1].rotation.z += wave * (2.25 + 0.24 * sin(t * 10));
    }
    shadow.visible = root.visible;
    dropped.visible = crouch;
    staff.visible = !crouch;
    if (crouch) {
      torso.position.y -= 0.44;
      torso.rotation.x = 0.32;
      for (const leg of legs) {
        leg.position.y -= 0.44;
        leg.rotation.x = -1.21;
      }
    }
    if (hug) {
      arms[0].rotation.x = arms[1].rotation.x = -1.02;
      arms[0].rotation.z = -0.42;
      arms[1].rotation.z = 0.42;
      head.rotation.y = 0.65;
      torso.rotation.x = -0.06;
    }
    shadow.position.copy(root.position);
    shadow.position.y += 0.025;
  }
  return {
    root,
    pose,
    head,
    arm: arms[0],
    right: arms[1],
    eyes,
    legs,
    torso,
    shadow,
  };
}
export function pigs() {
  return [
    [10.5, -7.7],
    [12, -9.22],
    [13.41, -7.86],
  ].map(([x, z], j) => {
    const p = group(scene),
      g = group(p),
      head = group(p, 0, 0.49, 0.51);
    const pink = j == 0 ? "#ffb680" : "#fc8a72";
    ball(g, pink, 0, 0.494, 0, 0.384, 0.379, 0.62);
    for (let s of [-1, 1]) {
      for (let b of [-1, 1])
        cyl(g, pink, s * 0.186, 0.17, b * 0.31, 0.103, 0.078, 0.31);
      ball(head, "#30202b", 0.137 * s, 0.044, 0.245, 0.034);
      ball(head, "#d5534c", 0.049 * s, -0.058, 0.36, 0.022, 0.041, 0.02);
      cyl(
        head,
        "#df6057",
        s * 0.208,
        0.227,
        0,
        0.012,
        0.119,
        0.234,
        4,
      ).rotation.z = -0.42 * s;
    }
    ball(head, pink, 0, 0, 0, 0.312, 0.29, 0.283);
    ball(head, "#ffac94", 0, -0.059, 0.301, 0.153, 0.106, 0.075);
    if (!j)
      for (let s of [-1, 1])
        ball(g, "#814938", 0.243 * s, 0.67, 0.16 * s, 0.142, 0.169, 0.163);
    bake(g, undefined, false);
    bake(head, undefined, false);
    const shadow = shade(x, top + 0.05, z, 0.615, 0.634);
    return (t: number) => {
      const a = t * 0.56 + j * 2;
      p.position.set(x + 0.39 * sin(a), top + 0.05, z + 0.34 * cos(a));
      p.rotation.y = a + PI / 2;
      head.rotation.x = 0.24 + 0.37 * sin(a * 4);
      shadow.position.x = p.position.x;
      shadow.position.z = p.position.z;
    };
  });
}

// Each wing pivots independently around its root.
export function wildlife() {
  const butterflies = [
    [-1.1, -1.7],
    [5.9, -2.4],
    [1.3, -5.54],
    [10, -3.7],
    [3.7, 4.9],
  ].map(([x, z], i) => {
    const p = group(scene),
      wings = [-1, 1].map((s) => {
        const wing = group(p);
        ball(
          wing,
          i % 2 ? "#f78016" : "#fffcda",
          s * 0.091,
          0,
          0.035,
          0.083,
          0.017,
          0.102,
        );
        ball(wing, "#ffbc2a", s * 0.061, 0, -0.046, 0.06, 0.019, 0.061);
        bake(wing, undefined, false);
        return { wing, s };
      });
    return (t: number) => {
      const a = t * 1.39 + i * 2;
      p.position.set(
        x + 0.49 * sin(a),
        (i === 0 || i == 4 ? 0 : top) + 0.78 + 0.32 * cos(a * 1.5),
        z + 0.29 * cos(a),
      );
      p.rotation.y = a + PI / 2;
      for (let { s, wing } of wings)
        wing.rotation.z = s * (0.35 + 0.88 * sin(t * 18 + i));
    };
  });
  const gull = group(scene);
  const body = group(gull);
  ball(body, "#fff9ec", 0, 0, 0, 0.092, 0.095, 0.292);
  ball(body, "#fff9ef", 0, 0.056, 0.196, 0.077, 0.08, 0.113);
  stick(body, "#ffaf27", [0, 0.043, 0.26], [0, 0.04, 0.379], 0.04, 0.008);
  bake(body, undefined, false);
  const wings = [-1, 1].map((s) => {
    const wing = group(gull);
    const tip: [number, number, number] = [s * 0.56, 0.154, 0];
    faces(wing, "#f3f3f2", [
      [0, 0, -0.135],
      [0, 0, 0.12],
      tip,
      [0, 0, -0.135],
      tip,
      [s * 0.45, 0.115, -0.17],
      [s * 0.45, 0.115, -0.17],
      tip,
      [s * 0.92, 0.08, -0.145],
    ]);
    faces(wing, "#2e3946", [
      tip,
      [s * 0.92, 0.08, -0.145],
      [s * 1.11, 0.04, -0.211],
    ]);
    bake(wing, undefined, false);
    return { wing, s };
  });
  const shadow = shade(0, 0, 0, 0.94, 0.28, 0.19);
  return (t: number) => {
    butterflies.forEach((update) => update(t));
    const a = t * 0.192 - 0.64;
    gull.position.set(
      -13 + 4.2 * cos(a),
      2.2 + 0.5 * sin(2 * a),
      -6 + 13 * sin(a),
    );
    gull.rotation.y = Math.atan2(-4.2 * sin(a), 13 * cos(a));
    gull.rotation.z = 0.19 * sin(a);
    for (const { wing, s } of wings)
      wing.rotation.z = s * 0.45 * sin(6 * t) * Math.max(0, sin(t * 1.5));
    shadow.position.set(gull.position.x + 0.5, 0.024, gull.position.z);
  };
}

// A small rotating pool of sandal prints leaves the recent route visible.
export function footsteps() {
  const marks = Array.from({ length: 22 }, () => ({
    mesh: shade(0, 0, 0, 0.105, 0.216, 0.45),
    at: -100,
  }));
  let count = 0,
    distance = 0;
  function reset() {
    for (const m of marks) m.at = -100;
    count = 0;
    distance = 0;
  }
  function update(t: number, step: number, hero: ReturnType<typeof human>) {
    distance += step;
    if (distance > 0.78) {
      distance %= 0.78;
      const { position, rotation } = hero.root;
      if (position.y === 0) {
        const m = marks[count % marks.length],
          l = count % 2 ? 0.18 : -0.18;
        count++;
        m.at = t;
        m.mesh.position.set(
          position.x + l * cos(rotation.y) - 0.23 * sin(rotation.y),
          0.033,
          position.z - l * sin(rotation.y) - 0.23 * cos(rotation.y),
        );
        m.mesh.rotation.order = "YXZ";
        m.mesh.rotation.y = rotation.y;
      }
    }
    for (const m of marks) {
      const f = Math.min(1, Math.max(0, (11 - t + m.at) * 0.25));
      m.mesh.visible = f > 0;
      if (f) m.mesh.scale.set(0.11 * f, 0.235 * f, 1);
    }
  }
  return { reset, update };
}

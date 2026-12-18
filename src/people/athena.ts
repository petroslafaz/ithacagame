import {
  group,
  scene,
  ball,
  stick,
  cyl,
  shade,
  cos,
  sin,
  bake,
  tau,
} from "../world/art";
import * as T from "three";

// A diadem of olive leaves, a teal mantle and an owl perched on her wrist.
export function athena() {
  const root = group(scene, -2.15, 0, 0.03, 0.57),
    robe = group(root),
    head = group(root, 0, 1.98, 0),
    owl = group(root, -0.87, 1.58, 0.34);
  const skin = "#c67745",
    gold = "#ffbe39",
    hair = "#432437",
    ivory = "#fff2cb",
    blue = "#097b88";
  const shadow = shade(-2.15, 0, 0.03, 0.87, 0.64, 0.44);
  cyl(robe, ivory, 0, 0.75, 0, 0.28, 0.53, 1.43, 14);
  cyl(robe, gold, 0, 0.126, 0, 0.54, 0.548, 0.083, 14);
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12,
      x = sin(a),
      z = cos(a);
    stick(
      robe,
      i % 2 ? "#ffe9ac" : "#fffae1",
      [0.47 * x, 0.16, 0.47 * z],
      [0.26 * x, 1.22, 0.26 * z],
      0.062,
      0.041,
    );
  }
  ball(robe, ivory, 0, 1.44, 0, 0.447, 0.405, 0.32);
  cyl(robe, gold, 0, 1.13, 0, 0.358, 0.38, 0.128, 12);
  ball(robe, blue, 0, 1.02, -0.32, 0.49, 0.96, 0.244);
  stick(robe, blue, [0.33, 1.68, 0.11], [-0.31, 1.15, 0.19], 0.185, 0.109);
  ball(robe, gold, 0.317, 1.613, 0.263, 0.115, 0.11, 0.061);
  for (const s of [-1, 1]) {
    stick(
      robe,
      ivory,
      [0.346 * s, 1.58, 0],
      [0.476 * s, 1.355, 0.04],
      0.189,
      0.134,
    );
    stick(
      robe,
      skin,
      [0.476 * s, 1.355, 0.04],
      [s * 0.58, 1.104, 0.16],
      0.101,
      0.088,
    );
    const end: [number, number, number] =
      s < 0 ? [-0.87, 1.48, 0.34] : [0.52, 0.84, 0.26];
    stick(robe, skin, [s * 0.58, 1.104, 0.16], end, 0.089, 0.082);
    ball(robe, skin, ...end, 0.105);
    cyl(robe, gold, s * 0.58, 1.104, 0.16, 0.107, 0.107, 0.103);
    ball(robe, hair, 0.337 * s, 1.71, -0.168, 0.162, 0.351, 0.183);
  }
  ball(head, hair, 0, 0.137, -0.079, 0.496, 0.541, 0.43);
  ball(head, hair, 0, 0.385, -0.321, 0.324);
  ball(head, skin, 0, 0, 0.095, 0.402, 0.438, 0.368);
  ball(head, skin, 0, -0.09, 0.455, 0.065, 0.072, 0.061);
  ball(head, "#963d30", 0, -0.204, 0.402, 0.071, 0.02, 0.018);
  cyl(head, gold, 0, 0.35, 0, 0.464, 0.47, 0.067, 16);
  for (const s of [-1, 1]) {
    ball(head, hair, s * 0.22, 0.304, 0.292, 0.257, 0.144, 0.135).rotation.z =
      -0.4 * s;
    ball(head, "#273036", s * 0.159, 0.018, 0.433, 0.046, 0.071, 0.029);
    ball(head, "#fff9c2", s * 0.15, 0.04, 0.461, 0.014);
    ball(head, hair, s * 0.171, 0.13, 0.417, 0.097, 0.025, 0.022).rotation.z =
      0.12 * s;
    ball(head, gold, s * 0.402, -0.125, 0.109, 0.048, 0.103, 0.048);
    for (let i = 0; i < 5; i++) {
      let a = 0.14 + i * 0.33;
      ball(
        head,
        gold,
        0.473 * sin(a) * s,
        0.42,
        0.468 * cos(a),
        0.077,
        0.148,
        0.05,
        a * s,
        true,
      ).rotation.z = -s * 0.84;
    }
  }
  ball(head, "#11a8b4", 0, 0.359, 0.461, 0.067, 0.099, 0.054);
  ball(owl, "#70452f", 0, 0.18, 0, 0.215, 0.261, 0.2);
  ball(owl, "#e7c083", 0, 0.173, 0.111, 0.157, 0.207, 0.112);
  ball(owl, "#965933", 0, 0.414, 0, 0.264, 0.195, 0.217);
  for (const s of [-1, 1]) {
    cyl(owl, "#814731", 0.164 * s, 0.564, 0, 0.005, 0.09, 0.195, 4);
    ball(owl, ivory, 0.111 * s, 0.41, 0.139, 0.125, 0.124, 0.092);
    ball(owl, gold, 0.107 * s, 0.416, 0.219, 0.073);
    ball(owl, "#311f20", 0.107 * s, 0.416, 0.27, 0.043);
  }
  ball(owl, gold, 0, 0.333, 0.21, 0.043, 0.067, 0.062);
  for (const g of [robe, head, owl]) bake(g, undefined, false);
  const dust = new T.Group();
  scene.add(dust);
  dust.position.copy(root.position);
  const spark = new T.OctahedronGeometry(0.034),
    mat = new T.MeshBasicMaterial({ color: "#ffed8b" });
  for (let i = 0; i < 17; i++) dust.add(new T.Mesh(spark, mat));
  let vanishedAt = -5;
  return {
    root,
    update(t: number, hero: T.Vector3, speaking: boolean, departed: boolean) {
      if (!departed) vanishedAt = t;
      if (t < vanishedAt) vanishedAt = -5;
      shadow.position.copy(root.position);
      shadow.position.y += 0.024;
      dust.position.copy(root.position);
      const flight = Math.min(1, (t - vanishedAt) / 1.58);
      shadow.visible = root.visible = !departed;
      dust.visible = flight < 1;
      if (!dust.visible) return;
      dust.position.y += flight * 3;
      dust.scale.setScalar(1 + flight * 2.5);
      mat.transparent = true;
      mat.opacity = 1 - flight;
      const yaw = Math.atan2(
        hero.x - root.position.x,
        hero.z - root.position.z,
      );
      root.rotation.y =
        root.position.y > 0
          ? yaw
          : 0.58 + T.MathUtils.clamp(yaw - 0.58, -0.28, 0.55);
      head.rotation.y = 0.09 * sin(1.9 * t);
      head.rotation.x = speaking ? 0.09 * sin(t * 7) : -0.03;
      owl.rotation.y = 0.81 * sin(1.61 * t);
      owl.rotation.z = 0.17 * sin(t * 2.22);
      dust.children.forEach((o, i) => {
        const f = (i / 17 + t * 0.218) % 1,
          a = i * 11 + t * 0.88;
        o.position.set(0.87 * sin(a), f * 2.84, 0.74 * cos(a));
        o.scale.setScalar(sin(f * Math.PI) * (0.82 + 0.36 * cos(t * 4 + i)));
      });
    },
  };
}

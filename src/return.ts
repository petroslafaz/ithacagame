import * as T from "three";
import {
  scene,
  group,
  stick,
  ball,
  box,
  faces,
  shade,
  sin,
  cos,
  bake,
  clamp,
  type Point,
} from "./art";
import type { Signal } from "./story";

export function homecoming() {
  const ship = group(scene),
    hull = group(ship),
    sail = group(ship);
  const wood = "#934a25",
    blue = "#106879",
    gold = "#ffb438";
  function rib(i: number, j: number, s: number): Point {
    const u = i / 6 - 1;
    return [
      u * 3.05,
      0.07 + j * 0.24 + Math.pow(u, 4) * 0.91,
      s * (1.01 - 0.109 * (3 - j)) * (1 - u * u * 0.948),
    ];
  }
  for (let i = 0; i < 12; i++) {
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const a = rib(i, j, s),
          b = rib(i + 1, j, s),
          c = rib(i, j + 1, s),
          d = rib(i + 1, j + 1, s);
        faces(hull, [wood, "#673222", blue][j], [a, b, c, b, c, d]);
        stick(hull, j == 2 ? gold : "#582820", c, d, j == 2 ? 0.05 : 0.026);
      }
    }
    const a = rib(i, 0, 1),
      b = rib(i + 1, 0, 1),
      c = rib(i, 0, -1),
      d = rib(i + 1, 0, -1);
    faces(hull, wood, [a, b, c, b, c, d]);
  }
  for (let i = -2; i < 3; i++)
    box(hull, "#cd773a", i * 0.71, 0.51, 0, 0.247, 0.1, 1.55 - i * i * 0.076);
  for (let s of [-1, 1]) {
    stick(hull, wood, [3 * s, 1.36, 0], [3.15 * s, 2.06, 0], 0.122, 0.11);
    ball(hull, gold, 3.15 * s, 2.13, 0, 0.149);
    stick(hull, "#f8d69d", [3.15 * s, 2.05, 0], [0, 4.93, 0], 0.022);
    stick(hull, wood, [0, 4.63, 0], [2 * s, 4.63, 0], 0.071);
    ball(hull, "#fff8da", s * 2.48, 1.07, 0.399, 0.17, 0.148, 0.06);
    ball(hull, blue, s * 2.48, 1.07, 0.446, 0.094);
  }
  stick(hull, wood, [0, 0.14, 0], [0, 5.14, 0], 0.12, 0.072);
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 7; j++) {
      const pt = (u: number, v: number): Point => [
        (u - 6) * (0.322 + v * 0.008),
        4.6 - 0.418 * v - (0.26 * sin((u * Math.PI) / 12) * v) / 7,
        0.1 + sin((Math.PI * v) / 7) * 0.72 + 0.064 * cos(Math.PI * u),
      ];
      const a = pt(i, j),
        b = pt(i + 1, j),
        c = pt(i, j + 1),
        d = pt(i + 1, j + 1);
      faces(
        sail,
        j === 6 || i === 0 || i === 11
          ? blue
          : j === 5
            ? gold
            : i % 2
              ? "#fff2c2"
              : "#fff9df",
        [a, b, c, b, c, d],
      );
    }
  ball(sail, blue, 0, 3.32, 0.84, 0.649, 0.659, 0.111);
  ball(sail, gold, 0, 3.32, 0.957, 0.362, 0.365, 0.058);
  for (let i = 0; i < 8; i++)
    stick(
      sail,
      gold,
      [
        0.392 * cos((i * Math.PI) / 4),
        3.32 + 0.392 * sin((i * Math.PI) / 4),
        0.952,
      ],
      [
        0.545 * cos((i * Math.PI) / 4),
        3.32 + 0.545 * sin((i * Math.PI) / 4),
        0.947,
      ],
      0.034,
    );
  const flag = group(scene, -4.69, 3.15, 0.03);
  const cloth = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const shape = new T.PlaneGeometry(1.56, 0.87, 10, 1).translate(
    -0.78,
    -0.37,
    0,
  );
  flag.add(new T.Mesh(shape, cloth));
  const shadow = shade(0, 0.02, 0, 2.87, 1.12, 0.47);
  ship.scale.setScalar(0.77);
  const son = group(ship, 2.08, 0.48, 0.1, 0.99);
  const skin = "#df834c",
    hair = "#402535";
  for (const sign of [-1, 1]) {
    stick(son, skin, [0.125 * sign, 0, 0], [0.115 * sign, 0.62, 0], 0.084);
    ball(son, hair, 0.123 * sign, 0.037, 0.021, 0.104, 0.091, 0.143);
  }
  ball(son, "#f7e2b9", 0, 0.789, 0, 0.338, 0.51, 0.254);
  ball(son, "#3d4781", 0, 0.83, -0.135, 0.331, 0.494, 0.219);
  ball(son, gold, 0.19, 1.094, 0.122, 0.077);
  ball(son, skin, 0, 1.421, 0.014, 0.306, 0.331, 0.286);
  ball(son, hair, 0, 1.613, -0.037, 0.349, 0.259, 0.32);
  for (const sign of [-1, 1]) {
    ball(son, hair, 0.118 * sign, 1.4, 0.264, 0.031, 0.042, 0.031);
    box(son, hair, 0.118 * sign, 1.482, 0.256, 0.112, 0.024, 0.034);
    ball(son, hair, sign * 0.27, 1.541, 0.032, 0.088, 0.153, 0.149);
  }
  stick(son, skin, [-0.215, 1.051, 0], [-0.344, 0.679, 0.164], 0.081);
  const arm = group(ship, 2.24, 1.51, -0.098, 0.99);
  stick(arm, skin, [0, 0, 0], [0.119, 0.38, 0.12], 0.088, 0.065);
  ball(arm, skin, 0.119, 0.38, 0.12, 0.09);
  bake(son, undefined, false);
  bake(arm, undefined, false);

  for (const mesh of [hull, sail]) bake(mesh, undefined, false);
  const view = new T.Vector3(-6.6, 1.66, 0.52);
  return {
    view,
    update(t: number, elapsed: number, signal: Signal | null) {
      const visible = elapsed >= 0;
      ship.visible = shadow.visible = flag.visible = visible;
      if (!visible) return;
      cloth.color.set(signal === "private" ? "#29ccff" : "#fff7da");
      const v = shape.attributes.position;
      for (let i = 0; i < v.count; i++) {
        const u = v.getX(i);
        v.setZ(i, -u * 0.11 * sin(t * 5 + u * 4));
      }
      v.needsUpdate = true;
      const f = 1 - (1 - clamp(elapsed / 4.1)) ** 3;
      ship.position.set(-17.8 + 7.32 * f, 0.055 * sin(t * 2), -1.12 + 0.85 * f);
      ship.rotation.y =
        -0.24 + 0.49 * f + (signal === "private" ? 0.19 : -0.33) * f;
      arm.rotation.z = 0.46 * sin(t * 4.2);
      ship.rotation.z = 0.025 * sin(t * 1.63);
      sail.rotation.y = 0.052 * sin(t * 1.42);
      shadow.position.x = ship.position.x;
      shadow.position.z = ship.position.z;
    },
  };
}

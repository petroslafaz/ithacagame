import { group, scene, ball, box, cyl, bake, cos, sin, shade } from "../world/art";
import * as T from "three";
export function offering() {
  const cave = group(scene, 3.45, 0, 4.18, -0.68);
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    ball(
      cave,
      i % 2 ? "#d79e78" : "#f0c899",
      1.1 * cos(a),
      1.28 * sin(a),
      0,
      0.48,
      0.44,
      0.42,
    );
  }
  ball(cave, "#573937", 0, 0.15, -0.13, 0.9, 1.09, 0.25);
  bake(cave, undefined, false);
  const stone = group(cave, 1.06, 0.54, 0.25);
  ball(stone, "#e3ac84", 0, 0, 0, 0.9, 0.78, 0.42);
  bake(stone, undefined, false);
  const chest = group(scene, 1.68, 0, 3.93, -0.4);
  box(chest, "#8f4326", 0, 0.34, 0, 1.15, 0.63, 0.74);
  box(chest, "#be6c31", 0, 0.72, -0.28, 1.14, 0.36, 0.17);
  for (const s of [-1, 1])
    box(chest, "#ffb643", s * 0.38, 0.35, 0, 0.094, 0.66, 0.78);
  for (let i = -2; i <= 2; i++)
    cyl(
      chest,
      "#ffd566",
      i * 0.186,
      0.68 + 0.055 * sin(i * 7),
      0.06,
      0.147,
      0.143,
      0.16,
    );
  ball(chest, "#128489", 0, 0.36, 0.39, 0.09);
  bake(chest, undefined, false);
  const shadow = shade(1.68, 0, 3.93, 0.87, 0.53, 0.52);
  const glow = group(scene);
  const geo = new T.OctahedronGeometry(0.065),
    mat = new T.MeshBasicMaterial({ color: "#ffe691" });
  for (let i = 0; i < 36; i++) glow.add(new T.Mesh(geo, mat));
  let began = -10;
  return {
    spot: chest.position,
    flash(t: number, p: T.Vector3) {
      began = t;
      glow.position.copy(p);
    },
    update(t: number, dt: number, hidden: boolean) {
      chest.visible = shadow.visible = !hidden;
      stone.position.x = hidden
        ? Math.max(0, stone.position.x - dt * 1.4)
        : 1.06;
      stone.rotation.z = -stone.position.x;
      const u = (t - began) / 1.25;
      glow.visible = u >= 0 && u < 1;
      if (glow.visible)
        glow.children.forEach((o, i) => {
          const a = i * 2.399 + u * 4,
            r = 0.36 + u * (0.6 + 0.31 * cos(i));
          o.position.set(r * sin(a), 0.3 + (i % 8) / 4 + u * 0.69, r * cos(a));
          o.scale.setScalar(Math.max(0, (1 - u) * 1.6));
        });
    },
  };
}

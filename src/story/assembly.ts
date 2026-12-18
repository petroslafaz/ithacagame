import * as T from "three";
import { human } from "../people/actors";
import { scene, group, box, bake, sin, cos } from "../world/art";
import { top } from "../world/island";
import { stops21, type Contest } from "./contest";

export function makeAssembly() {
  const before = scene.children.length;
  const actors = {
    Telemachus: human("son"),
    Penelope: human("queen"),
    Antinous: human("antinous"),
    Eumaeus: human("farmer"),
    Philoetius: human("trader"),
    Eurymachus: human("guest"),
    Medon: human("medon"),
    Phemius: human("bard"),
  };
  const trim = group(scene, 33.43, top + 0.06, -57.7);
  const metal = new T.MeshBasicMaterial({ color: 0xffcf63 });
  const hoop = new T.RingGeometry(0.16, 0.21, 16);
  const lights = Array.from({ length: 12 }, (_, i) => {
    const ring = new T.Mesh(hoop, metal);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(
      33.43 + 1.12 * (i % 2 ? 1 : -1),
      top + 0.085,
      -54.4 - Math.floor(i / 2) * 1.17,
    );
    scene.add(ring);
    return ring;
  });
  for (const side of [-1, 1]) {
    for (const x of [2.86, 6.1]) {
      const flag = group(trim, x * side, 0, -3.6);
      box(flag, "#a76539", 0, 1.7, 0, 0.072, 3.4, 0.072);
      box(flag, "#f5c163", 0, 3.38, 0, 1.21, 0.079, 0.09);
      box(flag, "#007c84", 0, 2.61, 0.05, 1.02, 1.47, 0.05);
      box(flag, "#feb64a", 0, 2.07, 0.08, 1.02, 0.064, 0.026);
      box(flag, "#ffda7d", 0, 2.75, 0.1, 0.47, 0.47, 0.04).rotation.z =
        Math.PI / 4;
      box(flag, "#007c84", 0, 2.75, 0.14, 0.24, 0.24, 0.04).rotation.z =
        Math.PI / 4;
    }
  }
  bake(trim);
  const layer = new T.Group();
  layer.add(...scene.children.slice(before));
  scene.add(layer);
  let last: Contest | undefined,
    finish = 0;
  return (
    c: Contest | undefined,
    t: number,
    dt: number,
    pos: T.Vector3,
    speaker?: string,
  ) => {
    layer.visible = !!c;
    if (!c) return;
    const won =
      c.ending && ["lone", "open", "secret", "heir"].includes(c.ending);
    if (!c.ending || c !== last) finish = t;
    const elapsed = t - finish;
    lights.forEach((ring, i) => {
      const wave = won ? Math.max(0, elapsed - i * 0.09) : 0;
      ring.position.y =
        top +
        0.085 +
        (wave ? Math.min(1, wave * 2) * (0.43 + 0.12 * sin(t * 4 + i)) : 0);
      ring.scale.setScalar(
        1 + 0.13 * sin(t * 3 - i) + 0.43 * Math.min(wave, 1),
      );
    });
    metal.color.set(won ? 0xfff4ae : c.seen ? 0xff9072 : 0xffcf63);
    const destinations: Record<keyof typeof actors, readonly number[]> = {
      Telemachus:
        c.ending === "heir"
          ? stops21.dais
          : c.turn === 0
            ? stops21.signal
            : c.sign
              ? [31.9, -59.5]
              : [28.35, -55.5],
      Penelope: stops21.appeal,
      Antinous: stops21.delay,
      Eumaeus: c.herds ? [30.8, -54.7] : stops21.herds,
      Philoetius: c.herds ? [35.7, -54.7] : [30.2, -48.9],
      Eurymachus: c.seen ? [35.45, -57.6] : [38.6, -58.2],
      Medon: [34.7, -44.1],
      Phemius: [28.3, -59.9],
    };
    for (const name of Object.keys(actors) as (keyof typeof actors)[]) {
      const actor = actors[name],
        root = actor.root,
        p = root.position;
      root.visible = name !== "Penelope" || (c.turn < 3 && !c.ending);
      let [x, z] = destinations[name];
      if (name === "Medon") x += 1.42 * sin(t * 0.8);
      if (name === "Phemius") z += 0.79 * cos(t * 0.71);
      if (c !== last) p.set(x, top, z);
      // Bring the herdsmen through the doorway together, then let them split up.
      if (
        c.herds &&
        (name === "Eumaeus" || name === "Philoetius") &&
        p.z > -53.15
      ) {
        x = name === "Eumaeus" ? 32.9 : 33.9;
        z = -53.4;
      }
      const dx = x - p.x,
        dz = z - p.z,
        d = Math.hypot(dx, dz),
        move = Math.min(dt * 2.95, d);
      if (d) {
        p.x += (dx * move) / d;
        p.z += (dz * move) / d;
      }
      const face =
        Math.hypot(pos.x - p.x, pos.z - p.z) < 3.5 ||
        (name === "Antinous" && c.seen) ||
        speaker === name;
      root.rotation.y =
        d > 0.2
          ? Math.atan2(dx, dz)
          : face
            ? Math.atan2(pos.x - p.x, pos.z - p.z)
            : Math.atan2(33.45 - p.x, (p.z < -52 ? -57 : -47) - p.z);
      actor.pose(
        t,
        move,
        dt,
        speaker === name,
        (name === "Telemachus" && c.sign) || (name === "Eumaeus" && c.herds),
      );
    }
    last = c;
  };
}

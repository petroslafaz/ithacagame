import * as T from "three";
import {
  scene,
  group,
  cyl,
  stick,
  bake,
  sin,
  cos,
  r,
  clamp,
  type Point,
} from "./world/art";
const top = 2.55;

export const dusk = { value: 0 };
export function evening() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "white");
  g.addColorStop(0.15, "#ffffffb0");
  g.addColorStop(0.47, "#ffffff40");
  g.addColorStop(1, "#ffffff00");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const map = new T.CanvasTexture(canvas);
  function halo(x: number, y: number, z: number, w: number, col: string) {
    const m = new T.SpriteMaterial({
      map,
      color: col,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
    const glow = new T.Sprite(m);
    glow.position.set(x, y, z);
    glow.scale.setScalar(w);
    scene.add(glow);
    return glow;
  }
  const lanterns: Point[] = [
    [-1.29, 0.5, -1.1],
    [1.1, 0.5, 1.29],
    [2.9, top + 0.18, -5.3],
    [5.3, top + 0.18, -2.9],
    [9.52, top + 1.12, -6.71],
    [14.48, top + 1.12, -6.71],
    [1.73, top, -6.46],
  ];
  const lamplight = new T.PointLight(0xffaa50, 0, 5);
  scene.add(lamplight);
  const lights = lanterns.map(([x, y, z], i) => {
    const lamp = group(scene, x, y, z),
      h = i === 6 ? 1.78 : 0.12;
    if (i === 6) cyl(lamp, "#8a4629", 0, h * 0.5, 0, 0.069, 0.094, h);
    cyl(lamp, "#964322", 0, h, 0, 0.226, 0.127, 0.18);
    cyl(lamp, "#693125", 0, h + 0.098, 0, 0.187, 0.205, 0.064);
    stick(lamp, "#392331", [0, h + 0.13, 0], [0, h + 0.204, 0], 0.027);
    bake(lamp, undefined, false);
    const flame = new T.Mesh(
      new T.OctahedronGeometry(0.096),
      new T.MeshBasicMaterial({ color: "#fff4a4" }),
    );
    flame.position.set(x, y + h + 0.267, z);
    scene.add(flame);
    const glow = halo(x, y + h + 0.28, z, 2.82, "#ff9428");
    const pool = new T.Mesh(
      new T.PlaneGeometry(3.72, 3.72),
      new T.MeshBasicMaterial({
        map,
        transparent: true,
        color: "#ff8e28",
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    pool.position.set(x, y + 0.03, z);
    pool.rotation.x = -Math.PI / 2;
    scene.add(pool);
    return (t: number, k: number) => {
      const pulse = 0.87 + 0.065 * sin(9 * t + i) + 0.045 * cos(19 * t - i);
      flame.visible = k > 0.35;
      flame.scale.y = k * (1.55 + 0.39 * sin(12 * t + i));
      flame.rotation.z = 0.19 * sin(5 * t + i);
      glow.material.opacity = pulse * k;
      pool.material.opacity = k * 0.6;
    };
  });
  const windowLight = new T.Mesh(
    new T.PlaneGeometry(1.13, 1.04),
    new T.MeshBasicMaterial({
      color: "#ffb041",
      transparent: true,
      depthWrite: false,
    }),
  );
  windowLight.position.set(5.73, top + 1.49, -7.99);
  windowLight.rotation.y = -0.124;
  scene.add(windowLight);
  const glow = halo(5.73, top + 1.49, -7.9, 4.9, "#ff9b35");
  const doorway = halo(3.25, top + 0.72, -7.5, 4, "#ff9826");
  const smoke = Array.from({ length: 7 }, (_, i) => {
    const p = new T.Mesh(
      new T.DodecahedronGeometry(1),
      new T.MeshBasicMaterial({
        transparent: true,
        color: "#fff1cf",
        depthWrite: false,
      }),
    );
    scene.add(p);
    return (t: number) => {
      const f = (t * 0.17 + i / 7) % 1;
      p.position.set(
        6.68 + f * f * 2 + 0.18 * f * sin(1.7 * t + i),
        top + 5 + f * 2.87,
        -10.81 + 0.31 * sin(4 * f),
      );
      p.scale.setScalar(0.15 + 0.65 * f);
      p.rotation.y = f * 3;
      p.material.opacity = 0.19 * (1 - f) * (1 - f);
    };
  });
  const sparks = Array.from({ length: 64 }, (_, i) => {
    const x = r(-1, 17),
      z = r(-12, 4),
      y = (x < z + 4 ? 0 : top) + r(0.45, 1.71);
    const flare = halo(x, y, z, 0.34, "#fff36c");
    return (t: number, k: number) => {
      flare.visible = k > 0.01;
      if (!flare.visible) return;
      flare.position.set(
        x + 0.68 * sin(0.59 * t + i),
        y + 0.24 * cos(1.71 * t + i),
        z + 0.45 * cos(0.47 * t + i),
      );
      flare.material.opacity = clamp(0.55 + 0.57 * cos(i * 13 + t * 2)) * k;
    };
  });
  return (
    t: number,
    dt: number,
    night: boolean,
    player: T.Vector3,
    twilight = 0,
  ) => {
    dusk.value +=
      ((night ? 1 : twilight) - dusk.value) * (1 - Math.exp(-dt * 2.2));
    const k = dusk.value;
    // Pool the nearest lamp light on the moving characters.
    if (k > 0.001) {
      let best = 1000;
      for (const [x, y, z] of lanterns) {
        const d =
          (player.x - x) ** 2 + (player.z - z) ** 2 + (player.y - y) ** 2;
        if (d < best) {
          lamplight.position.set(x, y + 0.61, z);
          best = d;
        }
      }
    }
    lamplight.intensity = k * 3.8;

    glow.material.opacity = k * 0.79;
    doorway.material.opacity = k * 0.68;
    windowLight.material.opacity = k * 0.89;
    lights.forEach((update) => update(t, k));
    sparks.forEach((update) => update(t, k));
    smoke.forEach((update) => update(t));
  };
}

import { allowed, height } from "./island";
import * as T from "three";
type Spot = { x: number; z: number };
export const dist = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
export function pass(a: Spot, b: Spot) {
  const n = Math.ceil(dist(a, b) / 0.1);
  let y = height(a.x, a.z);
  for (let i = 1; i <= n; i++) {
    const x = a.x + ((b.x - a.x) * i) / n,
      z = a.z + ((b.z - a.z) * i) / n,
      next = height(x, z);
    if (Math.abs(next - y) > 0.24 || !allowed(x, z)) return false;
    y = next;
  }
  return true;
}
// Keep a small walkable grid for tap navigation. Search from the player so even
// taps on trees, water or roof tiles find the nearest reachable spot.
export function navigator(
  area: "island" | "court" | "hearth" | "yard" = "island",
) {
  const court = area !== "island";
  const pitch = 0.24,
    cols = court ? 95 : 210,
    rows = 99;
  const tiles = Array.from({ length: cols * rows }, (_, i) => ({
    x: (i % cols) * pitch + (court ? 23 : -8),
    z:
      Math.floor(i / cols) * pitch -
      (area === "yard" ? 123 : area === "hearth" ? 92 : court ? 63 : 16.3),
  }));

  const walkable = tiles.map((t) => allowed(t.x, t.z));
  const links = tiles.map((t, i) =>
    walkable[i]
      ? [cols, -cols, 1, -1, cols - 1, cols + 1, -cols - 1, -cols + 1]
          .map((d) => i + d)
          .filter((j) => walkable[j] && pass(t, tiles[j]))
      : [],
  );
  return function route(origin: Spot, dest: Spot) {
    if (pass(origin, dest)) return [dest];
    let start = -1,
      best = 1;
    tiles.forEach((t, i) => {
      if (walkable[i] && dist(t, origin) < best && pass(origin, t)) {
        best = dist(t, origin);
        start = i;
      }
    });
    if (start < 0) return [];
    const prev = new Int32Array(tiles.length).fill(-1),
      q = [start];
    prev[start] = start;
    let finish = start;
    for (let j = 0; j < q.length; j++) {
      const i = q[j];
      if (dist(tiles[i], dest) < dist(tiles[finish], dest)) finish = i;
      if (dist(tiles[i], dest) < pitch * 0.67) break;
      for (let n of links[i])
        if (prev[n] < 0) {
          prev[n] = i;
          q.push(n);
        }
    }
    const path = [];
    let cur = finish;
    while (cur !== start) {
      path.unshift(tiles[cur]);
      let k = prev[cur];
      while (k !== start && pass(tiles[cur], tiles[prev[k]])) k = prev[k];
      cur = k;
    }
    if (!path.length || !pass(origin, path[0])) path.unshift(tiles[start]);
    return path;
  };
}
export function pick(cam: T.Camera, x: number, y: number) {
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2),
    cam,
  );
  const { origin: o, direction: d } = ray.ray;
  for (let i = 17; i >= 0; i--) {
    const point = ray.ray.at((i * 0.16 - o.y) / d.y, new T.Vector3());
    if (point.y <= height(point.x, point.z) + 0.01 || !i) return point;
  }
  return o;
}

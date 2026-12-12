import * as T from "three";
export const scene = new T.Scene();
export type Node = T.Object3D;
export type Point = [number, number, number];
export const PI = Math.PI,
  tau = 2 * PI,
  sin = Math.sin,
  cos = Math.cos;
let seed = 618;
export const r = (a = 0, b = 1) =>
  a +
  (b - a) *
    ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
export const choose = <A>(ar: A[]) => ar[Math.floor(r(0, ar.length))];
export const clamp = (a: number, b = 0, c = 1) => Math.min(c, Math.max(b, a));
export const group = (p: Node, x = 0, y = 0, z = 0, ang = 0) => {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  g.rotation.y = ang;
  return g;
};
export const land = group(scene),
  plants = group(scene);
const cube = new T.BoxGeometry(),
  pebble = new T.DodecahedronGeometry(1),
  shard = new T.IcosahedronGeometry(1),
  cylinders = new Map<string, T.BufferGeometry>();
const base = new T.MeshStandardMaterial({
  vertexColors: true,
  flatShading: true,
  roughness: 1,
  side: T.DoubleSide,
});
const placeholder = new T.MeshBasicMaterial();
function shape(
  p: Node,
  geo: T.BufferGeometry,
  c: string,
  x: number,
  y: number,
  z: number,
  w = 1,
  h = 1,
  d = 1,
  a = 0,
) {
  const m = new T.Mesh(geo, placeholder);
  m.userData.c = c;
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.rotation.y = a;
  p.add(m);
  return m;
}
export const box = (
  p: Node,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  a = 0,
) => shape(p, cube, c, x, y, z, w, h, d, a);
export const ball = (
  p: Node,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h = w,
  d = w,
  a = 0,
  rough = false,
) => shape(p, rough ? shard : pebble, c, x, y, z, w, h, d, a);
export function cyl(
  p: Node,
  c: string,
  x: number,
  y: number,
  z: number,
  t: number,
  b: number,
  h: number,
  n = 9,
) {
  const k = [t, b, n].join();
  if (!cylinders.has(k)) cylinders.set(k, new T.CylinderGeometry(t, b, 1, n));
  return shape(p, cylinders.get(k)!, c, x, y, z, 1, h, 1);
}
export function stick(
  p: Node,
  c: string,
  a: Point,
  b: Point,
  w: number,
  v = w,
  n = 7,
) {
  const f = new T.Vector3(...a),
    s = new T.Vector3(...b),
    m = f.clone().lerp(s, 0.5);
  const o = cyl(p, c, m.x, m.y, m.z, v, w, f.distanceTo(s), n);
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), s.sub(f).normalize());
  return o;
}
export function faces(p: Node, c: string, points: Point[]) {
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points.flat(), 3));
  return shape(p, geo, c, 0, 0, 0);
}
// Combine rigid parts into one vertex-coloured draw per moving joint or landscape layer.
export function bake(g: Node, mat: T.Material = base, shadow = true) {
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert(),
    pos: number[] = [],
    col: number[] = [],
    v = new T.Vector3(),
    color = new T.Color();
  g.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const model = inv.clone().multiply(o.matrixWorld),
      a = o.geometry.attributes.position,
      i = o.geometry.index;
    color.set(o.userData.c);
    for (let k = 0; k < (i?.count ?? a.count); k++) {
      v.fromBufferAttribute(a, i ? i.getX(k) : k).applyMatrix4(model);
      pos.push(v.x, v.y, v.z);
      col.push(color.r, color.g, color.b);
    }
  });
  g.clear();
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  const m = new T.Mesh(geo, mat);
  m.castShadow = shadow;
  m.receiveShadow = true;
  g.add(m);
  return m;
}
export const time = { value: 0 };
export function breeze() {
  const mat = base.clone();
  mat.onBeforeCompile = (s) => {
    s.uniforms.clock = time;
    s.vertexShader =
      "uniform float clock;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 transformed.x+=.055*sin(clock*1.45+position.x*1.4+position.z)*sin(position.y*1.8+clock*.4);
 `,
      );
  };
  bake(plants, mat);
}
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 64;
const ctx = canvas.getContext("2d")!,
  fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
fade.addColorStop(0, "#fff");
fade.addColorStop(0.48, "#ffffff90");
fade.addColorStop(1, "#ffffff00");
ctx.fillStyle = fade;
ctx.fillRect(0, 0, 64, 64);
const tex = new T.CanvasTexture(canvas),
  plane = new T.PlaneGeometry(2, 2);
const shadows = new Map<number, T.MeshBasicMaterial>();
export function shade(
  x: number,
  y: number,
  z: number,
  w: number,
  d = w,
  opacity = 0.36,
) {
  if (!shadows.has(opacity))
    shadows.set(
      opacity,
      new T.MeshBasicMaterial({
        color: 0x4b2537,
        map: tex,
        transparent: true,
        depthWrite: false,
        opacity,
      }),
    );
  const m = new T.Mesh(plane, shadows.get(opacity));
  m.position.set(x, y + 0.022, z);
  m.rotation.x = -PI / 2;
  m.scale.set(w, d, 1);
  scene.add(m);
  return m;
}

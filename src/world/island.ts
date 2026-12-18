import { dusk } from "../lighting";
import * as T from "three";
import {
  land,
  scene,
  box,
  ball,
  group,
  PI,
  sin,
  cos,
  r,
  choose,
  clamp,
  shade,
  bake,
  time,
  faces,
  type Point,
} from "./art";
export const top = 2.55;
export function coast(z: number) {
  return -3.5 + 0.22 * z - 1.32 * cos(0.52 * z) + 0.27 * sin(1.1 * z);
}
export function rim(z: number) {
  return Math.max(
    -6 + sin(z * 0.82) * 0.8,
    Math.min(z + 4 + 0.5 * cos(z * 1.14), 9 + sin(z * 0.5)),
  );
}
export const run = (x: number, z: number) => (x - z - 4) * Math.SQRT1_2;
export const side = (x: number, z: number) => (x + z) * Math.SQRT1_2;
export const step = (x: number, z: number) =>
  Math.abs(side(x, z)) < 1.62 && Math.abs(run(x, z)) < 3.6;
export function height(x: number, z: number) {
  return step(x, z)
    ? top * clamp(Math.ceil((run(x, z) + 3.6) / 0.45) / 16)
    : x >= rim(z)
      ? top
      : 0;
}
export function path(x: number, z: number) {
  return Math.min(
    Math.abs(z + 5 + 0.7 * sin(x * 0.55)),
    Math.abs(x - 5 + sin(z * 0.5)) + 0.34,
    Math.abs(x - 15 + 0.42 * (z + 5)) + 0.35,
    Math.abs(side(x, z)) + 0.3 + Math.max(0, run(x, z) - 4.8),
  );
}
export const rocks = [
  "#ffe6bf",
  "#ecc198",
  "#f6d3af",
  "#dfb38d",
  "#f5d7ad",
  "#ffe5bf",
];
export const blocks: [number, number, number][] = [];
export function solid(x: number, z: number, w: number) {
  blocks.push([x, z, w]);
}
export function allowed(x: number, z: number) {
  if (z < -97) {
    if (x < 24.85 || x > 42.4 || z > -103.6 || z < -120.14) return false;
    if (
      Math.abs(z + 112) < 0.89 &&
      !(Math.abs(x - 28.4) < 1.69 || Math.abs(x - 38.4) < 1.69)
    )
      return false;
    if (x < 27.37 && z > -108.7 && z < -105.3) return false;
    if (z < -117.17 && (x < 27.8 || x > 40.13)) return false;
    return true;
  }
  if (z < -69) {
    return (
      x > 26.55 &&
      x < 40.53 &&
      z > -86.39 &&
      z < -77.12 &&
      Math.hypot(x - 34.7, z + 83.9) > 1.43 &&
      Math.hypot(x - 32.1, z + 85.7) > 0.84 &&
      Math.hypot(x - 38, z + 80.7) > 0.87 &&
      !(x < 29.14 && z < -84.99)
    );
  }
  if (z < -40) {
    if (x < 25.54 || x > 41.36 || z > -42.4 || z < -61.03) return false;
    if (z < -54.51 && z > -61 && (x < 27.14 || x > 39.25)) return false;
    if (
      Math.abs(z + 52) < 0.88 &&
      !((x > 32.27 && x < 34.54) || (x > 25.95 && x < 27.11))
    )
      return false;
    if (z < -47.42 && z > -48.96 && x > 35.65) return false;
    if (Math.hypot(x - 35.7, z + 45.9) < 1.48) return false;
    return true;
  }
  if (z > 6.4 || z < -16 || x > 41.9 || x < coast(z) + 0.42) return false;
  if (x >= 17.6) {
    if (z > 1.35 || z < -10.1 || (x < 26.1 && z < -9.45)) return false;
    if (
      Math.hypot(x - 22.5, z + 7.98) < 2.03 ||
      (x > 29.91 && x < 34.13 && z > -6.68 && z < -4.78)
    )
      return false;
    if (x > 25.9 && x < 31.98 && z < -9.38) return false;
  }
  if (x > 1 && x < 8.55 && z < -7.32) return false;
  if (x > 9.3 && x < 14.8 && z < -6.35 && z > -10.85) return false;
  const terrace = x >= 9.66 && x <= 15.78 && z <= 4.73;
  if ((!terrace && z > 2.5 && x > rim(z) + 0.4) || (x < rim(z) && z < -6.65))
    return false;
  const s = Math.abs(side(x, z)),
    u = Math.abs(run(x, z));
  if (
    (u < 3.9 && s < 2.12 && s > 1.21) ||
    (s >= 2.12 && Math.abs(x - rim(z)) < 1.35)
  )
    return false;
  return !blocks.some(
    ([a, b, d]) => (x - a) ** 2 + (z - b) ** 2 < (d + 0.27) ** 2,
  );
}
function water() {
  const geo = new T.PlaneGeometry(90, 86);
  const mat = new T.ShaderMaterial({
    uniforms: { t: time, dusk },
    vertexShader: `
 varying vec2 p;
 void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
 varying vec2 p;uniform float t,dusk;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 x){vec2 i=floor(x);vec2 f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 float z=p.y;
 float d=-3.5+.22*z-1.32*cos(.52*z)+.27*sin(1.1*z)-p.x;
 vec2 q=p*vec2(1.7,3.);
 float n=noise(q*.51+.12*t)+.45*noise(q*1.4-.23*t);
 float f=d+.28*sin(t*1.65+z)+.38*(n-.65);
 float sand=noise(p*2.)*.04+noise(p*22.)*.05;
 vec3 c=vec3(.99,.803,.52)+sand-.05*noise(p);
 c=mix(c,vec3(.89,.68,.45)+sand,smoothstep(-1.05,-.27,d+n*.12));
 c*=mix(vec3(1.),vec3(.39,.47,.78),dusk);
 if(f>0.){
 float h=d*.133+.22*(n-.8);
 c=mix(vec3(.67,.92,.76),vec3(.078,.799,.789),smoothstep(.0,.41,h));
 c=mix(c,vec3(.015,.405,.638),smoothstep(.34,1.2,h));
 c+=.085*(noise(vec2(p.x*2.,p.y*6.)+.2*t)+noise(p*.7)-1.);
 // Shafts of light cross the contours of the shallows.
 float refraction=noise(p*2.+n*.69+t*.12);
 c+=vec3(.055,.065,.04)*(1.-smoothstep(.0,.09,abs(refraction-.49)))*(1.-smoothstep(1.,4.,d));
 c*=mix(vec3(1.),vec3(.32,.35,.65),dusk);
 float glint=noise(vec2(p.x*3.+.6*t,p.y*20.+n*3.));
 c+=.26*smoothstep(.84,.99,glint);
 float streak=sin(f*5.-n*3.+sin(z*1.3)+t*1.6);
 float reef=min(length(p-vec2(-8.,-5.6))-1.32,min(length(p-vec2(-6.,7.))-1.96,length(p-vec2(-11.,2.))-.86)) + .26*(n-.5);
 c=mix(c,vec3(.28,.86,.83)*(1.-.6*dusk),.54*(1.-smoothstep(.1,1.2,reef)));
 float breaker=(1.-smoothstep(.0,.16,abs(reef-.25-.13*sin(t*2.+n*5.))))*smoothstep(.44,.9,n);
 float foam=breaker+(1.-smoothstep(.07,.21+.095*n,f))+.91*smoothstep(.89,1.,streak)*smoothstep(.6,.95,n)* (1.-smoothstep(.1,3.,d));
 c=mix(c,mix(vec3(.98,1.,.99),vec3(.48,.76,1.),dusk),clamp(foam+smoothstep(.89,.998,glint)*.8,0.,1.));
 }
 gl_FragColor=vec4(c,1.);
 }
 `,
  });
  const m = new T.Mesh(geo, mat);
  m.rotation.x = -PI / 2;
  m.name = "sea";
  scene.add(m);
  const shadows = new T.Mesh(
    geo,
    new T.ShadowMaterial({ opacity: 0.23, color: 0x341a41 }),
  );
  shadows.rotation.x = -PI / 2;
  shadows.position.y = 0.004;
  shadows.receiveShadow = true;
  scene.add(shadows);
}
export function terrain() {
  water();
  const soil = group(scene);
  const pt = (i: number, j: number): Point => {
    let z = j * 0.45;
    return [rim(z) + i * 0.49, top, z];
  };
  for (let j = -84; j < 65; j++)
    for (let i = 0; i < 83; i++) {
      const a = pt(i, j),
        b = pt(i + 1, j),
        c = pt(i, j + 1),
        d = pt(i + 1, j + 1);
      if (a[0] > 32) break;
      let k = path(a[0], a[2]) + r(-0.45, 0.45);
      let color = new T.Color("#ffda99")
        .lerp(new T.Color("#d2ad44"), clamp((k - 1.1) * 0.65))
        .multiplyScalar(r(0.94, 1.035));
      faces(soil, "#" + color.getHexString(), [a, c, b, b, c, d]);
    }
  // The terrace is cut away below the staircase.
  const surface = bake(soil, undefined, false);
  surface.material = surface.material.clone();
  surface.material.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 pos;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npos=position;",
      );
    s.fragmentShader =
      "varying vec3 pos;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        "#include <color_fragment>\n if(abs(pos.x+pos.z)<2.23 && pos.x-pos.z<8.98) discard;",
      );
  };
  const stairs = group(land, 2, 0, -2, -PI / 4);
  for (let i = 0; i < 16; i++) {
    let y = ((i + 1) * top) / 16,
      z = 3.6 - i * 0.45 - 0.225;
    box(stairs, choose(rocks), 0, y * 0.5 - 0.015, z, 3.15, y, 0.48);
    const seam = r(-1, 1);
    for (let s of [-1, 1]) {
      box(
        stairs,
        choose(["#ffe1b0", "#ffe6bc", "#ffedca"]),
        (s * 1.56 + seam) / 2,
        y - 0.056,
        z,
        1.55 - seam * s,
        0.112,
        0.46,
        r(-0.009, 0.009),
      );
      if (i % 2 == 0)
        box(
          stairs,
          choose(rocks),
          s * 1.69,
          y * 0.5 + 0.15,
          z - 0.21,
          0.45,
          y + 0.38,
          0.89,
          r(-0.05, 0.05),
        );
    }
  }
  for (let j = -33; j < 25; j += 0.82) {
    let x = rim(j);
    if (Math.abs(side(x, j)) < 2.46) continue;
    const cliff = group(land, x, 0, j, r(-0.35, 0.35));
    box(cliff, "#d5a381", 0.44, 1.14, 0, 1.46, 2.55, 1.53);
    for (let k = 0; k < 3; k++) {
      const h = k == 0 ? r(0.55, 1.3) : k == 1 ? r(1.75, 2.62) : r(2.54, 2.92);
      let b = ball(
        cliff,
        choose(rocks),
        0.35 * k - 0.92,
        h * 0.48 - 0.1,
        r(-0.26, 0.26),
        r(0.68, 1.14),
        h * 0.62,
        r(0.73, 1.3),
        r(0, 3),
      );
      b.rotation.z = r(-0.19, 0.18);
    }
    shade(x - 0.62, 0, j, 1.75, 1.22, 0.21);
  }
  for (let i = 0; i < 530; i++) {
    const z = r(-18, 15),
      x = r(-17, 11),
      w = r(0.026, 0.13);
    if (x < coast(z) + 0.15 || x > rim(z) - 0.58 || step(x, z)) continue;
    ball(
      land,
      choose(["#ce9964", "#ffe6b6", "#e0a976", "#ffefbd"]),
      x,
      0,
      z,
      w,
      w * 0.17,
      w * 0.61,
      r(0, PI),
      true,
    );
  }
  for (let [x, z, w] of [
    [-3.4, 3.9, 0.9],
    [-3, 4.3, 0.52],
    [-8, -5.6, 1.23],
    [-9, -5, 0.73],
    [-2.7, -3.7, 0.88],
    [-11, 2, 0.82],
    [-6, 7, 1.8],
    [3, 5.4, 1.2],
    [-6, -10, 2.1],
    [-8, -13, 1.8],
    [2, 6, 0.9],
  ]) {
    for (let i = 0; i < 8; i++) {
      let a = x + r(-w, w),
        b = z + r(-w, w),
        s = i == 0 ? w : r(0.11, w * 0.61);
      ball(
        land,
        choose(rocks),
        a,
        -0.06,
        b,
        s,
        s * r(0.6, 1.23),
        s * 0.88,
        r(0, 3),
      );
      shade(a, 0, b, s * 1.44, s * 1.33);
      if (s > 0.32) solid(a, b, s * 0.72);
    }
  }
}

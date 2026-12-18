import * as T from "three";
import {
  scene,
  time,
  group,
  box,
  cyl,
  stick,
  faces,
  bake,
  cos,
  sin,
  clamp,
  type Point,
} from "../src/art";

// Two curves meet at the tip of the beach. Also used to place rocks and limit walking.
export const shore = (x: number, z: number) =>
  Math.min(
    x + 2.28 - 0.21 * z + 0.35 * sin(1.52 * z),
    3.15 + 0.23 * x - z,
    0.48 * x + 0.37 * (z + 3.6) + 0.92,
  );
const noise = `
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float n(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float coast(vec2 p){return min(min(p.x+2.28-.21*p.y+.35*sin(1.52*p.y),3.15+.23*p.x-p.y),.48*p.x+.37*(p.y+3.6)+.92);}
`;
const vertexShader = `
varying vec3 world;
void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`;
function paint(geo: T.BufferGeometry, code: string) {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { t: time },
    vertexShader,
    fragmentShader:
      "uniform float t; varying vec3 world;\n" +
      noise +
      "\nvoid main(){vec3 ray=normalize(world-cameraPosition);" +
      code +
      "\n gl_FragColor=vec4(col,1.);}",
  });
  const obj = new T.Mesh(geo, material);
  obj.renderOrder = geo.type === "SphereGeometry" ? 4 : 3;
  scene.add(obj);
  return obj;
}
export function sea() {
  paint(
    new T.SphereGeometry(205, 40, 24),
    `
 float y=ray.y, x=ray.x;
 vec3 col=mix(vec3(1.,.727,.598),vec3(.46,.541,.727),smoothstep(.00,.25,y));
 col=mix(col,vec3(.065,.227,.346),smoothstep(.16,.51,y));
 float cloud=n(ray.xy*vec2(10.,80.)+t*.002)*.71+.29*n(ray.xy*vec2(37.,170.));
 col+=vec3(.19,.10,.06)*smoothstep(.52,.82,cloud)*(1.-smoothstep(.05,.25,y));
 float d=distance(ray.xy,vec2(-.139,.058));
 col+=vec3(.37,.21,.08)*exp(-10.*d);
 col=mix(col,vec3(1.,.99,.802),1.-smoothstep(.018,.019,d));
 // Receding limestone headlands with layers of illuminated coastal mist.
 for(int i=0;i<4;i++){
  float j=float(i);
  float u=x+.126-.016*j;
  float h=abs(u)*(.39+.14*j)-j*.067+.007+.064*(n(vec2(x*12.+20.,j))-.5)+.012*n(vec2(x*93.,j));
  h=min(h,.196-j*.016+.084*(n(vec2(7.*x,j+7.))-.5)+.037*(n(vec2(33.*x,j+9.))-.5)+.01*n(vec2(142.*x,j)));
  float b=-.05-.004*j;
  vec3 far=mix(vec3(.78,.635,.68),vec3(.22,.306,.435),j*.30);
  far=mix(far,vec3(.99,.737,.646),.64*exp(-abs(u+.065)*6.)+.16*exp(-22.*abs(y-b)));
  col=mix(col,far,smoothstep(y-.0009,y+.0009,h)*smoothstep(b-.002,b,y));
 }
 `,
  );
  const ocean = paint(
    new T.PlaneGeometry(280, 280),
    `
 vec2 p=world.xz;
 float depth=max(-coast(p),length(p-vec2(3.,-1.))-8.5);
 float a=n(p*1.4+vec2(t*.25,t*.08)), b=n(p*vec2(3.1,7.)-vec2(.36,.27)*t);
 float d=depth+.13*sin(p.y*2.+t*1.7+p.x)+.26*(a-.45)+.049*b;
 if(d<-.06)discard;
 vec3 col=mix(vec3(.57,.881,.794),vec3(.019,.64,.658),smoothstep(-.15,1.65,d+.6*a));
 col=mix(col,vec3(.036,.345,.494),smoothstep(.96,5.,d));
 float u=n(p*3.1+a*1.9+t*.19);
 float beam=1.-smoothstep(.002,.054,abs(u-.5));
 col+=vec3(.044,.059,.066)*(beam+1.5*(a+b-1.));
 float f=1.-smoothstep(.015,.15,d+.08*(b-.55));
 f+=smoothstep(.88,.99,sin(d*8.-t*1.7+a*2.))*smoothstep(.43,.76,b)*(1.-smoothstep(.06,1.,d));
 col=mix(col,vec3(1.,.964,.847),clamp(f,0.,1.));
 float haze=1.-smoothstep(0.,.15,-ray.y);
 col=mix(col,vec3(.93,.673,.642),haze*haze);
 float glint=n(p*vec2(3.5,13.)+vec2(.6*t,2.*a-.52*t));
 float path=exp(-abs(ray.x+.139+.026*(a-.5))*23.)*(1.-smoothstep(.15,.45,-ray.y));
 float spark=smoothstep(.86-.21*path,.975-.15*path,glint);
 col+=vec3(1.,.70,.34)*(spark*(.35+path*.85)+.22*path)*smoothstep(-.02,.14,d);
 `,
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = 0.005;
  const sand = new T.MeshStandardMaterial({ color: 0xffd198, roughness: 1 });
  sand.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec2 beach;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nbeach=(modelMatrix*vec4(position,1.)).xz;",
      );
    s.fragmentShader =
      noise +
      "varying vec2 beach;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
   float d=min(coast(beach),8.5-length(beach-vec2(3.,-1.)));
   if(d<-.65)discard;
   diffuseColor.rgb*=mix(vec3(.67,.49,.44),vec3(1.),smoothstep(.03,.65,d));
   diffuseColor.rgb*=.87+.18*n(beach*1.9)+.10*hash(floor(beach*105.));
   diffuseColor.rgb*=1.-.22*smoothstep(1.,4.,beach.y);`,
      );
  };
  const beach = new T.Mesh(new T.PlaneGeometry(40, 38), sand);
  beach.rotation.x = -Math.PI / 2;
  beach.receiveShadow = true;
  scene.add(beach);
  const boat = group(scene, -5, 0, -28, 0.38);
  box(boat, "#693f39", 0, 0.3, 0, 3.45, 0.5, 1);
  for (const i of [-1, 1]) {
    stick(boat, "#583139", [i * 1.36, 0.12, 0], [i * 2.1, 0.74, 0], 0.31, 0.18);
    stick(boat, "#583139", [i * 2, 0.63, 0], [i * 2.15, 1.05, 0], 0.16, 0.07);
  }
  cyl(boat, "#55343d", 0, 1.63, 0, 0.048, 0.06, 3.24);
  stick(boat, "#633337", [-1.32, 2.93, 0], [1.32, 2.93, 0], 0.045);
  for (let i = 0; i < 8; i++) {
    const stripe = (j: number, k: number): Point => [
      (j / 8 - 0.5) * (k ? 2.56 : 2.08),
      k ? 2.9 : 1.04 + 0.22 * sin(j * 0.393),
      -0.44 * sin(j * 0.393),
    ];
    const a = stripe(i, 0),
      b = stripe(i + 1, 0),
      c = stripe(i + 1, 1),
      d = stripe(i, 1);
    faces(boat, i % 2 ? "#ffcd93" : "#ffdea2", [a, b, c, c, d, a]);
  }
  bake(
    boat,
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    false,
  );
  const gulls = [0, 1, 2].map(() =>
    [-1, 1].map((i) => {
      const g = group(scene);
      faces(g, "#fff7d8", [
        [0, 0, 0],
        [0.29 * i, 0.15, 0],
        [0.33 * i, 0.115, 0],
        [0, 0, 0],
        [0.33 * i, 0.115, 0],
        [0.55 * i, 0.095, 0],
      ]);
      bake(
        g,
        new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
        false,
      );
      return g;
    }),
  );
  return (t: number, p: number) => {
    boat.position.set(
      -3.3 - 0.65 * sin(0.12 * t),
      0.047 * sin(2 * t),
      -26 - 3 * sin(0.09 * t) - p * 35,
    );
    boat.rotation.z = 0.026 * sin(t);
    boat.scale.setScalar(0.61 * (1 - clamp(p * 1.5)));
    gulls.forEach((pair, i) =>
      pair.forEach((g, j) => {
        g.position.set(
          2.25 + 1.39 * i + 2.6 * sin(0.12 * t + i * 0.21),
          6.25 + i * 0.75 + 0.27 * sin(t * 0.73 + i),
          -16 - i * 1.3,
        );
        g.rotation.z = (j ? 1 : -1) * (0.22 * sin(4 * t + i) + 0.1);
      }),
    );
  };
}

import { dusk } from "./lighting";
import * as T from "three";
import { scene } from "./world/art";

// The view translates and zooms without rotating. On software WebGL, cache the
// static scenery once at this angle, retaining the live ocean and actor passes.
export function prepare(
  renderer: T.WebGLRenderer,
  sun: T.DirectionalLight,
  cam: T.OrthographicCamera,
) {
  const gl = renderer.getContext(),
    debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug &&
    /swiftshader|llvmpipe|software/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  const backdrop = new T.Scene();
  backdrop.add(
    sun.clone(),
    ...scene.children
      .filter((o) => o instanceof T.HemisphereLight)
      .map((o) => o.clone()),
  );
  const sunlight = backdrop.children[0] as T.DirectionalLight;
  sunlight.target = sun.target.clone();
  backdrop.add(sunlight.target);
  sunlight.castShadow = false;
  // Environment meshes have all been constructed by this point.
  for (const child of [...scene.children]) {
    if (
      child instanceof T.Light ||
      child === sun.target ||
      child.name === "sea"
    )
      continue;
    backdrop.add(child);
  }
  let cacheTint: T.Color | undefined;
  if (software) {
    const width = 96,
      height = 42,
      scale = 42;
    const rt = new T.WebGLRenderTarget(width * scale, height * scale);
    rt.texture.colorSpace = T.SRGBColorSpace;
    const camera = new T.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      0.1,
      110,
    );
    const center = new T.Vector3(20, 0, -6);
    camera.position.copy(center).add(new T.Vector3(0, 28, 31));
    camera.lookAt(center);
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0, 0);
    renderer.shadowMap.needsUpdate = true;
    sunlight.castShadow = true;
    renderer.render(backdrop, camera);
    renderer.setRenderTarget(null);
    renderer.setClearColor(0, 1);
    const baked = new T.Mesh(
      new T.PlaneGeometry(width, height),
      new T.MeshBasicMaterial({
        map: rt.texture,
        transparent: true,
        premultipliedAlpha: false,
        blending: T.CustomBlending,
        blendSrc: T.OneFactor,
        blendDst: T.OneMinusSrcAlphaFactor,
        depthTest: false,
        depthWrite: false,
      }),
    );
    cacheTint = baked.material.color;
    baked.position.copy(center);
    baked.quaternion.copy(camera.quaternion);
    backdrop.clear();
    backdrop.add(baked);
  } else {
    sunlight.castShadow = true;
    renderer.shadowMap.needsUpdate = true;
  }
  sun.castShadow = false;
  const ocean = new T.Scene();
  ocean.add(scene.getObjectByName("sea")!);
  renderer.autoClear = false;
  const sky = scene.children.find(
    (obj) => obj instanceof T.HemisphereLight,
  ) as T.HemisphereLight;
  const ambient = backdrop.children.find(
    (obj) => obj instanceof T.HemisphereLight,
  ) as T.HemisphereLight | undefined;
  const day = sun.color.clone(),
    night = new T.Color(0x989fee);
  const mid = sky.color.clone(),
    twilight = new T.Color(0x777dd5);
  const amber = new T.Color(0xffaa54),
    rose = new T.Color(0xffc39b);
  return (palace: boolean, farm: boolean) => {
    const d = dusk.value;
    const gold = farm
      ? Math.max(0, 1 - Math.abs(d - 0.3) / 0.39) * Math.min(1, d / 0.3)
      : 0;
    sun.color
      .copy(day)
      .lerp(night, d)
      .lerp(amber, gold * 0.82);
    sun.intensity = 2.28 - 1.01 * d;
    sky.color
      .copy(mid)
      .lerp(twilight, d)
      .lerp(rose, gold * 0.48);
    sky.intensity = 1.73 - 0.49 * d;
    if (cacheTint)
      cacheTint.setRGB(
        1 - 0.865 * d + 0.33 * gold,
        1 - 0.802 * d - 0.018 * gold,
        1 - 0.419 * d - 0.38 * gold,
      );
    if (ambient) {
      sunlight.color.copy(sun.color);
      sunlight.intensity = sun.intensity * 0.96;
      ambient.color.copy(sky.color);
      ambient.intensity = sky.intensity * (1 - 0.24 * d);
      ambient.groundColor.setRGB(
        1 - 0.93 * d,
        0.64 - 0.56 * d,
        0.52 - 0.31 * d,
      );
    }

    renderer.clear();
    if (palace) {
      renderer.render(scene, cam);
      return;
    }
    renderer.render(ocean, cam);
    if (!software && !sunlight.shadow.map)
      renderer.shadowMap.needsUpdate = true;
    renderer.render(backdrop, cam);
    // Keep the characters visible even under the low branches of the olives.
    renderer.clearDepth();
    renderer.render(scene, cam);
  };
}

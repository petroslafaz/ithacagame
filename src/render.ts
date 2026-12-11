import * as T from "three";
import { scene } from "./art";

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
  if (software) {
    const width = 60,
      height = 42,
      scale = 48;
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
    const center = new T.Vector3(7, 0, -6);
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
  return () => {
    renderer.clear();
    renderer.render(ocean, cam);
    if (!software && !sunlight.shadow.map)
      renderer.shadowMap.needsUpdate = true;
    renderer.render(backdrop, cam);
    // Keep the characters visible even under the low branches of the olives.
    renderer.clearDepth();
    renderer.render(scene, cam);
  };
}

import * as T from "three";
import { clamp } from "./world/art";

export function followCamera(
  cam: T.OrthographicCamera,
  renderer: T.WebGLRenderer,
  tap: (e: PointerEvent) => void,
  enabled: () => boolean,
) {
  const target = new T.Vector3(),
    goal = new T.Vector3(),
    offset = new T.Vector3(0, 28, 31);
  let zoom = 1,
    span = 0,
    gesture = false;
  const fingers = new Map<number, T.Vector2>();
  const canvas = renderer.domElement;
  function resize() {
    const aspect = innerWidth / innerHeight,
      h = Math.max(16.95, 10.3 / aspect);
    cam.left = (-aspect * h) / 2;
    cam.right = -cam.left;
    cam.top = h / 2;
    cam.bottom = -cam.top;
    cam.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    renderer.setSize(innerWidth, innerHeight);
  }
  addEventListener("resize", resize);
  resize();
  function changeZoom(factor: number) {
    if (enabled()) zoom = clamp(factor * zoom, 0.9, 1.88);
  }
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      changeZoom(Math.exp(-e.deltaY * 0.0012));
    },
    { passive: false },
  );
  function separation() {
    const [a, b] = fingers.values();
    return a && b ? Math.max(1, a.distanceTo(b)) : 0;
  }
  canvas.onpointerdown = (e) => {
    if (e.button || !enabled()) return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, new T.Vector2(e.clientX, e.clientY));
    if (fingers.size > 1) {
      gesture = true;
      span = separation();
    }
  };
  canvas.addEventListener("pointermove", (e) => {
    const finger = fingers.get(e.pointerId);
    if (!finger) return;
    finger.set(e.clientX, e.clientY);
    if (fingers.size === 2 && span) {
      const next = separation();
      changeZoom(next / span);
      span = next;
    }
  });
  function release(e: PointerEvent) {
    if (!fingers.delete(e.pointerId)) return;
    if (!gesture && e.type === "pointerup" && enabled()) tap(e);
    if (!fingers.size) gesture = false;
    span = separation();
  }
  canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture =
      release;
  function reset(villageX = 0, courtZ?: number) {
    zoom = cam.zoom = 1;
    if (villageX) target.set(villageX, 3.3, courtZ ?? -6.3);
    else target.set(0, 1.1, -1.66);
  }
  reset();
  function update(
    pos: T.Vector3,
    dt: number,
    subject?: T.Vector3,
    channel = false,
    closeUp = false,
    witness?: T.Vector3,
    farm = false,
    arrival = false,
  ) {
    let framing = zoom;
    if (channel && subject) {
      goal.copy(subject);
      framing = Math.min(cam.right / 8.38, cam.top / 4.24);
    } else if (subject) {
      // Put the midpoint of the scene above the dialogue panel at any aspect ratio.
      framing = Math.min(
        2.38,
        (cam.right * 1.64) / (Math.abs(pos.x - subject.x) + 2.45),
        (cam.top * 1.14) / (Math.abs(pos.z - subject.z) * 0.67 + 2.54),
      );
      if (closeUp) framing = Math.min(3.25, cam.right / 3.76, cam.top / 2.38);
      goal.copy(pos).lerp(subject, 0.5);
      if (witness) {
        const left = Math.min(pos.x, subject.x, witness.x),
          right = Math.max(pos.x, subject.x, witness.x);
        goal.x = (left + right) * 0.5;
        framing = Math.min(framing, (cam.right * 2) / (right - left + 2.48));
      }
      goal.y += 1.03 - (cam.top * 0.24) / framing;
    } else {
      const ahead = clamp(1 - (2.68 - pos.z) * 0.21) / zoom;
      goal.set(
        pos.x + 0.68 * ahead,
        pos.y + 0.75 + 0.35 * ahead,
        pos.z - 1.25 - 3.09 * ahead,
      );
      // Keep the farmhand and the first paving stones just inside a phone frame.
      if (farm && cam.right < 7) {
        const yard =
          clamp((10 - pos.x) / 4) *
          clamp((-pos.z - 1) / 2) *
          clamp((pos.x - 3) / 2);
        goal.x += (yard * 1.66) / zoom;
        // At the top step, keep the whole straw hat in portrait, even at a pinch zoom.
        if (arrival && pos.x < 6 && pos.z < -3) {
          const entry = clamp((pos.x - 3) / 1.2);
          goal.x += (7.26 - goal.x) * entry;
          framing = Math.min(framing, cam.right / 4.73);
        }
        framing *= 1 - 0.11 * yard;
      }
      // Tight views should always keep the hero inside the lower edge.
      goal.z = Math.max(goal.z, pos.z - 4.55 / zoom);
    }
    const ease = 1 - Math.exp(-dt * (subject ? 4.7 : 6));
    target.lerp(goal, ease);
    cam.position.copy(target).add(offset);
    cam.lookAt(target);
    cam.zoom += (framing - cam.zoom) * ease;
    cam.updateProjectionMatrix();
  }
  return { update, reset, changeZoom };
}

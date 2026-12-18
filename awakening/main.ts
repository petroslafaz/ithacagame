import "./style.css";
import * as T from "three";
import { scene, clamp, time, cos, sin, group, ball, bake } from "../src/art";
import { human } from "../src/actors";
import { cove, along, across, height, toWorld } from "./cove";
import { sea, shore } from "./sea";
import { athena } from "../src/athena";
import { frameCounter } from "../src/framerate";
import { toggle } from "../src/sound";
import { advance, episode, freshChapter, type Line } from "../src/story";
import { shoreSlot } from "./entry";

const el = (id: string) => document.getElementById(id)!;
const canvas = el("sea") as HTMLCanvasElement;
const renderer = new T.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const gl = renderer.getContext();
const ext = gl.getExtension("WEBGL_debug_renderer_info");
const software =
  ext &&
  /swiftshader|llvmpipe|software/i.test(
    gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
  );
const camera = new T.PerspectiveCamera(58, 1, 0.06, 245);
function resize() {
  camera.aspect = innerWidth / innerHeight;
  renderer.setPixelRatio(
    Math.min(
      software ? 1 : 1.75,
      devicePixelRatio,
      Math.sqrt((software ? 360000 : 1800000) / (innerWidth * innerHeight)),
    ),
  );
  renderer.setSize(innerWidth, innerHeight, false);
}
window.addEventListener("resize", resize);
resize();
const sun = new T.DirectionalLight(0xffd69a, 3.03);
sun.position.set(-7, 7, -2.5);
Object.assign(sun.shadow.camera, {
  left: -8,
  right: 8,
  top: 8,
  bottom: -8,
  near: 0.1,
  far: 29,
});
sun.castShadow = true;
sun.shadow.mapSize.setScalar(software ? 512 : 1024);
sun.shadow.bias = -0.00032;
sun.shadow.normalBias = 0.018;
sun.shadow.radius = 3.1;
renderer.shadowMap.autoUpdate = !software;
renderer.shadowMap.needsUpdate = true;
const rim = new T.DirectionalLight(0xffcf95, 1.64);
rim.position.set(-2, 2, -5);
scene.add(new T.HemisphereLight(0xfff6f6, 0xffc3a3, 1.85), sun, rim);
scene.fog = new T.FogExp2(0xb5bddc, 0.026);
const waves = sea(),
  env = cove();
const canopy = env.leaves.children[0] as T.Mesh<
  T.BufferGeometry,
  T.MeshStandardMaterial
>;
canopy.material = canopy.material.clone();
canopy.material.transparent = true;
canopy.material.forceSinglePass = true;
const hero = human("king", true);
hero.root.traverse((o) => {
  if (o instanceof T.Mesh) o.castShadow = !software;
});

const quilt = group(hero.root, 0.04, 0.74, 0.08);
for (let i = 0; i < 6; i++) {
  ball(
    quilt,
    i === 0 ? "#d69641" : i % 2 ? "#413873" : "#362b66",
    0,
    -i * 0.133,
    i * 0.036,
    0.434 - 0.014 * i,
    0.265,
    0.53,
    -0.12,
  );
}
bake(quilt);
const pos = hero.root.position;
// The king rests on his side with the hip as the pivot. Bring his feet under
// him only after his upper body has risen and he is sitting on the bedding.
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
let t = 0,
  started: number | undefined,
  last = 0;
// Ease the rendering load only if the actual hardware can't hold the moving view.
let slow = 0;

function pose(p: number) {
  const up = smooth((p - 0.25) / 0.45),
    stand = smooth((p - 0.62) / 0.33),
    turn = smooth((p - 0.7) / 0.3);
  hero.pose(t, 0, 0);
  hero.eyes.scale.y = 0.12 + 0.88 * smooth((p - 0.18) / 0.09);
  quilt.visible = up < 0.97;
  quilt.scale.set(1 - up * 0.88, 1, 1 - up * 0.84);
  quilt.position.z = 0.08 - (1 - up) * 0.01 - up * 0.61;
  const hip = new T.Vector3(
    0.15 - 0.76 * turn,
    0.52 - 0.15 * up + 0.39 * stand,
    0.52 + 0.88 * turn,
  );
  hero.root.rotation.set(
    0,
    -0.175 - 0.74 * turn,
    ((1 - up) * Math.PI) / 2,
    "YXZ",
  );
  pos
    .copy(hip)
    .sub(new T.Vector3(0, 0.74, 0).applyQuaternion(hero.root.quaternion));
  hero.shadow.position.set(hip.x, 0.025, hip.z);
  hero.torso.rotation.x = 0.04 * (1 - stand) + 0.16 * sin(up * Math.PI);
  hero.head.rotation.y = 0.32 * (1 - up);
  hero.head.rotation.x = -0.16 + 0.036 * sin(t * 1.8);
  hero.legs.forEach(
    (leg, i) =>
      (leg.rotation.x =
        -(0.35 + i * 0.18) * (1 - up) - 1.24 * up * (1 - stand)),
  );
  hero.arm.rotation.x = -1.69 * (1 - up);
  hero.right.rotation.x = -1.74 * (1 - up);
  hero.right.rotation.z = -0.5 * (1 - up);
}
const shepherd = human("shepherd"),
  goddess = athena(),
  beggar = human("beggar");

const count = frameCounter(el("counter"), el("fps"));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector("header")!,
  card = el("card"),
  dialog = document.querySelector("dialog")!,
  action = el("action");
const prologue = el("prologue"),
  cover = el("cover");
const friend = new T.Vector3(-1.17, 0, -1.52),
  chest = env.treasure.position;
let data = freshChapter(true, true),
  playing = false,
  leaving = false,
  lines: Line[] = [],
  finish = () => {},
  first = true;
let dest: T.Vector3 | undefined, then: (() => void) | undefined;
let ready = false;
let zoom = 1;
const keys = new Set<string>();
function save() {
  try {
    localStorage.setItem(
      shoreSlot,
      JSON.stringify({ stage: data.stage, x: pos.x, z: pos.z }),
    );
  } catch {}
}
function leave(from: string) {
  if (leaving) return;
  leaving = true;
  canvas.style.opacity = "0";
  header.hidden = true;
  action.hidden = card.hidden = true;
  setTimeout(() => location.assign("island/?from=" + from), 230);
}
function stop() {
  dest = undefined;
  then = undefined;
  keys.clear();
}
addEventListener("pageshow", (e) => {
  if (e.persisted && leaving) location.reload();
});
function show(text: Line[], done = () => {}) {
  stop();
  action.hidden = true;
  lines = [...text];
  finish = done;
  next();
}
function next() {
  const line = lines.shift();
  if (!line) {
    card.hidden = true;
    finish();
    return;
  }
  const thought = line[2] === "thought";
  card.querySelector("small")!.textContent = thought
    ? "❧  Odysseus’s thoughts"
    : line[0];
  card.querySelector("span")!.textContent = line[1];
  card.classList.toggle("spoken", !thought);
  card.hidden = false;
}
card.onclick = next;
function talk() {
  const scene = episode(data);
  show(scene.lines, () => {
    advance(data);
    if (episode(data).automatic) {
      talk();
      return;
    }
    save();
  });
}
function begin(resume = false) {
  if (started !== undefined) return;
  if (resume && saved) {
    if (saved === "resume" || saved.startsWith("island:")) {
      leave(saved.split(":").pop()!);
      return;
    }
  }
  started = performance.now();
  cover.style.opacity = "0";
  cover.style.pointerEvents = "none";
  cover.inert = true;
  if (resume || reduced) started -= 6000;
  if (resume && saved) {
    pose(1);
    const state = JSON.parse(saved);
    for (let i = 0; i < 5 && data.stage !== state.stage; i++) advance(data);
    pos.set(state.x, height(state.x, state.z), state.z);
    first = false;
  }
}
let saved: string | null = null;
try {
  const item = localStorage.getItem(shoreSlot);
  if (item === "resume" || item?.match(/^island:(shore|gifts|disguise|dogs)$/))
    saved = item;
  else if (item) {
    const state = JSON.parse(item);
    if (
      ["shore", "gifts", "disguise", "dogs"].includes(state.stage) &&
      Number.isFinite(state.x) &&
      Number.isFinite(state.z)
    )
      saved = item;
  }
} catch {}
el("resume").hidden = !saved;
el("resume").onclick = () => begin(true);
el("begin").onclick = () => begin();
function pause(notes = false) {
  stop();
  dialog.querySelector("h2")!.textContent = notes
    ? "Book XIII · The shore"
    : "Ithaca";
  dialog.querySelector("p")!.textContent = notes
    ? [
        "Odysseus · King of Ithaca",
        "Penelope · Your wife",
        "Telemachus · Your son",
        data.metAthena ? "Athena · Goddess who guides you" : "",
        data.giftsHidden ? "The gifts are safe." : "",
        data.stage === "dogs" ? "Athena has disguised you." : "",
        "\nTwenty years away. What has become of my house?",
      ]
        .filter(Boolean)
        .join("\n")
    : "The awakening · v0.14\nTap to walk. Select a person or the gifts, or take the stairs.";
  el("settings").hidden = notes;
  dialog.showModal();
}
el("book").onclick = () => pause(true);
el("pause").onclick = () => pause();
el("back").onclick = () => dialog.close();
el("again").onclick = () => location.reload();
el("audio").onclick = () =>
  (el("audio").textContent = "Sound · " + (toggle() ? "On" : "Off"));
const cursor = new T.Mesh(
  new T.RingGeometry(0.16, 0.19, 28),
  new T.MeshBasicMaterial({
    color: 0xfff5cf,
    depthTest: false,
    transparent: true,
  }),
);
cursor.rotation.x = -Math.PI / 2;
cursor.renderOrder = 10;
scene.add(cursor);
const ray = new T.Raycaster(),
  flat = new T.Plane(new T.Vector3(0, 1, 0), 0);
const target = () => (data.stage === "gifts" ? chest : friend);
const exit = () => {
  save();
  leave(data.stage);
};
function moveTo(p: T.Vector3, callback?: () => void) {
  dest = p;
  then = callback;
}
function interact() {
  if (data.stage === "dogs") {
    moveTo(toWorld(7.36));
    return;
  }
  const at = target();
  moveTo(
    at === friend
      ? new T.Vector3(0.36, 0, -0.91)
      : new T.Vector3(0.94, 0, 0.17),
    () => {
      hero.root.rotation.y = Math.atan2(at.x - pos.x, at.z - pos.z);
      talk();
    },
  );
}
function pick(e: PointerEvent) {
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  const point = ray.ray.intersectPlane(flat, new T.Vector3());
  const stair = ray.intersectObject(env.hit)[0]?.point;
  const npc = data.metAthena ? goddess.root : shepherd.root;
  if (npc.visible && ray.intersectObject(npc).length) {
    if (target() === friend) interact();
    else
      show([
        [
          "Odysseus",
          "Every piece of gold, every cloak. The Phaeacians left it all.",
          "thought",
        ],
      ]);
    return;
  }
  if (env.treasure.visible && ray.intersectObject(env.treasure).length) {
    if (data.stage === "gifts") interact();
    else
      moveTo(new T.Vector3(0.94, 0, 0.17), () =>
        show([
          [
            "Odysseus",
            "The gold. The bronze. Even the cloaks. They left me everything.",
            "thought",
          ],
        ]),
      );
    return;
  }
  if (stair) {
    moveTo(toWorld(along(stair.x, stair.z) > 1.1 ? 7.5 : -0.15));
    return;
  }
  if (point) moveTo(point);
}
const touching = new Map<number, number[]>();
let span = 0,
  multi = false;
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  touching.set(e.pointerId, [e.clientX, e.clientY]);
  if (touching.size > 1) multi = true;
};
canvas.onpointermove = (e) => {
  if (!touching.has(e.pointerId) || !playing || !card.hidden) return;
  touching.set(e.pointerId, [e.clientX, e.clientY]);
  if (touching.size === 2) {
    const [a, b] = [...touching.values()],
      distance = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (span) zoom = clamp((zoom * distance) / span, 0.83, 1.4);
    span = distance;
  }
};
canvas.onpointerup = (e) => {
  touching.delete(e.pointerId);
  span = 0;
  if (multi) {
    if (!touching.size) multi = false;
    return;
  }
  if (!playing) {
    if (started !== undefined) started -= 6000;
    return;
  }
  if (!card.hidden) {
    next();
    return;
  }
  pick(e);
};
canvas.onpointercancel = () => {
  touching.clear();
  span = 0;
  multi = false;
};
action.onclick = interact;
addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (dialog.open || !playing || e.metaKey || e.ctrlKey) return;
  if (key === "escape") {
    pause();
    return;
  }
  if (key === "j") {
    pause(true);
    return;
  }
  if (["e", " ", "enter"].includes(key)) {
    if (
      document.activeElement instanceof HTMLButtonElement &&
      document.activeElement !== card &&
      key !== "e"
    )
      return;
    e.preventDefault();
    if (!e.repeat) {
      if (card.hidden) interact();
      else next();
    }
  } else if (
    [
      "w",
      "s",
      "a",
      "d",
      "arrowleft",
      "arrowright",
      "arrowdown",
      "arrowup",
    ].includes(key)
  ) {
    e.preventDefault();
    if (!card.hidden) return;
    dest = then = undefined;
    keys.add(key);
  }
});
addEventListener("keyup", (e) => {
  if (keys.delete(e.key.toLowerCase()) && !keys.size) save();
});
addEventListener("blur", stop);
const on = (k: string, arrow: string) => Number(keys.has(k) || keys.has(arrow));
const focus = new T.Vector3();
const atStairs = () => along(pos.x, pos.z) > 0.3;
function walk(dt: number) {
  let dx = on("d", "arrowright") - on("a", "arrowleft"),
    dz = on("s", "arrowdown") - on("w", "arrowup");
  const climbing = atStairs();
  if (dest) {
    let waypoint = dest;
    if (
      !climbing &&
      along(dest.x, dest.z) > 0.6 &&
      pos.distanceTo(new T.Vector3(0.58, 0, -2.02)) > 0.55
    )
      waypoint = toWorld(0);
    if (climbing && along(dest.x, dest.z) < 0) waypoint = toWorld(-0.3);
    dx = waypoint.x - pos.x;
    dz = waypoint.z - pos.z;
  }
  const length = Math.hypot(dx, dz);
  if (!length && !dest) return 0;
  const step = Math.min(length, dt * 3.7);
  let x = pos.x + (step * dx) / (length || 1),
    z = pos.z + (step * dz) / (length || 1);
  if (along(x, z) > 0 && (climbing || Math.abs(across(x, z)) < 1.25)) {
    const pt = toWorld(along(x, z), clamp(across(x, z), -1, 1));
    x = pt.x;
    z = pt.z;
  } else {
    z = clamp(z, -2, 2.67);
    x = clamp(x, -2, 2.68);
    if (shore(x, z) < 0.27) {
      x = pos.x;
      if (shore(x, z) < 0.27) z = pos.z;
    }
    for (const [obj, rad] of [
      [friend, 0.89],
      [chest, 0.92],
      [new T.Vector3(2.43, 0, 1.05), 0.56],
    ] as const) {
      const dist = Math.hypot(x - obj.x, z - obj.z);
      if (dist < rad) {
        const a = Math.atan2(z - obj.z, x - obj.x);
        x = obj.x + rad * cos(a);
        z = obj.z + rad * sin(a);
      }
    }
    if (along(x, z) > 0 && Math.abs(across(x, z)) >= 1.25) {
      x = pos.x;
      z = pos.z;
    }
  }
  const moved = Math.hypot(pos.x - x, pos.z - z);
  if (moved > 0.0001) hero.root.rotation.y = Math.atan2(x - pos.x, z - pos.z);
  pos.set(x, height(x, z) + 0.021, z);
  if (along(x, z) >= 7) {
    exit();
    return moved;
  }
  if (dest && (length <= step + 0.002 || moved < 0.0001)) {
    const done = then;
    dest = then = undefined;
    save();
    if (done) done();
  }
  return moved;
}
function frame(now: number) {
  requestAnimationFrame(frame);
  if (!software && last && now - last > 38 && now - last < 150) slow++;
  else slow = Math.max(0, slow - 1);
  if (slow >= 20 && renderer.getPixelRatio() > 1) {
    renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.25));
    slow = 0;
  }
  const dt = Math.min((now - last) * 0.001, 0.12);
  last = now;
  count(now, dialog.open);
  if (dialog.open || leaving) return;
  t += dt;
  time.value = t;
  const elapsed = started === undefined ? 0 : (now - started) / 1000;
  const p = clamp((elapsed - 0.8) / 4.75),
    f = smooth(p);
  waves(t, f);
  env.leaves.rotation.z = 0.011 * sin(t * 1.36);
  if (!playing) {
    if (started !== undefined)
      prologue.textContent =
        elapsed < 2.63
          ? "Ten years at war.\nTen years searching for home."
          : "And when Odysseus finally reached Ithaca,\nhe was asleep.";
    prologue.style.opacity = String(
      smooth((elapsed - 0.3) * 2) *
        smooth((5.27 - elapsed) * 2) *
        smooth(Math.abs(elapsed - 2.63) * 3),
    );
    if (first) pose(p);
    if (p === 1) {
      playing = true;
      header.hidden = false;
      cover.hidden = true;
      focus.set(pos.x + 0.76, pos.y, pos.z - 1.4);
      if (first) {
        show([["Odysseus", "Where have they left me?", "thought"]]);
        save();
      }
    }
  }
  if (playing && card.hidden) ready = true;
  const actor = data.stage === "dogs" ? beggar : hero;
  let moved = 0;
  if (playing && card.hidden) {
    for (let left = dt; left > 0 && !leaving && card.hidden; left -= 0.035)
      moved += walk(Math.min(left, 0.035));
  }
  cursor.visible = !!dest;
  if (dest) cursor.position.set(dest.x, height(dest.x, dest.z) + 0.09, dest.z);
  if (playing) {
    hero.root.visible = actor === hero;
    hero.shadow.visible = actor === hero;
    if (actor === beggar) {
      beggar.root.visible = true;
      beggar.root.position.copy(pos);
      beggar.root.rotation.copy(hero.root.rotation);
    }
    actor.pose(t, moved, dt);
    actor.head.rotation.x -= 0.31;
    if (ready) {
      const goal = pos.clone().add(new T.Vector3(0.22, 0, -0.98));
      if (!card.hidden) goal.lerp(target(), 0.23);
      focus.lerp(goal, 1 - Math.exp(-dt * 5));
    }
  }
  if (actor !== beggar) beggar.root.visible = beggar.shadow.visible = false;
  env.treasure.visible = !data.giftsHidden;
  shepherd.root.visible = ready && data.stage === "shore";
  shepherd.root.position.copy(friend);
  shepherd.root.rotation.y = Math.atan2(pos.x - friend.x, pos.z - friend.z);
  shepherd.pose(t, 0, dt);
  const seen = ready && data.stage !== "shore" && data.stage !== "dogs";
  goddess.root.position.copy(friend);
  goddess.update(t, pos, false, !seen);
  action.hidden =
    !ready ||
    !card.hidden ||
    !!dest ||
    atStairs() ||
    pos.distanceTo(target()) > 3.6;
  if (!action.hidden && action.dataset.stage !== data.stage) {
    action.dataset.stage = data.stage;
    action.textContent = episode(data).title + "  ›";
  }
  const wide = clamp((camera.aspect - 0.5) * 2);
  camera.fov = 58 - f * 10 + clamp((0.46 - camera.aspect) * 62, 0, 9);
  camera.zoom = playing
    ? camera.zoom + (zoom - camera.zoom) * (1 - Math.exp(-dt * 9))
    : 1;
  camera.updateProjectionMatrix();
  camera.position.set(
    0.15 * f,
    4.48 + f * 4.07,
    14.45 - 4.95 * f - 1.4 * wide * (1 - f),
  );
  camera.rotation.x = -0.111 - f * 0.571;
  if (playing) camera.position.add(focus).x -= 0.15;
  // Gently clear the low branch as the camera follows Odysseus upstairs.
  canopy.material.opacity =
    1 - 0.87 * smooth((pos.x - 1.1) / 1.65) * smooth((3 - pos.z) / 2.3);
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);

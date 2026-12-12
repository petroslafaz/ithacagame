import { athena } from "./athena";
import { homecoming } from "./return";
import { routines } from "./routines";
import {
  freshChapter,
  episode,
  advance,
  account,
  type Line,
  type Target,
} from "./story";
import { hounds } from "./hounds";
import { offering } from "./gifts";
import { followCamera } from "./camera";

import { evening } from "./lighting";
import { bark } from "./sound";
import { prepare } from "./render";
import * as T from "three";
import { scene, land, bake, breeze, sin, cos, time } from "./art";
import { terrain, top, height, step } from "./island";
import { nature, farm, skiff } from "./scenery";
import { human, pigs, wildlife, footsteps } from "./actors";

const renderer = new T.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
});
document.body.prepend(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const cam = new T.OrthographicCamera(-10, 10, 8, -8, 0.1, 110);
const sun = new T.DirectionalLight(0xffebce, 2.28);
sun.position.set(-14, 25, 11);
sun.target.position.set(4, 0, -4);
Object.assign(sun.shadow.camera, {
  left: -25,
  right: 25,
  top: 25,
  bottom: -25,
  far: 82,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.00024;
sun.shadow.normalBias = 0.015;
sun.shadow.radius = 2;
sun.castShadow = true;
scene.add(sun, sun.target, new T.HemisphereLight(0xfff7ff, 0xffd0bf, 1.73));
terrain();
skiff();
farm();
nature();
bake(land);
breeze();
const draw = prepare(renderer, sun, cam);
const hero = human("king"),
  beggar = human("beggar"),
  shepherd = human("shepherd"),
  animals = pigs(),
  fly = wildlife();
shepherd.root.position.set(-2.15, 0, 0.03);
hero.root.position.set(-0.68, 0, 2.68);
hero.root.rotation.y = 0.69;
import "./style.css";
import { navigator, dist, pass, pick } from "./navigation";
import { toggle, distanceToSea } from "./sound";

const el = (id: string) => document.getElementById(id)!;
const panel = el("panel") as HTMLDialogElement;
const route = navigator(),
  held = new Set<string>(),
  pos = hero.root.position;
const prints = footsteps(),
  dogs = hounds(),
  illuminate = evening(),
  guide = athena(),
  ship = homecoming(),
  villagers = routines(),
  gifts = offering();
let chapter = freshChapter(),
  task = episode(chapter),
  script: Line[] = [],
  index = 0;
const start = pos.clone();
let path: { x: number; z: number }[] = [],
  approaching = false,
  night = false;
let focus: T.Vector3 | undefined;
let last = performance.now(),
  t = 0,
  began = 0;
const cursor = new T.Mesh(
  new T.RingGeometry(0.207, 0.25, 36),
  new T.MeshBasicMaterial({ color: "#fff5b1", side: T.DoubleSide }),
);
cursor.rotation.x = -Math.PI / 2;
scene.add(cursor);
const points: Record<Target, T.Vector3> = {
  shepherd: shepherd.root.position,
  goddess: shepherd.root.position,
  gifts: gifts.spot,
  stairs: new T.Vector3(4.9, top, -4.9),
  farmer: villagers.farmer,
  pen: new T.Vector3(11.9, top, -6.38),
  house: new T.Vector3(3.44, top, -7.24),
  sea: ship.view,
  son: villagers.son,
  visitor: new T.Vector3(3.86, top, -5.44),
};
const boat = new T.Vector3(-3.8, 0, -0.38);
const scenery: [T.Vector3, string, string][] = [
  [
    boat,
    "Inspect the skiff",
    "A little fishing boat. The Phaeacian ship is long gone.",
  ],
  [
    points.house,
    "Look inside",
    "A bed of brushwood. The smoke smells of olive wood.",
  ],
  [
    points.pen,
    "Watch the pigs",
    "He keeps the pen in good repair. Whom does he expect to come home?",
  ],
];
const target = () => points[task.target];
const near = (p: T.Vector3) =>
  Math.abs(p.y - pos.y) < 0.32 &&
  dist(p, pos) < (p === boat ? 2.1 : p === points.stairs ? 1.18 : 1.68);
const ready = () =>
  chapter.stage !== "end" &&
  near(target()) &&
  (chapter.stage !== "dogs" || pos.y === top);
function stop() {
  held.clear();
  path = [];
  approaching = false;
}
const active = () => script === task.lines;
const choice = () =>
  active() && task.choices && index === script.length - 1
    ? task.choices
    : undefined;
const waiting = () => active() && t - began < (task.delay ?? 0);
function paint() {
  el("speech").hidden = !script.length;
  if (!script.length) return;
  const answers = choice();
  el("choices").hidden = !answers;
  el("next").hidden = !!answers;
  if (answers) {
    el("name").textContent = answers[0];
    el("stranger").textContent = answers[1];
  }
  const [speaker, line] = script[index];
  el("speaker").textContent = speaker;
  el("line").textContent = line;
  el("next").textContent =
    index < script.length - 1
      ? "Continue ›"
      : !active()
        ? "Explore ›"
        : chapter.stage === "disguise"
          ? "Accept disguise ›"
          : chapter.stage === "gifts"
            ? "Roll the stone ›"
            : chapter.stage === "visit"
              ? "Take my true form ›"
              : chapter.stage === "return"
                ? "Finish chapter ›"
                : "Continue ›";
  lock();
}
function lock() {
  const busy = waiting();
  for (const id of ["next", "name", "stranger"])
    el(id).toggleAttribute("disabled", busy);
}
function speak(lines: Line[], p: T.Vector3) {
  stop();
  focus = p;
  script = lines;
  index = 0;
  began = t;
  if (p !== ship.view)
    hero.root.rotation.y = Math.atan2(p.x - pos.x, p.z - pos.z);
  if (active() && chapter.stage === "dogs") {
    bark();
    hero.root.rotation.y = 1.76;
  }
  paint();
}
function lighting(value: boolean) {
  night = value;
  el("sky").setAttribute("aria-pressed", String(night));
  el("sky").title = night ? "Switch to daylight (T)" : "Switch to dusk (T)";
}
function progress(second?: boolean) {
  if (panel.open || waiting() || !!choice() !== (second !== undefined)) return;
  if (index + 1 < script.length) {
    index++;
    paint();
    return;
  }
  const main = active();
  script = [];
  focus = undefined;
  if (main) {
    advance(chapter, second);
    task = episode(chapter);
    const stage = chapter.stage;
    if (stage === "smile") gifts.flash(t, points.goddess);
    if (stage === "disguise") gifts.flash(t, points.gifts);
    if (stage === "beggar" || stage === "reveal" || stage === "return")
      gifts.flash(t, pos);
    if (stage === "cloak" || stage === "return") lighting(true);
    if (stage === "welcome") lighting(false);
    if (task.automatic) {
      speak(task.lines, target());
      return;
    }
  }
  paint();
}
function interact() {
  if (panel.open) return;
  if (script.length) {
    progress();
    return;
  }
  if (ready()) {
    speak(task.lines, target());
    return;
  }
  const item = scenery.find(([p]) => near(p));
  if (item) speak([["Odysseus", item[2]]], item[0]);
}
function approach() {
  if (script.length || panel.open) return;
  if (chapter.stage === "end") {
    menu(true);
    return;
  }
  if (ready()) {
    interact();
    return;
  }
  stop();
  approaching = true;
  path = route(pos, target().clone());
}
el("name").onclick = () => progress(false);
el("stranger").onclick = () => progress(true);
el("next").onclick = el("action").onclick = interact;
el("marker").onclick = el("goal").onclick = approach;
const disguised = () =>
  chapter.stage === "beggar" ||
  task.book === 14 ||
  task.book === 15 ||
  (task.book === 16 && !["reveal", "embrace"].includes(chapter.stage)) ||
  chapter.stage === "end";
function journal() {
  el("episode").textContent =
    chapter.stage === "end" ? "Tomorrow, the palace" : task.title;
  el("identity").textContent = disguised()
    ? "Disguised as a beggar"
    : "Odysseus · King of Ithaca";
  const books = account(chapter);
  el("story").textContent =
    chapter.stage === "end"
      ? chapter.revealed
        ? "Your son will speak for you. Eumaeus remembers your claim."
        : "Your son knows you. Eumaeus will take a stranger into town."
      : chapter.revealed
        ? "Eumaeus doubts your claim."
        : task.book === 13
          ? chapter.stage === "shore"
            ? "After twenty years at sea and at war, where have I landed?"
            : "I am home. Athena has seen through my story."
          : task.book === 14
            ? "Athena has gone to find my son. Who still keeps faith with my house?"
            : "My son’s safety depends on secrecy.";
  el("entries").replaceChildren();
  el("locked").hidden = books.length > 0;
  for (const b of books.reverse()) {
    const entry = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = b.title + (b.alternate ? " · Diverged" : "");
    entry.append(summary);
    entry.ontoggle = () => {
      if (entry.open && panel.open) entry.scrollIntoView({ block: "start" });
    };
    for (const [heading, words] of [
      ["In the poem", b.homer],
      ["Adaptation", b.adaptation],
      [b.alternate ? "Your departure" : "Your journey", b.journey],
    ]) {
      const p = document.createElement("p"),
        label = document.createElement("strong");
      label.textContent = heading;
      p.append(label, words);
      entry.append(p);
    }
    el("entries").append(entry);
  }
}
function menu(notes: boolean) {
  if (panel.open) {
    panel.close();
    return;
  }
  stop();
  el("menu").hidden = notes;
  el("notes").hidden = !notes;
  if (notes) journal();
  panel.showModal();
  panel.scrollTop = 0;
}
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
el("restart").onclick = () => {
  stop();
  pos.copy(start);
  camera.reset();
  prints.reset();
  dogs.forEach((d) => d.reset());
  villagers.reset();
  chapter = freshChapter();
  task = episode(chapter);
  hero.root.rotation.y = 0.69;
  script = [];
  focus = undefined;
  lighting(false);
  updateUI();
  paint();
  panel.close();
};
el("sky").onclick = () => lighting(!night);
el("audio").onclick = () =>
  el("audio").setAttribute("aria-pressed", String(toggle()));
addEventListener("keydown", (e) => {
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  const key = e.key.toLowerCase();
  if (!panel.open && choice() && (key === "1" || key === "2")) {
    progress(key === "2");
    return;
  }
  if (key == "escape") {
    e.preventDefault();
    menu(false);
  } else if (key == "j") menu(true);
  else if (key == "t" && !panel.open) el("sky").click();
  else if (key == "+" || key == "=" || key == "-")
    camera.changeZoom(key == "-" ? 0.84 : 1.19);
  else if (key == "m") el("audio").click();
  else if (key == "e") interact();
  else if (
    !panel.open &&
    !script.length &&
    [
      "w",
      "s",
      "a",
      "d",
      "arrowup",
      "arrowdown",
      "arrowleft",
      "arrowright",
    ].includes(key)
  ) {
    path = [];
    approaching = false;
    held.add(key);
  }
});
addEventListener("keyup", (e) => held.delete(e.key.toLowerCase()));
addEventListener("blur", () => held.clear());
function hit(e: PointerEvent, point: T.Vector3, offset: number) {
  const p = point.clone();
  p.y += offset;
  p.project(cam);
  return (
    Math.hypot(
      (p.x + 1) * innerWidth * 0.5 - e.clientX,
      ((1 - p.y) * innerHeight * 0.5 - e.clientY) * 0.69,
    ) < Math.max(16, ((innerHeight * cam.zoom) / cam.top) * 0.39)
  );
}
function onTarget(e: PointerEvent) {
  return (
    chapter.stage !== "end" &&
    hit(
      e,
      target(),
      task.target === "gifts" || task.target === "stairs" ? 0.52 : 1.13,
    )
  );
}
renderer.domElement.onpointermove = (e) =>
  (renderer.domElement.style.cursor = onTarget(e) ? "pointer" : "crosshair");
const camera = followCamera(
  cam,
  renderer,
  (e) => {
    if (onTarget(e)) {
      approach();
      return;
    }
    stop();
    path = route(pos, pick(cam, e.clientX, e.clientY));
  },
  () => !panel.open && !script.length,
);
function marker() {
  const mark = el("marker"),
    point = target().clone();
  point.y +=
    task.target === "gifts"
      ? 1.32
      : task.target === "stairs"
        ? 0.65
        : 2.67 + 0.085 * sin(3 * t);
  point.project(cam);
  mark.hidden =
    chapter.stage === "end" ||
    !!script.length ||
    ready() ||
    Math.abs(point.x) > 0.93 ||
    Math.abs(point.y) > 0.8;
  if (!mark.hidden)
    mark.style.transform =
      "translate(" +
      Math.round((point.x + 1) * innerWidth * 0.5) +
      "px," +
      Math.round((1 - point.y) * innerHeight * 0.5) +
      "px)";
}
const key = (a: string, b: string) => Number(held.has(a) || held.has(b));
function walk(dt: number) {
  let x = key("d", "arrowright") - key("a", "arrowleft"),
    z = key("s", "arrowdown") - key("w", "arrowup");
  let max = 3.63 * dt;
  if (path.length) {
    x = path[0].x - pos.x;
    z = path[0].z - pos.z;
    max = Math.min(Math.hypot(x, z), max);
  }
  const len = Math.hypot(x, z);
  if (!len) {
    path.shift();
    return 0;
  }
  x *= max / len;
  z *= max / len;
  const choices = [
    [x, z],
    [x, 0],
    [0, z],
  ];
  // Slide vertical or horizontal input along the diagonal stair rails.
  if (step(pos.x, pos.z) && !path.length)
    choices.splice(1, 0, [(x - z) * 0.5, (z - x) * 0.5]);
  for (const [dx, dz] of choices) {
    if (!dx && !dz) continue;
    const next = { x: pos.x + dx, z: pos.z + dz };
    if (task.book === 13 && height(next.x, next.z) > 0.2) {
      stop();
      speak(
        [
          [
            "Odysseus",
            "I should finish my business on the shore before anyone sees me.",
          ],
        ],
        target(),
      );
      return 0;
    }
    if (
      !path.length &&
      chapter.stage !== "end" &&
      dist(next, target()) < 0.94 &&
      dist(next, target()) < dist(pos, target())
    )
      continue;
    if (!pass(pos, next)) continue;
    pos.x = next.x;
    pos.z = next.z;
    pos.y = height(pos.x, pos.z);
    const a = Math.atan2(dx, dz) - hero.root.rotation.y;
    hero.root.rotation.y +=
      Math.atan2(sin(a), cos(a)) * (1 - Math.exp(-dt * 17));
    if (path.length && dist(path[0], pos) < 0.02) path.shift();
    return Math.hypot(dx, dz);
  }
  path = [];
  return 0;
}
function updateUI() {
  if (script.length) lock();
  const button = el("goal");
  button.hidden = !!script.length;
  const title = approaching ? "Walking…" : task.title;
  if (el("objective").textContent !== title)
    el("objective").textContent = title;
  button.classList.toggle("finished", chapter.stage === "end");
  const action = el("action");
  const label = ready() ? task.title : scenery.find(([p]) => near(p))?.[1];
  action.hidden = !label || !!script.length;
  if (label && action.dataset.label !== label) {
    action.dataset.label = label;
    action.innerHTML = "<kbd>E</kbd> " + label;
  }
  el("hint").hidden = !action.hidden || !!script.length;
  const place =
    focus === ship.view
      ? "The crossing"
      : pos.y === top
        ? pos.x > 6.4 && pos.z > -3
          ? "Olive Grove"
          : "Eumaeus’s Farm"
        : pos.y > 0
          ? "Coastal Steps"
          : "Phorcys Bay";
  if (el("place").textContent !== place) el("place").textContent = place;
  el("mist").hidden = chapter.stage !== "shore";
}
function render(now: number) {
  requestAnimationFrame(render);
  const dt = Math.min((now - last) / 1000, 0.15);
  last = now;
  if (panel.open) return;
  t += dt;
  time.value = t;
  let moved = 0;
  if (!script.length) {
    for (let d = dt; d > 0 && !script.length; d -= 0.025)
      moved += walk(Math.min(d, 0.025));
    if (
      !script.length &&
      ((approaching && ready()) || (chapter.stage === "dogs" && pos.y === top))
    )
      speak(task.lines, target());
    else if (!path.length) approaching = false;
  }
  const stage = chapter.stage,
    speaker = script[index]?.[0];
  villagers.update(
    t,
    dt,
    stage,
    pos,
    speaker,
    task.target === "farmer" && (approaching || !!script.length),
    chapter.revealed,
  );
  shepherd.root.visible = stage === "shore";
  shepherd.root.rotation.y = Math.atan2(
    pos.x - points.shepherd.x,
    pos.z - points.shepherd.z,
  );
  shepherd.pose(t, 0, dt, speaker === "Shepherd");
  if (stage === "rescue" || stage === "return" || stage === "welcome")
    hero.root.rotation.y = Math.atan2(target().x - pos.x, target().z - pos.z);
  if (task.book === 13 || stage === "visit")
    guide.root.position.copy(
      task.book === 13 ? points.goddess : points.visitor,
    );
  guide.update(
    t,
    pos,
    speaker === "Athena",
    stage === "shore" || (task.book !== 13 && stage !== "visit"),
  );
  ship.update(t, stage === "voyage" ? t - began : -1);
  gifts.update(
    t,
    dt,
    !(stage === "shore" || stage === "smile" || stage === "gifts"),
  );
  prints.update(t, moved, hero);
  hero.root.visible = !disguised();
  beggar.root.visible = !hero.root.visible;
  beggar.root.position.copy(pos);
  beggar.root.rotation.y = hero.root.rotation.y;
  hero.pose(
    t,
    moved,
    dt,
    speaker === "Odysseus",
    false,
    false,
    stage === "embrace",
  );
  beggar.pose(
    t,
    moved,
    dt,
    speaker === "Odysseus",
    false,
    stage === "rescue" && !chapter.called,
  );
  for (const dog of dogs)
    dog.update(t, dt, stage, stage === "dogs" && active(), pos, villagers.son);
  illuminate(t, dt, night, pos);
  for (const move of animals) move(t);
  fly(t);
  cursor.visible = !!path.length;
  if (path.length) {
    const { x, z } = path[path.length - 1];
    cursor.position.set(x, height(x, z) + 0.06, z);
    cursor.scale.setScalar(1 + 0.15 * sin(t * 5));
  }
  camera.update(pos, dt, focus, focus === ship.view);
  cam.updateMatrixWorld();
  marker();
  distanceToSea(pos.x);
  updateUI();
  draw();
}
requestAnimationFrame(render);

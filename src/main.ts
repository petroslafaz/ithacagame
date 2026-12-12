import {
  options,
  resolve,
  watch,
  impressions,
  endings,
  type Opportunity,
  type Action,
} from "./farm";
import { farmProps } from "./props";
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
  type Chapter,
  type Episode,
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
  gifts = offering(),
  props = farmProps();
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
  grove: new T.Vector3(9, top, -1.34),
  rest: new T.Vector3(3.44, top, -7.24),
  hearth: new T.Vector3(6.15, top, -7.17),
  shoreline: new T.Vector3(9.26, top, -4.42),
  rope: gifts.spot,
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
let available: Opportunity[] = [],
  selected: Opportunity | undefined;
const free = () => chapter.stage === "farm";
const nearAction = () =>
  available
    .filter((o) => near(points[o.id]))
    .sort((a, b) => dist(points[a.id], pos) - dist(points[b.id], pos))[0];
const badge: Partial<Record<Action, HTMLButtonElement>> = {};
function refresh() {
  task = episode(chapter);
  selected = undefined;
  available = free() ? options(chapter) : [];
  points.shoreline =
    chapter.turn === 0 ? new T.Vector3(9.26, top, -4.42) : boat;
  el("places").replaceChildren();
  el("routes").replaceChildren();
  for (const o of available) {
    const b = document.createElement("button");
    b.className = "spot";
    b.dataset.id = o.id;
    b.textContent = {
      farmer: "Eumaeus",
      grove: "Observe",
      pen: "Pen",
      hearth: "Fire",
      rest: "Rest",
      shoreline: chapter.word === "overheard" ? "Stop him" : "Farmhand",
      rope: "Search",
    }[o.id];
    b.onclick = () => select(o);
    badge[o.id] = b;
    el("places").append(b);
    const row = document.createElement("button");
    row.dataset.id = o.id;
    const hint = document.createElement("span");
    hint.textContent = o.hint;
    row.append(o.name, hint);
    row.onclick = () => {
      panel.close();
      select(o);
    };
    el("routes").append(row);
  }
  el("clock").textContent =
    watch(chapter) + " · " + (3 - chapter.turn) + " left";
  el("warning").textContent =
    chapter.word === "overheard"
      ? "The farmhand leaves with your name after the next action."
      : "Walk and inspect freely. Each commitment uses one action unless marked free.";
}
function select(o: Opportunity) {
  if (script.length || panel.open) return;
  selected = o;
  task = {
    book: 14,
    title: o.name,
    target: o.id,
    lines: [
      [o.id === "farmer" || o.id === "hearth" ? "Eumaeus" : o.name, o.prompt],
    ],
    choices: [o.yes, o.no],
  };
  approach();
}
function farmMarkers() {
  el("places").hidden = !!script.length || !free();
  if (el("places").hidden) return;
  const occupied: { x: number; y: number }[] = [];
  for (const { id } of available) {
    const b = badge[id]!,
      point = points[id].clone();
    point.y +=
      id === "farmer" || id === "shoreline" ? 2.58 : id === "pen" ? 1.37 : 1.14;
    point.project(cam);
    const x = ((point.x + 1) * innerWidth) / 2;
    let y = ((1 - point.y) * innerHeight) / 2;
    while (
      occupied.some((a) => Math.abs(a.x - x) < 76 && Math.abs(a.y - y) < 36)
    )
      y -= 37;
    b.hidden =
      x < 39 ||
      x > innerWidth - 39 ||
      y < 73 ||
      y > innerHeight - 65 ||
      (x < 210 && y < 123);
    if (!b.hidden) {
      b.style.transform =
        "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
      occupied.push({ x, y });
    }
  }
}
const slot = "ithaca-05";
let previous: Record<string, Chapter> = {};
let save: Chapter | undefined,
  completed = new Set<string>();
try {
  const data = JSON.parse(localStorage.getItem(slot) || "{}");
  if (
    data.chapter &&
    Array.isArray(data.chapter.log) &&
    ["farm", "cloak", "message", "visit", "end"].includes(data.chapter.stage)
  )
    save = data.chapter;
  completed = new Set(data.completed || []);
  previous = data.journeys || {};
} catch {}
function checkpoint() {
  if (!["farm", "cloak", "message", "visit", "end"].includes(chapter.stage))
    return;
  if (chapter.result) {
    completed.add(chapter.result);
    previous[chapter.result] = structuredClone(chapter);
  }
  save = structuredClone(chapter);
  try {
    localStorage.setItem(
      slot,
      JSON.stringify({
        chapter: save,
        completed: [...completed],
        journeys: previous,
      }),
    );
  } catch {}
}
function restore(c: Chapter) {
  stop();
  camera.reset();
  prints.reset();
  dogs.forEach((d) => d.reset());
  villagers.reset();
  chapter = structuredClone(c);
  refresh();
  pos.copy(chapter.stage === "shore" ? start : new T.Vector3(5.16, top, -4.87));
  hero.root.rotation.y = 0.69;
  script = [];
  focus = undefined;
  lighting(
    chapter.stage === "cloak" || (chapter.stage === "end" && !chapter.waiting),
  );
  updateUI();
  paint();
  panel.close();
}
function replay() {
  const c = freshChapter();
  c.stage = "farm";
  c.called = chapter.called;
  restore(c);
  checkpoint();
}
el("replay").onclick = el("retry").onclick = replay;
el("load").onclick = () => {
  if (save) restore(save);
};
el("resumeSave").onclick = () => {
  if (save) restore(save);
};
el("leave").onclick = () => {
  script = [];
  focus = undefined;
  refresh();
  paint();
};
function chooseRoute() {
  stop();
  if (selected) refresh();
  el("menu").hidden = el("notes").hidden = true;
  el("plan").hidden = false;
  panel.showModal();
  panel.scrollTop = 0;
}
const target = () => points[task.target];
const near = (p: T.Vector3) =>
  Math.abs(p.y - pos.y) < 0.32 &&
  dist(p, pos) < (p === boat ? 2.1 : p === points.stairs ? 1.18 : 1.68);
const ready = () =>
  chapter.stage !== "end" &&
  (!free() || !!selected) &&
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
  el("leave").hidden = !(free() && selected?.second && active());
  if (script.length) {
    el("places").hidden = true;
    el("action").hidden = true;
    el("goal").hidden = true;
  }
  if (!script.length) return;
  const answers = choice();
  el("choices").hidden = !answers;
  el("next").hidden = !!answers;
  if (answers) {
    el("name").textContent = answers[0];
    el("stranger").textContent = answers[1];
  }
  const [speaker, line] = script[index];
  el("speaker").textContent =
    speaker +
    (free() && selected && active()
      ? " · " +
        (selected.id === "rest"
          ? "Ends day"
          : selected.id === "rope" || (selected.id === "pen" && chapter.rope)
            ? "Free"
            : "1 action")
      : "");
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
              ? "Watch him leave ›"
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
  const main = active(),
    old = focus;
  script = [];
  focus = undefined;
  if (main && selected && free()) {
    const feedback = resolve(chapter, selected.id, !!second);
    advance(chapter);
    refresh();
    checkpoint();
    if (chapter.stage === "cloak") lighting(true);
    if (feedback) {
      speak([[watch(chapter), feedback]], old!);
      return;
    }
    paint();
    return;
  }
  if (main) {
    advance(chapter, second);
    refresh();
    checkpoint();
    if (chapter.stage === "end") {
      paint();
      updateUI();
      menu(true);
      return;
    }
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
  if (free() && !selected) {
    const local = nearAction();
    if (local) select(local);
    else chooseRoute();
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
  if (free() && !selected) {
    chooseRoute();
    return;
  }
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
el("marker").onclick = approach;
el("goal").onclick = () => (free() ? chooseRoute() : approach());
const disguised = () =>
  chapter.stage === "beggar" ||
  task.book === 14 ||
  task.book === 15 ||
  (task.book === 16 && !["reveal", "embrace"].includes(chapter.stage)) ||
  chapter.stage === "end";
function journal() {
  el("episode").textContent = chapter.result
    ? endings[chapter.result][0]
    : free()
      ? el("clock").textContent
      : task.title;
  el("identity").textContent = disguised()
    ? "Disguised as a beggar"
    : "Odysseus · King of Ithaca";
  const books = account(chapter);
  el("story").textContent = chapter.result
    ? endings[chapter.result][1]
    : task.book === 13
      ? "Twenty years away. What has become of my house?"
      : free()
        ? "Who can I trust before nightfall?"
        : "My son’s safety depends on secrecy.";
  el("retry").hidden = !chapter.result;
  el("retry").textContent =
    "Try another path · " + completed.size + " of 5 found";
  const people = el("people");
  people.replaceChildren();
  if (task.book >= 14 && !["dogs", "rescue"].includes(chapter.stage)) {
    for (const [label, text] of impressions(chapter)) {
      const note = document.createElement("p"),
        head = document.createElement("strong");
      head.textContent = label;
      note.append(head, text);
      people.append(note);
    }
    if (chapter.log.length) {
      const history = document.createElement("details"),
        heading = document.createElement("summary");
      heading.textContent = "Choices & discoveries";
      history.append(heading);
      for (const item of chapter.log) {
        const p = document.createElement("p");
        p.textContent = item;
        history.append(p);
      }
      people.append(history);
    }
  }
  if (completed.size) {
    const earlier = document.createElement("details"),
      title = document.createElement("summary");
    title.textContent = "Journeys found · " + completed.size + " of 5";
    earlier.append(title);
    for (const key of completed) {
      const journey = previous[key];
      if (!journey?.result) continue;
      const text = document.createElement("p"),
        label = document.createElement("strong");
      const [name, desc] = endings[journey.result];
      label.textContent = name;
      text.append(label, desc);
      earlier.append(text);
    }
    people.append(earlier);
  }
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
  if (selected && !script.length) refresh();
  el("plan").hidden = true;
  el("load").hidden = !save;
  el("replay").textContent =
    chapter.stage === "shore" ? "Start at the farm" : "Replay from the farm";
  el("menu").hidden = notes;
  el("notes").hidden = !notes;
  if (notes) journal();
  panel.showModal();
  panel.scrollTop = 0;
}
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
el("restart").onclick = () => restore(freshChapter());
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
  else if (key === "q" && free() && !script.length && !panel.open)
    chooseRoute();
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
    stop();
    if (selected) refresh();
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
    !free() &&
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
    if (free()) {
      const clicked = available.find((o) =>
        hit(
          e,
          points[o.id],
          o.id === "farmer" || o.id === "shoreline" ? 1.1 : 0.45,
        ),
      );
      if (clicked) {
        select(clicked);
        return;
      }
      refresh();
    }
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
  farmMarkers();
  if (free()) {
    el("marker").hidden = true;
    return;
  }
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
      !free() &&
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
  el("resumeSave").hidden =
    chapter.stage !== "shore" || !save || !!script.length || approaching;
  const title = approaching
    ? "Walking…"
    : free()
      ? (chapter.word === "overheard" ? "Stop the rumour" : watch(chapter)) +
        " · Options (" +
        (3 - chapter.turn) +
        ")"
      : task.title;
  if (el("objective").textContent !== title)
    el("objective").textContent = title;
  button.classList.toggle("finished", chapter.stage === "end");
  button.setAttribute("aria-label", title);
  const action = el("action");
  const label = free()
    ? nearAction()?.name
    : ready()
      ? task.title
      : scenery.find(([p]) => near(p))?.[1];
  action.hidden = !label || !!script.length || approaching;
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
    else if (!path.length && approaching) {
      approaching = false;
      if (selected) refresh();
    }
  }
  const stage = chapter.stage,
    speaker = script[index]?.[0];
  villagers.update(
    t,
    dt,
    stage,
    pos,
    speaker,
    selected?.id === "farmer" && (approaching || !!script.length),
    chapter,
    selected?.id,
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
  props.update(t, chapter);
  illuminate(t, dt, night, pos, free() ? chapter.turn * 0.28 : 0);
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

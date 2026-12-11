import { athena } from "./athena";
import { homecoming } from "./return";
import { routines } from "./routines";
import {
  freshChapter,
  goddess,
  swineherd,
  skiffLines,
  decide,
  goal,
  notes,
  type Dialogue,
  type Line,
} from "./story";
import { followCamera } from "./camera";
import { argos } from "./argos";
import { evening } from "./lighting";
import { whistle } from "./sound";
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
const hero = human(),
  farmer = human(false),
  animals = pigs(),
  fly = wildlife();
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
  dog = argos(route),
  illuminate = evening();
const guide = athena(),
  ship = homecoming(),
  villagers = routines(farmer);
let chapter = freshChapter(),
  sentAt = -1,
  choicePending = false,
  approach = -1;
const start = pos.clone(),
  farmPos = farmer.root.position;
let path: { x: number; z: number }[] = [];
let night = false,
  dogSeen = false,
  traveling = false;
let focus: T.Vector3 | undefined;
let reached = false,
  met = false,
  last = performance.now(),
  t = 0;
let script: Line[] = [],
  index = 0;
const cursor = new T.Mesh(
  new T.RingGeometry(0.207, 0.25, 36),
  new T.MeshBasicMaterial({ color: "#fff5b1", side: T.DoubleSide }),
);
cursor.rotation.x = -Math.PI / 2;
scene.add(cursor);
const waypoints = [
  { name: "Eumaeus", spot: farmPos },
  { name: "Fishing boat", spot: new T.Vector3(-3.8, 0, -0.38) },
  { name: "Farmhouse", spot: new T.Vector3(3.23, top, -7.3) },
  { name: "Pig pen", spot: new T.Vector3(12, top, -6.72) },
  { name: "Argos", spot: dog.spot },
  { name: "Athena", spot: guide.root.position },
];
function near(i: number) {
  if (i === 5 && !guide.root.visible) return false;
  const spot = waypoints[i].spot;
  return (
    dist(spot, pos) <
      [2.34, 2.06, 1.52, 1.94, dog.following ? 0 : 1.72, 1.87][i] &&
    Math.abs(spot.y - pos.y) < 0.52
  );
}
function nearby() {
  if (chapter.signal && !chapter.sent && near(1)) return 1;
  if (!chapter.warned && near(5)) return 5;
  return waypoints.findIndex((_, i) => near(i));
}
function stop() {
  held.clear();
  path = [];
  approach = -1;
  traveling = false;
}
function speak(d: Dialogue) {
  choicePending = !!d.decision;
  script = d.lines;
  index = 0;
  showLine();
}
const choosing = () => choicePending && index === script.length - 1;
function chooseName(reveal: boolean) {
  if (choosing()) speak(decide(chapter, reveal, dog.following));
}
el("name").onclick = () => chooseName(true);
el("stranger").onclick = () => chooseName(false);
function showLine() {
  const line = script[index];
  el("choices").hidden = !choosing();
  el("next").hidden = choosing();
  el("speech").classList.toggle("asking", choosing());
  if (!line) {
    el("speech").hidden = true;
    choicePending = false;
    focus = undefined;
    script = [];
    return;
  }
  el("speech").hidden = false;
  el("speaker").textContent = line[0];
  el("line").textContent = line[1];
  el("next").textContent =
    index == script.length - 1 ? "Back to exploring ›" : "Continue ›";
}
function interact(requested = nearby()) {
  if (panel.open || choosing()) return;
  if (script.length) {
    if (focus === ship.view && t - sentAt < 1.45) return;
    index++;
    showLine();
    return;
  }
  const i = requested;
  if (i < 0) return;
  stop();
  index = 0;
  const a = waypoints[i].spot;
  focus = a;
  hero.root.rotation.y = Math.atan2(a.x - pos.x, a.z - pos.z);
  if (i == 0) {
    farmer.root.rotation.y = hero.root.rotation.y + Math.PI;
    script = met
      ? [
          [
            "Eumaeus",
            "Sit in the shade, stranger. There’s bread enough for two.",
          ],
        ]
      : [
          [
            "Eumaeus",
            "Come out of the sun, stranger. You look as if the sea spat you out.",
          ],
          [
            "Odysseus",
            "Do you offer bread to every beggar who climbs those steps?",
          ],
          [
            "Eumaeus",
            "My king would have done as much. I still keep his place by the fire.",
          ],
        ];
    if (dog.following && !dogSeen) {
      dogSeen = true;
      script = [
        [
          "Eumaeus",
          "Argos? That old hound hasn’t climbed these steps in years.",
        ],
        ["Odysseus", "He heard me whistle. Two notes, that’s all."],
        [
          "Eumaeus",
          "I knew a man who called him that way. Come inside, stranger. The road has ears.",
        ],
      ];
    }
    met = true;
    speak(swineherd(chapter, dog.following, script));
    return;
  } else if (i === 5) {
    speak({ lines: goddess(chapter) });
    return;
  } else if (i === 1) {
    if (chapter.signal) {
      if (!chapter.sent) sentAt = t;
      focus = ship.view;
    }
    speak({ lines: skiffLines(chapter) });
    return;
  } else if (i === 4) {
    dog.call();
    whistle();
    script = [
      ["Odysseus", "Argos? Do you still remember our whistle?"],
      [
        "Odysseus",
        chapter.named
          ? "There you are, old friend. Walk with me."
          : "Easy, old friend. You’re the first to know me. Walk with me to the farm.",
      ],
    ];
  } else {
    script = [
      [
        "Odysseus",
        [
          "",
          "",
          "The smell of olive wood. I’d know it anywhere.",
          "I count three. In my day this pen was full.",
        ][i],
      ],
    ];
  }
  showLine();
}
function menu(journal: boolean) {
  if (panel.open) {
    panel.close();
    return;
  }
  stop();
  el("menu").hidden = journal;
  el("notes").hidden = !journal;
  el("episode").textContent = chapter.sent
    ? chapter.signal === "private"
      ? "The hidden cove"
      : "A warning witnessed"
    : "A sail for Telemachus";
  el("story").textContent = notes(chapter, dog.following);
  el("identity").textContent = chapter.named
    ? chapter.signal
      ? "Eumaeus knows your name"
      : "Eumaeus doubts your claim"
    : "Disguised as a beggar";
  const checks = [
    true,
    reached,
    met,
    dog.following,
    dogSeen,
    chapter.warned,
    chapter.orders,
    !!chapter.signal,
    chapter.sent,
  ];
  document
    .querySelectorAll("li")
    .forEach((l, i) => l.classList.toggle("done", checks[i]));
  panel.showModal();
  panel.scrollTop = 0;
}
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
el("restart").onclick = () => {
  pos.copy(start);
  camera.reset();
  prints.reset();
  dog.reset();
  chapter = freshChapter();
  sentAt = -1;
  villagers.reset();
  dogSeen = false;
  hero.root.rotation.y = 0.69;
  script = [];
  showLine();
  met = reached = false;
  stop();
  t = 0;
  panel.close();
};
el("next").onclick = el("action").onclick = () => interact();
el("goal").onclick = () => {
  const task = goal(chapter, dog.following);
  if (task.id < 0) menu(true);
  else approachTarget(task.id);
};
el("sky").onclick = () => {
  night = !night;
  el("sky").setAttribute("aria-pressed", String(night));
  el("sky").title = night ? "Switch to daylight (T)" : "Switch to dusk (T)";
};
el("audio").onclick = () =>
  el("audio").setAttribute("aria-pressed", String(toggle()));
addEventListener("keydown", (e) => {
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  const key = e.key.toLowerCase();
  if (!panel.open && choosing() && (key === "1" || key === "2")) {
    chooseName(key === "1");
    return;
  }
  if (key == "escape") {
    e.preventDefault();
    if (!panel.open && script.length) {
      script = [];
      showLine();
    } else menu(false);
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
    approach = -1;
    traveling = false;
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
function approachTarget(id: number) {
  if (script.length || panel.open) return;
  stop();
  if (near(id)) {
    interact(id);
    return;
  }
  approach = id;
  const a = waypoints[id].spot;
  path = route(pos, id === 1 ? { x: -2.57, z: 0.94 } : a);
  traveling = true;
}
el("hound").onclick = () => approachTarget(4);
function targetAt(e: PointerEvent) {
  if (hit(e, farmPos, 1.24)) return 0;
  if (!dog.following && hit(e, dog.spot, 0.72)) return 4;
  if (guide.root.visible && hit(e, guide.root.position, 1.29)) return 5;
  if (
    hit(e, waypoints[1].spot, 0.58) ||
    hit(e, mast, 1.2) ||
    hit(e, stern, 0.5)
  )
    return 1;
  return -1;
}
const mast = new T.Vector3(-4.68, 0, 0.035),
  stern = new T.Vector3(-5.95, 0, 0.89);
renderer.domElement.onpointermove = (e) => {
  renderer.domElement.style.cursor = targetAt(e) >= 0 ? "pointer" : "crosshair";
};
const camera = followCamera(
  cam,
  renderer,
  (e) => {
    const id = targetAt(e);
    if (id >= 0) {
      approachTarget(id);
      return;
    }
    stop();
    path = route(pos, pick(cam, e.clientX, e.clientY));
  },
  () => !panel.open && !script.length,
);
function dogMarker() {
  const mark = el("hound");
  const point = dog.spot.clone();
  point.y += 1.78;
  point.project(cam);
  mark.hidden =
    dog.following ||
    !!script.length ||
    nearby() === 4 ||
    Math.abs(point.x) > 0.94 ||
    Math.abs(point.y) > 0.82;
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
    if (dist(next, farmPos) < 1.1 && dist(pos, farmPos) > dist(next, farmPos))
      continue;
    if (
      guide.root.visible &&
      dist(next, guide.root.position) < 0.86 &&
      dist(next, guide.root.position) < dist(pos, guide.root.position) &&
      !path.length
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
  const sailing = focus === ship.view && t - sentAt < 1.45;
  el("next").toggleAttribute("disabled", sailing);
  const task = goal(chapter, dog.following);
  const button = el("goal");
  button.hidden = !!script.length;
  if (!button.hidden) {
    const title = traveling ? "Walking…" : task.title;
    if (el("objective").textContent !== title)
      el("objective").textContent = title;
    button.classList.toggle("finished", chapter.sent);
  }
  const i = nearby(),
    label = el("action");
  label.hidden = i < 0 || !!script.length;
  el("hint").hidden = !label.hidden || !!script.length;
  if (!label.hidden && label.dataset.target !== i + task.title) {
    label.dataset.target = i + task.title;
    label.innerHTML =
      "<kbd>E</kbd> " +
      [
        "Talk to Eumaeus",
        chapter.signal && !chapter.sent ? "Raise the signal" : "Inspect boat",
        "Look inside",
        "Watch pigs",
        "Whistle to the hound",
        "Talk to Athena",
      ][i];
  }
  const place =
    pos.y === top
      ? pos.x > 6.4 && pos.z > -3
        ? "Olive Grove"
        : "Eumaeus’s Farm"
      : pos.y > 0
        ? "Coastal Steps"
        : "Phorcys Bay";
  if (el("place").textContent !== place) el("place").textContent = place;
  if (pos.y === top) reached = true;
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
    for (let d = dt; d > 0; d -= 0.025) moved += walk(Math.min(d, 0.025));
    if (approach >= 0 && near(approach)) interact(approach);
    else if (!path.length) {
      approach = -1;
      traveling = false;
    }
  }
  villagers.update(
    t,
    dt,
    pos,
    script[index]?.[0] === "Eumaeus",
    met,
    approach === 0 || focus === farmPos,
    chapter.signal === "public",
  );
  guide.update(
    t,
    pos,
    script[index]?.[0] === "Athena",
    (chapter.warned || chapter.signal !== null) &&
      focus !== guide.root.position,
  );
  ship.update(t, sentAt < 0 ? -1 : t - sentAt, chapter.signal);
  prints.update(t, moved, hero);
  hero.pose(t, moved, dt, script[index]?.[0] === "Odysseus");
  dog.update(t, dt, pos, focus === dog.spot);
  illuminate(t, dt, night, pos);
  for (let move of animals) move(t);
  fly(t);
  cursor.visible = !!path.length;
  if (path.length) {
    const { x, z } = path[path.length - 1];
    cursor.position.set(x, height(x, z) + 0.06, z);
    cursor.scale.setScalar(1 + 0.15 * sin(t * 5));
  }
  camera.update(pos, dt, focus, focus === ship.view);
  cam.updateMatrixWorld();
  dogMarker();
  distanceToSea(pos.x);
  updateUI();
  draw();
}
requestAnimationFrame(render);

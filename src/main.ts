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
const start = pos.clone(),
  farmPos = farmer.root.position;
let path: { x: number; z: number }[] = [];
let night = false,
  dogSeen = false,
  approachDog = false;
let focus: T.Vector3 | undefined;
let reached = false,
  met = false,
  autoTalk = false,
  last = performance.now(),
  t = 0;
let script: string[][] = [],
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
];
function nearby() {
  return waypoints.findIndex(
    ({ spot }, i) =>
      dist(spot, pos) < [2.34, 1.94, 1.52, 1.94, dog.following ? 0 : 1.72][i] &&
      Math.abs(spot.y - pos.y) < 0.52,
  );
}
function stop() {
  held.clear();
  path = [];
  autoTalk = approachDog = false;
}
function showLine() {
  const line = script[index];
  if (!line) {
    el("speech").hidden = true;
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
function interact() {
  if (panel.open) return;
  if (script.length) {
    index++;
    showLine();
    return;
  }
  const i = approachDog && dist(pos, dog.spot) < 1.72 ? 4 : nearby();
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
  } else if (i === 4) {
    dog.call();
    whistle();
    script = [
      ["Odysseus", "Argos? Do you still remember our whistle?"],
      [
        "Odysseus",
        "Easy, old friend. You’re the first to know me. Walk with me to the farm.",
      ],
    ];
  } else {
    script = [
      [
        "Odysseus",
        [
          "",
          "Fresh nets. Someone was here before dawn.",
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
  el("story").textContent = met
    ? "Eumaeus still sets a place for me. For now he sees only a stranger in a torn cloak."
    : reached
      ? "The swineherd still tends his flock. Will he welcome a stranger?"
      : "I know these waters. Above the steps lies the farm of Eumaeus, my old swineherd.";
  if (dog.following)
    el("story").textContent = dogSeen
      ? "Argos knew me before I spoke. Eumaeus heard our old whistle and lowered his voice. I wonder how much he guessed."
      : "Argos remembers my whistle. I’ll bring him to Eumaeus and see what the swineherd makes of us.";
  document
    .querySelectorAll("li")
    .forEach((l, i) =>
      l.classList.toggle(
        "done",
        [true, reached, met, dog.following, dogSeen][i],
      ),
    );
  panel.showModal();
}
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
el("restart").onclick = () => {
  pos.copy(start);
  camera.reset();
  prints.reset();
  dog.reset();
  dogSeen = false;
  hero.root.rotation.y = 0.69;
  script = [];
  showLine();
  met = reached = false;
  stop();
  t = 0;
  panel.close();
};
el("next").onclick = el("action").onclick = interact;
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
    autoTalk = approachDog = false;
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
function callHound() {
  stop();
  approachDog = true;
  if (dist(pos, dog.spot) < 1.72) interact();
  else path = route(pos, dog.spot);
}
el("hound").onclick = callHound;
renderer.domElement.onpointermove = (e) => {
  renderer.domElement.style.cursor =
    hit(e, farmPos, 1.2) || (!dog.following && hit(e, dog.spot, 0.72))
      ? "pointer"
      : "crosshair";
};
const camera = followCamera(
  cam,
  renderer,
  (e) => {
    if (!dog.following && hit(e, dog.spot, 0.72)) {
      callHound();
      return;
    }
    approachDog = false;
    autoTalk = hit(e, farmPos, 1.24);
    if (autoTalk && nearby() === 0) {
      interact();
      return;
    }
    path = route(
      pos,
      autoTalk ? { x: 7.06, z: -4.85 } : pick(cam, e.clientX, e.clientY),
    );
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
  const i = nearby(),
    label = el("action");
  label.hidden = i < 0 || !!script.length;
  el("hint").hidden = !label.hidden || !!script.length;
  if (!label.hidden && label.dataset.target !== String(i)) {
    label.dataset.target = String(i);
    label.innerHTML =
      "<kbd>E</kbd> " +
      [
        "Talk to Eumaeus",
        "Inspect boat",
        "Look inside",
        "Watch pigs",
        "Whistle to the hound",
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
    if (
      (autoTalk && nearby() === 0) ||
      (approachDog && dist(pos, dog.spot) < 1.72)
    )
      interact();
    if (dist(farmPos, pos) > 2.34 || farmPos.y == 0) {
      farmPos.set(
        7.83 + 0.49 * cos(t * 0.54),
        top,
        -5.21 + 0.49 * sin(t * 0.54),
      );
      farmer.root.rotation.y = -0.66 + sin(t * 0.54) * 1.01;
    } else
      farmer.root.rotation.y = Math.atan2(pos.x - farmPos.x, pos.z - farmPos.z);
  }
  const range = dist(pos, farmPos);
  prints.update(t, moved, hero);
  hero.pose(t, moved, dt, script[index]?.[0] === "Odysseus");
  farmer.pose(
    t,
    script.length || range < 2.34 ? 0 : dt * 0.29,
    dt,
    script[index]?.[0] === "Eumaeus",
    !met && range > 2.35 && range < 5.2,
  );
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
  camera.update(pos, dt, focus);
  cam.updateMatrixWorld();
  dogMarker();
  distanceToSea(pos.x);
  updateUI();
  draw();
}
requestAnimationFrame(render);

import { prepare } from "./render";
import * as T from "three";
import { scene, land, bake, breeze, sin, cos, clamp, time } from "./art";
import { terrain, top, height, allowed } from "./island";
import { nature, farm, skiff } from "./scenery";
import { human, pigs, wildlife } from "./actors";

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
const target = new T.Vector3(0, 1.1, -1.66);
function resize() {
  const aspect = innerWidth / innerHeight,
    h = Math.max(16.95, 10.3 / aspect);
  cam.left = (-aspect * h) / 2;
  cam.right = -cam.left;
  cam.top = h / 2;
  cam.bottom = -cam.top;
  cam.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight);
}
resize();
addEventListener("resize", resize);
import "./style.css";
import { navigator, dist, pass, pick } from "./navigation";
import { toggle, distanceToSea } from "./sound";
import { run, step } from "./island";
const el = (id: string) => document.getElementById(id)!;
const panel = el("panel") as HTMLDialogElement;
const route = navigator(),
  held = new Set<string>(),
  pos = hero.root.position;
const start = pos.clone(),
  farmPos = farmer.root.position;
let path: { x: number; z: number }[] = [];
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
];
function nearby() {
  return waypoints.findIndex(
    ({ spot }, i) =>
      dist(spot, pos) < (i == 0 ? 2.34 : i == 2 ? 1.52 : 1.94) &&
      Math.abs(spot.y - pos.y) < 0.52,
  );
}
function stop() {
  held.clear();
  path = [];
  autoTalk = false;
}
function showLine() {
  const line = script[index];
  if (!line) {
    el("speech").hidden = true;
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
  const i = nearby();
  if (i < 0) return;
  stop();
  index = 0;
  const a = waypoints[i].spot;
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
    met = true;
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
  document
    .querySelectorAll("li")
    .forEach((l, i) => l.classList.toggle("done", [true, reached, met][i]));
  panel.showModal();
}
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
el("restart").onclick = () => {
  pos.copy(start);
  target.set(0, 1.1, -1.66);
  hero.root.rotation.y = 0.69;
  script = [];
  showLine();
  met = reached = false;
  stop();
  t = 0;
  panel.close();
};
el("next").onclick = el("action").onclick = interact;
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
    autoTalk = false;
    held.add(key);
  }
});
addEventListener("keyup", (e) => held.delete(e.key.toLowerCase()));
addEventListener("blur", () => held.clear());
function onFarmer(e: PointerEvent) {
  const p = farmPos.clone();
  p.y += 1.24;
  p.project(cam);
  return (
    Math.hypot(
      (p.x + 1) * innerWidth * 0.5 - e.clientX,
      ((1 - p.y) * innerHeight * 0.5 - e.clientY) * 0.55,
    ) <
    (innerHeight / cam.top) * 0.36
  );
}
renderer.domElement.onpointermove = (e) => {
  renderer.domElement.style.cursor = onFarmer(e) ? "pointer" : "crosshair";
};
renderer.domElement.onpointerdown = (e) => {
  if (e.button || panel.open || script.length) return;
  autoTalk = onFarmer(e);
  if (autoTalk && nearby() == 0) {
    interact();
    return;
  }
  path = route(
    pos,
    autoTalk ? { x: 7.06, z: -4.85 } : pick(cam, e.clientX, e.clientY),
  );
};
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
      ["Talk to Eumaeus", "Inspect boat", "Look inside", "Watch pigs"][i];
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
    if (autoTalk && nearby() === 0) interact();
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
  hero.pose(t, moved);
  farmer.pose(t, script.length || dist(pos, farmPos) < 2.34 ? 0 : dt * 0.29);
  for (let move of animals) move(t);
  fly(t);
  cursor.visible = !!path.length;
  if (path.length) {
    const { x, z } = path[path.length - 1];
    cursor.position.set(x, height(x, z) + 0.06, z);
    cursor.scale.setScalar(1 + 0.15 * sin(t * 5));
  }
  const onBeach = clamp(1 - (2.68 - pos.z) * 0.21);
  const ahead = onBeach * clamp((cam.top - 6) / 2.25);
  target.lerp(
    new T.Vector3(
      pos.x + 0.68 * ahead,
      pos.y + 0.75 + 0.35 * ahead,
      pos.z - 1.25 - 3.09 * ahead,
    ),
    1 - Math.exp(-dt * 5),
  );
  cam.position.copy(target).add(new T.Vector3(0, 28, 31));
  cam.lookAt(target);
  cam.zoom += ((script.length ? 1.42 : 1) - cam.zoom) * (1 - Math.exp(-dt * 5));
  cam.updateProjectionMatrix();

  distanceToSea(pos.x);
  updateUI();
  draw();
}
requestAnimationFrame(render);

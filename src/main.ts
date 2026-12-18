import {
  arrival as fromShore,
  islandSlot,
  shoreSlot,
} from "../awakening/entry";
import { entries } from "./eumaeus";
import { storyDesk, wording } from "./desk";
import { role, dramatis } from "./people";
import { makeAssembly } from "./assembly";
import {
  stops21,
  phase21,
  warning21,
  contestState,
  scene21,
  choices21,
  decide21,
  results21,
  notes21,
  account21,
  type Place21,
  type TrialOption,
} from "./contest";
import { makeYard } from "./yard";
import {
  morningState,
  stops20,
  phase20,
  planning20,
  warning20,
  scene20,
  choices20,
  decide20,
  advance20,
  crossLane,
  results20,
  notes20,
  account20,
  type Place20,
  type MorningOption,
} from "./morning";
import { makeHearth } from "./hearth";
import {
  places,
  audienceState,
  scene19,
  choices19,
  phase19,
  decide19,
  advance19,
  notes19,
  warning19,
  outcomes19,
  account19,
  type Place19,
  type NightOption,
} from "./audience";
import { frameCounter } from "./framerate";
import { makeCourt } from "./court";
import {
  palaceState,
  phase,
  scene07,
  stations,
  exploring,
  serving,
  courtChoices,
  decideCourt,
  proceed,
  account07,
  notes07,
  endings07,
  type Station,
  type CourtOption,
} from "./palace";
import { square, townspeople } from "./square";
import {
  stops,
  choices,
  act,
  clock,
  passSpring,
  atSpring,
  newVillage,
  comparison,
  villageNotes,
  villageScene,
  outcomes,
  type Place,
  type VillageChoice,
} from "./village";
import {
  options,
  yardOpening,
  wellSide,
  wellGuest,
  besideWell,
  discoverWell,
  listening,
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
import { wellTerrace } from "./well";
import { routines, strawHat } from "./routines";
import {
  climbAhead,
  takeRoad,
  freshChapter,
  welcomeStart,
  thought,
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
import { bark, lyre, bronze, thunder } from "./sound";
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
sun.position.set(-2, 25, 11);
sun.target.position.set(16, 0, -4);
Object.assign(sun.shadow.camera, {
  left: -36,
  right: 36,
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
square();
wellTerrace();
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
const frame = frameCounter(el("fpsToggle"), el("fps"));
const panel = el("panel") as HTMLDialogElement;
const islandRoute = navigator(),
  courtPath = navigator("court"),
  hearthPath = navigator("hearth"),
  yardPath = navigator("yard"),
  route: ReturnType<typeof navigator> = (a, b) =>
    (chapter.contest
      ? courtPath
      : chapter.morning
        ? yardPath
        : chapter.audience
          ? hearthPath
          : chapter.palace
            ? courtPath
            : islandRoute)(a, b),
  held = new Set<string>(),
  pos = hero.root.position;
const prints = footsteps(),
  dogs = hounds(),
  illuminate = evening(),
  guide = athena(),
  ship = homecoming(),
  villagers = routines(islandRoute),
  gifts = offering(),
  props = farmProps(),
  locals = townspeople(beggar),
  court = makeCourt(beggar);
let assembly: ReturnType<typeof makeAssembly> | undefined;
let yard: ReturnType<typeof makeYard> | undefined;
let hearth: ReturnType<typeof makeHearth> | undefined;
const params = new URLSearchParams(location.search);
const farmTest = params.has("farm") || document.body.hasAttribute("data-farm");
const trial = farmTest ? null : params.get("trial") === "A" ? "A" : "B";
const face =
  !farmTest &&
  (document.body.hasAttribute("data-face") || params.has("arrival"));
const arrival =
  face && (params.get("arrival") === "A" || params.get("arrival") === "B")
    ? params.get("arrival")
    : null;
const newRun = () => freshChapter(!!trial, face);
if (trial) {
  document.querySelector("#menu small")!.textContent = face
    ? "VERSION 0.13.3 · THE FACE OF A KING" + (arrival ? " · " + arrival : "")
    : "VERSION 0.12 · THE STRANGER · " + trial;
  el("restart").textContent = arrival
    ? "Play from the beach"
    : "Restart on the beach";
}
let chapter = newRun(),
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
const villagePoints = Object.fromEntries(
  Object.entries(stops).map(([id, [x, z]]) => [id, new T.Vector3(x, top, z)]),
) as Record<Place, T.Vector3>;
const points: Record<Target, T.Vector3> = {
  ...villagePoints,
  ...(Object.fromEntries(
    Object.entries(stops21).map(([id, [x, z]]) => [
      id,
      new T.Vector3(x, top, z),
    ]),
  ) as Record<Place21, T.Vector3>),
  ...(Object.fromEntries(
    Object.entries(stops20).map(([id, [x, z]]) => [
      id,
      new T.Vector3(x, top, z),
    ]),
  ) as Record<Place20, T.Vector3>),
  ...(Object.fromEntries(
    Object.entries(places).map(([id, [x, z]]) => [
      id,
      new T.Vector3(x, top, z),
    ]),
  ) as Record<Place19, T.Vector3>),
  ...(Object.fromEntries(
    Object.entries(stations).map(([id, [x, z]]) => [
      id,
      new T.Vector3(x, top, z),
    ]),
  ) as Record<Station, T.Vector3>),
  shepherd: shepherd.root.position,
  goddess: shepherd.root.position,
  gifts: gifts.spot,
  stairs: new T.Vector3(4.9, top, -4.9),
  farmer: villagers.meeting,
  well: new T.Vector3(wellSide.x, top, wellSide.z),
  pen: new T.Vector3(11.9, top, -6.38),
  house: new T.Vector3(3.44, top, -7.24),
  sea: ship.view,
  son: villagers.son,
  grove: new T.Vector3(9, top, -1.34),
  rest: new T.Vector3(3.44, top, -7.24),
  hearth: new T.Vector3(6.15, top, -7.17),
  shoreline: strawHat,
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
type Option =
  | Opportunity
  | VillageChoice
  | CourtOption
  | NightOption
  | MorningOption
  | TrialOption;
let available: Option[] = [],
  selected: Option | undefined;
const inSquare = () =>
  !chapter.palace && !!chapter.village?.response && !chapter.village.arrival;
const free = () =>
  chapter.contest
    ? !chapter.contest.ending
    : chapter.morning
      ? planning20(chapter.morning)
      : chapter.audience
        ? chapter.audience.stage === "prepare"
        : chapter.palace
          ? exploring(chapter.palace)
          : chapter.stage === "farm" || inSquare();
const finished = () =>
  chapter.contest
    ? !!chapter.contest.ending
    : chapter.morning
      ? chapter.morning.stage === "end"
      : chapter.audience
        ? chapter.audience.stage === "end"
        : chapter.palace
          ? chapter.palace.stage === "end"
          : chapter.stage === "end" &&
            (!chapter.village || !!chapter.village.arrival);

const nearAction = () =>
  available
    .filter((o) => near(points[o.id]))
    .sort((a, b) => dist(points[a.id], pos) - dist(points[b.id], pos))[0];
const badge: Partial<Record<Option["id"], HTMLButtonElement>> = {};
function refresh() {
  task = chapter.contest
    ? scene21(chapter.contest)
    : chapter.morning
      ? scene20(chapter.morning)
      : chapter.audience
        ? scene19(chapter.audience)
        : chapter.palace
          ? scene07(chapter.palace)
          : chapter.village
            ? villageScene(chapter.village)
            : episode(chapter);
  selected = undefined;
  available = chapter.contest
    ? choices21(chapter.contest)
    : chapter.morning
      ? choices20(chapter.morning)
      : chapter.audience
        ? choices19(chapter.audience)
        : chapter.palace
          ? courtChoices(chapter.palace)
          : chapter.village
            ? choices(chapter.village)
            : free()
              ? options(chapter)
              : [];
  points.shoreline = listening(chapter) ? strawHat : boat;
  el("places").replaceChildren();
  el("routes").replaceChildren();
  for (const o of available) {
    const b = document.createElement("button");
    b.className = "spot";
    b.dataset.id = o.id;
    b.textContent =
      "label" in o
        ? o.label
        : {
            shepherd: chapter.metAthena ? "Athena" : "Shepherd",
            farmer: "Eumaeus",
            well: "Private word",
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
    const who = role(
      "speaker" in o
        ? o.speaker
        : o.id === "farmer" || o.id === "well"
          ? "Eumaeus"
          : "",
    );
    hint.textContent =
      (who && !who.startsWith("You ·") ? who + " · " : "") + o.hint;
    row.append(o.name, hint);
    row.onclick = () => {
      panel.close();
      select(o);
    };
    el("routes").append(row);
  }
  if (chapter.stage === "farm") {
    if (!available.some((o) => o.id === "well")) {
      const trail = document.createElement("button");
      trail.dataset.id = "trail";
      trail.innerHTML = chapter.foundWell
        ? "Return to the well<span>Behind the olive trees · Free</span>"
        : "Follow the stepping stones<span>See where they lead · Free</span>";
      trail.onclick = () => {
        panel.close();
        stop();
        path = route(pos, points.well);
      };
      el("routes").append(trail);
    }
    const road = document.createElement("button");
    road.dataset.id = "road";
    road.innerHTML =
      "Walk to town<span>Leave now and miss the reunion with your son</span>";
    road.onclick = () => {
      panel.close();
      stop();
      path = route(pos, { x: 18.7, z: -5.16 });
    };
    el("routes").append(road);
  }
  if (chapter.contest) {
    el("clock").textContent = phase21(chapter.contest);
    el("warning").textContent = warning21(chapter.contest);
    return;
  }
  if (chapter.morning) {
    const m = chapter.morning;
    el("clock").textContent = phase20(m);
    el("warning").textContent = warning20(m);
    return;
  }
  if (chapter.audience) {
    el("clock").textContent = phase19(chapter.audience);
    el("warning").textContent = warning19(chapter.audience);
    return;
  }
  if (chapter.palace) {
    const p = chapter.palace;
    el("clock").textContent = phase(p);
    el("warning").textContent = p.route
      ? p.song
        ? "Speak under cover of the music. Begging at the tables or waiting ends the song."
        : "Every voice carries. Choose whether to risk being heard."
      : "There’s just one jug of wine. Go straight inside or use the jug to win a friend first.";
    return;
  }
  if (chapter.village) {
    const v = chapter.village;
    el("clock").textContent = clock(v);
    el("warning").textContent =
      v.used === 2
        ? "The stalls are closing. Choose your approach to the palace."
        : "You have " +
          (2 - v.used) +
          (v.used ? " action" : " actions") +
          " before the feast. Walking and drawing water are free.";
    return;
  }
  el("clock").textContent =
    watch(chapter) + " · " + (3 - chapter.turn) + " left";
  el("warning").textContent =
    chapter.word === "overheard"
      ? "The farmhand leaves with your name after the next action."
      : "Walk and inspect freely. Each commitment uses one action unless marked free.";
}
function select(o: Option) {
  if (script.length || panel.open) return;
  if (o.id === "olives" || o.id === "arcade") {
    stop();
    path = route(pos, points[o.id].clone());
    return;
  }
  selected = o;
  task = {
    book: chapter.contest
      ? 21
      : chapter.morning
        ? 20
        : chapter.audience
          ? 19
          : chapter.village
            ? 17
            : 14,
    title: o.name,
    target: o.id,
    // Odysseus weighs these actions silently before the player commits.
    lines: (
      "speaker" in o
        ? o.speaker === "Odysseus"
        : ["grove", "rope", "pen", "rest"].includes(o.id)
    )
      ? [thought(o.prompt)]
      : [
          [
            "speaker" in o
              ? o.speaker
              : o.id === "shepherd"
                ? "Athena"
                : o.id === "farmer" || o.id === "hearth" || o.id === "well"
                  ? "Eumaeus"
                  : o.name,
            o.prompt,
          ],
        ],
    choices: [o.yes, o.no],
  };
  if (o.id === "farmer") {
    const yard = yardOpening(chapter);
    if (yard) entries.set(task.lines[0], yard.entry);
  }
  approach();
}
function farmMarkers() {
  el("places").hidden = !!script.length || !free();
  if (el("places").hidden) return;
  const occupied: { x: number; y: number }[] = [];
  const nearby =
    chapter.stage === "farm"
      ? available
          .filter(
            (o) =>
              dist(points[o.id], pos) < 3.68 &&
              (o.id !== "well" || besideWell(pos)),
          )
          .sort((a, b) => dist(points[a.id], pos) - dist(points[b.id], pos))
          .slice(0, 2)
      : null;
  for (const { id } of available) {
    const b = badge[id]!,
      point = points[id].clone();
    if (nearby && (!nearby.some((o) => o.id === id) || approaching)) {
      b.hidden = true;
      continue;
    }
    // Put the label over the well rather than over Odysseus on the path.
    if (id === "well") point.set(13.95, top + 1.62, 1.61);
    point.y += [
      "signal",
      "appeal",
      "herds",
      "delay",
      "mill",
      "heir",
      "drover",
      "heifer",
      "listeners",
      "banquet",
      "thread",
      "queen",
      "kinsman",
      "maid",
      "herald",
      "prince",
      "chief",
      "guests",
      "singer",
      "jars",
      "farmer",
      "shepherd",
      "shoreline",
      "loom",
      "baker",
      "crowd",
      "gate",
      "kitchen",
    ].includes(id)
      ? 2.58
      : id === "pen"
        ? 1.37
        : 1.14;
    point.project(cam);
    const x = ((point.x + 1) * innerWidth) / 2;
    let y = ((1 - point.y) * innerHeight) / 2;
    while (
      occupied.some(
        (a) =>
          Math.abs(a.x - x) < (id === "signal" ? 68 : 76) &&
          Math.abs(a.y - y) < 36,
      )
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
const opening = document.body.hasAttribute("data-awakening");
const slot = opening
  ? islandSlot
  : face
    ? "ithaca-ink-0133-" + (arrival ?? "shore")
    : trial
      ? "ithaca-stranger-012-" + trial
      : "ithaca-living-farm-011";

let previous: Record<string, Chapter> = {};
let farmSave: Chapter | undefined,
  save: Chapter | undefined,
  completed = new Set<string>();
try {
  const experiment = localStorage.getItem(slot);

  const data = JSON.parse(experiment || "{}");
  if (
    data.chapter &&
    Array.isArray(data.chapter.log) &&
    ["farm", "cloak", "message", "visit", "end"].includes(data.chapter.stage)
  )
    save = data.chapter;
  farmSave = data.farmSave || (!save?.village ? save : undefined);
  completed = new Set(data.completed || []);
  previous = data.journeys || {};
} catch {}
function checkpoint() {
  if (!["farm", "cloak", "message", "visit", "end"].includes(chapter.stage))
    return;
  if (chapter.result && !chapter.village) {
    completed.add(chapter.result);
    previous[chapter.result] = structuredClone(chapter);
  }
  save = structuredClone(chapter);
  save.savedAtWell = chapter.stage === "farm" && besideWell(pos);
  if (!chapter.village) farmSave = save;
  try {
    if (opening) localStorage.setItem(shoreSlot, "resume");
    localStorage.setItem(
      slot,
      JSON.stringify({
        chapter: save,
        farmSave,
        completed: [...completed],
        journeys: previous,
      }),
    );
  } catch {}
}
function restore(c: Chapter) {
  stop();
  camera.reset(
    c.palace ? 33 : c.village ? (c.village.response ? 30 : 17) : 0,
    c.contest
      ? -54
      : c.morning
        ? c.morning.stage === "yard" || c.morning.stage === "lead"
          ? -108
          : -116
        : c.audience
          ? -82
          : c.palace
            ? c.palace.route
              ? -56
              : -46
            : undefined,
  );
  prints.reset();
  dogs.forEach((d) => d.reset());
  villagers.reset();
  chapter = structuredClone(c);
  refresh();
  noticeUntil = 0;
  if (chapter.contest) {
    assembly ??= makeAssembly();
    pos.set(
      33.4,
      top,
      chapter.contest.away && !chapter.contest.turn ? -50 : -54.1,
    );
    if (!chapter.contest.ending)
      notify("Penelope will marry the winner. Your son looks to you first.", 5);
  } else if (chapter.morning) {
    yard ??= makeYard(beggar);
    const m = chapter.morning;
    if (m.stage === "lead") pos.set(34.14, top, -106.45);
    else if (m.stage === "fold")
      pos.set(m.route === "red" ? 38.4 : 28.4, top, -113.4);
    else if (m.stage === "feast" || m.stage === "vision")
      pos.set(36.64, top, -117.6);
    else if (m.stage === "end") pos.set(30, top, -118.2);
    else pos.set(32.4, top, -105.7);
  } else if (chapter.audience) {
    hearth ??= makeHearth();
    const a = chapter.audience;
    if (a.stage === "test" || a.stage === "bath") pos.copy(seatSide);
    else if (a.stage === "dream") pos.set(36.55, top, -80.7);
    else pos.set(33, top, -79);
  } else if (chapter.palace) {
    const p = chapter.palace;
    if (p.stage === "argos") pos.set(30.7, top, -44.85);
    else if (p.stage === "insult") pos.set(36.45, top, -58.65);
    else pos.set(33.42, top, p.route ? -54 : -48);
  } else if (chapter.village) {
    const v = chapter.village;
    if (v.arrival)
      pos.set(
        v.arrival === "shadow" ? 39 : v.arrival === "bread" ? 34.65 : 40,
        top,
        v.arrival === "shadow" ? -4.1 : -8.2,
      );
    else if (v.response) pos.set(29.9, top, -5.24);
    else pos.set(17, top, -5.16);
  } else
    pos.copy(
      chapter.stage === "shore"
        ? start
        : chapter.stage === "farm" && chapter.savedAtWell
          ? points.well
          : new T.Vector3(5.16, top, -4.87),
    );
  hero.root.rotation.y = 0.69;
  script = [];
  focus = undefined;
  lighting(
    chapter.stage === "cloak" ||
      (chapter.stage === "end" && !chapter.waiting && !chapter.village),
  );
  updateUI();
  paint();
  panel.close();
  if ((chapter.palace || chapter.stage === "rescue") && task.automatic)
    speak(task.lines, target());
}
function palaceEntry(source?: Chapter) {
  const c = source?.village?.arrival ? structuredClone(source) : freshChapter();
  if (!c.village) {
    c.stage = "end";
    c.met = c.tale = true;
    c.result = "secret";
    c.village = newVillage(c.result);
    atSpring(c.village, false);
    act(c.village, "gate");
  }
  delete c.audience;
  delete c.morning;
  delete c.contest;
  c.palace = palaceState(c.village);
  return c;
}
function nightEntry(source?: Chapter) {
  const c = source?.palace?.fate
    ? structuredClone(source)
    : palaceEntry(source);
  const p = c.palace!;
  if (!p.fate) {
    proceed(p);
    decideCourt(p, "door");
    decideCourt(p, "guests");
    decideCourt(p, "chief");
    proceed(p);
    proceed(p, false);
  }
  delete c.morning;
  delete c.contest;
  c.audience = audienceState(p);
  return c;
}
function morningEntry(source?: Chapter) {
  const c = source?.audience?.ending
    ? structuredClone(source)
    : nightEntry(source);
  const a = c.audience!;
  if (!a.ending) {
    decide19(a, "queen", false);
    advance19(a, true);
    advance19(a, false);
    advance19(a, false);
  }
  delete c.contest;
  c.morning = morningState(a);
  return c;
}
function startContest(source?: Chapter) {
  const c = source?.morning?.ending
    ? structuredClone(source)
    : morningEntry(source);
  const m = c.morning!;
  if (!m.ending) {
    decide20(m, "drover");
    decide20(m, "banquet");
    advance20(m, false);
    advance20(m, false);
  }
  c.contest = contestState(c);
  restore(c);
  checkpoint();
}
el("enterContest").onclick = () => startContest(chapter);
el("jumpContest").onclick = () =>
  startContest(chapter.morning?.ending ? chapter : save);
function startMorning(source?: Chapter) {
  const c = morningEntry(source);
  restore(c);
  checkpoint();
}
el("enterMorning").onclick = () => startMorning(chapter);
el("jumpMorning").onclick = () =>
  startMorning(chapter.audience?.ending ? chapter : save);
function startNight(source?: Chapter) {
  const c = nightEntry(source);
  restore(c);
  checkpoint();
}
el("enterNight").onclick = () => startNight(chapter);
el("jumpNight").onclick = () =>
  startNight(chapter.palace?.fate ? chapter : save);
function startPalace(source?: Chapter) {
  const c = palaceEntry(source);
  restore(c);
  checkpoint();
}
el("enterPalace").onclick = () => startPalace(chapter);
el("jumpPalace").onclick = () =>
  startPalace(chapter.village?.arrival ? chapter : save);
function startVillage(source?: Chapter) {
  const c: Chapter = source?.result
    ? structuredClone(source)
    : {
        ...freshChapter(),
        stage: "end" as const,
        result: "secret" as const,
        met: true,
        tale: true,
      };
  delete c.palace;
  delete c.audience;
  delete c.morning;
  delete c.contest;
  c.village = newVillage(c.result!, c.word === "spread");
  restore(c);
  checkpoint();
}
el("depart").onclick = () => startVillage(chapter);
el("skip").onclick = () =>
  startVillage(chapter.result ? chapter : save?.result ? save : undefined);
function replay() {
  if (face) {
    // During the short welcome, reload should restart it, not the previous visit.
    clearActiveSave();
    const bare = arrival ? arrival === "B" : chapter.welcomeAs === "bare";
    restore(welcomeStart(bare ? "bare" : "masked"));
    return;
  }
  const c = newRun();
  if (trial) c.guise = "masked";
  c.stage = "farm";
  c.called = chapter.called;
  restore(c);
  checkpoint();
}
el("replay").onclick = el("retry").onclick = replay;
el("farmSave").onclick = () => {
  if (farmSave) restore(farmSave);
};
el("load").onclick = () => {
  if (save) restore(save);
};
el("resumeSave").onclick = () => {
  if (save) restore(save);
};
function detour() {
  if (!active() || selected) return;
  if (chapter.stage === "shore" || chapter.stage === "gifts")
    return { text: "Climb now · Leave the gifts", point: points.stairs };
  if (trial && chapter.stage === "disguise")
    return { text: "Climb as I am", point: points.stairs };
  if (chapter.village && !chapter.village.response)
    return { text: "Walk past the goatherd", point: { x: 25.5, z: -5 } };
  if (["message", "visit", "cloak"].includes(chapter.stage))
    return {
      text: "Leave for town · Miss the reunion",
      point: { x: 18.7, z: -5.16 },
    };
}
el("leave").onclick = () => {
  const other = detour();
  if (other) {
    stop();
    path = route(pos, other.point);
  }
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
  dist(p, pos) <
    (p === points.heifer
      ? 2.38
      : p === points.queen
        ? 2.3
        : p === points.argos
          ? 2.36
          : p === boat
            ? 2.1
            : p === points.stairs
              ? 1.18
              : 1.68);
// Stand to one side during the close-ups so both faces stay in shot.
const seatSide = new T.Vector3(30.25, top, -85.03);
const basinSide = new T.Vector3(37.04, top, -80.68);
const guestAtFire = new T.Vector3(5.41, top, -5.97);
// Keep the hut marker at the door, but stage both sides of the conversation
// at the fire. Rest, its feedback and the cloak exchange share these marks.
const byFire = () =>
  task.target === "rest" ||
  (task.target === "house" && chapter.stage === "cloak") ||
  (face && task.target === "hearth");
const withinReach = () => near(target()) || (byFire() && near(guestAtFire));
const standingSpot = () =>
  byFire()
    ? guestAtFire
    : task.target === "well"
      ? points.well
      : task.target === "queen"
        ? seatSide
        : task.target === "basin"
          ? basinSide
          : undefined;
function inPosition() {
  const spot = standingSpot();
  return !spot || dist(pos, spot) < 0.23;
}
const ready = () =>
  !finished() &&
  (!free() || !!selected) &&
  (!approaching || inPosition()) &&
  withinReach() &&
  (!byFire() || dist(villagers.farmer, villagers.hostAtFire) < 0.18) &&
  (task.target !== "well" || dist(villagers.farmer, wellGuest) < 0.14) &&
  (task.target !== "farmer" || dist(villagers.farmer, target()) < 0.2) &&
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
let reflection: Animation | undefined;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const waiting = () =>
  reflection?.playState === "running" ||
  (active() && t - began < (task.delay ?? 0));
function paint() {
  reflection?.cancel();
  reflection = undefined;
  const speech = el("speech");
  speech.hidden = !script.length;
  const inner = script[index]?.[2] === "thought";
  speech.classList.toggle("thought", inner);
  const guidance = script[index]?.[3];
  el("guidance").hidden = !guidance;
  el("guidance").textContent = guidance ?? "";
  const other = detour();
  el("leave").hidden = !other && !(free() && selected?.second && active());
  el("leave").textContent = other?.text || "Keep exploring";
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
  const cost =
    free() && selected && active()
      ? "cost" in selected
        ? selected.cost
        : selected.id === "rest"
          ? "Ends day"
          : selected.id === "shepherd" ||
              selected.id === "rope" ||
              (selected.id === "pen" && chapter.rope)
            ? "Free"
            : "1 action"
      : "";
  el("speaker").textContent = inner
    ? "Odysseus’s thoughts"
    : speaker + (cost ? " · " + cost : "");
  el("role").textContent = inner ? cost : role(speaker);
  // A quiet beat only at a handover, never on every action prompt.
  if (
    inner &&
    index > 0 &&
    script[index - 1][2] !== "thought" &&
    !reducedMotion.matches
  ) {
    reflection = speech.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: 340,
      duration: 180,
      easing: "ease-out",
      fill: "backwards",
    });
  }
  el("line").textContent = wording(script[index]) ?? line;
  el("next").textContent = guidance
    ? "Explore ›"
    : index < script.length - 1
      ? "Continue ›"
      : chapter.contest?.ending
        ? "Journal ›"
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
  el("leave").toggleAttribute("disabled", reflection?.playState === "running");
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
    if (chapter.morning?.stage === "feast" && active() && index === 3)
      began = t;
    if (chapter.audience?.stage === "bath" && active() && index === 1) {
      began = t;
      bronze();
    }
    if (
      chapter.palace &&
      active() &&
      ((chapter.palace.stage === "argos" && [2, 5].includes(index)) ||
        (chapter.palace.stage === "insult" && index === 1))
    )
      began = t;
    paint();
    return;
  }
  const main = active(),
    old = focus;
  script = [];
  focus = undefined;
  if (chapter.contest) {
    if (main && selected && "contest" in selected) {
      const feedback = decide21(chapter.contest, selected.id, !!second);
      refresh();
      checkpoint();
      if (chapter.contest.ending === "secret") thunder();
      if (feedback.length) {
        speak(feedback, old!);
        return;
      }
    }
    paint();
    updateUI();
    if (chapter.contest.ending) menu(true);
    return;
  }
  if (chapter.morning || chapter.audience) {
    const m = chapter.morning,
      a = chapter.audience!,
      selectedBefore = selected?.id;
    if (!main) {
      paint();
      return;
    }
    const feedback = m
      ? selected && "morning" in selected
        ? decide20(m, selected.id, !!second)
        : advance20(m, !!second)
      : selected && "night" in selected
        ? decide19(a, selected.id, !!second)
        : advance19(a, !!second);
    refresh();
    checkpoint();
    if (m ? m.ending : a.ending) {
      paint();
      updateUI();
      menu(true);
      return;
    }
    if (feedback?.length) {
      if (m && selectedBefore === "mill") thunder();
      speak(feedback, old!);
      return;
    }
    if (task.automatic) {
      speak(task.lines, target());
      return;
    }
    paint();
    return;
  }
  if (chapter.palace) {
    const p = chapter.palace;
    if (!main) {
      if (p.route && (old === points.door || old === points.side)) {
        const x = stations[p.route][0];
        pos.set(x, top, -52.16);
        path = route(pos, { x, z: -54.12 });
      }
      paint();
      return;
    }
    let feedback: Line[] | null = null;
    if (selected && "court" in selected)
      feedback = decideCourt(p, selected.id, !!second);
    else proceed(p, second);
    refresh();
    checkpoint();
    if (p.fate) {
      paint();
      updateUI();
      menu(true);
      return;
    }
    if (feedback?.length) {
      speak(feedback, old!);
      return;
    }
    if (task.automatic) {
      speak(task.lines, target());
      return;
    }
    paint();
    return;
  }
  if (main && chapter.village) {
    const v = chapter.village;
    let feedback: string | null = null;
    if (
      selected &&
      "cost" in selected &&
      !("court" in selected) &&
      !("night" in selected) &&
      !("morning" in selected) &&
      !("contest" in selected)
    )
      feedback = act(v, selected.id, !!second);
    else if (!v.response) {
      atSpring(v, !!second);
      feedback = v.log[0];
    }
    refresh();
    checkpoint();
    if (feedback) {
      speak([[v.arrival ? outcomes[v.arrival][0] : clock(v), feedback]], old!);
      return;
    }
    paint();
    return;
  }
  if (chapter.village?.arrival) {
    paint();
    updateUI();
    menu(true);
    return;
  }
  if (main && selected && !("cost" in selected) && free()) {
    const previousTurn = chapter.turn;
    if (selected.id === "shepherd") chapter.metAthena = true;
    const feedback = resolve(chapter, selected.id, !!second);
    if (selected.id === "shepherd" && feedback) gifts.flash(t, pos);
    advance(chapter);
    refresh();
    checkpoint();
    if (chapter.turn !== previousTurn) lighting(chapter.stage === "cloak");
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
    if (
      stage === "beggar" ||
      (stage === "reveal" && chapter.guise !== "bare") ||
      stage === "return"
    )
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
const dialogueTarget = () =>
  byFire()
    ? villagers.hostAtFire
    : task.target === "well"
      ? villagers.farmer
      : target();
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
    if (!inPosition()) {
      approach();
      return;
    }
    speak(task.lines, dialogueTarget());
    return;
  }
  const item = scenery.find(([p]) => near(p));
  if (item) speak([thought(item[2])], item[0]);
}
function approach() {
  if (script.length || panel.open) return;
  if (free() && !selected) {
    chooseRoute();
    return;
  }
  if (finished()) {
    menu(true);
    return;
  }
  if (ready() && inPosition()) {
    interact();
    return;
  }
  stop();
  approaching = true;
  path = route(pos, standingSpot() ?? target().clone());
}
el("name").onclick = () => progress(false);
el("stranger").onclick = () => progress(true);
el("next").onclick = el("action").onclick = interact;
el("marker").onclick = approach;
el("goal").onclick = () => (free() ? chooseRoute() : approach());
const disguised = () =>
  chapter.guise === "bare"
    ? chapter.stage === "return" || chapter.stage === "end"
    : chapter.stage === "beggar" ||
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
  const village = chapter.village;
  if (village?.arrival) books.push(comparison(village));
  const p = chapter.palace;
  if (p?.fate) books.push(account07(p));
  const a = chapter.audience;
  if (a?.ending) books.push(account19(a));
  const m = chapter.morning;
  if (m?.ending) books.push(account20(m));
  const trial = chapter.contest;
  if (trial?.ending) books.push(account21(trial));
  const playing = !!trial && !trial.ending;
  el("enterContest").hidden = !m?.ending || playing;
  el("enterContest").textContent = trial
    ? "Replay the contest"
    : "Continue to the contest ›";
  el("enterMorning").hidden = playing || !a?.ending || (!!m && !m.ending);
  el("enterMorning").textContent = m
    ? "Replay the morning"
    : "Continue to dawn ›";
  el("enterNight").hidden =
    playing || (!!m && !m.ending) || !p?.fate || (!!a && !a.ending);
  el("enterNight").textContent = a
    ? "Replay nightfall"
    : "Continue to nightfall ›";
  el("enterPalace").hidden =
    playing ||
    (!!m && !m.ending) ||
    (!!a && !a.ending) ||
    !village?.arrival ||
    (!!p && !p.fate);
  el("enterPalace").textContent = p
    ? "Replay the palace"
    : "Continue to the palace ›";
  el("depart").hidden =
    playing ||
    (!!m && !m.ending) ||
    (!!a && !a.ending) ||
    (!!p && !p.fate) ||
    !chapter.result ||
    (!!village && !village.arrival);
  el("depart").textContent = village
    ? "Replay the village"
    : "Continue to the village ›";
  el("story").textContent = chapter.result
    ? endings[chapter.result][1]
    : task.book === 13
      ? "Twenty years away. What has become of my house?"
      : free()
        ? "Who can I trust before nightfall?"
        : "My son’s safety depends on secrecy.";
  if (village) {
    el("episode").textContent = village.arrival
      ? outcomes[village.arrival][0]
      : village.response
        ? clock(village)
        : "The road to town";
    el("story").textContent = village.arrival
      ? outcomes[village.arrival][1]
      : village.response
        ? "The feast is approaching. How will I reach the palace?"
        : "The swineherd’s dogs stay behind at the farm.";
  }
  if (p) {
    el("episode").textContent = phase(p);
    el("story").textContent = p.fate
      ? endings07[p.fate][1]
      : p.route
        ? "Who will share my bread with a stranger?"
        : "Can I slip through my own doors unnoticed?";
  }
  if (a) {
    el("episode").textContent = phase19(a);
    el("story").textContent = a.ending
      ? outcomes19[a.ending][1]
      : a.stage === "prepare"
        ? warning19(a)
        : task.title;
  }
  if (m) {
    el("episode").textContent = phase20(m);
    el("story").textContent = m.ending
      ? results20[m.ending][1]
      : planning20(m)
        ? warning20(m)
        : task.title;
  }
  el("retry").hidden =
    playing ||
    (!!m && !m.ending) ||
    (!!a && !a.ending) ||
    (!!p && !p.fate) ||
    !chapter.result ||
    (!!village && !village.arrival);
  el("retry").textContent =
    "Replay the farm · " + completed.size + " of 5 found";
  if (trial) {
    el("episode").textContent = phase21(trial);
    el("story").textContent = trial.ending
      ? results21[trial.ending][1]
      : warning21(trial);
    if (trial.ending === "open")
      el("identity").textContent = "Recognised as Odysseus";
  }
  const recap: string[][] = [];
  if (chapter.result)
    recap.push([
      "The farm",
      chapter.earlyRoad
        ? "You took the road without telling your son who you are."
        : endings[chapter.result][1],
    ]);
  if (village?.arrival)
    recap.push(["The village", outcomes[village.arrival][1]]);
  if (p?.fate) recap.push(["The feast", endings07[p.fate][1]]);
  if (a?.ending) recap.push(["The interview", outcomes19[a.ending][1]]);
  if (m?.ending) recap.push(["Dawn", results20[m.ending][1]]);
  if (trial?.ending) recap.push(["The contest", results21[trial.ending][1]]);
  el("recap").hidden = !recap.length;
  // Keep the current chapter action near the story, older replays below the notes.
  const actions = [
    "enterContest",
    "enterMorning",
    "enterNight",
    "enterPalace",
    "depart",
    "retry",
  ].map(el);
  const mainAction = actions.find((button) => !button.hidden);
  if (mainAction) el("story").after(mainAction);
  el("people").after(...actions.filter((button) => button !== mainAction));
  for (const button of actions)
    button.classList.toggle("continue", button === mainAction);
  function describe(id: string, rows: string[][]) {
    el(id).replaceChildren();
    for (const [title, words] of rows) {
      const row = document.createElement("p"),
        name = document.createElement("strong");
      name.textContent = title;
      row.append(name, words);
      el(id).append(row);
    }
  }
  describe("past", recap);
  describe("names", dramatis(chapter, task.book));
  const people = el("people");
  people.replaceChildren();
  if (task.book >= 14 && !["dogs", "rescue"].includes(chapter.stage)) {
    for (const [label, text] of trial
      ? notes21(trial)
      : m
        ? notes20(m)
        : a
          ? notes19(a)
          : p
            ? notes07(p)
            : village
              ? villageNotes(village)
              : impressions(chapter)) {
      const note = document.createElement("p"),
        head = document.createElement("strong");
      head.textContent = label;
      note.append(head, text);
      people.append(note);
    }
    const log = trial
      ? trial.log
      : m
        ? m.log
        : a
          ? a.log
          : p
            ? p.log
            : village
              ? village.log
              : chapter.log;
    if (log.length) {
      const history = document.createElement("details"),
        heading = document.createElement("summary");
      heading.textContent = "Choices & discoveries";
      history.append(heading);
      for (const item of log) {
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
      const play = document.createElement("button");
      play.className = "wide";
      play.textContent = "Travel from this ending ›";
      play.onclick = () => startVillage(journey);
      earlier.append(play);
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
  el("farmSave").hidden = !save?.village || !farmSave;
  el("jumpContest").hidden =
    chapter.stage !== "shore" && !chapter.morning?.ending;
  const prior = chapter.stage === "shore" ? save : chapter;
  el("jumpContest").textContent = prior?.contest
    ? "Replay the contest"
    : prior?.morning?.ending
      ? "Continue to the contest"
      : "Start at the contest";
  el("jumpMorning").hidden =
    chapter.stage !== "shore" && !chapter.audience?.ending;
  el("jumpMorning").textContent =
    chapter.morning || (chapter.stage === "shore" && save?.morning)
      ? "Replay the morning"
      : chapter.audience?.ending || save?.audience?.ending
        ? "Continue to dawn"
        : "Start at dawn";
  el("jumpNight").hidden = chapter.stage !== "shore" && !chapter.palace?.fate;
  el("jumpNight").textContent =
    chapter.audience || (chapter.stage === "shore" && save?.audience)
      ? "Replay nightfall"
      : chapter.palace?.fate || save?.palace?.fate
        ? "Continue to nightfall"
        : "Start at nightfall";
  el("jumpPalace").hidden =
    chapter.stage !== "shore" && !chapter.village?.arrival;
  el("jumpPalace").textContent =
    chapter.palace || (chapter.stage === "shore" && save?.palace)
      ? "Replay the palace"
      : chapter.village?.arrival || save?.village?.arrival
        ? "Continue to the palace"
        : "Start at palace";
  el("skip").textContent = chapter.village
    ? "Replay the village"
    : chapter.result || save?.result
      ? "Take the road to town"
      : "Start at village · Secret reunion";
  el("skip").hidden = !chapter.result && chapter.stage !== "shore";
  el("replay").textContent = face
    ? "Replay the welcome"
    : chapter.stage === "shore"
      ? "Start at the farm"
      : "Replay from the farm";
  el("menu").hidden = notes;
  el("notes").hidden = !notes;
  if (notes) journal();
  panel.showModal();
  panel.scrollTop = 0;
}
const desk = el("desk");
el("openDesk").hidden = !face;
el("openDesk").onclick = () => {
  el("menu").hidden = true;
  desk.hidden = false;
  panel.scrollTop = 0;
  storyDesk(desk, chapter, script[index], () => {
    if (script.length)
      el("line").textContent = wording(script[index]) ?? script[index][1];
  });
};
panel.addEventListener("close", () => {
  desk.hidden = true;
  desk.replaceChildren();
});
el("journal").onclick = () => menu(true);
el("pause").onclick = () => menu(false);
el("close").onclick = el("resume").onclick = () => panel.close();
function clearActiveSave() {
  // Keep completed journeys available for comparison.
  save = farmSave = undefined;
  try {
    localStorage.setItem(
      slot,
      JSON.stringify({ completed: [...completed], journeys: previous }),
    );
  } catch {}
}
el("restart").onclick = () => {
  if (opening) {
    location.assign("../");
    return;
  }
  if (arrival) {
    location.assign("?v=0.13.3&arrival=shore");
    return;
  }
  if (trial) clearActiveSave();
  restore(newRun());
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
  if (panel.open && !desk.hidden) return;
  if (key == "escape") {
    e.preventDefault();
    menu(false);
  } else if (key == "j") menu(true);
  else if (key === "q" && free() && !script.length && !panel.open)
    chooseRoute();
  else if (key == "t" && !panel.open) el("sky").click();
  else if (key == "+" || key == "=" || key == "-")
    camera.changeZoom(key == "-" ? 0.84 : 1.19);
  else if (key === "f") el("fpsToggle").click();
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
    !finished() &&
    hit(
      e,
      target(),
      task.target === "gifts" ||
        task.target === "stairs" ||
        task.target === "argos"
        ? 0.52
        : 1.13,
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
          o.id === "farmer" ||
            o.id === "shepherd" ||
            o.id === "shoreline" ||
            "court" in o ||
            "night" in o ||
            "morning" in o ||
            "contest" in o
            ? 1.1
            : 0.45,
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
    task.target === "gifts" || task.target === "argos"
      ? 1.32
      : task.target === "stairs"
        ? 0.65
        : 2.67 + 0.085 * sin(3 * t);
  point.project(cam);
  mark.hidden =
    finished() ||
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
    if (!pass(pos, next)) continue;
    if (task.book === 13 && height(next.x, next.z) > 0.2) {
      climbAhead(chapter);
      if (!trial) gifts.flash(t, pos);
      refresh();
      if (!trial)
        notify(
          "Athena lends you a disguise. Your gold still lies on the beach.",
          5,
        );
    }
    if (!chapter.village && next.x > 17.94) {
      takeRoad(chapter);
      if (!chapter.result) continue;
      checkpoint();
      chapter.village = newVillage(chapter.result, chapter.word === "spread");
      lighting(false);
      refresh();
      checkpoint();
      notify(
        chapter.earlyRoad
          ? chapter.guise === "bare"
            ? "Athena masks you for town. You missed your son. The weaver may help."
            : "You left before the reunion. The weaver may help you reach your son."
          : "The road to town. Stop at the fountain or walk past.",
        5,
      );
    }
    if (
      chapter.village &&
      !chapter.village.response &&
      next.x > 23.65 &&
      !approaching
    ) {
      passSpring(chapter.village);
      refresh();
      checkpoint();
      notify("You avoid the goatherd. Follow his flock for a quiet way in.");
    }
    const palace = chapter.palace;
    if (
      (palace?.stage === "argos" || palace?.stage === "yard") &&
      next.z < -52.05 &&
      !approaching
    ) {
      const passing = palace.stage === "argos";
      if (passing) proceed(palace);
      decideCourt(palace, next.x < 30 ? "side" : "door");
      refresh();
      checkpoint();
      notify(
        passing
          ? "At the stables Argos knew you. Too weak to rise, he wagged his tail once and died."
          : palace.uninvited
            ? "Antinous spots you sneaking in."
            : palace.route === "side"
              ? "The servants let you through."
              : "You enter as a guest. The music covers quiet words.",
      );
    }
    pos.x = next.x;
    pos.z = next.z;
    pos.y = height(pos.x, pos.z);
    if (chapter.stage === "farm" && besideWell(pos) && discoverWell(chapter)) {
      checkpoint();
      if (!selected) refresh();
    }
    if (chapter.morning && crossLane(chapter.morning, pos.x, pos.z)) {
      refresh();
      checkpoint();
    }
    const a = Math.atan2(dx, dz) - hero.root.rotation.y;
    hero.root.rotation.y +=
      Math.atan2(sin(a), cos(a)) * (1 - Math.exp(-dt * 17));
    if (path.length && dist(path[0], pos) < 0.02) path.shift();
    return Math.hypot(dx, dz);
  }
  path = [];
  return 0;
}
let notice = "",
  noticeUntil = 0;
function notify(text: string, duration = 4) {
  notice = text;
  noticeUntil = t + duration;
}
function routeHint() {
  if (approaching || script.length) return "";
  if (chapter.stage === "farm" && besideWell(pos)) {
    if (chapter.privateClaim && chapter.claim === "known")
      return "Bread for two. Eumaeus has kept your secret.";
    if (!chapter.tale && chapter.claim === "none")
      return "Behind the wall, the voices in the yard fade.";
  }
  if (
    !chapter.village &&
    chapter.stage !== "end" &&
    (pos.x > 16 || (pos.x > 14 && pos.z < -2.9))
  )
    return "Town ahead · Leave now and miss the reunion";
  if (task.book === 13 && step(pos.x, pos.z))
    return "Climb now and leave your gifts behind";
  if (chapter.village && !chapter.village.response && pos.x > 20)
    return "Stop at the fountain or walk past the goatherd";
  if (chapter.palace?.stage === "argos" && pos.z < -47)
    return "Argos lies by the stables. Stop for him or go on inside.";
  if (chapter.palace?.stage === "yard" && pos.z < -49.5)
    return pos.x < 29
      ? serving(chapter.palace)
        ? "Kitchen · Enter with the servants"
        : "Kitchen · Risk being seen"
      : "Hall · Walk in as a guest";
  return t < noticeUntil ? notice : "";
}
function updateUI() {
  const info = routeHint(),
    bar = el("notice");
  bar.hidden = !info;
  if (info && bar.textContent !== info) bar.textContent = info;
  if (script.length) lock();
  const button = el("goal");
  button.hidden = !!script.length;
  el("resumeSave").hidden =
    chapter.stage !== "shore" || !save || !!script.length || approaching;
  const title = approaching
    ? (selected?.id === "well" || byFire()) && !path.length
      ? "Eumaeus is coming…"
      : "Walking…"
    : chapter.contest
      ? phase21(chapter.contest) + (free() ? " · Options" : "")
      : chapter.morning && free()
        ? phase20(chapter.morning) + " · Options"
        : chapter.audience && free()
          ? phase19(chapter.audience) + " · Options"
          : chapter.palace && free()
            ? phase(chapter.palace) + " · Options"
            : inSquare()
              ? chapter.village!.used === 2
                ? "Choose an entrance"
                : clock(chapter.village!) +
                  " · Options (" +
                  (2 - chapter.village!.used) +
                  ")"
              : free()
                ? (chapter.word === "overheard"
                    ? "Stop the rumour"
                    : watch(chapter)) +
                  " · Options (" +
                  (3 - chapter.turn) +
                  ")"
                : task.title;
  if (el("objective").textContent !== title)
    el("objective").textContent = title;
  button.classList.toggle("finished", finished());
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
  el("hint").hidden = !!info || !action.hidden || !!script.length;
  const place =
    focus === ship.view
      ? "The crossing"
      : chapter.contest
        ? pos.z < -52
          ? "Great Hall"
          : "Palace Court"
        : chapter.morning
          ? pos.z < -115
            ? "The Portico"
            : "Mill Court"
          : chapter.audience
            ? "The Hearth"
            : chapter.palace
              ? chapter.palace.route
                ? "Great Hall"
                : "Palace Court"
              : chapter.village
                ? pos.x < 20
                  ? "Hill Road"
                  : pos.x < 26
                    ? "The Fountain"
                    : pos.x < 37
                      ? "Market Square"
                      : "Palace Road"
                : pos.y === top
                  ? besideWell(pos)
                    ? "Olive Well"
                    : pos.x > 6.4 && pos.z > -3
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
  // On a cold launch the first frame can predate scene creation. Never
  // integrate a negative step into actors already at their destination.
  const dt = Math.max(0, Math.min((now - last) / 1000, 0.15));
  last = now;
  frame(now, panel.open);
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
      speak(task.lines, dialogueTarget());
    else if (
      !path.length &&
      approaching &&
      !(
        withinReach() &&
        inPosition() &&
        (task.target === "well" || task.target === "farmer" || byFire())
      )
    ) {
      approaching = false;
      if (selected) refresh();
    }
  }
  const stage = chapter.stage,
    speaker = script[index]?.[2] === "thought" ? undefined : script[index]?.[0];
  const recognising =
    !!chapter.welcomeAs &&
    chapter.claim === "known" &&
    focus === villagers.farmer &&
    !active() &&
    !!script.length;
  villagers.update(
    t,
    dt,
    stage,
    pos,
    speaker,
    selected?.id === "farmer" && (approaching || !!script.length),
    chapter,
    face && focus === villagers.hostAtFire
      ? "hearth"
      : selected && !("cost" in selected)
        ? selected.id
        : undefined,
    !face && trial === "B",
    stage === "rescue" && face ? index - (chapter.suppliedArrival ? 0 : 1) : -1,
    recognising,
  );
  const returning = stage === "farm" && chapter.guise === "bare";
  const atShore =
    returning &&
    (chapter.metAthena || (selected?.id === "shepherd" && !!script.length));
  shepherd.root.visible = stage === "shore" || (returning && !atShore);
  shepherd.root.rotation.y = Math.atan2(
    pos.x - points.shepherd.x,
    pos.z - points.shepherd.z,
  );
  shepherd.pose(t, 0, dt, speaker === "Shepherd");
  if (stage === "rescue" || stage === "return" || stage === "welcome")
    hero.root.rotation.y = Math.atan2(target().x - pos.x, target().z - pos.z);
  if (task.book === 13 || stage === "visit" || atShore)
    guide.root.position.copy(
      task.book === 13 || atShore ? points.goddess : points.visitor,
    );
  guide.update(
    t,
    pos,
    speaker === "Athena",
    stage === "shore" || (task.book !== 13 && stage !== "visit" && !atShore),
  );
  ship.update(t, stage === "voyage" ? t - began : -1);
  gifts.update(
    t,
    dt,
    !(
      stage === "shore" ||
      stage === "smile" ||
      stage === "gifts" ||
      (chapter.rushed && !chapter.giftsHidden && !chapter.rope)
    ),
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
    stage === "rescue" && !chapter.called && !face,
    stage === "embrace" || recognising,
  );
  beggar.pose(
    t,
    moved,
    dt,
    speaker === "Odysseus",
    false,
    (stage === "rescue" && !chapter.called && !face) ||
      (chapter.audience?.stage === "bath" && active()),
    recognising,
  );
  for (const dog of dogs)
    dog.update(t, dt, stage, stage === "dogs" && active(), pos, villagers.son);
  props.update(t, chapter);
  locals(t, dt, chapter.palace ? undefined : chapter.village, pos, speaker);
  lyre(chapter.palace?.stage === "hall" && chapter.palace.song);
  yard?.(
    chapter.contest ? undefined : chapter.morning,
    t,
    dt,
    pos,
    script.length && active() ? index : -1,
    speaker,
  );
  hearth?.(
    chapter.morning ? undefined : chapter.audience,
    t,
    dt,
    pos,
    script.length && active() ? index : -1,
    speaker,
  );
  court(
    chapter.audience && !chapter.contest ? undefined : chapter.palace,
    t,
    dt,
    pos,
    script.length && active() ? index : -1,
    speaker,
    !!chapter.contest,
  );
  assembly?.(chapter.contest, t, dt, pos, speaker);
  illuminate(
    t,
    dt,
    night,
    pos,
    chapter.morning
      ? chapter.morning.stage === "vision"
        ? 0.85
        : 0.08
      : chapter.audience
        ? 0.64
        : chapter.palace
          ? chapter.palace.route
            ? 0.22
            : 0.1
          : chapter.village
            ? chapter.village.used * 0.12
            : free()
              ? [0, 0.3, 0.69][chapter.turn]
              : 0,
  );
  for (const move of animals) move(t);
  fly(t);
  cursor.visible = !!path.length;
  if (path.length) {
    const { x, z } = path[path.length - 1];
    cursor.position.set(x, height(x, z) + 0.06, z);
    cursor.scale.setScalar(1 + 0.15 * sin(t * 5));
  }
  camera.update(
    pos,
    dt,
    focus,
    focus === ship.view,
    focus === points.argos,
    chapter.stage === "farm" && listening(chapter) && selected?.id === "farmer"
      ? villagers.hand
      : undefined,
    chapter.stage === "farm" && pos.y === top,
    (face || chapter.guise === "bare") && !chapter.turn,
  );
  cam.updateMatrixWorld();
  marker();
  distanceToSea(pos.x);
  updateUI();
  draw(!!chapter.palace, chapter.stage === "farm");
}
requestAnimationFrame(render);

// A shareable farm playtest. Reload resumes this experiment only.
if (opening) {
  const stage = params.get("from");
  if (stage === "resume" && save) restore(save);
  else {
    const route =
      stage === "dogs" || stage === "disguise" || stage === "gifts"
        ? stage
        : "shore";
    restore(fromShore(route));
  }
  if (stage !== "resume")
    try {
      localStorage.setItem(shoreSlot, "island:" + stage);
    } catch {}
  el("restart").textContent = "Back to the title";
} else if (farmTest || arrival) {
  if (save) restore(save);
  else replay();
}

if (face && params.get("desk") === "1") {
  // Draw the island once before pausing behind the producer's overlay.
  requestAnimationFrame(() => {
    menu(false);
    el("openDesk").click();
  });
}

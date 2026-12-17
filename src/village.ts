import type { Outcome, Opportunity } from "./farm.ts";
import type { Episode } from "./story.ts";

export const stops = {
  spring: [23.45, -5.12],
  water: [22.5, -7.43],
  loom: [28.85, -9.23],
  baker: [32.65, -4.1],
  crowd: [36.2, -5.15],
  gate: [40, -9.58],
  kitchen: [34.65, -9.89],
  flock: [40, -3.35],
} as const;
export type Place = keyof typeof stops;
export type Errand = Exclude<Place, "spring">;
export type VillageChoice = Omit<Opportunity, "id"> & {
  id: Errand;
  label: string;
  cost: "Free" | "1 action" | "Leave town";
};
export const outcomes = {
  guest: [
    "A guest at the gate",
    "Eumaeus asks you to wait while he goes ahead. Beyond the doors, a lyre begins to play.",
  ],
  shadow: [
    "Among the flocks",
    "You slip behind the shepherds as the last goats pass. The servants take you for a hired hand.",
  ],
  bread: [
    "The servants’ door",
    "The kitchen door opens. You have a place among the servants before the feast begins.",
  ],
  welcome: [
    "The village stands with you",
    "The neighbours make room for you in their company. Their word gets you past the curious faces at the gate.",
  ],
  alone: [
    "A stranger at the door",
    "You reach the palace alone, one more hungry traveller asking for bread.",
  ],
  seen: [
    "A watched arrival",
    "A servant points you out to the suitors. You reach the threshold with their eyes already on you.",
  ],
};
export type Arrival = keyof typeof outcomes;
export function newVillage(from: Outcome, rumour = false, exposed = false) {
  return {
    from,
    rumour,
    exposed,
    response: null as null | "quiet" | "challenge" | "passed",
    used: 0,
    water: false,
    help: false,
    bread: false,
    heard: false,
    calmed: false,
    message: false,
    arrival: null as Arrival | null,
    log: [] as string[],
  };
}
export type Village = ReturnType<typeof newVillage>;
export const escort = (v: Village) =>
  v.from === "secret" || v.from === "household" || v.from === "rumour";
export const watched = (v: Village) =>
  !v.calmed && (v.rumour || v.from === "rumour" || v.response === "challenge");
export const clock = (v: Village) =>
  v.used === 2 ? "The feast begins" : v.used ? "Last call" : "Market morning";
export const approachNotes: Record<Outcome, string> = {
  secret:
    "Telemachus has gone ahead. Eumaeus walks beside you, keeping his promise to shelter a stranger.",
  household:
    "Eumaeus knows you. He’s arranged for the servants to open the kitchen door.",
  uneasy:
    "Telemachus doubts your judgement. You’re travelling alone. The villagers may know another way in.",
  rumour:
    "Word of your return reached the palace overnight. The main gate is watched.",
  missed:
    "Your son is already in town. Someone here might carry a private message to him.",
};
export function villageScene(v: Village): Episode {
  if (v.arrival)
    return {
      book: 17,
      title: outcomes[v.arrival][0],
      target: "gate",
      lines: [],
    };
  if (!v.response)
    return {
      book: 17,
      title: "Reach the fountain",
      target: "spring",
      lines: [
        ["The road to town", approachNotes[v.from]],
        [
          "Melanthius",
          escort(v)
            ? "Where are you taking that beggar, swineherd? To eat the scraps from our tables?"
            : "A beggar bound for the king’s house? Even my goats would turn their noses up at you.",
        ],
        [
          "Odysseus",
          "He kicks my hip as he passes. I hold my ground. The whole square is listening.",
        ],
      ],
      choices: ["Endure in silence", "Call out his cruelty"],
    };
  return { book: 17, title: clock(v), target: "water", lines: [] };
}
export function passSpring(v: Village) {
  if (v.response) return;
  v.response = "passed";
  v.heard = true;
  v.log.push(
    "You skirted Melanthius and spotted the flock. Follow it before the market closes, or spend time earning the neighbours’ trust.",
  );
}
export function atSpring(v: Village, challenge: boolean) {
  if (v.response) return;
  v.response = challenge ? "challenge" : "quiet";
  v.log.push(
    challenge
      ? "The villagers applaud your courage. Melanthius hurries ahead to report you to the suitors."
      : escort(v)
        ? "Eumaeus rebukes Melanthius and prays to the nymphs for your return. The goatherd strides off."
        : "You let him pass. Melanthius hurries toward the palace without a second glance.",
  );
}
export function choices(v: Village) {
  const rows: VillageChoice[] = [];
  if (!v.response || v.arrival) return rows;
  function add(
    id: Errand,
    label: string,
    name: string,
    hint: string,
    prompt: string,
    yes: string,
    cost: VillageChoice["cost"] = "1 action",
    alternative?: string,
  ) {
    rows.push({
      id,
      label,
      name,
      hint,
      prompt,
      yes,
      cost,
      no: alternative || "Keep exploring",
      second: !!alternative,
    });
  }
  if (v.used < 2) {
    if (!v.water && !v.help)
      add(
        "water",
        "Water",
        "Fill a water jar",
        "Help a neighbour · Free",
        "A woman at the loom is calling for fresh water. A jar stands empty by the spring.",
        "Fill the jar",
        "Free",
      );
    if (!v.help)
      add(
        "loom",
        "Weaver",
        "Visit the weaver",
        v.water
          ? "Deliver water and gain a friend"
          : "She needs water from the spring",
        v.water
          ? "My dye pot’s dry. Is that water for me? I’ll remember what you’ve done."
          : "Can you bring me water from the fountain? I can’t leave the loom while the wool is wet.",
        v.water ? "Give her the jar" : "I’ll fetch it",
        v.water ? "1 action" : "Free",
      );
    if (!v.bread)
      add(
        "baker",
        "Baker",
        "Help the baker",
        "Take the kitchen delivery",
        v.exposed
          ? "The suitors want their bread. Take this basket to the servants’ door? And keep your voice down. Fishermen found a chest of foreign gold and a heap of bronze under an olive tree at Phorcys Bay. No one dares claim it, and the suitors have heard."
          : "The suitors want their bread. Will you take this basket to the servants’ door? They’ll let you through with it.",
        "Carry the bread",
      );
    if (
      !v.heard ||
      (v.response === "passed" && v.help && !v.message && !v.calmed)
    ) {
      const ally = v.help || v.response === "challenge";
      const favour =
        v.from === "missed"
          ? "Send word to my son"
          : watched(v)
            ? "Dispel the rumour"
            : "Ask for an escort";
      add(
        "crowd",
        "Neighbours",
        "Listen in the square",
        ally ? "They will speak for you" : "Learn when the flocks pass",
        ally
          ? "We’ve seen what sort of man you are. Shall we put in a word or tell you how the flocks get in?"
          : "You catch the names of two men in the crowd. Melanthius and Eurymachus. Stay and listen?",
        "Listen quietly",
        "1 action",
        ally ? favour : undefined,
      );
    }
    if (v.heard && v.response !== "challenge")
      add(
        "flock",
        "Flock",
        "Follow the shepherds",
        "Only before the second action",
        "The last goats are passing. Melanthius has gone to dine with Eurymachus. Follow the shepherds?",
        "Join the flock",
        "Leave town",
      );
  }
  if (v.bread || v.from === "household")
    add(
      "kitchen",
      "Kitchen",
      "Take the servants’ door",
      v.bread ? "Deliver the loaves" : "Eumaeus has made arrangements",
      v.bread
        ? "They’re expecting the bread. Carry it inside?"
        : "Eumaeus taps twice. A familiar voice answers. Take the quiet way in?",
      "Use this door",
      "Leave town",
    );
  add(
    "gate",
    "Palace",
    "Approach the main gate",
    watched(v)
      ? "You risk being recognised"
      : escort(v)
        ? "Walk with Eumaeus"
        : "Join the visitors",
    watched(v)
      ? "The suitors have someone looking for you. Go forward under their eyes?"
      : "The court is just ahead. You can hear Phemius tuning his lyre. Leave the village?",
    "Go to the gate",
    "Leave town",
  );
  return rows;
}
export function act(v: Village, id: Errand, second = false): string | null {
  const o = choices(v).find((o) => o.id === id);
  if (!o || (second && !o.second)) return null;
  let text = "";
  switch (id) {
    case "water":
      v.water = true;
      text =
        "The jar is full. Look for the blue cloth by the weaver’s doorway.";
      break;
    case "loom":
      if (!v.water)
        return "Fill a jar at the fountain, then return to the loom. No time has passed.";
      v.water = false;
      v.help = true;
      text =
        "The weaver calls across the square. “Take care of this stranger. He helped me when no one else would.”";
      break;
    case "baker":
      v.bread = true;
      text =
        "You take the basket. Look for the small green door beside the palace.";
      break;
    case "crowd":
      v.heard = true;
      if (!second)
        text =
          v.response === "quiet" && v.used === 0
            ? "Melanthius eats with Eurymachus. His shepherds are still outside. Follow them now, before the feast."
            : "The goatherd sits beside Eurymachus. The servants will believe anything he tells them.";
      if (!second && v.exposed)
        text +=
          " Two men argue by the spring. “Tripods, I tell you, and cloaks no Ithacan loom ever made. Left on the sand at Phorcys.” “Then someone landed there in the night.”";
      else if (v.from === "missed") {
        v.message = true;
        text =
          "A neighbour runs ahead. Your son will hear that a stranger from the farm asks for a private audience.";
      } else {
        v.calmed = true;
        text =
          "The neighbours put their names behind yours. “He’s a guest of ours. Leave him be.”";
      }
      break;
    case "gate":
      v.arrival = watched(v)
        ? "seen"
        : v.calmed || v.help || v.message
          ? "welcome"
          : escort(v)
            ? "guest"
            : "alone";
      break;
    case "kitchen":
      v.arrival = "bread";
      break;
    case "flock":
      v.arrival = "shadow";
      break;
  }
  if (o.cost === "1 action") v.used++;
  if (v.arrival) text = outcomes[v.arrival][1];
  v.log.push(text);
  return text;
}
export function villageNotes(v: Village) {
  return [
    ["From the farm", approachNotes[v.from]],
    [
      "In the square",
      v.message
        ? "A messenger has gone to Telemachus."
        : v.help || v.response === "challenge" || v.calmed
          ? "The neighbours are on your side."
          : "The villagers are weighing you up.",
    ],
    [
      "At the palace",
      watched(v)
        ? "The suitors are watching for you."
        : v.calmed
          ? "The neighbours have vouched for you."
          : "Your arrival is still a secret.",
    ],
    [
      "Carrying",
      [v.water ? "A full water jar" : "", v.bread ? "The baker’s basket" : ""]
        .filter(Boolean)
        .join(" · ") || "A traveller’s staff.",
    ],
  ];
}
export function comparison(v: Village) {
  return {
    title: "17 · The fountain",
    homer:
      "Melanthius insults and kicks Odysseus at the fountain. Odysseus stands firm. Eumaeus prays to the nymphs. The two continue to the palace together.",
    adaptation:
      "The weaver, baker, town gossip, errands and alternate entrances are inventions. The village compresses the road to the palace. Argos waits at the palace entrance.",
    journey:
      (v.response === "passed"
        ? "You avoided Melanthius and found the flock. "
        : v.response === "quiet"
          ? "You held your tongue. "
          : "You answered Melanthius. ") +
      (v.arrival ? outcomes[v.arrival][1] : ""),
    alternate:
      v.response !== "quiet" || v.arrival !== "guest" || v.from !== "secret",
  };
}

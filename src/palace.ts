import { outcomes, escort, type Village } from "./village.ts";
import type { Episode, Line } from "./story.ts";

export const stations = {
  argos: [35.7, -45.9],
  jug: [26.4, -46.9],
  herald: [29.2, -50.13],
  jars: [39.7, -49.47],
  door: [33.45, -52],
  side: [26.5, -52],
  prince: [27.45, -56.67],
  guests: [38.6, -56.3],
  singer: [33, -59.84],
  chief: [37.8, -59.32],
  passage: [26.45, -60.9],
  reply: [33.45, -52],
} as const;
export type Station = keyof typeof stations;
export const endings07 = {
  dusk: [
    "An audience at dusk",
    "Penelope agrees to wait for darkness. You have a private audience ahead and your disguise is intact.",
  ],
  now: [
    "In full view",
    "You follow Eumaeus at once. The queen will hear your story, but the suitors have seen where you went.",
  ],
  danger: [
    "The price of attention",
    "The suitors have taken too much interest in you. Penelope postpones the meeting while they watch the stairs.",
  ],
  quiet: [
    "A servant’s invitation",
    "A kitchen servant carries your story upstairs. Penelope will send for you privately after the feast.",
  ],
  family: [
    "A second chance",
    "Your son agrees to meet the stranger in private. You have a chance to tell him the truth before you face the queen.",
  ],
};
export type Fate = keyof typeof endings07;
export function palaceState(v: Village) {
  if (!v.arrival) throw Error("Reach the palace before entering");
  return {
    arrival: v.arrival,
    exposed: v.exposed && !["bread", "shadow", "welcome"].includes(v.arrival),
    companion: escort(v) && v.arrival !== "shadow" && v.arrival !== "bread",
    stage: "argos" as "argos" | "yard" | "hall" | "insult" | "reply" | "end",
    wine: "none" as "none" | "held" | "gift" | "decoy",
    herald: false,
    uninvited: false,
    route: null as null | "door" | "side",
    song: true,
    verse: false,
    prince: false,
    meeting: false,
    support: false,
    alms: false,
    heard: false,
    confronted: false,
    sonKnows: v.from !== "missed",
    message: v.message,
    attention:
      (v.arrival === "seen" ? 2 : v.arrival === "alone" ? 1 : 0) +
      (v.exposed && !["bread", "shadow", "welcome"].includes(v.arrival)
        ? 1
        : 0),
    fate: null as Fate | null,
    log: [] as string[],
  };
}
export type Palace = ReturnType<typeof palaceState>;
export const phase = (p: Palace) =>
  ({
    argos: "The stable doors",
    yard: "Outer court",
    hall: p.song ? "Phemius sings" : "After the song",
    insult: "The feast",
    reply: "A summons",
    end: p.fate ? endings07[p.fate][0] : "Journal",
  })[p.stage];
export const exploring = (p: Palace) =>
  p.stage === "yard" || p.stage === "hall";
export const serving = (p: Palace) =>
  p.arrival === "bread" || p.arrival === "shadow" || p.wine === "gift";
export const guarded = (p: Palace) => p.attention >= 2;
export const invitation = (p: Palace) =>
  p.herald || p.message || p.arrival === "welcome";
export function scene07(p: Palace): Episode {
  const base = { book: 17, title: phase(p) };
  if (p.stage === "argos")
    return {
      ...base,
      target: "argos",
      title: "Look by the stables",
      delay: 1.1,
      lines: [
        [
          "The stable doors",
          "An old hound lies on the manure heap. At the sound of your voice, his head lifts.",
        ],
        ["Odysseus · To himself", "Argos."],
        [
          "The stable doors",
          "His ears fall back. His tail brushes the straw. He hasn’t the strength to come to you.",
        ],
        [
          p.companion ? "Odysseus" : "The stable doors",
          p.companion
            ? "What a fine hound, Eumaeus. Was he as swift as he looks?"
            : "You turn away before anyone can see the tear on your cheek.",
        ],
        [
          p.companion ? "Eumaeus" : "Odysseus",
          p.companion
            ? "He belonged to my master. Nothing escaped him on the trail. Now no one looks after him."
            : "Once you could follow any trail. You knew me even in these rags.",
        ],
        [
          "The stable doors",
          "After twenty years, Argos has seen his master again. His head comes to rest. He breathes his last.",
        ],
      ],
    };
  if (p.stage === "insult")
    return {
      ...base,
      automatic: true,
      target: "chief",
      delay: 1.1,
      lines: [
        [
          "Odysseus",
          "You would not spare a pinch of salt from your own house. Yet here you sit, eating another man’s bread.",
        ],
        [
          "The hall",
          "Antinous hurls his footstool. It strikes your shoulder. You hold your ground.",
        ],
        [
          "A young suitor",
          "What if he’s a god in disguise? You’ve done wrong, Antinous.",
        ],
        [
          "The hall",
          p.sonKnows
            ? "Your son lowers his eyes. His hands are shaking with anger."
            : "Telemachus falls silent. He still knows you only as a stranger.",
        ],
      ],
    };
  if (p.stage === "reply")
    return {
      ...base,
      target: "reply",
      title: "Return to the threshold",
      lines: [
        [
          "Eumaeus",
          "The queen heard what happened. She wants to know if you have news of her husband.",
        ],
        [
          "Eumaeus",
          guarded(p)
            ? p.herald
              ? "Medon can draw them away if we wait. Go now and they’ll see us on the stairs."
              : "They’re watching the stairs. I fear the queen will have to put off the visit."
            : "Shall I take you to her now, or ask her to wait until dark?",
        ],
      ],
      choices: ["Wait until dark", "Go to her now"],
    };
  return { ...base, target: "door", lines: [] };
}
export type CourtOption = {
  id: Exclude<Station, "argos" | "reply">;
  label: string;
  name: string;
  hint: string;
  speaker: string;
  prompt: string;
  yes: string;
  no: string;
  cost: string;
  second: boolean;
  court: true;
};
export function courtChoices(p: Palace) {
  const rows: CourtOption[] = [];
  function add(
    id: CourtOption["id"],
    label: string,
    name: string,
    hint: string,
    speaker: string,
    prompt: string,
    yes: string,
    cost = "Explore",
    no?: string,
  ) {
    rows.push({
      id,
      label,
      name,
      hint,
      speaker,
      prompt,
      yes,
      cost,
      second: !!no,
      no: no || "Keep exploring",
      court: true,
    });
  }
  if (p.stage === "yard") {
    if (p.wine === "none" && (!p.herald || !p.heard))
      add(
        "jug",
        "Wine",
        "Take the last wine jug",
        p.herald
          ? "Distract Melanthius"
          : p.heard
            ? "Help Medon"
            : "One jug, two people who want it",
        "The kitchen",
        "A servant is struggling to finish the meal. Across the yard, Melanthius calls for wine.",
        "Carry the jug",
      );
    if (!p.herald)
      add(
        "herald",
        "Medon",
        "Speak to Medon",
        p.wine === "held"
          ? "Help the household or keep your wine"
          : "Learn how to reach the prince",
        "Medon",
        p.wine === "held"
          ? "Our tables are empty. Leave the wine here and I’ll put you on kitchen duty."
          : "I once warned the queen about a plot against her son. Is the prince in danger again?",
        p.wine === "held" ? "Leave the wine" : "Ask about the prince",
        "Confidence",
        p.wine === "held" ? "Ask about the prince" : undefined,
      );
    if (!p.heard)
      add(
        "jars",
        "Goatherd",
        "Approach Melanthius",
        p.wine === "held"
          ? "Draw his attention to the wine"
          : "Risk being recognised",
        "Melanthius",
        p.wine === "held"
          ? "Wine at last! Is that for me, stranger?"
          : "I’ve seen you at the fountain. Who brought you into this house?",
        p.wine === "held" ? "Offer the jug" : "Claim hospitality",
        "Risk",
      );
    add(
      "side",
      "Kitchen",
      "Use the service passage",
      serving(p)
        ? "Enter with the staff"
        : "Without an invitation you’ll draw attention",
      "The servants",
      serving(p)
        ? "The last dishes are going in. Come with us if you mean to help."
        : "No basket? No invitation? They’ll all see you slip inside.",
      serving(p) ? "Join the servants" : "Risk being seen",
      "Enter hall",
    );
    add(
      "door",
      "Hall",
      "Take the ash threshold",
      guarded(p) ? "You are being watched" : "Enter as a stranger",
      "The threshold",
      "A seat lies empty beside the cypress post. From there you can see every face in the hall.",
      "Enter the hall",
      "Enter hall",
    );
  }
  if (p.stage === "hall") {
    if (!p.prince)
      add(
        "prince",
        "Prince",
        "Approach Telemachus",
        !p.song
          ? "Every voice carries now"
          : invitation(p)
            ? "He’s expecting a message"
            : "Use the cover of the song",
        "Telemachus",
        p.sonKnows
          ? "We must look like strangers. Do you need me to speak for you?"
          : invitation(p)
            ? "I was told you have a message for me. Can it wait until we’re alone?"
            : "I don’t know you. What would you have of me?",
        p.sonKnows ? "Ask for his help" : "Ask to meet privately",
        p.song ? "During song" : "In silence",
      );
    if (p.song)
      add(
        "singer",
        "Phemius",
        "Hear the last verse",
        "End the song and watch the tables",
        "Phemius",
        "The bard sings of the long road home. The men stop talking. Wait for the last note?",
        "Stay and listen",
        "Time passes",
      );
    if (!p.alms)
      add(
        "guests",
        "Suitors",
        "Test the suitors",
        "Discover who will share a meal",
        "Odysseus",
        "Athena urges me to ask each man for bread. Who will give a stranger something from my own table?",
        "Go round begging",
        p.song ? "Song ends" : "In silence",
      );
    if (
      (p.route === "side" && !p.uninvited && (p.herald || p.verse)) ||
      (p.support && invitation(p))
    )
      add(
        "passage",
        "Passage",
        "Send a private message",
        "Leave the feast without a confrontation",
        "A servant",
        "I can pass a few words upstairs. Once you leave, there’s no coming back to the tables.",
        "Send word",
        "Leave feast",
      );
    add(
      "chief",
      "Antinous",
      "Face Antinous",
      p.alms ? "He alone refused you" : "Draw the room’s attention",
      "Antinous",
      p.exposed
        ? "Beggars and foreign treasure, both washing up at Phorcys Bay. I wonder if it is one story. Get out before I give you something to remember."
        : "Another beggar at the feast? Get out before I give you something to remember.",
      "Answer him",
      "Confrontation",
    );
  }
  return rows;
}
function conclude(p: Palace, fate: Fate) {
  p.fate = fate;
  p.stage = "end";
  p.log.push(endings07[fate][1]);
}
export function proceed(p: Palace, second?: boolean) {
  if (p.stage === "argos") {
    p.stage = "yard";
    p.log.push("Argos knew me. I turned aside to hide my tears.");
  } else if (p.stage === "insult") p.stage = "reply";
  else if (p.stage === "reply" && second !== undefined) {
    if (guarded(p) && !second && p.herald) {
      p.log.push(
        "Medon calls the suitors back to their cups. The stairs are clear.",
      );
      p.attention = 1;
    }
    conclude(p, guarded(p) ? "danger" : second ? "now" : "dusk");
  }
}
export function decideCourt(
  p: Palace,
  id: CourtOption["id"],
  second = false,
): Line[] | null {
  const o = courtChoices(p).find((o) => o.id === id);
  if (!o || (second && !o.second)) return null;
  let text = "";
  switch (id) {
    case "jug":
      p.wine = "held";
      text = p.herald
        ? "Melanthius is calling for more wine."
        : p.heard
          ? "The servants need this. Medon is by the door."
          : "The jug is heavy. Medon needs it for the household. Melanthius wants it for himself.";
      break;
    case "herald":
      p.herald = true;
      if (p.wine === "held" && !second) {
        p.wine = "gift";
        text =
          "Medon takes the wine and waves you towards the servants’ passage. You have a friend in the kitchen.";
      } else
        text =
          "“Speak to the prince while Phemius sings,” Medon whispers. “I’ll let him know you’re coming.”";
      break;
    case "jars":
      p.confronted = true;
      p.heard = true;
      if (p.wine === "held") {
        p.wine = "decoy";
        p.attention = 0;
        text =
          "Melanthius takes the wine to Eurymachus. He’s forgotten all about you.";
      } else if (p.arrival === "welcome") {
        text = "A neighbour speaks up for you. Melanthius lets you pass.";
      } else {
        p.attention++;
        text =
          "He calls out to the suitors. “The beggar from the spring is here!” Heads turn.";
      }
      break;
    case "door":
    case "side":
      p.route = id;
      p.stage = "hall";
      if (id === "side" && !serving(p)) {
        p.uninvited = true;
        p.attention += 2;
        text =
          "The servants call after you. Antinous turns to watch the passage.";
      } else if (id === "side") {
        p.attention = Math.max(0, p.attention - 1);
        text =
          "You enter among the servants. Phemius is singing. A quiet word might go unheard.";
      } else
        text =
          "Eumaeus brings you bread and meat from Telemachus. “The prince says to go round the tables. A beggar mustn’t be shy.”";
      break;
    case "prince":
      p.prince = true;
      if (!p.song) {
        p.attention++;
        text =
          "A dozen men hear you ask for a private word. The prince turns away.";
      } else if (p.sonKnows || invitation(p)) {
        p.support = true;
        p.meeting = !p.sonKnows;
        p.attention = Math.max(0, p.attention - 1);
        text = p.sonKnows
          ? "“Let my guest eat in peace.” The prince draws their attention away from you."
          : "“Later, at the stair.” Your son will hear you in private.";
      } else {
        p.attention++;
        text = "“I’ve never met this man.” A suitor leans in to listen.";
      }
      break;
    case "singer":
      p.song = false;
      p.verse = true;
      text =
        p.route === "side"
          ? "At the last note, the servants slip away. One beckons from the passage. She can carry a message upstairs."
          : "As the last notes fade, Melanthius takes his place beside Eurymachus. He can see the tables from there.";
      break;
    case "guests":
      p.song = false;
      p.alms = true;
      if (!p.heard) {
        p.heard = true;
        if (p.arrival !== "welcome" && p.route !== "side" && !p.verse)
          p.attention++;
      }
      text =
        "Hands fill your wallet with bread and meat. Only Antinous gives nothing. The room falls silent." +
        (p.exposed
          ? " Eurymachus drinks from a bronze cup no Ithacan smith could hammer so thin. Antinous wears a teal cloak with a gold clasp. A suitor mutters that this beggar came up from the bay."
          : "");
      break;
    case "chief":
      if (!p.alms) p.attention++;
      p.stage = "insult";
      p.song = false;
      p.log.push("Antinous struck me in front of the whole hall.");
      return [];
    case "passage":
      conclude(p, guarded(p) ? "danger" : p.meeting ? "family" : "quiet");
      return [];
  }
  if (guarded(p) && id !== "singer") text += " The suitors are watching you.";
  p.log.push(text);
  return [[id === "door" || id === "side" ? "The feast" : o.label, text]];
}
export function notes07(p: Palace) {
  return [
    ["Your arrival", outcomes[p.arrival][0]],
    [
      "The household",
      p.herald
        ? "Medon has spoken for you."
        : serving(p)
          ? "The servants will let you through."
          : "Medon knows the household’s secrets.",
    ],
    [
      "The suitors",
      guarded(p)
        ? "The suitors are watching you."
        : p.attention
          ? "A few curious glances follow you."
          : "Your disguise is holding.",
    ],
    [
      "Telemachus",
      p.meeting
        ? "He’ll meet you in private."
        : p.sonKnows
          ? "He knows you and must hide it."
          : p.message
            ? "He expects a messenger."
            : "He still sees a stranger.",
    ],
  ];
}
export function account07(p: Palace) {
  return {
    title: "17 · Argos and the feast",
    homer:
      "Argos recognises his master, lowers his ears and wags his tail. He cannot rise. Odysseus hides a tear. Argos dies as Eumaeus enters. At the feast, Antinous strikes the stranger with a stool. Odysseus asks to see Penelope after dark.",
    adaptation:
      "The layout, wine errand, timing of the song and private routes are inventions. In Homer, Medon has already warned Penelope of the plot in Book 4. The game lets you change whom the suitors notice. The farewell to Argos is fixed.",
    journey: p.fate
      ? (p.uninvited
          ? "You slipped through the kitchen in full view. "
          : p.route === "side"
            ? "You joined the kitchen staff. "
            : "You crossed the ash threshold. ") +
        (p.fate === "quiet" || p.fate === "family"
          ? "You slipped away before facing Antinous. "
          : "") +
        endings07[p.fate][1]
      : "",
    alternate:
      p.fate !== "dusk" ||
      p.route !== "door" ||
      !p.alms ||
      !p.companion ||
      p.wine !== "none" ||
      p.prince ||
      p.herald ||
      p.arrival !== "guest" ||
      p.verse ||
      p.confronted,
  };
}

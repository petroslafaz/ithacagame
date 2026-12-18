import type { Palace, Fate, CourtOption } from "./palace.ts";
import type { Episode, Line } from "./story.ts";
export const places = {
  thread: [27.6, -85.6],
  maid: [39.5, -85.5],
  kinsman: [27.9, -79.4],
  queen: [32.1, -85.7],
  basin: [38, -80.7],
} as const;
export type Place19 = keyof typeof places;
export const outcomes19 = {
  delay: [
    "One more night",
    "Penelope grants you one night to convince her. The contest is postponed, giving the suitors another day in the palace.",
  ],
  dawn: [
    "A promise at dawn",
    "Penelope will hold the contest. She trusts the stranger’s story. Eurycleia keeps your name to herself.",
  ],
  pact: [
    "The queen’s confidence",
    "Penelope agrees to help you in secret. She will test your claim herself when the hall is safe.",
  ],
  doubt: [
    "A doubtful guest",
    "Penelope remembers the clasp too well to believe you. She leaves the hearth unconvinced. Eurycleia still guards your secret.",
  ],
  exposed: [
    "A whisper on the stairs",
    "Melantho slips away with your name. By morning the suitors will know who came to the hearth.",
  ],
  divided: [
    "The son left behind",
    "Penelope hears your true name before your son does. She sends you away until you have earned his trust.",
  ],
};
type Ending = keyof typeof outcomes19;
const opening: Record<Fate, string> = {
  dusk: "The suitors have gone. The queen comes down to the fire. A maid lingers by the door.",
  now: "They saw you follow Eumaeus. Melantho is listening for a name to carry back to the feast.",
  danger:
    "Hours pass before Penelope sends for you again. Melantho has been told to report every word.",
  quiet:
    "A servant has found you a quiet corner. Melantho is busy clearing the last cups.",
  family:
    "Your son is waiting by the stair. This may be your last chance to speak to him alone.",
};
export function audienceState(p: Palace) {
  if (!p.fate) throw Error("Finish the feast before the interview");
  return {
    from: p.fate,
    stage: "prepare" as "prepare" | "test" | "bath" | "dream" | "end",
    left: p.fate === "danger" || p.fate === "now" ? 1 : 2,
    clue: false,
    maidGone: p.fate === "quiet",
    son: p.sonKnows,
    visitedSon: false,
    claim: false,
    proof: false,
    nurse: false,
    told: false,
    leak: false,
    ending: null as Ending | null,
    log: [opening[p.fate]],
  };
}
export type Audience = ReturnType<typeof audienceState>;
export const watched19 = (a: Audience) =>
  !a.maidGone && (a.from === "now" || a.from === "danger");
export const phase19 = (a: Audience) =>
  a.ending
    ? outcomes19[a.ending][0]
    : a.stage === "prepare"
      ? a.left
        ? "Nightfall · " + a.left + " left"
        : "Meet Penelope"
      : a.stage === "test"
        ? "A test of memory"
        : a.stage === "bath"
          ? "Visit Eurycleia"
          : "Return to Penelope";
export const warning19 = (a: Audience) =>
  a.left
    ? (a.maidGone
        ? "You have privacy now."
        : a.visitedSon
          ? "Your son has left the stair."
          : opening[a.from]) +
      " Walking is free. Speaking to the queen ends your preparations."
    : "The time for preparations has passed. The queen is waiting.";
export type NightOption = Omit<CourtOption, "id" | "court"> & {
  id: Exclude<Place19, "basin">;
  night: true;
};
export function choices19(a: Audience) {
  const rows: NightOption[] = [];
  if (a.stage !== "prepare") return rows;
  function add(
    id: NightOption["id"],
    label: string,
    name: string,
    hint: string,
    speaker: string,
    prompt: string,
    yes: string,
    no?: string,
  ) {
    rows.push({
      night: true,
      id,
      label,
      name,
      hint,
      speaker,
      prompt,
      yes,
      no: no || "Keep exploring",
      second: !!no,
      cost: id === "queen" ? "Begin interview" : "1 action",
    });
  }
  if (a.left) {
    if (!a.clue)
      add(
        "thread",
        "Weaving",
        "Inspect the weaving",
        "Remember a gift from Penelope",
        "Odysseus",
        "A fold of purple wool. My wife wove a cloak like this before I sailed. What held it at my shoulder?",
        "Follow the thread",
      );
    if (!a.maidGone)
      add(
        "maid",
        "Melantho",
        "Confront the maid",
        watched19(a)
          ? "She reports to the suitors"
          : "Secure a private audience",
        "Melantho",
        "Still here, beggar? I could tell Eurymachus how you creep about the house at night.",
        "Call the queen’s attention",
      );
    if (a.from === "family" && !a.visitedSon)
      add(
        "kinsman",
        "Your son",
        "Keep your promise",
        "Meet Telemachus by the stair",
        "Telemachus",
        "No one can hear us now. What did you come all this way to tell me?",
        "I’m your father",
        "Keep my disguise",
      );
  }
  add(
    "queen",
    "Penelope",
    "Sit with Penelope",
    a.left ? "Leave preparations behind" : "Tell her where you came from",
    "Penelope",
    "Stranger, I kept these men waiting for three years. Each night I undid the shroud I wove by day. Now tell me, who are you?",
    "Aethon of Crete",
    "I am Odysseus",
  );
  return rows;
}
export function scene19(a: Audience): Episode {
  const base = { title: phase19(a), book: 19 };
  if (a.stage === "test")
    return {
      ...base,
      target: "queen",
      automatic: true,
      lines: [
        [
          "Odysseus",
          a.claim
            ? "Twenty years, Penelope. I have come home."
            : "I gave your husband shelter in Crete. The wind held his ships there for twelve days.",
        ],
        [
          "Penelope",
          a.claim
            ? "Others have lied to me. Tell me what I fastened to my husband’s cloak."
            : "Then tell me what he wore. What was worked in gold on the clasp of his cloak?",
        ],
      ],
      choices: ["An eagle and geese", "A hound and fawn"],
    };
  if (a.stage === "bath")
    return {
      ...base,
      target: "basin",
      delay: 0.85,
      lines: [
        [
          "Eurycleia",
          "Give me your foot, stranger. I nursed the king when he was a baby. You have his hands. His voice, too.",
        ],
        [
          "The bronze basin",
          "Her fingers find the old scar above your knee. Your foot drops. Bronze rings against stone and water spills.",
        ],
        ["Eurycleia", "The boar on Parnassus… My child! It is you!"],
        [
          "The hearth",
          a.claim
            ? "Penelope turns at the sound. Eurycleia looks to you for permission to speak."
            : "Athena draws Penelope’s gaze to the fire. The nurse is about to call out.",
        ],
      ],
      choices: ["Ask for silence", "Let her tell Penelope"],
    };
  if (a.stage === "dream")
    return {
      ...base,
      target: "queen",
      lines: [
        [
          "Penelope",
          a.told
            ? "The nurse swears she knows that scar. Sit with me once more."
            : a.claim
              ? "I will weigh your claim in my own time. First, hear my dream."
              : "Listen, stranger. I dreamed an eagle swept down upon my twenty geese.",
        ],
        [
          "Penelope",
          a.told || a.claim
            ? "An eagle took my twenty geese. It spoke with my husband’s voice."
            : "I grieved for them. Then the eagle spoke. He was my husband, he said. The geese were my suitors.",
        ],
        [
          "Penelope",
          "True dreams pass through horn, false ones through ivory. Tomorrow I shall hold the contest. Must I give up this house?",
        ],
      ],
      choices: [
        "Trust the dream",
        a.told || a.claim ? "Ask her to wait" : "Reveal my name",
      ],
    };
  return { ...base, target: "queen", lines: [] };
}
export function decide19(
  a: Audience,
  id: NightOption["id"],
  second: boolean,
): Line[] | null {
  const o = choices19(a).find((row) => row.id === id);
  if (!o || (second && !o.second)) return null;
  if (id === "queen") {
    a.claim = second;
    a.stage = "test";
    if (second) {
      a.leak = !a.maidGone;
      a.log.push("I spoke my name to Penelope.");
    } else a.log.push("I told Penelope I was Aethon of Crete.");
    return [];
  }
  a.left--;
  let text = "";
  if (id === "thread") {
    a.clue = true;
    text =
      "A gold clasp with two catches. A hound held a spotted fawn between its paws. Penelope pinned it there herself.";
  } else if (id === "maid") {
    a.maidGone = true;
    text =
      "“That man is my guest,” Penelope says. “Go, Melantho.” The maid slips out through the curtain.";
  } else {
    a.visitedSon = true;
    a.son = !second;
    text = second
      ? "Your son walks away, still a stranger to you."
      : "You tell him of Athena’s disguise and the farm. His arms close about you. “Father. This time I’ll stay close.”";
  }
  a.log.push(text);
  return [
    [
      id === "thread"
        ? "A memory"
        : id === "maid"
          ? "The doorway"
          : "The stair",
      text,
    ],
  ];
}
export function advance19(a: Audience, second: boolean): Line[] {
  let text = "";
  if (a.stage === "test") {
    a.proof = second;
    a.stage = "bath";
    text = second
      ? "A hound holding a spotted fawn. I pinned it to his purple cloak myself. Nurse, bring warm water for our guest."
      : "No. There was a hound on that clasp. Have the years dulled your memory? Nurse, wash our guest’s feet.";
    a.log.push(
      second
        ? "Penelope recognised the gold clasp."
        : "I described the wrong clasp.",
    );
    return [["Penelope", text]];
  }
  if (a.stage === "bath") {
    a.nurse = true;
    a.told = second;
    a.stage = "dream";
    if (second && !a.maidGone) a.leak = true;
    text = second
      ? "“My queen, I know the scar he brought home from Parnassus. Your husband has returned.”"
      : "“I can be as silent as stone,” she whispers. “Trust me.”";
    a.log.push(
      second
        ? "Eurycleia told the queen about the scar."
        : "The nurse knows me and has sworn silence.",
    );
    if (a.leak) text += " Footsteps fade on the stairs.";
    return [["Eurycleia", text]];
  }
  if (a.stage === "dream") {
    const known = a.claim || a.told;
    if (!known && second) {
      a.claim = true;
      a.log.push("I spoke my name after the dream.");
      a.leak = watched19(a);
    }
    const open = a.claim || a.told;
    a.ending = a.leak
      ? "exposed"
      : open && !a.son
        ? "divided"
        : !a.proof && !a.told
          ? "doubt"
          : known && second
            ? "delay"
            : open
              ? "pact"
              : "dawn";
    a.stage = "end";
    a.log.push(
      second
        ? known
          ? "I asked her to wait."
          : "I asked her to believe me."
        : "I urged her to trust the dream.",
    );
    a.log.push(outcomes19[a.ending][1]);
  }
  return [];
}
export function notes19(a: Audience) {
  return [
    [
      "The stair",
      a.leak
        ? "A listener has heard your name."
        : a.maidGone
          ? "No one is listening."
          : watched19(a)
            ? "Melantho is watching the hearth."
            : "Melantho lingers near the queen.",
    ],
    ["Telemachus", a.son ? "Your son knows you." : "He still sees a stranger."],
    [
      "Penelope",
      a.claim || a.told
        ? "She’s heard your claim."
        : a.proof
          ? "She believes you met her husband."
          : "She awaits proof.",
    ],
    [
      "Eurycleia",
      a.nurse
        ? a.told
          ? "She has spoken to Penelope."
          : "She guards your secret."
        : "She nursed you as a child.",
    ],
    ...(a.clue
      ? [["The clasp", "A hound and a spotted fawn, worked in gold."]]
      : []),
  ];
}
export function account19(a: Audience) {
  return {
    title: "19 · The scar",
    homer:
      "After the feast, Odysseus tells Penelope a Cretan tale and describes his gold clasp. Eurycleia recognises the scar. Athena distracts Penelope. The nurse keeps silent. Penelope tells her dream and announces the contest.",
    adaptation:
      "We skip the events of Book 18. The weaving clue, errands and eavesdropping are inventions. Odysseus asks gently for silence here. In the poem he restrains and threatens the nurse. Penelope’s recognition comes in Book 23.",
    journey: a.ending ? outcomes19[a.ending][1] : "",
    alternate: a.ending !== "dawn" || a.from !== "dusk" || a.visitedSon,
  };
}

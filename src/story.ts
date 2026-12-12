export type Line = [speaker: string, words: string];
export type Target =
  | "shepherd"
  | "goddess"
  | "gifts"
  | "stairs"
  | "farmer"
  | "pen"
  | "house"
  | "sea"
  | "son"
  | "visitor";
type Episode = {
  title: string;
  target: Target;
  book: number;
  lines: Line[];
  choices?: [string, string];
  automatic?: boolean;
  delay?: number;
};
export type Chapter = { stage: Stage; called: boolean; revealed: boolean };
export function freshChapter(): Chapter {
  return { stage: "shore", called: false, revealed: false };
}
const od = "Odysseus",
  eu = "Eumaeus",
  te = "Telemachus",
  at = "Athena";
export function scenes(c: Chapter) {
  return {
    shore: {
      book: 13,
      title: "Ask the shepherd",
      target: "shepherd",
      lines: [
        [
          od,
          "The Phaeacians left me sleeping on this shore. Friend, what land is this?",
        ],
        [
          "Shepherd",
          "You must come from very far away. Even in Troy they know the name of Ithaca.",
        ],
        [od, "Ithaca! I heard of it in Crete, before I fled …"],
      ],
    },
    smile: {
      book: 13,
      title: "The mist lifts",
      target: "goddess",
      automatic: true,
      lines: [
        [at, "A Cretan now? Even at home you can’t resist a good lie."],
        [od, "Athena! Is it truly home?"],
        [
          at,
          "Look again. The olive tree, the bay of Phorcys, the cave of the Nymphs. Let’s hide your gifts there.",
        ],
      ],
    },
    gifts: {
      book: 13,
      title: "Hide the gifts",
      target: "gifts",
      lines: [
        [od, "Every piece of gold, every cloak. The Phaeacians left it all."],
        [
          at,
          "Help me roll the stone across the entrance. No one will find them.",
        ],
      ],
    },
    disguise: {
      book: 13,
      title: "Return to Athena",
      target: "goddess",
      lines: [
        [
          at,
          "Suitors feast in your halls. Penelope puts them off, but they’re eating through your wealth.",
        ],
        [
          at,
          "Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son.",
        ],
        [od, "Then give me a face that no one knows."],
      ],
    },
    beggar: {
      book: 13,
      title: "A stranger",
      target: "goddess",
      automatic: true,
      delay: 0.65,
      lines: [
        [
          od,
          "My hands … an old man’s hands. Even my own son would pass me by.",
        ],
      ],
    },
    dogs: {
      book: 14,
      title: "Climb to the farm",
      target: "stairs",
      delay: 0.85,
      lines: [
        [
          "The farm",
          "Four dogs rush out barking. The swineherd looks up from his work.",
        ],
      ],
      choices: ["Crouch & drop staff", "Call for help"],
    },
    rescue: {
      book: 14,
      title: "At the gate",
      target: "farmer",
      automatic: true,
      delay: 0.95,
      lines: [
        [eu, "Back! Away with you!"],
        [
          eu,
          c.called
            ? "I heard you shout just in time. Give them a wide berth."
            : "Quick thinking, old man. They nearly tore you to pieces.",
        ],
        [eu, "Come share my bread. Zeus watches over strangers."],
      ],
    },
    supper: {
      book: 14,
      title: "Join Eumaeus",
      target: "farmer",
      lines: [
        [od, "Whose pigs are these?"],
        [
          eu,
          "Odysseus’s. I send the best to feed his wife’s suitors. They give nothing back.",
        ],
        [
          eu,
          "His son went to Pylos to ask after him. Now they mean to kill the boy on his way home.",
        ],
        [eu, "And you, stranger? Who are you?"],
      ],
      choices: ["Tell a Cretan tale", "Reveal my name"],
    },
    tale: {
      book: 14,
      title: "A traveller’s tale",
      target: "farmer",
      automatic: true,
      lines: [
        [
          od,
          "I was born in Crete. On my travels I heard your king was alive. He’ll be home this very year.",
        ],
        [
          eu,
          "Plenty have sold that story for a shirt. Eat. You don’t owe me a tale.",
        ],
      ],
    },
    claim: {
      book: 14,
      title: "A dangerous claim",
      target: "farmer",
      automatic: true,
      lines: [
        [od, "Look at me, old friend. I am Odysseus."],
        [
          eu,
          "Don’t use a dead man’s name for a meal. If you know this farm, go count what’s left in the pen.",
        ],
        [eu, "And keep your distance from the boy if he comes."],
      ],
    },
    count: {
      book: 14,
      title: "Check the pig pen",
      target: "pen",
      lines: [
        [
          od,
          "Three in this pen. He tends them for a master he thinks will never come home.",
        ],
      ],
    },
    mend: {
      book: 14,
      title: "Make peace with Eumaeus",
      target: "farmer",
      lines: [
        [od, "Three pigs. Forgive me for troubling you."],
        [eu, "You can sleep by my fire. But I’ll warn the prince about you."],
      ],
    },
    cloak: {
      book: 14,
      title: "Seek shelter at the hut",
      target: "house",
      lines: [
        [
          od,
          "One cold night outside Troy I had no cloak. Odysseus sent a man off on an errand so I could use the cloak he left behind.",
        ],
        [eu, "A clever way to ask. Here, take my spare cloak for the night."],
      ],
    },
    voyage: {
      book: 15,
      title: "The crossing",
      target: "sea",
      automatic: true,
      delay: 2.45,
      lines: [
        [
          "At sea",
          "In Sparta, Athena warned Telemachus of the suitors’ ambush. His ship slips past them in the night.",
        ],
        [
          te,
          "Put me ashore here at first light. Take the ship on to town. I’ll go to the swineherd.",
        ],
      ],
    },
    welcome: {
      book: 16,
      title: "Footsteps at dawn",
      target: "son",
      automatic: true,
      delay: 1.7,
      lines: [
        [
          od,
          "Listen. Footsteps, yet not a bark. Look at their tails! A friend is coming.",
        ],
        [eu, "Telemachus! My sweet boy, you’re alive. Let me look at you."],
      ],
    },
    message: {
      book: 16,
      title: "Join Telemachus",
      target: "son",
      lines: [
        [te, "Stay seated, stranger. We’ll find room."],
        [
          eu,
          c.revealed
            ? "Be careful, my boy. This man claims to be your father."
            : "A wanderer from Crete. I leave him in your care.",
        ],
        [te, "Go quickly, Eumaeus. Tell my mother I’m safe. Tell her alone."],
      ],
    },
    visit: {
      book: 16,
      title: "Follow the dogs’ gaze",
      target: "visitor",
      lines: [
        [
          at,
          "Your son can’t see me. But the dogs can. See how they shrink away?",
        ],
        [
          at,
          "It’s time, Odysseus. Let him see his father. Together you must decide how to go home.",
        ],
      ],
    },
    reveal: {
      book: 16,
      title: "Return to your son",
      target: "son",
      lines: [
        [
          te,
          c.revealed
            ? "Eumaeus warned me about you. An old man one moment, a god the next!"
            : "Your clothes, your face … you must be a god!",
        ],
        [od, "No god. I’m your father, the man you grieve for."],
        [
          te,
          "No mortal could change like this. Some spirit is playing with me.",
        ],
        [
          od,
          "Athena made me old and made me young again. After twenty years, my son, I’m home.",
        ],
      ],
    },
    embrace: {
      book: 16,
      title: "Father and son",
      target: "son",
      automatic: true,
      delay: 0.9,
      lines: [
        [
          "The farm",
          "They hold each other and weep. For a long time neither can speak.",
        ],
        [
          te,
          "There are more than a hundred of them. How can the two of us stand against so many?",
        ],
        [
          od,
          "Athena and Zeus stand with us. Go on to the palace tomorrow. I’ll come later, as a beggar.",
        ],
        [
          te,
          c.revealed
            ? "I’ll have to quiet the swineherd’s fears. No one else must hear your name."
            : "Even Mother must wait. We’ll keep this between us.",
        ],
      ],
    },
    return: {
      book: 16,
      title: "The disguise returns",
      target: "farmer",
      automatic: true,
      delay: 1.95,
      lines: [
        ["Dusk", "Athena makes you old again before Eumaeus returns."],
        [
          eu,
          "The queen knows you’re safe. I saw another ship coming in. The suitors are back.",
        ],
        [
          te,
          c.revealed
            ? "Let the stranger come to town. I’ll answer for him."
            : "Tomorrow, bring our guest to town. I’ll go ahead.",
        ],
      ],
    },
    end: {
      book: 17,
      title: "Journey complete · Journal",
      target: "house",
      lines: [],
    },
  } satisfies Record<string, Episode>;
}
export type Stage = keyof ReturnType<typeof scenes>;
export const episode = (c: Chapter): Episode => scenes(c)[c.stage];
const next: Record<Exclude<Stage, "dogs" | "supper" | "end">, Stage> = {
  shore: "smile",
  smile: "gifts",
  gifts: "disguise",
  disguise: "beggar",
  beggar: "dogs",
  rescue: "supper",
  tale: "cloak",
  claim: "count",
  count: "mend",
  mend: "cloak",
  cloak: "voyage",
  voyage: "welcome",
  welcome: "message",
  message: "visit",
  visit: "reveal",
  reveal: "embrace",
  embrace: "return",
  return: "end",
};
export function advance(c: Chapter, second?: boolean) {
  if (c.stage === "dogs" || c.stage === "supper") {
    if (second === undefined) return;
    if (c.stage === "dogs") {
      c.called = second;
      c.stage = "rescue";
    } else {
      c.revealed = second;
      c.stage = second ? "claim" : "tale";
    }
  } else if (c.stage !== "end") c.stage = next[c.stage];
}
export function account(c: Chapter) {
  const books = [
    [
      "13 · The mist lifts",
      "Athena appears as a young shepherd. Odysseus invents a Cretan past. They hide his gifts in the cave of the Nymphs before she disguises him.",
      "The game compresses the coastline. Athena’s owl is a visual clue. All dialogue is newly written.",
      "You hid the gifts and took the disguise, as in Homer.",
    ],
    [
      "14 · The swineherd",
      "Odysseus sits down and drops his stick. Eumaeus drives off four dogs, feeds him and hears a long Cretan tale. He lends him a cloak.",
      "A few lines stand in for a long evening of stories. These are farm dogs. Argos appears at the palace in Book 17.",
      (c.called
        ? "You called for help instead of crouching. "
        : "You dropped the staff. ") +
        (c.revealed
          ? "You broke cover early. The pig count and Eumaeus’s warning are invented consequences."
          : "You kept your name secret, as in the poem."),
    ],
    [
      "15 · The crossing",
      "Athena warns Telemachus in Sparta. He avoids the ambush, lands away from town and sends his ship ahead.",
      "We reuse Phorcys Bay to show a landing elsewhere on Ithaca. The game skips his companions’ stories and the prophet Theoclymenus.",
      "Your son came home under Athena’s guidance. He needed no signal from shore.",
    ],
    [
      "16 · Father and son",
      "The dogs welcome Telemachus. He sends Eumaeus to Penelope. Only Odysseus and the dogs see Athena. Father and son reunite and plan in secret.",
      "The farmyard stands in for the hut and its surroundings. The conversation and the suitors’ return are condensed.",
      c.revealed
        ? "Your son vouched for you. In Homer, Eumaeus learns the truth only in Book 21, alongside Philoetius."
        : "You confided in your son alone. Eumaeus still sees a stranger.",
    ],
  ];
  return books
    .slice(0, episode(c).book - 13)
    .map(([title, homer, adaptation, journey], i) => ({
      title,
      homer,
      adaptation,
      journey,
      alternate:
        (i === 1 && (c.called || c.revealed)) || (i === 3 && c.revealed),
    }));
}

import { thought } from "./story.ts";
import type { Audience, NightOption } from "./audience.ts";
import type { Episode, Line } from "./story.ts";

export const stops20 = {
  mill: [27.8, -106.8],
  heifer: [35.8, -106.5],
  drover: [37.7, -107.5],
  heir: [41, -108.7],
  olives: [28.4, -113.35],
  arcade: [38.4, -113.35],
  fold: [32.3, -116.5],
  listeners: [40.3, -114.6],
  banquet: [38.3, -118.3],
  seer: [28.2, -118.6],
} as const;
export type Place20 = keyof typeof stops20;
export type MorningOption = Omit<NightOption, "id" | "night"> & {
  morning: true;
  id: Exclude<Place20, "fold" | "seer">;
};
export const results20 = {
  omen: [
    "A place at the table",
    "Telemachus keeps your seat beside him. Philoetius will stand by the king, though he has yet to recognise you. The suitors still see a beggar.",
  ],
  oath: [
    "An oath in secret",
    "Philoetius knows his king and promises his help. Your son has the household’s support before the contest.",
  ],
  watched: [
    "The hall on watch",
    "The suitors have heard enough to question your disguise. They surround your place at the feast. You lose your chance to speak freely.",
  ],
  stranger: [
    "A stranger to your son",
    "Your son protects a guest out of duty. He still has no reason to follow your lead when the contest begins.",
  ],
  outside: [
    "Beyond the portico",
    "You leave with Theoclymenus. He will carry word to the townspeople, but your place in the hall goes to another guest.",
  ],
  alone: [
    "An empty bench",
    "The suitors turn back to their wine. Your son knows you, but the herdsmen have made no promises. You face the contest with only family beside you.",
  ],
  witness: [
    "A witness in town",
    "Theoclymenus goes ahead to speak for you in town. Philoetius keeps your place at the feast while you see the seer out.",
  ],
};
const introductions = {
  dawn: "Penelope has called the contest. The miller is still at work and the feast is almost ready.",
  delay:
    "Penelope has bought one more day. The extra time gives you a fourth errand.",
  pact: "Penelope has sent barley for the cattle. You can lead the heifer straight away.",
  doubt:
    "Penelope doubts your tale. Your son needs the miller or cowherd to vouch for you.",
  exposed:
    "Melantho has spread your name. Your son needs someone who can give you a cover story.",
  divided:
    "Penelope has sent you to make things right with your son. Find out what the suitors are planning.",
};
export function morningState(a: Audience) {
  if (!a.ending) throw Error("Finish the interview first");
  return {
    from: a.ending,
    stage: "yard" as "yard" | "lead" | "fold" | "feast" | "vision" | "end",
    son: a.son,
    left: a.ending === "delay" ? 4 : 3,
    used: 0,
    grain: a.ending === "pact",
    milled: false,
    prayer: false,
    route: null as "blue" | "red" | null,
    helped: false,
    loyal: false,
    recognised: false,
    met: false,
    plot: false,
    spoke: false,
    cover: false,
    exposed: a.ending === "exposed",
    protested: false,
    ending: null as keyof typeof results20 | null,
    log: [introductions[a.ending]],
  };
}
export type Morning = ReturnType<typeof morningState>;
export const planning20 = (m: Morning) =>
  m.stage === "yard" || m.stage === "lead";
export const phase20 = (m: Morning) =>
  m.ending
    ? results20[m.ending][0]
    : m.stage === "lead"
      ? "Choose a lane"
      : m.stage === "fold"
        ? "Lead her to the gate"
        : m.stage === "vision"
          ? "Find the seer"
          : m.stage === "feast"
            ? "The feast"
            : m.left
              ? "Dawn · " + m.left + " left"
              : "Time for the feast";
export const warning20 = (m: Morning) =>
  m.stage === "lead"
    ? "Walk through the blue or red lane with the heifer. The first crossing decides who sees you."
    : !m.left
      ? "The servants are calling everyone to the feast."
      : (!m.used
          ? introductions[m.from]
          : m.exposed
            ? "Your name is circulating. Can your son quiet the rumour?"
            : m.plot
              ? "You heard the plot against your son."
              : m.grain
                ? "You have barley for the heifer."
                : "The feast is approaching.") + " Walking is free.";
export function choices20(m: Morning) {
  const rows: MorningOption[] = [];
  function add(
    id: MorningOption["id"],
    label: string,
    name: string,
    hint: string,
    speaker: string,
    prompt: string,
    yes: string,
    no?: string,
    cost = "1 action",
  ) {
    rows.push({
      id,
      label,
      name,
      hint,
      speaker,
      prompt,
      yes,
      no: no || "Keep exploring",
      second: !!no,
      cost,
      morning: true,
    });
  }
  if (m.stage === "lead") {
    add(
      "olives",
      "Blue lane",
      "Under the olives",
      "Reach the gate unseen",
      "",
      "",
      "",
      undefined,
      "Walk",
    );
    add(
      "arcade",
      "Red lane",
      "Past the arcade",
      "Hear the plot, but be seen",
      "",
      "",
      "",
      undefined,
      "Walk",
    );
    return rows;
  }
  if (m.stage !== "yard") return rows;
  if (m.left) {
    if (!m.milled && !m.prayer)
      add(
        "mill",
        "Mill",
        "Visit the last miller",
        "Earn barley or listen for a sign",
        "The miller",
        "Eleven women have put down their stones. I’m the last. Will you take a turn before the suitors come?",
        "Grind the barley",
        "Listen for a sign",
      );
    if (!m.met) {
      add(
        "drover",
        "Philoetius",
        "Test the cowherd",
        "Learn whom he serves",
        "Philoetius",
        "My master put me in charge of his cattle when I was a boy. Now I bring his best stock for these men. Should I stay?",
        "Swear the king will return",
        "Tell him your name",
      );
      if (!m.prayer || m.grain)
        add(
          "heifer",
          "Heifer",
          "Lead the heifer",
          m.grain ? "Choose a lane to the gate" : "Find barley at the mill",
          "Philoetius",
          m.grain
            ? "She’ll follow the barley. Blue tiles pass under the olives. Red tiles run past men who know every face."
            : "She won’t budge. The woman by the millstone may spare us a handful of barley.",
          m.grain ? "Take the lead" : "Look for barley",
          undefined,
          m.grain ? "1 action" : "Free",
        );
    }
    if (!m.plot && m.used < 2)
      add(
        "listeners",
        "Listen",
        "Listen at the arcade",
        "Only before the second errand",
        "Amphinomus",
        "Keep your voices down. The prince is back from the assembly. The others want him dead before he comes of age.",
        "Stay in the shadows",
      );
    if (!m.spoke)
      add(
        "heir",
        "Your son",
        "Speak to Telemachus",
        !m.son
          ? m.plot
            ? "Warn him and confide in him"
            : "He needs a reason to trust you"
          : m.exposed || m.from === "doubt"
            ? "Bring a witness from the yard"
            : "Coordinate before the feast",
        "Telemachus",
        !m.son
          ? m.plot
            ? "You heard them planning my death? Who would take such a risk for me?"
            : "I’ve heard enough stories. Tell me something I can believe."
          : m.exposed
            ? "They say the king has returned. Give me a reason for a stranger to be here."
            : "I can give you a place at the table. Shall I speak for you if they insult you?",
        !m.son
          ? m.plot
            ? "I’m your father"
            : "Ask for his trust"
          : m.exposed
            ? "Give him your story"
            : "Ask for his help",
      );
  }
  add(
    "banquet",
    "Feast",
    "Take your seat",
    m.left ? "Give up the remaining errands" : "Join the household",
    "Telemachus",
    "Sit here on the stone pavement. A guest in my father’s house has the right to eat in peace.",
    "Join the feast",
    undefined,
    "End morning",
  );
  return rows;
}
function spend(m: Morning) {
  m.used++;
  m.left--;
}
export function crossLane(m: Morning, x: number, z: number) {
  if (
    m.stage !== "lead" ||
    z > -112.12 ||
    Math.min(Math.abs(x - 28.4), Math.abs(x - 38.4)) >= 1.69
  )
    return false;
  m.route = x < 33.4 ? "blue" : "red";
  m.stage = "fold";
  if (m.route === "red") {
    m.plot = true;
    m.log.push(
      "By the red tiles I heard them plotting against Telemachus. Melanthius saw us pass.",
    );
  } else m.log.push("We passed unseen through the olive trees.");
  return true;
}
export function decide20(
  m: Morning,
  id: MorningOption["id"],
  second = false,
): Line[] | null {
  const o = choices20(m).find((row) => row.id === id);
  if (!o || (second && !o.second) || id === "olives" || id === "arcade")
    return null;
  if (id === "banquet") {
    m.stage = "feast";
    return [];
  }
  if (id === "heifer" && !m.grain)
    return [thought("The mill is on the left, by the wheat sacks.")];
  spend(m);
  let text = "";
  switch (id) {
    case "mill":
      if (second) {
        m.prayer = true;
        m.log.push(
          "Zeus thundered. The miller prayed for an end to the feasts. I can invoke the omen at the table.",
        );
        return [
          [
            "The miller",
            "Thunder in a cloudless sky! Father Zeus, let this be the last time I grind wheat for the suitors.",
          ],
          thought(
            "A sign from Zeus and a voice to confirm it. I can remind the suitors of this omen.",
          ),
        ];
      }
      m.milled = m.grain = true;
      text =
        "Thunder from a clear sky! Zeus, let this be the last meal I grind for those men.";
      m.log.push("I heard the miller’s prayer. She will vouch for me.");
      return [
        ["The miller", text],
        [
          "The miller",
          "Here, take some barley. That heifer will follow you anywhere. If they ask, you work with me.",
        ],
      ];
    case "heifer":
      m.stage = "lead";
      m.grain = false;
      text =
        "She’s following you. Walk through a lane or tap Options to choose one.";
      break;
    case "drover":
      m.met = true;
      m.recognised = second;
      m.loyal = true;
      if (second) {
        m.exposed = true;
        text = "The cowherd bows. Too late, you see Melanthius watching him.";
      } else
        text =
          "“If only Zeus would bring him back! You’d see what these hands could do for him.” Philoetius will stand by the king.";
      break;
    case "listeners":
      m.plot = true;
      text =
        "They mean to take your son’s life. Amphinomus keeps looking up at the sky.";
      break;
    case "heir":
      m.spoke = true;
      if (!m.son && !m.plot) {
        text =
          "“I can offer you bread, stranger. No more.” Without news of the plot he won’t hear your claim.";
        break;
      }
      if (m.from === "doubt" && !m.milled && !m.helped) {
        text =
          "“My mother doubts you. Before I speak for you, I need someone from the household to vouch for you.”";
        break;
      }
      if (!m.son) {
        m.son = true;
        text =
          "You warn him and tell him about Athena. “Father,” he whispers. “Leave the talking to me.”";
      } else text = "“Whatever they say, let me answer for you.”";
      m.cover = true;
      if (m.exposed && (m.milled || m.helped)) {
        m.exposed = false;
        text +=
          " Your work in the yard gives him a story the servants can confirm.";
      } else if (m.exposed)
        text += " No one can account for you. The rumour persists.";
      break;
  }
  m.log.push(text);
  return [["The morning", text]];
}
export function scene20(m: Morning): Episode {
  const base = { book: 20, title: phase20(m) };
  if (m.stage === "fold")
    return {
      ...base,
      target: "fold",
      lines: [
        [
          "Philoetius",
          m.route === "red"
            ? "I heard their plot too. Melanthius has eyes on us. Choose your words carefully."
            : "No one followed us under the olives. Tell me, stranger, is my master still alive?",
        ],
        [
          "Philoetius",
          "I’ve thought of leaving. Every day I watch these men eat through his herds.",
        ],
      ],
      choices: ["Promise his return", "Show him the scar"],
    };
  if (m.stage === "feast")
    return {
      ...base,
      automatic: true,
      target: "banquet",
      delay: 1.86,
      lines: [
        [
          "The portico",
          "An eagle passes on the left, a dove in its talons. The suitors fall silent.",
        ],
        [
          "Amphinomus",
          "The gods are against our plot. Leave Telemachus alone. Come and eat.",
        ],
        ["Ctesippus", "A guest deserves a gift. Here, beggar!"],
        [
          "The portico",
          "A heifer’s hoof flies past your head. You turn aside. It strikes the wall.",
        ],
        [
          "Telemachus",
          m.cover
            ? "We agreed. Let me answer him."
            : "That’s my guest, Ctesippus!",
        ],
      ],
      choices: [
        "Keep your silence",
        m.prayer ? "Invoke the omen" : "Demand an apology",
      ],
    };
  if (m.stage === "vision")
    return {
      ...base,
      target: "seer",
      delay: 0.8,
      lines: [
        [
          "Theoclymenus",
          "Why are they laughing? There are tears on their faces. The sun has gone out. The court is full of shadows.",
        ],
        ["Eurymachus", "Show the prophet to the door. He needs more light!"],
        [
          "Theoclymenus",
          m.loyal
            ? "I can find my own way out. Your friend the cowherd can keep your place if you walk with me."
            : "I’m going into town. Come with me, if you can afford to give up your seat.",
        ],
      ],
      choices: ["Stay in the hall", "Walk out with him"],
    };
  return { ...base, target: "banquet", lines: [] };
}
export function advance20(m: Morning, second: boolean): Line[] {
  if (m.stage === "fold") {
    m.helped = m.met = m.loyal = true;
    m.recognised = second;
    m.stage = "yard";
    if (second && m.route === "red") m.exposed = true;
    const text = second
      ? m.route === "red"
        ? "The cowherd recognises the scar. So does the listener behind him."
        : "He grips your hand. “My king. I’ll keep your secret.”"
      : "“If my master returns, he’ll find me ready.” The cowherd offers you his hand.";
    m.log.push(text);
    return [["Philoetius", text]];
  }
  if (m.stage === "feast") {
    m.protested = second;
    m.stage = "vision";
    if (second && m.prayer) {
      const response =
        "You repeat the miller’s prayer. Even Ctesippus looks up at the cloudless sky. Then the laughter begins.";
      m.log.push(response);
      return [["The portico", response]];
    }
    if (second && !m.cover) m.exposed = true;
    const text = second
      ? m.cover
        ? "Your son backs you. Ctesippus looks away."
        : "“Who does this beggar think he is?” The whole table studies your face."
      : "Telemachus rebukes Ctesippus. The suitors break into strange, helpless laughter.";
    m.log.push(text);
    return [["The portico", text]];
  }
  if (m.stage === "vision") {
    m.ending = second
      ? m.loyal && !m.exposed
        ? "witness"
        : "outside"
      : m.exposed
        ? "watched"
        : !m.son
          ? "stranger"
          : !m.loyal
            ? "alone"
            : m.recognised
              ? "oath"
              : "omen";
    m.stage = "end";
    m.log.push(results20[m.ending][1]);
  }
  return [];
}
export function notes20(m: Morning) {
  return [
    [
      "Telemachus",
      m.son
        ? m.cover
          ? "He has promised to speak for you."
          : "He knows who you are."
        : "He knows you only as a guest.",
    ],
    [
      "Philoetius",
      m.recognised
        ? "He knows his king."
        : m.loyal
          ? "He is loyal to his absent master."
          : "He is weighing whether to leave.",
    ],
    [
      "The household",
      m.exposed
        ? "The suitors are watching you."
        : m.milled
          ? "The miller will vouch for you."
          : "Your disguise is holding.",
    ],
    [
      "The yard",
      m.stage === "lead"
        ? "Follow the blue tiles for privacy or the red for news."
        : m.plot
          ? "You discovered a plot against your son."
          : m.grain
            ? "You have barley."
            : m.prayer
              ? "You heard the miller’s prayer."
              : m.met
                ? "The herdsman has gone ahead."
                : "The heifer likes barley.",
    ],
  ];
}
export function account20(m: Morning) {
  return {
    title: "20 · Signs at dawn",
    homer:
      "Zeus thunders and the last miller prays. Philoetius brings a heifer and pledges support if the king returns. An eagle carrying a dove turns the suitors from their plot. Odysseus dodges the hoof. Telemachus speaks up. Theoclymenus sees darkness and leaves alone.",
    adaptation:
      "Invoking the omen at the table, the mill work, leading the heifer, the two lanes and walking out with the seer are inventions. The portico combines the court and hall. In Homer the cowherd learns the king’s identity in Book 21.",
    journey: m.ending ? results20[m.ending][1] : "",
    alternate:
      m.ending !== "omen" ||
      m.protested ||
      m.spoke ||
      m.plot ||
      m.helped ||
      m.milled ||
      m.from !== "dawn",
  };
}

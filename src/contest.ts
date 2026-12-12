import type { Chapter, Episode, Line } from "./story.ts";
import type { CourtOption } from "./palace.ts";

export const stops21 = {
  dais: [33.4, -59.85],
  signal: [30.34, -55.95],
  appeal: [36.9, -59.95],
  delay: [38.25, -55.6],
  herds: [31.8, -48.45],
  town: [33.5, -43.35],
} as const;
export type Place21 = keyof typeof stops21;
export type TrialOption = Omit<CourtOption, "id" | "court"> & {
  id: Place21;
  contest: true;
};
export const results21 = {
  secret: [
    "A sign between us",
    "The stranger wins. Your son catches your glance. Both herdsmen stand with you, and the suitors still have no idea who you are.",
  ],
  lone: [
    "The stranger wins",
    "Your claim to a turn held. You win the contest, but the household is divided. Some still see only a beggar.",
  ],
  open: [
    "The king in daylight",
    "Those who know you speak up. The hall accepts the result, but everyone knows your name. The suitors close ranks.",
  ],
  denied: [
    "Shouted down",
    "Antinous drowns you out. No one with the authority to insist on your turn speaks up. The suitors put off the contest.",
  ],
  heir: [
    "The prince’s turn",
    "You let Telemachus finish. He wins in his own right and keeps his mother at home. You remain a guest in your own hall.",
  ],
  truce: [
    "Apollo’s day",
    "You let Antinous claim the festival as a reason to wait. Penelope gains a night. The suitors keep their places.",
  ],
  assembly: [
    "The square answers",
    "Your witnesses call the neighbours together. The contest stops. For the first time, the people of Ithaca have a voice in who rules.",
  ],
  exile: [
    "An empty square",
    "Nobody in town will speak for a stranger. By the time you return, the hall is closed to you.",
  ],
};
export function contestState(c: Chapter) {
  const m = c.morning;
  if (!m?.ending) throw Error("Finish the morning first");
  const people =
    m.ending === "outside" ||
    m.ending === "witness" ||
    c.village?.arrival === "welcome";
  return {
    son: m.son,
    pledge: m.cover,
    friend: m.loyal || c.claim === "known",
    seen: m.exposed,
    people,
    queenTrust: m.from === "pact" || m.from === "dawn",
    away: m.ending === "outside",
    sign: false,
    metHerds: false,
    scar: false,
    herds: false,
    queen: false,
    asked: false,
    heard: false,
    turn: 0,
    ending: null as keyof typeof results21 | null,
    log: [
      m.ending === "outside"
        ? "The seer has gone ahead to town. You must ask for your place back."
        : "Penelope offers her hand to the winner of Odysseus’s bow contest. Even a stranger can ask for a turn.",
    ],
  };
}
export type Contest = ReturnType<typeof contestState>;
export const phase21 = (c: Contest) =>
  c.ending
    ? results21[c.ending][0]
    : c.turn === 0
      ? "The bow contest"
      : c.turn < 3
        ? "The queen waits"
        : "The last appeal";
export const warning21 = (c: Contest) =>
  c.turn === 0
    ? "Penelope will marry the winner. Take a turn now or look around. Your son looks up only once. The queen leaves after three commitments."
    : c.turn === 1
      ? "Two more commitments before Penelope leaves. You can still step forward now."
      : c.turn === 2
        ? "One more commitment before Penelope leaves. Walking and looking cost nothing."
        : "Penelope has gone upstairs. The floor is still yours if you can get a hearing.";
export function scene21(c: Contest): Episode {
  return { book: 21, title: phase21(c), target: "dais", lines: [] };
}
function hearing(c: Contest) {
  return (
    c.queen ||
    c.sign ||
    c.herds ||
    (!c.away && (c.pledge || (c.son && !c.seen)))
  );
}
export function choices21(c: Contest) {
  const rows: TrialOption[] = [];
  if (c.ending) return rows;
  function add(
    id: Place21,
    label: string,
    name: string,
    hint: string,
    speaker: string,
    prompt: string,
    yes: string,
    no?: string,
    cost = "1 turn",
  ) {
    rows.push({
      id,
      contest: true,
      label,
      name,
      hint,
      speaker,
      prompt,
      yes,
      no: no || "Keep exploring",
      second: !!no,
      cost,
    });
  }
  add(
    "dais",
    "Step forward",
    "Ask for a turn",
    hearing(c) ? "Someone will speak for you" : "Risk being shouted down",
    "Odysseus",
    "Penelope has offered her hand to the winner. I can ask as a guest or tell the whole hall who I am. Who will believe me?",
    "As a stranger",
    "Name myself",
    "End contest",
  );
  if (!c.turn)
    add(
      "signal",
      "Son",
      "Meet your son’s eyes",
      "Only before your first commitment",
      "Telemachus",
      c.son
        ? "Father, three times I’ve fallen short. One more try and I could keep Mother here. Give me a sign."
        : "Stranger, why do you look at me like that? My father alone could ask me to stand aside.",
      c.son ? "Ask him to stop" : "Show him the scar",
      "Let him win",
    );
  if (!c.asked && c.turn < 3)
    add(
      "appeal",
      "Penelope",
      "Appeal to Penelope",
      c.queenTrust
        ? "She remembers the night by the fire"
        : "Ask for a guest’s rights",
      "Penelope",
      "They fear a stranger might shame them. What would you have me tell them?",
      "Invoke hospitality",
      "Trust my story",
    );
  if (!c.metHerds)
    add(
      "herds",
      "Herdsmen",
      "Meet the herdsmen",
      "In the courtyard · Decide who knows",
      "Eumaeus",
      c.friend
        ? "We’d give anything to see our king. The cowherd and I are listening."
        : "Philoetius and I still pray for our master. But how do we know you’re his friend?",
      "Show the scar",
      "Promise them homes",
    );
  if (!c.heard)
    add(
      "delay",
      "Antinous",
      "Hear Antinous out",
      "Learn his excuse or agree to wait",
      "Antinous",
      "Today is sacred to Apollo. Let’s put the contest off until tomorrow. No one need go home ashamed.",
      "Listen in silence",
      "Agree to wait",
    );
  add(
    "town",
    "Town",
    "Go to the people",
    c.people ? "A witness waits in the village" : "You have no witness yet",
    "Odysseus",
    c.people
      ? "Someone in the square will speak for me. Shall I take the question of my house to the people?"
      : "I have no witness in town. Will the neighbours listen to me if I leave the contest now?",
    "Call an assembly",
    undefined,
    "Leave contest",
  );
  return rows;
}
export function decide21(c: Contest, id: Place21, second = false): Line[] {
  const option = choices21(c).find((o) => o.id === id);
  if (!option || (second && !option.second)) return [];
  const end = (ending: keyof typeof results21, why: string): Line[] => {
    c.ending = ending;
    if (ending === "open") c.seen = true;
    c.log.push(why, results21[ending][1]);
    return [
      ["The contest", why],
      [results21[ending][0], results21[ending][1]],
    ];
  };
  let text = "";
  switch (id) {
    case "town":
      return c.people
        ? end(
            "assembly",
            "Your earlier friends have kept their word. A voice in the square calls for silence.",
          )
        : end("exile", "You leave the hall without anyone to vouch for you.");
    case "dais": {
      if (second) {
        if (c.herds || c.sign || (c.queen && c.queenTrust))
          return end(
            "open",
            "You speak your name. A familiar voice answers, “I know this man.”",
          );
        return end(
          "denied",
          "You declare yourself king. No one steps forward to confirm your name.",
        );
      }
      if (!hearing(c))
        return end(
          "denied",
          c.away
            ? "You gave up your seat to walk the seer out. Nobody will give it back."
            : c.seen
              ? "The suitors already suspect you. Your request brings the whole table to its feet."
              : "Your son has no reason to insist on a stranger’s turn.",
        );
      const why = c.queen
        ? "Penelope insists that a guest deserves a turn."
        : c.herds
          ? "Eumaeus comes forward for you. Thunder rolls over the hall."
          : "Telemachus silences the table and calls you forward.";
      return end(
        c.herds && c.son && !c.seen ? "secret" : c.seen ? "open" : "lone",
        why,
      );
    }
    case "signal":
      if (second)
        return end(
          "heir",
          "You hold his gaze and nod. The room falls silent as he tries again.",
        );
      if (!c.son) c.seen = true;
      text = c.son
        ? "Your son steps back. “I’ll see that you get your turn.”"
        : "Your son recognises the scar and backs you. A suitor catches his startled whisper.";
      c.son = c.sign = true;
      break;
    case "herds":
      c.metHerds = true;
      c.scar = !second;
      c.herds = !second || c.friend;
      if (!second && !c.friend) c.seen = true;
      text = second
        ? c.friend
          ? "Your old friends accept the promise of homes beside yours. They will speak for you."
          : "“Promises are cheap.” Both men withdraw. You offered no proof."
        : c.friend
          ? "They know the old scar. You embrace in the courtyard and promise them homes beside your own."
          : "They recognise the scar and cry out for joy. Antinous hears your name.";
      break;
    case "appeal":
      c.asked = true;
      c.queen = second ? c.queenTrust : !c.seen || c.heard;
      text = c.queen
        ? "“They won’t refuse my guest.” Penelope gives you her word."
        : second
          ? "She still doubts the story you told by the fire."
          : "The suitors shout you down. Penelope can’t make herself heard.";
      if (second && c.queen) {
        c.people = true;
        text += " She sends a witness to the square.";
      }
      break;
    case "delay":
      if (second)
        return end(
          "truce",
          "You add your voice to Antinous’s plea for a delay.",
        );
      c.heard = true;
      text =
        "Antinous is afraid of losing face. His excuse gives Penelope a way to ask for a guest’s turn without shaming him.";
  }
  c.turn++;
  if (c.turn === 1 && id !== "signal")
    text += " Your son steps away from the contest.";
  if (c.turn === 3) text += " Penelope retires upstairs.";
  c.log.push(text);
  return [["The contest", text]];
}
export function notes21(c: Contest): string[][] {
  return [
    [
      "Telemachus · Your son",
      c.sign
        ? "He has promised you a turn."
        : c.son
          ? "He knows you."
          : "He sees a stranger.",
    ],
    [
      "Eumaeus & Philoetius",
      c.herds
        ? "The herdsmen stand with you."
        : c.metHerds
          ? "They turned away."
          : c.friend
            ? "An old friend waits in the courtyard."
            : "You have yet to earn their trust.",
    ],
    [
      "The hall",
      c.ending === "open"
        ? "The whole hall knows your name."
        : c.seen
          ? "The suitors suspect you."
          : "Your disguise still holds.",
    ],
    [
      "The village",
      c.people
        ? "You have a witness in the square."
        : "Nobody has agreed to vouch for you.",
    ],
  ];
}
export function account21(c: Contest) {
  return {
    title: "21 · The bow contest",
    homer:
      "Penelope offers her hand to the victor. Odysseus signals his son to stop, shows the herdsmen his scar and promises them homes. Penelope and Telemachus defend the guest’s right to compete. The stranger wins.",
    adaptation:
      "Twelve gold circles stand for the trial. The order of the appeals is yours. The prince’s victory, postponement, public recognition and village assembly are alternate histories.",
    journey: c.log.slice(1).join(" "),
    alternate: c.ending !== "secret" || !c.sign || !c.queen || !c.scar,
  };
}

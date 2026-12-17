export type Action =
  "pen" | "grove" | "farmer" | "hearth" | "shoreline" | "rest" | "rope";
export type Outcome = "secret" | "household" | "uneasy" | "rumour" | "missed";
export const endings: Record<Outcome, [string, string]> = {
  secret: [
    "The secret reunion",
    "Your son goes ahead. Eumaeus will escort a stranger through the palace gates. Only Telemachus knows your face.",
  ],
  household: [
    "A trusted household",
    "Eumaeus and Telemachus both know you. The swineherd will admit you through the servants’ entrance and keep watch.",
  ],
  uneasy: [
    "An uneasy alliance",
    "Your son believes you but refuses to bring the household into your plans. You must approach the palace without his escort.",
  ],
  rumour: [
    "A dangerous rumour",
    "A farmhand carried your name to town. The suitors are watching the main gate. Your son must find another way in for you.",
  ],
  missed: [
    "A missed reunion",
    "Telemachus left for town without recognising you. You must find another chance to speak to him in private.",
  ],
};
export function farmState() {
  return {
    turn: 0,
    rushed: false,
    rope: false,
    helped: false,
    observed: false,
    asked: false,
    weaving: false,
    pressed: false,
    heard: false,
    tale: false,
    claim: "none" as "none" | "doubted" | "known",
    suspicion: 0,
    word: "quiet" as "quiet" | "overheard" | "stopped" | "spread",
    helpedSon: false,
    waiting: false,
    met: false,
    log: [] as string[],
    result: null as Outcome | null,
  };
}
export type Farm = ReturnType<typeof farmState>;
export const watch = (c: Farm) =>
  ["Afternoon", "Late afternoon", "Dusk", "Nightfall"][c.turn];
export const trusted = (c: Farm) => c.helped && c.suspicion === 0;
export const exposed = (c: Farm) => c.rushed && !c.rope;
export const wary = (c: Farm) => c.suspicion > 0 || c.word === "spread";
export const proof = (c: Farm) => trusted(c) && c.observed;
export const confidant = (c: Farm) => c.claim === "known";

export type Opportunity = {
  id: Action;
  name: string;
  hint: string;
  prompt: string;
  yes: string;
  no: string;
  second?: boolean;
};
export function options(c: Farm): Opportunity[] {
  if (c.turn >= 3) return [];
  const list: Opportunity[] = [];
  const add = (
    id: Action,
    name: string,
    hint: string,
    prompt: string,
    yes: string,
    no = "Leave it",
    second = false,
  ) => list.push({ id, name, hint, prompt, yes, no, second });
  if (c.word === "overheard")
    add(
      "shoreline",
      "Stop the farmhand",
      "Last chance before he leaves",
      "He’s untying the skiff. Give him your last silver to keep the story out of town?",
      "Buy his silence",
    );
  else if (c.turn < 2 && !c.heard)
    add(
      "shoreline",
      c.turn === 0 ? "Meet the farmhand" : "Visit the skiff",
      "Ask about the crossing before dusk",
      "The lad knows every sailor in the bay. Ask him why the harbour is so quiet?",
      "Ask about ships",
    );
  if (!c.helped) {
    if (!c.rope)
      add(
        "rope",
        "Search the beach",
        "Look around the old cave · Free",
        c.rushed
          ? "The gifts still glint in the open. Hide them and bring the rope back for the pen?"
          : "A coil of good rope lies beside the cave. I could put it to use at the pen.",
        "Take the rope",
      );
    add(
      "pen",
      "Mend the pen",
      c.rope ? "Use the rope · Free" : "A spare rope would save time",
      c.rope
        ? "The rope I found fits the gate. I can mend it in minutes."
        : "The latch is fraying. Splicing it takes time. Perhaps there’s spare rope by the cave.",
      c.rope ? "Use the rope" : "Splice the latch",
    );
  }
  if (!c.observed)
    add(
      "grove",
      "Watch from the olives",
      "Find out where his loyalty lies",
      "From here I can hear Eumaeus at his evening prayers. Should I stay a while?",
      "Listen quietly",
    );
  if (c.claim === "none" && (!c.tale || proof(c))) {
    const can = proof(c);
    add(
      "farmer",
      "Speak to Eumaeus",
      can
        ? "You can show your scar in private"
        : c.turn === 0
          ? "The farmhand can hear you"
          : "Decide how much to tell him",
      can
        ? "I’d know my king by the old scar on his leg. We’re alone. You can speak freely."
        : c.turn === 0
          ? "Who are you, stranger? Mind your words. That lad carries every story to town."
          : "You ask after Odysseus like a friend. Who are you, stranger?",
      c.tale ? "Keep my secret" : "Tell a Cretan tale",
      can ? "Show my scar" : "Reveal my name",
      true,
    );
  }
  if (!c.asked && !c.pressed)
    add(
      "hearth",
      "Sit by the fire",
      c.suspicion > 0
        ? "He’s wary of questions"
        : trusted(c) || c.observed
          ? "Ask in confidence about Penelope"
          : "He may need a reason to trust you",
      c.suspicion > 0
        ? "I’ll share my bread. I won’t share the queen’s business with someone I can’t trust."
        : trusted(c) || c.observed
          ? "The others are out. What do you want to know of the queen?"
          : "The queen has troubles enough. Why would a stranger ask about her?",
      c.suspicion > 0
        ? "Offer an apology"
        : c.observed
          ? "Mention his prayer"
          : "Ask about Penelope",
      confidant(c) ? "Leave it" : "Press for names",
      !confidant(c),
    );
  add(
    "rest",
    "Rest at the hut",
    "Skip the remaining daylight",
    "If I take my place by the hearth now, the day’s opportunities will pass.",
    "Rest until morning",
    "Keep exploring",
  );
  return list;
}
export function resolve(c: Farm, id: Action, second: boolean): string | null {
  const o = options(c).find((a) => a.id === id);
  if (!o || (second && !o.second)) return null;
  let text = "";
  switch (id) {
    case "rope":
      c.rope = true;
      if (c.rushed) {
        c.suspicion = Math.max(0, c.suspicion - 1);
        text =
          "You hide the gifts in the cave and take the rope. No riches left to give you away.";
      } else text = "You take the coil. Mending the pen will cost no daylight.";
      break;
    case "pen":
      c.helped = true;
      c.suspicion = Math.max(0, c.suspicion - 1);
      text = c.suspicion
        ? "The gate holds. Eumaeus nods, but keeps watching you."
        : "Eumaeus tests the knot and smiles. He beckons you closer to the fire.";
      break;
    case "grove":
      c.observed = true;
      text =
        "“Zeus, send my master home.” Eumaeus sets aside the finest cut. He’s loyal. With his trust, my old scar could prove my name.";
      break;
    case "farmer":
      if (!second) {
        if (c.tale) return null;
        c.tale = true;
        text =
          "You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.”";
      } else if (proof(c)) {
        c.claim = "known";
        text =
          "He traces the scar left by the boar. “My king!” He embraces you, then lowers his voice. “Your son must hear it from you.”";
      } else {
        c.claim = "doubted";
        c.suspicion++;
        if (c.turn === 0) {
          c.word = "overheard";
          text =
            "“Another false king!” The farmhand heard your name. Catch him at the skiff on your next action or he’ll take the story to town.";
        } else
          text =
            "“Don’t trade on a dead man’s name.” Eumaeus steps back. “I’ll warn the boy.”";
      }
      break;
    case "hearth":
      if (second) {
        c.pressed = true;
        c.suspicion++;
        text =
          "“Who sent you to ask which servants are loyal?” Eumaeus turns away. He’ll keep you away from the prince.";
      } else if (c.suspicion) {
        c.suspicion--;
        c.asked = true;
        text =
          "You apologise. “We’ve both known hard days,” he says. “I’ll speak more gently of you.”";
      } else if (trusted(c) || c.observed) {
        c.asked = true;
        c.weaving = true;
        text =
          "“The queen still weeps for him. She unpicked her weaving each night to keep the suitors waiting.” Your son might listen if you speak of her.";
      } else {
        c.pressed = true;
        c.suspicion++;
        text =
          "“What business is she of yours?” Eumaeus draws the door shut. He suspects you’re here for the suitors.";
      }
      break;
    case "shoreline":
      if (c.word === "overheard") {
        c.word = "stopped";
        text =
          "The lad pockets your silver. “One old beggar on the hill. That’s all I saw.” Your name is safe. Eumaeus still has his doubts.";
      } else {
        c.heard = true;
        text =
          "“The suitors took a ship to lie in wait for the prince.” You can warn Telemachus that his enemies may follow him home.";
      }
      break;
    case "rest":
      c.turn = 2;
      text =
        "You settle by the fire and let the last of the daylight slip away.";
      break;
  }
  if (id === "rope" || (id === "pen" && c.rope)) {
    c.log.push(text);
    return text;
  }
  c.turn++;
  if (c.turn >= 2 && c.word === "overheard") {
    c.word = "spread";
    text += " Too late. The lad left with your name.";
  } else if (c.turn === 2 && c.word !== "stopped")
    text += " The farmhand has left for town.";
  c.log.push(text);
  return text;
}
export const confidence = (c: Farm) => c.heard || c.weaving;
export function ending(c: Farm): Outcome {
  if (c.waiting) return "missed";
  if (c.word === "spread") return "rumour";
  if (c.suspicion > 0 && !c.helpedSon) return "uneasy";
  if (confidant(c)) return "household";
  return "secret";
}
export function impressions(c: Farm) {
  const farmer = confidant(c)
    ? "He knows your name and has pledged his help."
    : c.suspicion > 0
      ? "He’s wary of you and protective of the prince."
      : c.claim === "doubted"
        ? "He doubts your claim but won’t turn you away."
        : trusted(c)
          ? "He trusts you as a guest. Your name is still safe."
          : "He offers shelter to a stranger. His confidence must be earned.";
  const son = c.waiting
    ? "He left without learning who you are."
    : c.met
      ? ending(c) === "uneasy"
        ? "He knows you but doubts your judgement."
        : "He knows you and will help."
      : wary(c)
        ? "Eumaeus fears for his safety. Expect a wary welcome."
        : "He hasn’t seen through your disguise.";
  const town =
    c.word === "spread"
      ? "The suitors have heard a rumour of your return."
      : c.word === "overheard"
        ? "The lad knows your name. Reach the skiff before dusk."
        : c.word === "stopped"
          ? "The farmhand agreed to keep quiet."
          : "No word of your return has reached town.";
  return [
    ["Eumaeus", farmer],
    ["Telemachus", son],
    ["Word in town", town],
  ];
}

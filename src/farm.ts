import { firstQuestion } from "./eumaeus.ts";
export type Action =
  | "shepherd"
  | "pen"
  | "grove"
  | "farmer"
  | "hearth"
  | "shoreline"
  | "rest"
  | "rope"
  | "well";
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
    foundWell: false,
    privateClaim: false,
    rushed: false,
    // Old experiments have no guise. In The Stranger appearance is independent of trust.
    guise: undefined as "bare" | "masked" | "late" | undefined,
    // A later transformation never changes who sat down to share bread.
    welcomeAs: undefined as "pending" | "bare" | "masked" | undefined,
    suppliedArrival: false,
    metAthena: false,
    giftsHidden: false,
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
export const listening = (c: Farm) =>
  c.turn === 0 && (!c.guise || c.guise === "bare");
export const watch = (c: Farm) =>
  ["Afternoon", "Late afternoon", "Dusk", "Nightfall"][c.turn];
export const trusted = (c: Farm) => c.helped && c.suspicion === 0;
export const wary = (c: Farm) => c.suspicion > 0 || c.word === "spread";
const remembersFace = (c: Farm) => c.welcomeAs === "bare";
const emptyPlace = (c: Farm) =>
  c.welcomeAs === "masked" && c.claim === "none" && !c.suspicion;
const canConfide = (c: Farm) => emptyPlace(c) || trusted(c) || c.observed;
export const proof = (c: Farm, byWell = false) =>
  (byWell && remembersFace(c)) || (trusted(c) && (c.observed || byWell));
// The bend in the path puts the well beyond the farmhand’s hearing.
// Discovery persists, but only a conversation here gets privacy.
export const wellSide = { x: 11.32, z: 2.87 };
export const wellGuest = { x: 12.87, z: 2.63 };
export const besideWell = (p: { x: number; z: number }) =>
  p.z > 1.25 && Math.hypot(p.x - wellSide.x, p.z - wellSide.z) < 2.24;
export function discoverWell(c: Farm) {
  if (c.foundWell || c.turn >= 3) return false;
  c.foundWell = true;
  c.log.push("A well behind the olives. From here I can barely hear the yard.");
  return true;
}
export const confidant = (c: Farm) => c.claim === "known";

// The pilot covers the first question before any paid errand. // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
// Athena can change a face for free, but Eumaeus remembers the welcome.
export function yardOpening(c: Farm) {
  if (!c.welcomeAs || !c.guise || c.turn !== 0 || proof(c)) return;
  return firstQuestion(
    listening(c)
      ? "bare"
      : remembersFace(c)
        ? "late"
        : emptyPlace(c)
          ? "masked"
          : "guarded",
  );
}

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
      listening(c) ? "Meet the farmhand" : "Visit the skiff",
      "Ask about the crossing before dusk",
      "The lad knows every sailor in the bay. Ask him why the harbour is so quiet?",
      "Ask about ships",
    );
  if (c.guise === "bare")
    add(
      "shepherd",
      c.metAthena ? "Speak to Athena" : "Speak to the shepherd",
      "Down on the shore · Free",
      c.metAthena
        ? "A familiar face draws eyes. Shall I give you the face of an old beggar?"
        : "You walked past a goddess, Odysseus. Shall I give you a face no one here will know?",
      "Take the disguise",
      "Stay as I am",
    );
  if (!c.helped) {
    if (!c.rope)
      add(
        "rope",
        "Search the beach",
        "Look around the old cave · Free",
        c.rushed && !c.giftsHidden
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
    const opening = yardOpening(c);
    add(
      "farmer",
      "Speak to Eumaeus",
      can
        ? "You can show your scar in private"
        : listening(c)
          ? "The farmhand can hear you"
          : "Decide how much to tell him",
      opening?.prompt ??
        (can
          ? "I’d know my king by the old scar on his leg. We’re alone. You can speak freely."
          : listening(c)
            ? "Who are you, stranger? Mind your words. The lad in the straw hat carries every story to town."
            : c.guise && !c.turn
              ? "The lad’s gone down to the bay. Just us now. Who are you, stranger?"
              : "You ask after Odysseus like a friend. Who are you, stranger?"),
      opening?.tale.label ?? (c.tale ? "Keep my secret" : "Tell a Cretan tale"),
      opening?.reveal.label ?? (can ? "Show my scar" : "Reveal my name"),
      true,
    );
  }
  if (
    c.foundWell &&
    !confidant(c) &&
    (remembersFace(c) || (c.claim === "none" && (!c.tale || trusted(c))))
  ) {
    const can = proof(c, true);
    add(
      "well",
      "Speak by the well",
      can ? "Show your scar away from the yard" : "Only Eumaeus can hear you",
      remembersFace(c)
        ? c.guise === "late"
          ? "You have a different face, but I know that voice. My king carried a scar from a boar."
          : "I’d still stand by my king. A boar left a scar on his leg. Could you be him?"
        : can
          ? "You mended my gate. I’ll hear you out. My king had a scar from a boar. Do you?"
          : c.turn === 0
            ? "Even that lad can’t hear us here. Now, stranger, who are you?"
            : "Only the olives are listening. Who are you, stranger?",
      c.claim === "doubted"
        ? "Leave it"
        : c.tale
          ? "Keep my secret"
          : "Tell a Cretan tale",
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
        : emptyPlace(c)
          ? "A place set for someone absent"
          : canConfide(c)
            ? "Ask in confidence about Penelope"
            : "He may need a reason to trust you",
      c.suspicion > 0
        ? "I’ll share my bread. I won’t share the queen’s business with someone I can’t trust."
        : emptyPlace(c)
          ? "My master sat there. His wife still keeps his place, too."
          : canConfide(c)
            ? "Come closer. What do you want to know of the queen?"
            : "The queen has troubles enough. Why would a stranger ask about her?",
      c.suspicion > 0
        ? "Offer an apology"
        : emptyPlace(c)
          ? "Ask about his wife"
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
    case "shepherd":
      c.guise = "late";
      c.metAthena = true;
      text =
        c.word === "quiet"
          ? "Athena brushes your cheek. Your back bends. A beggar’s staff rests in your hand."
          : "Athena changes your face. The farmhand still remembers the name you gave.";
      c.log.push(text);
      return text;
    case "rope":
      c.rope = true;
      if (c.rushed && !c.giftsHidden) {
        c.giftsHidden = true;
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
        c.welcomeAs && c.claim === "doubted"
          ? "“Zeus, send my master home.” He still hopes, even though he doubted me."
          : confidant(c)
            ? "Eumaeus sets aside the finest cut. “Zeus, let his son come home safely too.”"
            : "“Zeus, send my master home.” He’s loyal. If I earn his trust, my scar could prove my name.";
      break;
    case "well":
    case "farmer": {
      const opening = id === "farmer" ? yardOpening(c) : undefined;
      if (!second) {
        if (c.tale || c.claim !== "none") return null;
        c.tale = true;
        text =
          opening?.tale.result ??
          "You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.”";
      } else if (proof(c, id === "well")) {
        c.privateClaim = id === "well";
        // A scar can settle a doubt, but never recall a public disclosure.
        if (c.claim === "doubted") c.suspicion = Math.max(0, c.suspicion - 1);
        c.claim = "known";
        text =
          c.welcomeAs && c.privateClaim
            ? "He traces the scar and embraces you. “My king. Let the boy hear it from you.”"
            : c.privateClaim
              ? "He touches the scar. “My king.” He sets out bread for two. “Let the boy hear it from you.”"
              : "He traces the scar. “My king!” He embraces you. “Your son must hear it from you.”";
      } else {
        c.claim = "doubted";
        c.suspicion++;
        if (id === "well") {
          c.privateClaim = true;
          text = c.guise
            ? "“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name."
            : "“I’ve fed too many false kings.” Eumaeus draws back. No one else heard your name.";
        } else if (listening(c)) {
          c.word = "overheard";
          text =
            opening?.reveal.result ??
            (c.guise
              ? "“I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand." // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
              : "“Another false king!” The farmhand heard you. Catch him at the skiff before your next errand."); // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
        } else if (c.guise && !c.turn) {
          text =
            opening?.reveal.result ??
            "“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name.";
        } else
          text =
            "“Don’t trade on a dead man’s name.” Eumaeus steps back. “I’ll warn the boy.”";
      }
      break;
    }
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
      } else if (canConfide(c)) {
        c.asked = true;
        c.weaving = true;
        text = emptyPlace(c)
          ? "“Penelope unpicked her weaving each night to keep the suitors waiting. She bought her son time.”"
          : "“The queen still weeps for him. She unpicked her weaving each night to keep the suitors waiting.” Your son might listen if you speak of her.";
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
          c.guise === "bare"
            ? "The lad pockets your silver. “I saw a traveller. That’s all.” Your name is safe. Eumaeus still has doubts."
            : "The lad pockets your silver. “One old beggar on the hill. That’s all I saw.” Your name is safe. Eumaeus still has his doubts.";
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
    text +=
      " Too late. The lad took your name to town. A suitor watches the road.";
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
        : c.guise === "bare"
          ? "He was a baby when you left. Will he know you?"
          : "He hasn’t seen through your disguise.";
  const town =
    c.word === "spread"
      ? "The suitors have heard a rumour of your return."
      : c.word === "overheard"
        ? "The lad knows your name. Reach the skiff before dusk."
        : c.word === "stopped"
          ? "The farmhand agreed to keep quiet."
          : c.privateClaim
            ? "Only Eumaeus heard you at the well. The road is quiet."
            : "No word of your return has reached town.";
  return [
    ["Eumaeus", farmer],
    ["Telemachus", son],
    ["Word in town", town],
  ];
}

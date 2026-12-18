// Do the standalone Ink story and the 3D game's story code agree?
// Each route below is one decision sequence from the beach to the farm. It is
// played twice: through narrative/Ithaca.ink and through src/story.ts + farm.ts.
// After every step the hidden state and the words the player reads must match.
// Differences we know about and have chosen to keep are listed in KNOWN at the
// bottom and asserted, so they cannot change silently.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Story } from "inkjs";
import { Compiler } from "inkjs/full";
import {
  freshChapter,
  advance,
  climbAhead,
  account,
  episode,
} from "../../src/story/story.ts";
import { options, resolve, discoverWell, impressions } from "../../src/story/farm.ts";

const compiler = new Compiler(readFileSync("narrative/Ithaca.ink", "utf8"));
const compiled = compiler.Compile();
if (compiler.errors.length || compiler.warnings.length)
  throw Error([...compiler.errors, ...compiler.warnings].join("\n"));
const json = compiled.ToJson();

const squash = (s) => s.replace(/\s+/g, " ").trim();
function inkRun() {
  const s = new Story(json);
  s.onError = (m) => {
    throw Error(m);
  };
  let said = "";
  const read = () => (said = squash(s.ContinueMaximally()));
  read();
  return {
    s,
    get said() {
      return said;
    },
    get: (k) => s.variablesState.$(k),
    labels: () => s.currentChoices.map((o) => o.text),
    pick(label) {
      const i = s.currentChoices.findIndex(
        (o) => o.text === label || o.text.startsWith(label + " ·"),
      );
      assert.notEqual(
        i,
        -1,
        `Ink has no "${label}". Choices: ${s.currentChoices.map((o) => o.text).join(" | ")}`,
      );
      s.ChooseChoiceIndex(i);
      return read();
    },
  };
}

// What the player has decided, as the 3D game and the Ink story each record it.
const shared = [
  ["bare", (c) => c.guise === "bare", "f_bare"],
  ["gifts hidden", (c) => c.giftsHidden, "f_gifts"],
  ["met Athena", (c) => c.metAthena, "f_athena"],
  ["suspicion", (c) => c.suspicion, "f_suspicion"],
];
const farmShared = [
  "turn",
  "claim",
  "suspicion",
  "word",
  "tale",
  "weaving",
  "observed",
  "heard",
  "helped",
];
function same(ink, c, where, extra = []) {
  for (const [name, fromGame, k] of shared)
    assert.equal(ink.get(k), fromGame(c), `${where}: ${name} (${k})`);
  for (const k of extra)
    assert.equal(ink.get("f_" + k), c[k], `${where}: ${k}`);
}

// Each route: Ink choices on the beach, and the same decisions in the 3D game.
// "go" moves the 3D game one scene on, as the player does by finishing it.
const go = (c) => advance(c);
const routes = {
  "climb at once, leave the gifts": {
    ink: ["Climb now"],
    game: (c) => climbAhead(c),
  },
  "meet Athena, then climb with the gifts on the sand": {
    ink: ["Ask the shepherd", "The mist lifts", "Climb now"],
    game: (c) => (go(c), go(c), climbAhead(c)),
  },
  "start hiding the gifts, then climb before the stone is rolled": {
    ink: ["Ask the shepherd", "The mist lifts", "Hide the gifts", "Climb now"],
    game: (c) => (go(c), go(c), climbAhead(c)),
  },
  "hide the gifts, then climb in my own face": {
    ink: [
      "Ask the shepherd",
      "The mist lifts",
      "Hide the gifts",
      "Roll the stone",
      "Climb as I am",
    ],
    game: (c) => (go(c), go(c), go(c), climbAhead(c)),
  },
  "hide the gifts and take Athena's disguise": {
    ink: [
      "Ask the shepherd",
      "The mist lifts",
      "Hide the gifts",
      "Roll the stone",
      "Return to Athena",
      "Accept disguise",
      "Climb to the farm",
    ],
    game: (c) => (go(c), go(c), go(c), go(c), go(c)),
    masked: true,
  },
};
// Ink reaches the dogs through "Climb to the farm" after a climb screen.
const farmActions = [
  ["rope", "pen", "farmer:2", "rest"],
  ["shepherd", "well:2", "hearth", "rest"],
];

let checked = 0,
  journalChecks = 0;
for (const [name, route] of Object.entries(routes)) {
  for (const called of [false, true]) {
    for (const actions of farmActions) {
      // The Face of a King (freshChapter(true, true)) is the mode whose
      // welcome the Ink story tells. See KNOWN for the other two modes.
      const c = freshChapter(true, true);
      const ink = inkRun();
      ink.pick("Begin at Phorcys Bay");
      for (const label of route.ink) ink.pick(label);
      route.game(c);
      const where = `${name} / ${called ? "call" : "crouch"}`;
      assert.equal(c.stage, "dogs", where + ": 3D should be at the farm gate");
      assert.equal(c.guise === "masked", !!route.masked, where + ": disguise");
      same(ink, c, where + " at the gate");

      if (!route.masked) {
        // The climb screen says what the player did. The game logs the same.
        assert(
          ink.said.includes(squash(c.log.at(-1))),
          `${where}: Ink "${ink.said}" vs game log "${c.log.at(-1)}"`,
        );
        ink.pick("Climb to the farm");
      }
      // Book 13 in the comparison view, before the dogs.
      const book13 = account(c)[0];
      assert.equal(ink.get("f_bare"), c.guise === "bare");

      const crouch = episode(c).choices[0];
      assert.deepEqual(
        ink.labels(),
        episode(c).choices,
        where + ": dog choices",
      );
      const said = ink.pick(called ? "Call for help" : crouch);
      advance(c, called);
      assert.equal(ink.get("f_called"), c.called, where);
      // The welcome the game plays at the gate and the one Ink prints.
      const lines = episode(c).lines;
      assert.equal(c.stage, "rescue");
      const words = lines.map((l) => squash(l[1]));
      for (const w of words)
        assert(said.includes(w), `${where}: "${w}" not in "${said}"`);
      assert(said.includes(squash(lines[3][3])), where + ": guidance line");
      advance(c);
      ink.pick("Explore the farm");
      same(ink, c, where + " at the farm", farmShared);
      void book13;

      for (const action of actions) {
        const [id, alt] = action.split(":");
        if (id === "well") {
          ink.pick("Follow the stepping stones");
          discoverWell(c);
        }
        const row = options(c).find((o) => o.id === id);
        if (!row) {
          // The game does not offer it (for example after the gifts or rope are
          // already dealt with), so Ink must not offer it either.
          assert(
            !ink.labels().some((l) => l.startsWith(id)),
            `${where}: ${id} offered by Ink only`,
          );
          continue;
        }
        const prompt = ink.pick(row.name);
        assert(
          prompt.includes(squash(row.prompt)),
          `${where}: ${row.prompt} vs ${prompt}`,
        );
        const reply = ink.pick(alt ? row.no : row.yes);
        const expected = resolve(c, id, !!alt);
        advance(c);
        assert(
          reply.includes(squash(expected)),
          `${where}: ${expected} vs ${reply}`,
        );
        same(ink, c, `${where} after ${action}`, farmShared);
        // The journal line the world's rumour state produces. The game now
        // asks Ink (narrative/rumour.ink) for it; this story must say the same.
        if (ink.labels().some((l) => l.startsWith("Look around"))) {
          const notes = ink.pick("Look around");
          const town = squash(impressions(c)[2][1]);
          assert(
            notes.includes("Word in town · " + town),
            `${where} after ${action}: town note "${town}" vs "${notes}"`,
          );
          ink.pick("Keep exploring");
          journalChecks++;
        }
      }
      checked++;
    }
  }
}

// KNOWN differences. Each is asserted so that a change shows up here.
// 1. (Closed.) The farm study (?farm, freshChapter()) used to give Athena's
//    disguise on an early climb. It now climbs in your own face like the rest.
{
  const c = freshChapter();
  climbAhead(c);
  assert.equal(c.guise, "bare");
  assert.equal(
    c.log.at(-1),
    "You climbed in your own face. The gifts still lie on the shore.",
  );
}
// 2. The Stranger (the main page, freshChapter(true)) plays the older gate
//    scene ("Quick thinking, stranger"). Ink has only the Face of a King welcome.
{
  const c = freshChapter(true);
  climbAhead(c);
  assert.equal(
    c.log.at(-1),
    "You climbed in your own face. The gifts still lie on the shore.",
  );
  advance(c, false);
  assert(
    episode(c).lines.some((l) => l[1].startsWith("Quick thinking, stranger")),
  );
}
// 3. Once Athena has changed the face in Ink (Return to Athena), Ink still
//    offers "Climb as I am". The game moves straight on to the disguised climb.
{
  const ink = inkRun();
  for (const l of [
    "Begin at Phorcys Bay",
    "Ask the shepherd",
    "The mist lifts",
    "Hide the gifts",
    "Roll the stone",
    "Return to Athena",
  ])
    ink.pick(l);
  assert(ink.labels().includes("Climb as I am"));
}
assert(journalChecks > 0, "the journal line was never compared");
console.log(
  `${checked} beach-to-farm routes agree between Ink and the 3D story code. 2 known differences held. Journal "Word in town" compared ${journalChecks} times.`,
);

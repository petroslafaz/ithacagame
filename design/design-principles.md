# Design principles and domain glossary

[Game brief](game-brief.md) · [Homeric backbone](homeric-backbone.md) · [Design log](design-log.md) · [Working method](working-method.md)

Read this at the start of any design or implementation work. The backbone says what Homer does. This file says how the game is allowed to respond when the player does something else. Petros decides what is fun, what is faithful and what ships. These principles are proposed by Petros's direction of 17 December 2026 and are open to revision by him.

## Principles

1. **Homer is the backbone, not the rails.** The poem tells us what the characters want and how the world pushes back. It does not tell the player what to do. Leaving the canonical path is allowed, and the player can still win, though not always in Homer's shape. Check [the backbone](homeric-backbone.md) section 4 before adding or changing a departure. Say whether a consequence is *Homer*, *inference* or *invented*.

2. **No artificial mechanics.** There are no errands, fetch quests, points, XP, coins, collectables, timers that exist only to pressure the player, or "do three things to unlock" gates. If an action matters, it matters because a person in the world would care about it. If you cannot say who notices and why, cut it. Value is endogenous: if the world does not care, neither does the game.

3. **Consequences appear in the world.** The player learns what they did from what people say, wear, carry, avoid or do. Gossip on the road, a stolen cloak on a suitor's shoulders, a dog that will not bark, a servant who does not meet your eye. **No pop-ups, banners, toasts, score changes or "Suspicion increased" messages.** The journal may record what Odysseus has seen. It must not reveal hidden state. Hidden state must never mean invisible results: every major choice shows a visible reaction within a few scenes.

4. **Three pillars, kept hidden.** The game tracks **suspicion**, **mētis** and **xenia** as hidden variables. There are no meters, bars or numbers on screen. Tuning notes may use numbers. Players never see them. See the glossary for what each means. The existing brief also asks us to keep hospitality, trust, recognition and willingness to help distinct. Treat those as facets of xenia and suspicion, not as a fourth and fifth pillar.

5. **Every character has their own view.** Suspicion, trust and recognition are held by individuals and by the community in the form of rumour. What Eumaeus believes is not what Antinous believes. A fact the player has not shown to someone is not known to them, except by plausible gossip.

6. **Cunning is the main verb.** Odysseus wins by concealing, testing, lying well and waiting. Violence is a late step with a visible cost. The player should be able to try a lie, a silence, a test or a bluff in most conversations without it being a menu of "good" and "bad" answers.

7. **Time and place are real.** People keep routines. Walking costs no time. Meaningful actions advance the day. Missing someone because you went elsewhere is a legitimate result.

8. **Freedom with recovery.** A missed opportunity leaves another way in, with a stated or discoverable cost. A player who knowingly takes the risk is making a choice. Do not trap the player in an unwinnable state without a reason that the world can show. A fail state needs a cause the player could see.

9. **Winning is plural.** Taking the hall, restoring peace and being recognised by Penelope are different achievements. An ending should say which the player earned.

10. **Every choice teaches Homer.** After a scene the player can compare it with the poem. Reading is optional. Never reveal a later scene early. Paraphrase in fresh words, cite the book, never copy a translation.

11. **Show before telling.** A scene should show what happened before anyone explains it. If a character announces a consequence, make sure the world has already hinted at it.

12. **Test the story, then the feel.** Write story in a form where it can be read and played through. Then judge how it feels in the 3D game. Treat each feature as a hypothesis. See [working method](working-method.md).
13. **Name the essential experience.** Every episode and scene states, in one sentence, what the player should feel. Judge a playtest against that sentence first. (Schell: Essential Experience.)

14. **Plant a question, then answer it.** The player should always have something they are curious about, such as an unexplained silence or a missing item, and the game pays it off. This is what makes hidden variables feel like a world and not a black box. (Schell: Curiosity.)

15. **Write down who knows what.** Each scene has a short who-knows-what list: what Odysseus knows, what each other person suspects or believes, and what changes if that shifts. Steer the player with goals, reactions and constraints, not invisible walls. (Schell: Secrets, Indirect Control.)

## Tests for a proposed feature

Ask these before building. A "no" to any is a reason to rethink.

- Can I explain it with no number on screen?
- Who in the world reacts to it, and how would a player see that?
- What would Homer's characters do here, and is that recognisable?
- What is the one-sentence essential experience?
- What is the biggest risk, and what is the cheapest test of it?
- Who knows what in this scene, and what does the player wonder about?
- Is there another way to reach the same goal?
- Does it add something to do, or a reason to do something? Prefer the second.
- Would a pop-up, a point or a "quest complete" make it clearer? If yes, redesign the scene.

## What to enforce mechanically

A hook or check could reject changes that add on-screen meters, point counters, "quest" language or pop-up text about suspicion. That belongs to the process work and is not set up here. Suggested starting list for a check: `score`, `points`, `xp`, `quest`, `errand`, `+1 suspicion` and `meter` in player-facing strings. These are guards, not a substitute for judgement.

## Domain glossary

Terms used about the game and the poem. The process glossary (kinds of work) is separate.

| Term | Meaning here |
| --- | --- |
| **Backbone** | The canonical story of Books 13–23 as recorded in [homeric-backbone.md](homeric-backbone.md). Used to guide decisions, not to force them. |
| **Departure** | A point where a player's action leaves Homer's path. Each has a consequence drawn from Homer's logic. |
| **Canonical path** | What Homer does, in order. One route among many. |
| **Disguise** | Athena's transformation of Odysseus into an old beggar (Book 13). A player may accept or refuse it. |
| **Suspicion** (hidden) | How much a person, or the community, suspects that something is wrong or that a stranger is more than he seems. It rises through behaviour that does not fit (royal speech, combat reflexes, odd knowledge, a hoard of foreign goods). It can be personal or shared as rumour. |
| **Mētis** (hidden) | Cunning intelligence, shown in how well the player lies, tests, waits and reads. Mētis is not a spendable resource. It shows in whether a plan or a lie holds against a given person. |
| **Xenia** (hidden) | Guest-friendship. Obligations between host and guest, and the standing earned or broken by them. Feeding a stranger, giving a cloak, refusing to share are xenia acts. It governs what a host will do for a guest and what a guest owes. |
| **Hidden variable** | State the game tracks but never shows as a number, bar or message. |
| **Loyalty** | Where a person stands in the struggle for the house. Derived from the character, from xenia and from the player's choices. Not a fourth pillar. |
| **Recognition** | Being known as Odysseus. It may come by a sign (scar, Argos, the bed), by a telling, or by sight. Timing matters. |
| **Gossip** | Information moving between people. It carries what has been seen, true or distorted. |
| **Gifts** | The Phaeacian treasure left on the shore (Book 13). |
| **Oikos** | The household: house, land, people and standing. What the player wants back. |
| **Timē** | Honour and standing, which the suitors have been eating away. |
| **Hubris** | Arrogance that offends the gods or custom. The suitors' fault, and a risk to a player who pushes. |
| **Suitors** | The 108 men in the hall (Book 16). |
| **The hall** | The megaron where the feasting and the final fight take place. |
| **Episode** | A self-contained stretch of play tied to one or more books. |
| **Scene** | One encounter inside an episode. |
| **Beat** | A story event in the backbone. |
| **Build** | A published version of the game on its own Pages folder. |
| **Idea ID** | A stable ID in the [design log](design-log.md). Preserve them. |
| **Experiment** | A one-question test, written as a Markdown file under `design/experiments/`. |
| **Blind visit** | A playtest where the player sees only the game and a motivation. See [player attitudes](player-attitudes.md). |

## Open questions for Petros

- **Are suspicion, mētis and xenia the three you meant?** You said "suspicion and two others". These came from the coordinator's reading of the earlier conversation. If you meant different words, swap them here and in the glossary.
- Should loyalty be its own pillar or a derived trait, as proposed above?
- Should the existing brief's four facets (hospitality, trust, recognition, willingness to help) stay as separate variables, or fold into the three pillars?

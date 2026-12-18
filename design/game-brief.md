# Ithaca · Game brief

Petros Lafazanidis · Working summary of the 13 December 2026 brief · [Design log](design-log.md) · [Working method](working-method.md) · [Mood board](Ithaca-mood-board.pdf)

## What we want to give the player

Come home after twenty years away. Walk up the steps, recognise an old friend and wonder whether it’s safe to tell him who you are.

An hour in Ithaca should make you want to keep playing and leave you able to retell the homecoming. Who helped Odysseus? What did he risk? Where did your story diverge from Homer’s? On a second visit you should be able to predict a different outcome and make it happen.

We’re building for curious adults on phones and students around twelve on school devices. One interrupted visit should still be worthwhile. The hour is an ambition. The [regular game](https://petroslafaz.github.io/odysseygame/?v=0.10) currently reaches the bow contest. [The Living Farm](experiments/011-living-farm.md) is a separate trial.

## Five things to protect

| Promise | A way to check it |
| --- | --- |
| A small island worth coming home to | People have routines. Someone wanders off the path because a place caught their eye. Walking costs no time. |
| Read people through their behaviour | A player can describe who is wary and why, without a meter or the journal. |
| Freedom with recovery | Missing the reunion leaves a way to reach Telemachus. A player can knowingly accept the risk of moving on. |
| Every choice teaches Homer | After a scene, a player can compare it with the poem and explain one difference. Reading is optional. |
| Short visits count | Returning to a save makes the last decision and the remaining possibilities clear. |

Keep hospitality, trust, recognition and willingness to help distinct. A host can feed a stranger and still refuse to discuss his queen. A known face can help with one person and draw unwelcome attention from another. Let the consequences of earlier choices determine who stands with Odysseus. Winning the hall and restoring peace on Ithaca are different achievements.

## Three accounts of the homecoming

- **Homer’s account** unlocks after the relevant scene. Paraphrase in fresh words, cite the book and verify against a public-domain text such as [Butler](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html). Never copy a translation or reveal a later scene early.
- **The game’s world** includes invented characters, locations and alternatives. Keep the characters’ motives recognisable. In Book 17 Argos lies at the palace entrance, too weak to get up. Our landscape makes no claims about modern Ithaca.
- **Your story** records what the player did. Label supplied history at a later start **Story so far**. Never credit the player with a choice the game made for them.

## What a good playtest would sound like

After playing, can someone name Athena, Eumaeus and Telemachus, put three events in order and describe a choice they made differently? Can they name another route and its cost? Check that an interrupted visit resumes and that changing one earlier choice affects a later outcome for a reason the player can explain. These are proposed tests. An eventual comparison with reading Books 13–16 needs a separate study.

## The feel of the island

A bright, intimate Mediterranean world with dangerous secrets. Use original Three.js geometry, a raised three-quarter view and characters about three heads tall. Move closer to talk while keeping witnesses in view. Give people work to do and let light mark the passing day. Keep the island playable on a modest phone, by touch or keyboard, with sound off.

| Sea | Paths | Olives | Limestone | Roofs | Odysseus | Suitors |
| --- | --- | --- | --- | --- | --- | --- |
| `#2FB8B0` | `#D9A84E` | `#7C8A4A` | `#E8DCC4` | `#C8643B` | Indigo `#4B3A7A` | Crimson `#A8322D` |

These are palette targets. Reserve indigo and crimson for their respective characters. Write short, warm, occasionally wry exchanges. Aim for one or two sentences, around twenty words per bubble. Petros approves the script before release.

## How we build

Keep simulation deterministic and separate from rendering. Meaningful actions advance time. Keep dialogue, events and comparisons reviewable as data with stable IDs. Preserve earlier builds and saves for comparison. Use the [working method](working-method.md) for a change and record decisions in the [log](design-log.md). This direction supersedes conflicting guidance in the original prototype handover.

No personal data or accounts. Get a separate producer decision before introducing tracking, a backend, accounts, multiplayer, live AI dialogue or imported models. Petros decides what is fun, what is faithful and what ships.

**Still open** · End point and length, how to handle Book 22 for young players, product direction, target hardware, sound and licensing, the future of the text prototypes, live dialogue and recruiting human testers. The current farm question is in [The Face of a King](experiments/013-the-face-of-a-king.md).

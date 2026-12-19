# Ithaca · Design log

**16 December 2026** · [Play v0.10](https://petroslafaz.github.io/odysseygame/?v=0.10) · [Try v0.11 at the farm](https://petroslafaz.github.io/odysseygame/living-farm/?v=0.11) · [Mood board](Ithaca-mood-board.pdf)

**Current question** — Can a player explain what they gain by staying anonymous and what they gain by being recognised?

[Game brief](game-brief.md) · [Working method](working-method.md) · [Player attitudes](player-attitudes.md) · [Open ideas](#open-ideas) · [Build history](#build-history) · [How to update](#how-to-update)

## Episode map

19 December 2026. Petros asked what episodes, scenes and beats exist. Added [episode-map.md](episode-map.md): every scene and beat, labelled Homer, inference or invented. Episodes 13 to 16 are read in full; 17 to 21 are a skeleton to expand when those episodes are reworked.

## Craft vocabulary

19 December 2026. Petros noticed that "improve the narrative" leaves too much to interpretation. Proposed and added: story terms, story versus narrative, Schell's Elemental Tetrad and a feedback-to-discipline table in the [glossary](design-principles.md#craft-vocabulary); Emotion, Character Transformation and The Story Machine as optional [lenses](working-method.md#design-lenses); and an intake rule in CLAUDE.md (Where, What, Why, How, Preserve). Beat now means an event within a scene. Open: Petros to confirm after using it.

## One baseline on main

**18 December · v0.13.3 on `main`** · Petros decided that v0.13.3 (`503c37d`, the beach, stairs and farm) is the visual and game baseline, and that The Awakening (v0.14) is shelved. `main` now carries that game together with the process documents, CI and CLAUDE.md, so new work starts from the game we prefer. The Pages builds, including `/awakening/`, stay where they are.

**Changed with it.** Each preview under `/h/<branch>/` keeps its progress in its own save slot, because every build on Pages shares one browser origin. The main game page is published only after all test suites pass. Branch previews still publish right after the build. The old v0.10 farm-clock test no longer matches the farm, so CI now runs the living farm, The Stranger, The Face of a King and Story desk checks instead. The game design lenses from PR 3 are on `main`, in the principles and working method.

**Ink and 3D now checked against each other.** `narrative/Ithaca.ink` is the standalone story of v0.13.4 (from `experiment/ink-player`). `npm run test:agree` plays five beach routes through it and through `src/story.ts` and `src/farm.ts`: climbing at once, climbing with the gifts on the sand, climbing mid-hiding, climbing in your own face after hiding them, and taking Athena's disguise. Each is followed to the farm with the gate scene and farm errands. After every step the hidden state (own face, gifts hidden, suspicion, Athena met, farm consequences) and the words must match. It runs in CI with the `palace` suite, so `main` publishes only if it passes.

**What the check found.** Astra's "Athena disguised you on the steps" came from the old farm study (`?farm`), which had no own-face start. Petros decided Athena never disguises you unasked, so the farm study now climbs in your own face too, and the check treats it like the other modes. Two differences are held on purpose and fail the test if they change: The Stranger (the main page) plays the older gate scene ("Quick thinking, stranger") that Ink does not have, and Ink offers "Climb as I am" after Athena has already changed the face, while the game moves straight on. Decide later whether to align or retire them.

**Still open.** The unseen-gifts Ink and the gifts experiment are not on `main`, so the check does not cover them yet. The gifts experiment is rebuilt on this baseline next.

**18 December · Ink drives the farmhand rumour (preview)** · The first place where Ink, not TypeScript, decides what happens in the farm world. When Odysseus speaks his name aloud, the world says whether the farmhand is in earshot and `narrative/rumour.ink` decides he has overheard. When the action ends, Ink moves the rumour on to town, and the watcher on the road walks toward the gate because `chapter.word` becomes "spread". The journal line "Word in town" is an Ink function. `src/rumour.ts` is the one place that copies state in and out. Hypothesis: Ink can own world-facing consequences while TypeScript keeps positions and movement. Checks: `tests/logic/rumour.test.mjs` compares all 64 combinations with the old TypeScript rules, `npm run test:agree` now also compares the journal line 58 times against `Ithaca.ink`, and the farm browser suites pass. No story text changed. Judged by: Petros plays the preview and says whether the farm feels the same.

## The whole story in one Ink file

**16 December · I15 · v0.13.4** · [Play the story](https://petroslafaz.github.io/odysseygame/story/?v=0.13.4) · [Ithaca.ink](https://petroslafaz.github.io/odysseygame/story/Ithaca.ink) · [Compiled JSON](https://petroslafaz.github.io/odysseygame/story/Ithaca.json) · [Source and checks](https://github.com/petroslafaz/odysseygame/tree/experiment/ink-player/player)

Petros wants to test the story independently in an Ink player. Can you follow the consequences of an early decision without walking through the island again? Start at Phorcys Bay for the full run, or use **Chapters** to compare Eumaeus’s two welcomes. The phone reader saves locally and **Undo** takes back one choice.

**Scope.** This is a standalone copy of the v0.13.3 story at `503c37d` through the Book 21 contest. It follows the game’s jump from Book 17 to 19. Travel and observation become choices. Later starts supply a past. Earlier farm dialogue is separate. Edits, drafts and saves do not sync with the 3D game.

**Scripted checks.** The inkjs compiler produced no warnings. Across 320 seeded runs and targeted routes we reached all 37 chapter outcomes, including eight contest endings. We checked selected farm and contest choices against the simulation. In Chromium on the public page, both downloads matched the build. Reload, undo, Argos, and declaring your name with and without your son’s backing passed at phone size. We also checked the ending on a laptop layout. Review on Petros’s phone and in his own Ink player remains open.

## Story desk on a phone

**16 December · I15 · v0.13.3** · [Open Story desk](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=A&desk=1) · [Arrival A](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=B) · [Beach](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=shore) · [Screens and test record](experiments/013-ink.md)

Petros reviews mainly on a phone. **Pause → Story desk** shows why Eumaeus’s words change, previews the consequences of naming yourself and lets you try a local rewrite. In **First choice**, switch between **No disguise** and **Disguise later** with **Reveal my name** selected.

Ink now supplies the welcome and first yard conversation. In 24 scripted comparisons, the text, choices, journal and game state matched v0.13.2 through the farm ending. This build has separate saves. Drafts stay in this browser. The producer’s review is still open.

## Two places by the fire

**16 December · v0.13.2 fix** · [Arrival A](https://petroslafaz.github.io/odysseygame/reflection/?v=0.13.2&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/reflection/?v=0.13.2&arrival=B) · [Source](https://github.com/petroslafaz/odysseygame/tree/experiment/fireside)

**Producer report.** Petros saw Eumaeus walk into Odysseus as night fell. Odysseus stopped within reach of the hut. Eumaeus then headed for a fixed spot inside that same area.

**Try it.** Choose **Options → Rest at the hut → Rest until morning**. The close-up now waits for a guest on the left and a host on the right. They hold those places through the cloak exchange. The preview keeps the existing saves, dialogue and action costs.

<details>
<summary>Nightfall before and after, reproduced on an emulated phone</summary>

<img src="experiments/013/nightfall-before.jpg" alt="Eumaeus partly hidden behind Odysseus at nightfall" width="260"> <img src="experiments/013/nightfall.jpg" alt="Odysseus and Eumaeus facing one another beside the fire" width="260">

</details>

**Scripted checks.** The story suite passed. Mobile Chromium passed both a direct rest in portrait and a return from the well in landscape with a checkpoint reload. The test measures the horizontal gap between the characters at the rest prompt, at nightfall and during the cloak exchange. Run it with `FIRESIDE=1 FACE_OUT=/tmp/ithaca node tests/browser/face.mjs` after `FACE_OUT=/tmp/ithaca npm run standalone`. This covers the fireside scenes. Movement elsewhere still needs its own checks.

## Whose thought is it?

**16 December · I14 · v0.13.1 preview** · [At the table](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=A) · [Other arrival](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=B) · [From the beach](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=shore) · [Previous version](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=A) · [Source](https://github.com/petroslafaz/odysseygame/tree/experiment/reflection)

**Producer feedback.** Petros heard “Your son Telemachus” as Eumaeus continuing to speak. That could give away the disguise in the player's mind.

**Try it.** Tap Continue twice. Eumaeus finishes speaking. After a 340 ms pause, a parchment card fades in over 180 ms. Odysseus wonders in his own voice whether he will recognise his son. A divider separates that private thought from the errand limit. No extra tap or turn. Reduced motion skips the transition. This preview has separate saves.

<details>
<summary>Speech and thought on a phone</summary>

<img src="experiments/013/speech.jpg" alt="Eumaeus speaking about his absent master in the dark dialogue box" width="260"> <img src="experiments/013/thought.jpg" alt="Odysseus thinking privately about his son above the errand instructions" width="260">

[Landscape view](experiments/013/thought-wide.jpg)

</details>

**Scripted checks.** Both arrivals reached free exploration with the clock unchanged. The story tests passed. Mobile Chromium covered a rapid second input, reduced motion, narrow portrait and landscape. These checks verify presentation and timing. Ask a fresh player “What did Eumaeus say, and what does he know about his guest?” before explaining the design.

## The Face of a King is playable

**15 December · I11 · [Arrival A](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=B) · [Start on the beach](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=shore) · [Test record](experiments/013-the-face-of-a-king.md)**

Both visitors get bread. The same welcome can now lead to news of Penelope or a chance to prove your identity in private. A later disguise preserves the memory of that meeting. The earlier experiment remains playable.

Scripted tests reached all five farm outcomes across the two arrivals. All ten blind AI readers of the mobile captures said they would approach Eumaeus first. His optional reply now mentions a place where the conversation could continue. Human discovery and replay remain open.

## The Face of a King

**15 December · I11 · [Proposal for v0.13](experiments/013-the-face-of-a-king.md)**

Petros asked what Odysseus loses by giving up anonymity. Try a single welcome over bread. In disguise, a guest might hear a confidence sooner. In his own face, Odysseus might gain a private chance to prove who he is. Can players predict what they would gain and lose on the other path? The v0.12 experiment remains open.

## Experiment costs

**15 December · Working method** · [Model settings and usage](working-method.md#model-settings-and-usage)

After the interrupted v0.12 visits, we could recover the routes but could not verify the models or token spend. Future experiments request High for design and implementation, Medium for expert reviews and Low for blind visits. Each batch records available usage and any gaps. The v0.12 costs remain unknown.

## The Stranger is playable

**15 December · I11 · [Play A](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=A) · [Play B](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=B) · [Test record](experiments/012-the-stranger.md)**

Climb without asking the shepherd and you arrive as yourself. Disguise affects who can overhear you. Eumaeus offers bread either way. A return to the shore is free and cannot undo a disclosure. Only B adds a second look from the farmhand. Both shift the portrait camera slightly to keep the listener in frame at the top step.

Scripted checks reached all five farm outcomes. A first disguise protected against the rumour while leaving doubt and the missed reunion possible. Keep the comparison open until fresh human players try it.

In the [ten blind AI visits](experiments/012-the-stranger.md#blind-ai-visits), only two B visitors reached the farm in their own face. Neither mentioned the second look. Still captures could miss a brief gesture. In the human test, listen for what players noticed before they turned back or pressed on.

## What did the player mean to do?

**15 December · I10 and I11 · Design process pilot**

Keep one question per experiment. Record the hypothesis before building, invite three independent reviews and try five blind motivations alongside the existing audience tasks. Petros decides after human playtests.

**[011 · The Living Farm](experiments/011-living-farm.md)** — Two AI players missed the reunion. One chose the cost in Options. One tried to speak to a stranger and walked into town. Two others avoided a witness by listening to the prayer first. Nobody spoke at the well. The three reviews and five visits raised two follow-ups, I12 and I13. Human discovery remains open.

**[012 · The Stranger](experiments/012-the-stranger.md)** — Keep the stairs open. Test whether one visible second look helps a player predict who might recognise them. Record why they turn round or continue. A deliberate risk counts as agency. At the time of this proposal, no gameplay or release had changed.

## The Stranger

**15 December · I11 · Producer feedback and a proposal for v0.12**
Original proposal, followed by the [public experiment](experiments/012-the-stranger.md).

### What Petros noticed

The opening moves too fast. Being able to walk straight to the farm feels good, and the coastal stairs are one of the best parts of the game. Keep them open. Give the player a reason to come back down.

The game explains the consequences of a choice. Would a player feel them before the explanation appears? If Odysseus skips Athena, who sees him? Why would Eumaeus distrust him? Could he disguise himself later, before town or the palace?

### What happened before v0.12

On the [early climb](../src/story.ts), Athena still disguises Odysseus. The gifts stay in view and suspicion rises. The player never gets to experience arriving as himself.

The [farm rules](../src/farm.ts) let the player ease suspicion by hiding the gifts or repairing the pen. Eumaeus trusts a guest who helped him and raised no remaining doubts. Skipping Athena need not cost his friendship.

**To reproduce**, start on the beach in v0.10 and climb without speaking to the shepherd. Check the journal at the farm. The direct v0.11 playtest starts after that choice.

### What to try first

Keep the same stairs, errands and clock. Change what happens when the player climbs before meeting Athena.

| Player choice | What the player might notice |
| --- | --- |
| Accept Athena’s disguise | The farmhand carries on with his work. Eumaeus makes room for a stranger. |
| Climb as yourself | The farmhand sets down his basket and watches. Eumaeus glances at him before speaking. |
| Return to Athena, then climb again | The same man looks up briefly and goes back to work. The player can see what the disguise changed. |

Let the player keep going after either arrival. Show the reaction first and keep a short explanation in the journal for anyone who wants it. Walking, looking and changing one’s mind stay free.

**A trade-off to test** — A familiar face might make it easier to persuade an old friend and harder to pass unnoticed. Keep four questions separate.

| Question | Evidence in the scene |
| --- | --- |
| Will Eumaeus welcome me? | He offers food and shelter even when he doubts the stranger. |
| Does he trust me? | He shares something about the household in confidence. |
| Does he recognise me? | He believes this is Odysseus. |
| Will he help me? | He takes a risk or promises a way into the palace. |

**Still open** — Can Athena meet him again in the grove? Could Eumaeus lend clothes that fool strangers but leave his face familiar? How far can he go undisguised? Does a witness remember the face after the disguise changes? Test the return to the beach first.

**Homer’s account** — Athena disguises Odysseus before he visits the swineherd in Book 13. Eumaeus welcomes the stranger in Book 14. Odysseus shows Eumaeus and Philoetius his scar in Book 21. An undisguised first visit, an early recognition and a later choice of disguise are game inventions. Compare them only after the player reaches the relevant scene.

### How to tell whether it works

Give a fresh player this prompt without mentioning Athena, a disguise or the way back.

> You’ve been away for twenty years. You want to know whether it’s safe to go home. Where would you go first?

Record the first place they choose and the first reaction they notice. Before they open the journal, ask “What do you think just happened?” Then ask what they might do differently. On replay, can they predict who will behave differently and why?

A player who understands the danger and deliberately keeps walking has made a meaningful choice. Count that separately from missing the clue. If returning to Athena feels compulsory, revisit the design.

## The Living Farm

**14 December · I10 · [Published playtest](https://github.com/petroslafaz/odysseygame/commit/f3145b0)**
The regular game remains v0.10. The farm has a separate save.

**Question** — Can the same words land differently because of where you stand?

The farmhand in a straw hat can overhear an early claim in the yard. Beyond the olives, a well offers privacy. The portrait camera keeps the listener visible. Nearby labels, a trail of stones, Eumaeus’s chores and the changing light help the player read the scene.

| Matched run | What happened |
| --- | --- |
| Reveal your name in the yard, then listen in the grove | The farmhand carries the story to town. A suitor comes closer. The run ends in *A dangerous rumour*. |
| Reveal your name at the well, then listen in the grove | Eumaeus still doubts you. The farmhand hears nothing. The run ends in *An uneasy alliance*. |
| Repair the pen, then show the scar by the well | Eumaeus recognises you. Bread for two remains when you return. The run reaches *A trusted household*. |

**Checks** — Scripted simulations reached all five farm endings. A phone-sized browser reached the well with one tap on the stones and all three actions left. Reload restored the discovery. The five scripted persona routes completed. The earlier beach save problem remains open under I02.

**What we still need to learn** — Can someone find privacy unaided and explain who heard them? Several visual changes landed together. We cannot attribute discovery to one cue or infer enjoyment from a scripted run.

**Delivery decision** — Private previews repeatedly required sign-in on the producer’s phone. Use a separate GitHub Pages path for approved playtests. Verify the link in a signed-out mobile browser and preserve the previous build.

## Open ideas

These IDs carry forward the 13 December tracker. The spreadsheet’s version targets were provisional. I10 became the v0.11 experiment. I01 remains a separate question.

| ID | Player need | Next check |
| --- | --- | --- |
| I01 | Niko · Recover after leaving early | Test the village journal clue below. Can players send word unaided and still name another route? |
| I02 | Maya · Resume a short visit | Save after hiding the gifts. Reload at “Return to Athena” without replaying the shore. |
| I03 | Maya · Understand the bay | Offer a short note after the cave. Can the player retell a detail and distinguish the imagined setting from modern Ithaca? |
| I04 | Eleni · Explain a departure from Homer | Offer Book 14 after the dogs. The scripted route found it at tap 61. Keep reading optional. |
| I05 | Alex · Find the old dog | Try a spoiler-free scene index. Argos stays at the palace entrance, too weak to stand, as in Book 17. |
| I06 | Alex · Know what they played | Label supplied history “Story so far”. A palace start currently credits the player with an unplayed reunion. |
| I07 | Sam · Predict who will speak up | Distinguish backing a guest’s turn from vouching for his identity. Ask who will support the claim before replay. |
| I08 | Family · Recognition after the contest | Give Penelope a test of her own. Review Books 22–23, earlier disclosures and classroom suitability. |
| I09 | Island · Restore peace | Review Book 24. Separate recovering the palace from reunion with Laertes and peace on Ithaca. |
| I10 | Farm · Find privacy | Observe fresh players on v0.11. The scripted routes work. Human discovery remains unmeasured. |
| I11 | Opening · Feel the cost of skipping Athena | Compare the two arrivals and a return visit. Preserve the open stairs. |
| I12 | Farm · Know when a walk commits me to leaving | Compare approaching the man by the pen with taking the road from Options. Can a player predict when the reunion will be lost? |
| I13 | Farm · Know whether proof is still possible | After a doubted claim and a repair, reconcile the prayer with the available actions. Decide between a second chance and a clear refusal. |
| I14 | Farm · Tell what others can hear | After the welcome, can a player say whose son is expected and whether Eumaeus mentioned him? |
| I15 | Producer · Review the story on a phone | Can Petros compare two choices and try a line in context without changing his run? |

**I01 study** — In A, the journal mentions an unnamed messenger. In B, change only that line to “The weaver might know who carries messages to Telemachus.” Keep the road notice, map, markers and costs fixed. Try three fresh players per version. Record help given and whether the flock route still feels available.

## Build history

The first eleven rows come from the tracker and Git history. Outcome counts belong to each episode. See the [player guide](../guides/playing.md) for chapter details and the [development guide](../guides/development.md) for release checks.

| Build | Revision | What changed |
| --- | --- | --- |
| First walk | `8675ff5` | Explore the shore and farm, talk and open the journal. |
| Mobile | `bd95838` | Landscape controls and GitHub Pages releases. |
| v0.2 | `8053da0` | Dusk, zoom and a following dog. The Argos placement was corrected in v0.7. |
| v0.3 | `de640e4` | Trust and identity affect a warning for Telemachus. |
| v0.4 | `4031137` | Compare the journey with Books 13–16 in the journal. |
| v0.5 | `aae38d4` | Three farm actions, a rumour and five outcomes. |
| v0.6 | `35a4e2c` | Village loyalties and six palace arrivals. |
| v0.7 | `74f5c28` | Argos at the palace and five feast outcomes. |
| v0.8 | `aa8a510` | Penelope, the scar, six nightfall outcomes and an optional frame counter. |
| v0.9 | `f2f277a` | Seven dawn outcomes shaped by witnesses and omens. |
| v0.10 | `b621137` | Open routes, cast reminders and eight contest outcomes. The story ends before Book 22. |
| v0.11 | `f3145b0` on Pages | The Living Farm playtest runs alongside v0.10. |
| v0.12 | `6685bbb` on Pages | The Stranger tests the same early climb with and without a visible reaction. |
| v0.13 | `be22dbb` on Pages | The Face of a King compares two welcomes and keeps a separate full beach start. |
| v0.13.1 | `a68ece7` on Pages | Private thoughts have a pause and a labelled parchment card. The farm guidance sits separately. |
| v0.13.2 | `039008d` on Pages | Odysseus and Eumaeus stand apart when resting at the hut and asking for the cloak. |
| v0.13.3 | `5c442f4` on Pages | Ink pilot and in-game Story desk for Eumaeus’s welcome and the first yard question. |
| v0.13.4 | `c993fa0` on Pages | Standalone Ink story, compiled download and phone player with undo and resume. |

## How to update

Keep design decisions here. The original tracker remains useful for anonymous session rows. Link findings to the same idea IDs. Keep personal details out of this public log.

For each design discussion or build, add a dated entry above the older ones. Record the player question, what prompted it, what changed or is proposed, what evidence exists and what remains open. Link the playable build and revision when available. Preserve earlier reasoning when a decision changes.

Separate producer observations, scripted checks, AI reviews, blind AI visits and human playtests. For sessions, score **Find**, **Explain** and **Choose** separately. Use 2 for unaided, 1 with a hint, 0 for unable and a blank for unobserved. Summarise the findings here. Petros decides what ships.

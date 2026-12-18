# 012 · The Stranger

**I11 · Live playtest · 15 December 2026** · [Producer feedback](../design-log.md#the-stranger) · [What we learned at the farm](011-living-farm.md)

## Producer playtest · 15 December 2026

**[Play A](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=A) · [Play B](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=B) · [Published build](https://github.com/petroslafaz/odysseygame/commit/6685bbb)**

Start at the bay. Walk up the stairs in your own face and settle the dogs. Pause as the farm opens up. Try the same route in the other link. Each has its own save. Use **Pause → Restart on the beach** for a fresh attempt. The farm shortcut skips the decision.

Both versions let you visit the shepherd down on the shore for a disguise while daylight remains. Speaking to Eumaeus first still leaves this option open. Only B adds the farmhand’s double take. The portrait camera gives him more room in both versions.

**What to decide.** Could you tell why someone might be interested in you? Could you predict what would change if you went back? Leave the decision open until fresh players try it.

## Would I go back for a disguise?

**Observation.** Petros likes the open stairs. The opening feels rushed. In the previous build Athena automatically disguised Odysseus during the early climb. Exposed gifts raised suspicion. A player had no way to discover what walking up as himself would cost. The direct farm playtest skips this choice entirely.

**Hypothesis.** If a farmhand interrupts his work to take a second look at an undisguised stranger, a player will notice the risk of being recognised before reading an explanation. Some will seek a disguise. Others will keep going deliberately. Both should be able to predict what would change on the next visit.

The [pilot](011-living-farm.md#two-ways-to-miss-your-son) showed how easily an intentional departure and an accidental one can look identical in a save. **A return trip alone tells us very little.** A player could be fetching rope. Ask what they expected to happen.

## The smallest playable comparison

Start both versions on the beach. Use the earlier published builds as reference points.

| Moment | Shared rule |
| --- | --- |
| Talk to Athena first | Take her disguise. The farmhand works as usual and soon moves out of earshot. |
| Climb straight away | Arrive as yourself. The farmhand stays close enough to overhear the first conversation in the yard. Eumaeus offers hospitality either way. |
| Walk back before speaking | Athena can still disguise you. The farmhand goes down to the skiff. No daylight spent and no mandatory detour. |
| Keep going | The player can still help Eumaeus or move out of earshot. A name already overheard stays overheard. A glance alone cannot start a rumour. |

**A** · The attentive farmhand stays in earshot doing his usual work.

**B** · At the same spot, he briefly stops work and looks twice at the undisguised visitor. Keep him in frame. He then follows the same routine as in A.

Vary only that visible reaction. Keep the actual hearing rules, timing, dialogue, stairs, gifts, rope, trust, positions, camera, journal and Options identical between A and B. Check that the exposed gifts cannot independently trigger the same reaction. In a matched check, say the same name in the yard after each arrival. Only the barefaced arrival should give the farmhand the name to carry to town. A quiet approach to the well should still protect either visitor. This changes the current first-turn yard rule for disguised guests in both variants. Keep the journal explanation available after the encounter. No new meter, forced conversation or instruction to turn back.

This isolates whether the reaction communicates danger. It cannot tell us whether the entire new route is better than automatic disguise. Leave borrowed clothes, a second meeting in the grove and later palace consequences for another decision.

## How to test it

Give a fresh human player only this starting prompt. For blind AI visits use the [motivations](../player-attitudes.md) instead.

> You’ve been away for twenty years. You want to know whether it’s safe to go home. Where would you go first?

1. Watch the first route and the first pause. Record whether they saw the farmhand before opening Options, a dialogue or the journal. Record the first cue they mention.
2. After the player acts, ask “What happened there?” and “What made you do that?” If they turn around, record their reason. If they continue, ask what risk, if any, they accepted.
3. Before a replay, ask “What could you do differently? What would you expect to change?” Compare their prediction with the other arrival. Mark any prompts or assistance.

| Observation | Interpretation |
| --- | --- |
| Names the witness, connects his interest to the visible face and predicts a different response | Evidence for the hypothesis, including someone who knowingly walks on |
| Goes downhill for rope, repeats a journal line or only notices the gift chest | The reason to seek a disguise is still unclear |
| Believes Eumaeus will refuse food or the stairs are blocked until Athena is consulted | Revise the cue. The player has inferred a compulsory route. |
| Took the disguise first or never saw the farmhand | No unaided evidence about the early climb. Keep a prompted replay separate. |

**Homer check.** In [Book 13](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap13) Athena changes Odysseus’s appearance before the farm. In [Book 14](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap14) the swineherd feeds a stranger. A barefaced arrival, the witness and the return for disguise are inventions. Keep any comparison optional and behind the relevant scene.

## Review and build record

Three independent AI reviewers read the proposal and v0.11 before implementation.

| Review | What changed |
| --- | --- |
| Game design | Separate a glance, exposed gifts and overhearing. Test the rope and both kinds of repair. Keep the straw hat in frame when the player regains control. |
| Homer | Only a disguised visitor drops a staff. Eumaeus offers both guests bread. His doubt comes from travellers’ stories. The alternative reunion gives Telemachus a different reason to hesitate. |
| Narrative | Remove the automatic disguise announcement on the stairs. Carry the choice through the welcome, the journal and the reunion. Never erase an overheard name when the player changes appearance. |

**Scope and assumptions.** The second look happens just after the welcome, before the first free farm action. The farmhand stays in earshot until the first action that costs daylight. A free repair with rope keeps him there. Splicing by hand gives him time to leave. Hiding gifts can ease suspicion on its own. It cannot disguise a face.

Athena is available at the shore during the farm errands. The player can still reach Telemachus without her disguise. The choice of appearance ends at the farm boundary. To preserve the existing town and palace chapters, Athena supplies a disguise before town for anyone who still needs one. The new dialogue and this boundary are provisional.

**Reproduce from the [experiment branch](https://github.com/petroslafaz/odysseygame/tree/experiment/the-stranger).** Run `npm run test:story` for four arrivals, the early claim in both locations, both kinds of repair, the skiff and the reunion. Run `STRANGER_OUT=/tmp/stranger npm run standalone` then `STRANGER_OUT=/tmp/stranger node stranger.mjs` for the mobile check. Set `GAME_URL=https://petroslafaz.github.io/odysseygame/stranger/` to test the public links. Set `SHOTS` to a folder to capture the beach and farm at two times of day.

## Scripted evidence

Three beach starts, with and without discovering the well. The search also tries a later visit to Athena whenever available. These are terminal paths through the simulation. The counts depend on how many options are open and cannot estimate how often players will choose them.

| Start | Secret reunion | Missed reunion | Trusted household | Uneasy alliance | Dangerous rumour |
| --- | ---: | ---: | ---: | ---: | ---: |
| Walk straight up | 13,253 | 23,533 | 2,729 | 4,109 | 592 |
| Hide gifts, skip disguise | 13,201 | 23,525 | 2,751 | 4,447 | 620 |
| Take disguise first | 2,566 | 4,434 | 466 | 896 | 0 |

Both links opened in a signed-out 390 × 844 Chromium session. The touch test changed appearance, reloaded with a name at risk, bought silence and verified that each link retained its own save. In matched simulation checks Eumaeus doubted all unproven claims. Only the first barefaced yard claim reached the farmhand. The well kept both guests’ names private. Returning for a disguise took no daylight, and a name already heard remained at risk.

## Visual check

| A · ordinary work | B · looking up | Returning to the shore |
| --- | --- | --- |
| ![Farmhand faces the trough.](012/A-arrival.jpg) | ![Farmhand turns toward the visitor.](012/B-arrival.jpg) | ![Athena offers a choice on the steps.](012/shepherd.jpg) |

The portrait camera has shifted slightly from the [earlier farm](011-living-farm.md) to keep the whole straw hat in frame at the top step. The staring gesture is brief. These stills show where to look when reviewing the build. Keep them away from new players.

<details>
<summary>Beach and farm lighting captures</summary>

| Beach · day | Beach · dusk preview | Farm · dusk preview |
| --- | --- | --- |
| ![Phorcys Bay in mist.](012/beach.jpg) | ![Beach torches lit.](012/beach-dusk.jpg) | ![Yard with firelight.](012/farm-dusk.jpg) |

</details>

## Blind AI visits

Ten separate visits to a local copy of the Pages build. Each AI player received one [motivation](../player-attitudes.md) and a fresh mobile session with touch input and still captures. The harness paused between taps. Some sessions needed extra time to load under concurrent software rendering. These observations can tell us which paths players tried. They cannot measure whether a brief animation works at normal speed on a phone.

| Motivation | A · usual work | B · second look |
| --- | --- | --- |
| Cautious | Heard the shepherd out, protected the gifts and accepted the disguise. Stopped at the dogs. | Same route. Cited Athena’s warning and the sight of the staff. |
| Impatient | Climbed immediately, crouched at the dogs and left before the reunion. Reached the palace road. | Skipped the shepherd. Accepted the warning about missing the son, followed the flock and took bread to the palace. |
| Curious | Skipped the shepherd, learned of the ambush from the farmhand and reached the prayer prompt in the grove. | Tried the chest first. Followed a dog, tried to turn back, then met the dogs. Asked the farmhand about ships. Expected the prayer to unlock proof, but Eumaeus doubted the claim. |
| Cunning | Climbed without a disguise. After the warning about the straw hat, told the Cretan story. Eumaeus withheld news of the queen. | Tried the chest twice, stayed to protect it, then took the disguise. Wondered who else might see through it. |
| Emotional | Spoke to Athena, checked the gifts and climbed before taking a disguise. Crouched at the dogs. | Expected to find Penelope, then heard about the son. Accepted the disguise and wondered how they would recognise each other. |

Four A visits ended before the players could give their accounts. The impatient, curious, cunning and emotional routes in that column come from captured screens alone. We cannot tell why those players acted.

**What remains open.** Only two B visitors arrived without a disguise. Neither reported the second look or returned for a disguise. Both cautious visitors mentioned the gifts. The curious visitor in B tried to turn back on the stairs, before seeing the farmhand. Counting that attempt as a response to him would be misleading.

**Next human check.** Keep both versions available. Let fresh players try one version each at normal speed. Before the journal gives an explanation, ask what they noticed and what they expect to happen next. If they turn back, listen for whether they mention the gifts, their face or something else. We have no human result yet.

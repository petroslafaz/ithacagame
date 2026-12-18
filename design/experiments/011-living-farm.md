# 011 · The Living Farm

**I10 · Pilot complete, human question open · 15 December 2026**

[Play v0.11](https://petroslafaz.github.io/odysseygame/living-farm/?v=0.11) · [Published revision](https://github.com/petroslafaz/odysseygame/commit/f3145b0) · [Original checks](../design-log.md#the-living-farm) · [Next proposal](012-the-stranger.md)

## Can I tell who will hear me?

**Hypothesis, reconstructed from the original playtest.** If the farmhand is visible and the path beyond the olives looks inviting, players may find privacy before risking their name. They should be able to predict who will hear the same claim in two places.

**What surprised us.** Two players found another solution. They spent time listening to Eumaeus pray. By the time they spoke, the farmhand was down by the boat. Neither needed to move the conversation to the well. Nobody in these five short visits spoke there. We still need to learn whether a player who wants privacy can find the well unaided.

## Two ways to miss your son

| Impatient · reads the cost | Curious · tries to talk | Curious · next view |
| --- | --- | --- |
| ![Options warns that leaving will mean missing the reunion.](011/road-choice.jpg) | ![A stranger stands between the pen and the road.](011/stranger.jpg) | ![Hill Road confirms the reunion was missed.](011/hill-road.jpg) |

The impatient player saw the warning in Options and chose speed. The curious player had successfully tapped an unlabelled farmhand earlier. They tried the same thing with the man by the pen. After two taps the game reported a missed reunion. The player could not tell which tap took them away.

We checked the movement rule. Crossing the road boundary calls `takeRoad` and saves the missed reunion. The Options route names that cost in advance. The direct walk can cross the boundary without seeing the menu. The captures show the sequence. Which tap caused the crossing remains unclear. **I12** asks whether the point of departure is legible from the ground.

## Five blind visits

| Motivation | First hesitation and actual route | What the player understood |
| --- | --- | --- |
| Cautious | Options warned of a listener. Watched the prayer, told a Cretan tale and mentioned the prayer at the fire. | Learned Penelope’s secret. Still unsure whether Eumaeus would accept the scar. Stayed for the son. |
| Impatient | Couldn’t see the way home. Scrolled to Walk to town, passed the goatherd and took the main gate. | Accepted the missed reunion. Expected to enter directly and reached the palace alone via the journal. |
| Curious | Wondered if the unlabelled hat was tappable. Learned of the ambush, heard the prayer, approached the well, then investigated the man by the pen. | Surprised to leave. Looked for the weaver, encountered Melanthius and challenged him. The crowd applauded and he went to report it. |
| Cunning | Saw the same warning in Options. Heard the prayer and told the same tale. Pressed for names to conceal the eavesdropping. | Couldn’t tell whether the tale worked. Eumaeus questioned the visitor’s motives and threatened to keep him from the prince. |
| Emotional | Hesitated at the straw-hat warning. Revealed the name, hoping for help. Used Options to reach the skiff, paid for silence and apologised. | Understood that the name was safe while Eumaeus still doubted it. Stayed for the son and saw his ship evade the ambush. |

| Cautious · mentions the prayer | Cunning · asks for names |
| --- | --- |
| ![At the fire Eumaeus tells how Penelope delayed the suitors.](011/prayer.jpg) | ![Eumaeus suspects a spy and warns the stranger away.](011/names.jpg) |

The two players took the same first two actions. At the fire, one used what they knew to show sympathy. The other tried to hide how they knew it. **Keep this choice as a reference for a good branch.** It let two players with the same information act for different reasons.

## What Petros noticed and what we could check

| Before speaking | After the warning |
| --- | --- |
| ![Eumaeus names the risk with the farmhand in view.](011/witness.jpg) | ![The objective says Stop the rumour. The farmhand is out of frame.](011/rumour.jpg) |

Petros asked whether players feel a consequence before being told about it. The emotional player took costly action to contain the rumour. Eumaeus had explicitly warned them and the game named the skiff. The cautious and cunning players both cited menu text. This shows that the written cues were useful. Whether the farmhand’s behaviour alone conveyed the danger is unresolved.

The direct farm start already supplies a disguise. It tells us nothing about the pace of the beach opening or whether someone would seek Athena. It does suggest asking what the player **meant** to do before interpreting a return or departure.

## Three independent AI reviews

These are readings of the rules, captures and poem. Each reviewer worked separately from the blind players.

| Perspective | Observations |
| --- | --- |
| Game design | The farmhand heads for the skiff after any first action that costs daylight. His departure alone cannot signal a leak. The well also saves a step toward recognition. Once a name is doubted the player cannot retry with proof. |
| Homer | [Book 14](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap14) supports food before proof and suspicion of travellers selling false news. Previous impostors claiming to be king are an invention. The private scar scene echoes [Book 21](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap21), moved earlier. [Book 13](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap13) gives no precedent for an undisguised first climb. |
| Narrative | A well-first visitor may never have met the lad Eumaeus refers to. The grove can promise proof after a failed claim. After successful recognition the cloak scene still tells a third-person story about Odysseus. |

**Confirmed contradiction · I13.** In both yard and well, reveal the name immediately, collect rope, mend the pen for free and listen in the grove. One action remains. Eumaeus now trusts the guest. The text suggests the scar, yet only the hearth and rest remain available. Game design suggested earning a second try. Narrative suggested acknowledging that the chance has passed. Both address the contradiction. The producer decision is open.

## Evidence and limits

- **Blind AI visits.** Five separate fresh Chromium sessions, 390 × 844, using a byte-identical local copy of the published farm build. Each player received one [motivation](../player-attitudes.md), touch controls and screenshots. No source, hypothesis or route. The browser paused between inputs. Short visits and still frames can miss animation. Physical phones and human players remain untested in this pilot.
- **Scripted checks.** On 15 December, `npm run test:story` reached all five farm endings across 8,218 terminal paths. Additional checks reproduced I13 twice and confirmed that listening first takes the listener out of earshot. The [earlier matched runs](../design-log.md#the-living-farm) establish that a first yard claim leaks and a first well claim stays private. Several visual changes shipped together, so no single cue can take credit.
- **Human visits pending.** Start with “You’re home in disguise. Find out whether you can trust the swineherd. What would you do first?” Note the first cue before opening Options. Ask who might hear before speaking. On replay try the same words elsewhere. Distinguish finding privacy by waiting, walking, using a menu or keeping silent.

**Decision open.** Preserve the different strategies while testing. Before changing the path or adding a marker, learn whether someone looking for a quiet place can discover it. Carry the distinction between deliberate risk and accidental movement into [The Stranger](012-the-stranger.md).

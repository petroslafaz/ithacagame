# 013 · The Face of a King

**I11 · Live v0.13 playtest · 15 December 2026** · [Design log](../design-log.md) · [Previous experiment](012-the-stranger.md)

> What can I learn while he thinks I’m a stranger? What do I gain by letting him recognise me?

## Try one welcome first

**[Arrival A](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=B) · [Full beach start](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=shore)**

The matched links start just after the dogs, with hidden gifts and three errands left. They have separate saves. Choose **Pause → Replay the welcome** to start that visit again. On the beach, use **Resume journey** to load a saved checkpoint.

Try one arrival before reading further. After the welcome, decide what to do first. Before opening the journal, say what you think Eumaeus knows. Predict what would change if you looked different, then try the other link.

## Why try this?

Petros asked what Odysseus loses when he gives up his chance to observe a loyal friend anonymously. In v0.12 the farmhand can overhear an early claim. Eumaeus gives the same welcome either way. The [earlier test](012-the-stranger.md#blind-ai-visits) left the value of a brief glance unresolved.

**Hypothesis.** If Eumaeus behaves differently over the same loaf of bread, players can predict a trade-off between hearing him speak freely and winning an ally sooner. Someone who deliberately chooses the reunion has understood the choice too.

## One welcome, two paths

Keep the stairs open. After the dogs, Eumaeus gives every guest bread. He sets a piece beside an empty stool. Replace one existing line of the welcome. Give control back at once. All dialogue below is an original draft for review.

| | A · Athena’s disguise | B · His own face |
| --- | --- | --- |
| What happens | He straightens the empty stool and carries on working. | He looks up at the guest and stops with the loaf in his hands. |
| Eumaeus | “Twenty years, and I still set a place for him.” | “For a moment there, I nearly called you by his name.” |
| What the player can try | Sit by the fire and ask about the empty place. With no other cause for suspicion, Eumaeus confides how Penelope outwitted the suitors at her loom. | Find the well. Alone, Eumaeus asks about the old scar. Showing it can win his help immediately. A resemblance alone proves nothing. |
| At dawn | If you learned the story, you can speak to Telemachus about his mother. | If you proved your identity, Eumaeus vouches for you. Your son still needs to make up his own mind. |

Each shortcut costs one existing farm action. Neither happens automatically. Leave the Cretan tale, an unproven public claim, the usual ways to earn trust, the grove and the road to town available. A player can still pursue both benefits through ordinary play. No extra decision screen.

## What survives a change of face?

Remember how Eumaeus first saw the guest. Keep this separate from what he believes and what the farmhand heard. That first meeting decides the shortcut. A later visit to Athena changes how the farmhand treats you. It cannot replay the welcome or erase an overheard name. If Eumaeus already knows you, he keeps your secret. If he only suspected a resemblance, the chance to show the scar remains. The scar still supplies the proof.

Only a name actually overheard in the yard can start the existing rumour. The well stays private. An embrace, a glance or a visible gift cannot start that rumour. Leave the palace and the existing disguise before town alone for this test.

## Smallest build and checks

1. Review the two scenes against the poem and the current farm rules. Use the v0.12 experiment branch as the starting point. Keep its farmhand animation identical in both trials.
2. Remember the first welcome in the farm save. Reuse the hearth, the well, the scar and the dawn conversation. Use the empty stool for remembrance and the embrace for recognition. Check that the journal never credits a prayer, repair or disclosure that did not occur.
3. Compare matched arrivals after the dogs with gifts hidden, the same dog response, three actions left and no prior suspicion. Vary only the guest’s appearance. Check both shortcuts and their absence on the other path. Repeat after reloading, changing appearance, making a public claim and leaving early. Verify that the old routes still work.
4. For a playtest, give each arrival its own save and phone link. Keep the full beach start available for a separate replay. These matched starts test how players interpret the welcome. They cannot tell us how many would skip Athena unaided.

## What would convince us?

Give a fresh player one arrival. “You’ve come home after twenty years. Find out whether this is a safe place to stay.” Let them walk away. Record their first pause and what they do next.

Before showing the journal or the other arrival, ask “What do you think he knows about you?” Then ask “If you had arrived looking different, what might have changed?” Test their prediction on replay. Record any help. If they miss the welcome, mark it unobserved.

Look for someone who can name a specific opportunity they would gain or give up. Revise if players think Eumaeus refuses hospitality, believe he already knows for certain, or see only one viable route. Record human findings separately from scripted checks and [blind AI visits](../working-method.md#model-settings-and-usage).

## Homer and invention

Athena disguises Odysseus before he reaches the farm in [Book 13](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap13). Eumaeus feeds the stranger and speaks of his absent master in [Book 14](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap14). Telemachus initially doubts his father in [Book 16](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap16). The scar confirms Odysseus’s identity to the herdsmen in [Book 21](https://www.gutenberg.org/cache/epub/1727/pg1727-images.html#chap21). The place set for an absent king, early recognition at the well and both shortcuts are inventions.

## Build note · 15 December

**[Source](https://github.com/petroslafaz/odysseygame/tree/experiment/face-of-a-king) · [Pages revision](https://github.com/petroslafaz/odysseygame/commit/be22dbb)**

The original plan above is preserved. Both guests receive bread. Eumaeus lowers his gaze to the empty place in A. In B he stops with the loaf raised and looks at the guest. The stool stays visible. At the hearth, the two men stand on opposite sides of the fire. Only recognition at the well brings them together in an embrace.

The host remembers the first welcome even after Athena changes your face. Asking about the empty place can lead to the loom story. A guest whose face seemed familiar can offer the scar in private. Eumaeus can reconsider an earlier claim, while the farmhand can still carry that name to town.

### What the reviews changed

| Independent review | Change made |
| --- | --- |
| Game design | A doubted public claim leaves a later chance for private proof. The time spent doing that can let a rumour spread. |
| Homer | Show hospitality first. Let Odysseus volunteer proof or walk away. Telemachus still doubts him. |
| Narrative | If you learn about the loom and the ambush, you can tell your son both. The earlier build only offered the warning. |

### First impressions

Ten independent AI readers saw the same two phone captures within each group, the welcome line and the yard. They each received one [motivation](../player-attitudes.md). All ten said they would tap **Eumaeus** first. These are intentions from stills. They do not establish what players will actually tap, how they will explore, or what they will understand at dawn.

| Motivation | A | B |
| --- | --- | --- |
| Cautious | Unsure which label to choose. Wanted to speak to the host. | Read a likeness to someone familiar. |
| Impatient | Expected a conversation was required to get home. | Looked for a way home. |
| Curious | Understood the place was being kept for Odysseus. | Wondered whom the guest resembled. |
| Cunning | Connected the empty place to Odysseus. | Suspected recognition. |
| Emotional | Saw loyalty and hope. | Wanted to reconnect with family. |

After this check, we added a line in the first optional conversation about the fire or drawing water beyond the olives. Players can back out for free. The stills preceded that change. We have no evidence yet that this clue works.

### Mobile captures

| A · The empty place | B · A familiar face |
| --- | --- |
| ![Eumaeus looks down beside a stool.](013/A-welcome.jpg) | ![Eumaeus raises his eyes to the stranger.](013/B-welcome.jpg) |
| ![A private question by the fire.](013/hearth.jpg) | ![An embrace at the well.](013/well-result.jpg) |

### Verification

The deterministic tests start from each welcome with and without discovering the well. Counts describe reachable paths, including alternative replies at dawn. They cannot predict how often a person will make a choice.

| Start | Secret reunion | Missed reunion | Trusted household | Uneasy alliance | Dangerous rumour |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 2,974 | 4,643 | 502 | 781 | 0 |
| B | 12,160 | 24,229 | 4,771 | 4,665 | 901 |

No name reaches the farmhand from A. Checks also cover the two shortcuts, a return to Athena, a saved doubt followed by proof, the earlier public disclosure, the combined dawn conversation and leaving early. Both guests can earn the loom story and private recognition in the original three errands. Earlier chapter tests through the contest passed.

All three public links returned HTTP 200 without authentication. Each served the identical 856,209-byte release. The regular game and the v0.11 and v0.12 pages still match their earlier releases.

In touch-enabled Chromium at 390 × 844, the first local pass exercised both shortcuts. A close-up placed the two characters too close together at the hearth. The revised layout puts them on opposite sides. The captures above show the updated scene. Reload kept the recognition from B, returning to A restored just the loom discovery, and replay brought back A’s welcome. On the published build, a signed-out phone-sized browser confirmed both opening exchanges and their different replies when approaching Eumaeus. These checks used emulation. Performance on a physical phone remains unmeasured.

Reproduce on the experiment branch with Node 22.12+ and Chromium. Use `CHROMIUM` to specify the executable if needed. The separate build directory leaves the regular game alone.

```sh
npm ci
npm run test:story
FACE_OUT=/tmp/ithaca-face npm run standalone
FACE_OUT=/tmp/ithaca-face node face.mjs
GAME_URL=https://petroslafaz.github.io/odysseygame/face/ CHECK_LINKS=1 node face.mjs
```

### Models and usage

| Work | Requested model and effort | Completed / attempted |
| --- | --- | ---: |
| Lead | Existing chat | One session |
| Independent reviews | GPT-6.2 Sol · Medium | 3 / 3 |
| Blind first impressions | GPT-6 Luna · Low | 10 / 10 |

The launcher accepted explicit model and reasoning settings for the 13 delegated tasks. Independent runtime confirmation, token counts and credits were unavailable. The scripted tests use local code.

**Decision open.** No human findings yet. Watch whether a player can turn a first impression into a meaningful choice, and whether a different arrival changes their prediction.

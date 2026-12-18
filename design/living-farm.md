# The living farm · v0.11 playtest

**Question** — Can a player find privacy and predict who will hear them?

Start at the farm with `?farm=1`. Walk with a tap or the arrow keys. Use **Pause → Replay from the farm** for a fresh trial. The farm link resumes the experiment in its own save slot. Keep [v0.10](https://petroslafaz.github.io/odysseygame/?v=0.10) as the comparison.

**Give the player only this prompt**

> You’re home in disguise. Find out whether you can trust the swineherd. What would you do first?

Keep the [illustrated observation card](living-farm-study.pdf) with the facilitator. Watch where they walk before opening Options. When they consider speaking, ask who might hear. Afterward, ask what changed. On replay, ask them to try the same words somewhere else. Record their first hesitation and whether they found the alternative unaided, with a hint or only after being shown. Avoid naming the well or pointing at the listener.

## Producer notes · spoilers

Keep the three errands and the route to town. The farmhand’s hat, Eumaeus’s movements, a path of pale stones and the new camera framing carry the clues. Only two nearby labels appear. Options still lists destinations. Late afternoon warms the yard and dusk lights the lamps.

| Try | Look for |
| --- | --- |
| Reveal your name in the yard first, then listen in the grove | The farmhand heads for the skiff. You can catch him there before spending another action. If you listen in the grove instead, the rumour spreads and a suitor moves closer. |
| Reveal your name by the well first, then listen in the grove | The same claim costs the same time. Eumaeus doubts you, but the farmhand never hears. |
| Mend the pen, visit the well and show your scar | The swineherd recognises you. Leave and come back to find bread for two. |

The well meeting, farmhand and lookout are inventions. In Homer the early farm encounter is in Book 14 and Eumaeus sees the scar in Book 21. The journal distinguishes them. The village clue experiment stays separate.

## Reproduce

- `npm run test:story` checks both versions of the first claim, early recognition, and all five farm outcomes with and without the well.
- `FARM_OUT=/tmp/farm-playtest npm run standalone` also makes a self-contained farm entry point. The normal build still starts on the beach.
- `node living-farm.mjs` runs simulated touch, cancellation, reload, public and private outcomes, and the return visit. Set `SHOTS` to a folder for portrait and landscape captures. Use `GAME_URL` pointing at the farm entry for an HTTP check in a fresh test browser.
- `node chapter.mjs` exercises the five existing farm outcomes. Scripted routes test reachability. Only observation with fresh players can answer the study question.

## First checks · 14 December

- The simulation reached all five endings across 8,218 terminal paths. In matched runs, the yard led to **A dangerous rumour** and the well to **An uneasy alliance**. Mending the pen and then showing the scar in private led to **A trusted household**.
- In touch-enabled Chromium at 390 × 844, a single tap on the stones reached the well without a menu or a spent action. Leaving the conversation was free. Reloading the farm entry restored the discovery at the well. At 844 × 390 the player returned at dusk and found the meal.
- This is a design exploration. Adjustments to the framing, paths, lighting and the people happen together. The build cannot establish which change affects discovery, or how it feels on a physical phone.

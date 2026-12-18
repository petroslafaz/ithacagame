# Types of work and process glossary

[Design principles](design-principles.md) · [Working method](working-method.md) · [Homeric backbone](homeric-backbone.md) · [Design log](design-log.md)

Name the type of work before starting. If a request fits two types, split it. If you cannot tell, ask Petros one question.

## The four types

| Type | Example | Steps | Done when |
| --- | --- | --- | --- |
| **Fix** | Argos does not appear after a reload | Reproduce, fix, add or run a scripted check | The check passes and the cause is stated. No log entry unless a rule changed. |
| **Polish** | Improve how the character walks | Change the build, capture before and after, publish to a Pages folder | Petros plays old and new side by side and prefers the new one. Keep the previous build playable. |
| **Episode** | A new stretch of the story, such as the beggar at the hall | 1. Read the [backbone](homeric-backbone.md) for those books and label each beat *Homer*, *inference* or *invented*. 2. Write it in Ink and play it through. 3. Check it against the [principles](design-principles.md). 4. Port it to the 3D game in the v0.13 look. 5. Publish to a new Pages folder. 6. Send Petros a phone note. | Petros has played it and chose keep, revise or discard. |
| **Rule change** | How gifts, suspicion or consequences work | Write it as a hypothesis in an [experiment file](working-method.md), play it in Ink, run the principle tests, port, publish | Same as an episode, and the experiment file records the decision and its reason. |

Ink is for judging the story and its consequences. The 3D game decides how it feels, so Petros plays the 3D build before anything ships. The 3D game does not use Ink. Its story lives in `src/story/` and is kept in step with the separate Ink copy by hand, so say in the PR which side changed.

## What the checks can and cannot do

- `npm run check:principles` reads only the lines you added. It rejects wording such as errand, quest, score, unlock, or a message that says suspicion rose. It cannot tell whether a mechanic is artificial. That is the principle tests' job and Petros's.
- Scripted checks (`npm test` and the `test:*` scripts) show that paths work. They cannot show that anyone wanted them.

## Process glossary

| Term | Meaning |
| --- | --- |
| **Hypothesis** | A feature written as "if we change this, players will do or predict that, because…". Each feature starts as one. |
| **Experiment** | One hypothesis with one question, in `design/experiments/NNN-name.md`. |
| **Episode** | A self-contained stretch of play tied to books of the poem. |
| **Build** | A version of the game published on its own Pages folder. Never overwrite an earlier build. |
| **Pages folder** | A path under petroslafaz.github.io/odysseygame/ where a build or preview lives. |
| **Preview** | A build published automatically from a branch, under `h/<branch>/`. |
| **Scripted check** | A headless test run by a script. No model judgement. |
| **Playtest** | Someone plays a build with no help. Petros's play decides keep, revise or discard. |
| **Blind visit** | A playtest by a fresh AI player given only a motivation. Optional. |
| **Phone note** | The short message to Petros: what changed, why, what to play, what checks found, assumptions. |
| **Idea ID** | A stable ID in the design log. Never renumber. |
| **Domain terms** | Suspicion, mētis, xenia, departure and the rest are in the [domain glossary](design-principles.md#domain-glossary). |

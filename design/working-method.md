# How we test an idea

[Game brief](game-brief.md) · [Design log](design-log.md) · [Player motivations](player-attitudes.md)

**One question per experiment.** Start with something a player did or said. Decide what would change our minds before writing code. Keep the discussion, evidence and eventual decision together in one Markdown file. Link it from the log using the existing idea ID.

## Design lenses

We borrow nine lenses from Jesse Schell's *The Art of Game Design*. Use them at three moments. They guide judgement and do not replace it. Names are given from memory, so check the wording against the book.

1. **Before building (feature card).** Write three lines before the first scene: the **Essential Experience** (one sentence on what the player should feel), the **Problem Statement** (a problem to solve, not an errand), and the biggest risk with the cheapest test (**Risk Mitigation**).
2. **While writing a scene (scene check).** Before porting to 3D, check five lenses: **Endogenous Value** (the world cares, no bolted-on reward), **Meaningful Choices** (options differ and show a visible result), **Curiosity** (a question is planted and will be paid off), **Secrets** (who knows what is written down) and **Indirect Control** (the cunning choice is the natural one, with no invisible walls).
3. **After playing a build (playtest review).** Use the **Interest Curve**: note where interest rose, dipped and recovered across beach, farm and Telemachus, then judge the dip against the essential experience. Record the outcome in the design log.

Optional: **Resonance** (does a departure from Homer still feel like the poem), **Flow** (pacing drags) and **Player** (who is this for).

## 1 · Write the smallest test

Copy these headings into `design/experiments/NNN-short-name.md`. [The Stranger](experiments/012-the-stranger.md) is a worked proposal.

| Heading | What to capture |
| --- | --- |
| Status and question | Idea ID, date, build or proposal, one question in the player’s words |
| Observation | What happened, who saw it and what remains uncertain |
| Hypothesis | If we change this, players will do or predict that, because… |
| Change and constants | One difference between A and B. Name the route, costs, options and cues held fixed. |
| Evidence to seek | Neutral prompt, first hesitation, sign of success, sign of failure, what counts as unobserved |
| Models and usage | Record [settings and usage](#model-settings-and-usage) as each batch finishes. |
| Results and decision | Separate the kinds of evidence below. Petros chooses keep, revise or discard, with a reason and date. Leave open until then. |

## 2 · Ask for three independent reads

Before implementation, give each reviewer the same proposal and relevant build, separately. Collect **up to three observations each** before sharing any of the other answers. Ask for a specific scene, the supporting evidence, the consequence they suspect and the smallest way to check it. Keep disagreements visible.

- **Game designer** · What could I predict or choose here? Is one route always better? Can I recover?
- **Homer scholar** · Which book supports this moment? Where have we invented something? Do the characters’ motives hold?
- **Narrative designer** · What does each person know? Does a later line remember what happened? What does the scene show before it explains?

AI reviews offer hypotheses and can identify contradictions in the rules. Verify claims against the build or the poem. Keep reviewers separate from blind players.

## 3 · Play, then compare

1. **Scripted checks** establish which paths work. Exercise branches, saves and reloads. Record the version, entry point and fixed camera captures at two times of day when checking a build. A script can find a broken choice. It cannot tell us whether anyone wanted it.
2. **Blind AI visits** explore unexpected routes. Run the [five motivations](player-attitudes.md) independently on a phone-sized browser. Use new players for each variant. Record the first action, first hesitation, expectation and visible outcome. Be explicit about menus, hints and screen limitations.
3. **Human visits** decide the design question. Start with three fresh players per version, one version per person. Let them act before asking what happened. Check a prediction on replay. Record help given. For children, arrange adult supervision and required consent. Keep personal details out of the repository.

For the existing observation sheet, score **Find**, **Explain** and **Choose** separately. Use 2 for unaided, 1 with a hint, 0 for unable after an attempt. Leave unobserved items blank. A deliberate refusal is a choice. Keep it distinct from being stuck. With small samples report the routes and reasons. Human findings take precedence over AI predictions.

## 4 · Decide and leave a trail

Give Petros a phone-screen note covering what changed, why, what to play, what the checks found and any assumptions. Allow about 30 minutes for the note, the changed scene and one persona task. Add the decision and its reason to the experiment and the [log](design-log.md). Leave unrelated ideas in the backlog.

Keep previous versions playable. For approved playtests use a versioned link, a separate save and a signed-out phone check. The [Living Farm pilot](experiments/011-living-farm.md) shows what the process found in a build that already existed.

## Model settings and usage

| Work | Requested model | Reasoning |
| --- | --- | --- |
| [Design and implementation](../.codex/agents/ithaca_builder.toml) | `gpt-6.3-astra` | High |
| [Independent expert review](../.codex/agents/ithaca_reviewer.toml) | `gpt-6.2-sol` | Medium |
| [Blind player visit](../.codex/agents/ithaca_player.toml) | `gpt-6-luna` | Low |
| Scripted checks | Local scripts | No model calls |

Use the builder setting when selecting the lead for an experiment. A running chat keeps its own model. Record any difference and avoid starting a second lead just to change models. Keep the same player model and effort across A and B.

The [helper](agents.py) uses Python 3.11 or later. It reads the role files and prints arguments for one delegated task. It makes no paid calls. Check the available model list first. If a requested model is unavailable, record the substitution. Use another low-effort vision model for both variants if necessary. If none is available, flag the missing visits.

```sh
python3 design/agents.py reviewer homer_13 "Check the proposed scene against the assigned book and build."
python3 design/agents.py player visit_01 "Get home as quickly as possible. Avoid unnecessary conversations."
```

Include the actual materials for each reviewer. For players add only neutral controls, the isolated browser entry and reporting instructions. Pass the returned JSON to the agent launcher. Each task starts without the parent conversation. A fresh save and a separate browser session are still necessary.

### Experiment record

Copy the table into each new experiment. Record attempts and completions separately. Split rows when settings change. Use **unavailable** for unreported fields. Keep actual usage separate from requested settings.

| Work | Requested model and effort | Confirmed model and effort | Completed / attempted | Input | Cached input | Output | Credits | Source and scope |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead | | | | | | | | |
| Reviews | | | | | | | | |
| Visits A | | | | | | | | |
| Visits B | | | | | | | | |

Use direct session counters where available. For a single local `codex exec --json` run, pipe its event stream through `python3 design/agents.py usage`. Only completed turns contribute counts. Mark interrupted or missing runs. Count cached input once within input. Keep session totals separate if they already include delegated work. Never infer credits from tokens. Keep raw event streams and personal details out of Git.

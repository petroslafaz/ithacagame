# Ithaca · rules for agent sessions

Petros decides what is fun, what is faithful and what ships. A new Odysseus game: the player comes home to Ithaca and may leave Homer's path, with the poem as the backbone.

## Before any design or story work

1. Read [design/design-principles.md](design/design-principles.md). The short version:
   - Homer is the backbone, not the rails. Consult [design/homeric-backbone.md](design/homeric-backbone.md) before writing or changing a scene, and label each consequence *Homer*, *inference* or *invented*.
   - **No artificial mechanics.** No errands, quests, points, XP, coins, collectables, pressure timers or unlock gates. If you cannot say who in the world notices and why, cut it.
   - **Consequences show in the world** (gossip, clothing, a servant's look). No pop-ups, meters or "suspicion increased" messages.
   - Suspicion, mētis and xenia are hidden variables. Never show numbers or bars to players.
2. Restate the request before starting, in a few lines, using the [craft vocabulary](design/design-principles.md#craft-vocabulary). Petros need not use the terms: translate his plain feedback.
   - **Where:** episode, scene, beat.
   - **What:** the discipline (dialogue, narrative design, mechanics, staging, aesthetics and so on).
   - **Why:** the intended player experience, and any lenses that apply ([design lenses](design/working-method.md#design-lenses)).
   - **How:** the work type below.
   - **Preserve:** what must not change (choices, consequences, timing, who knows what). If the change would alter these, say it is a rule change.
3. Name the [type of work](design/work-types.md): fix, polish, episode or rule change. Follow its steps.
4. Use the glossary words as defined in [design-principles.md](design-principles.md#domain-glossary) and [design/work-types.md](design/work-types.md).

Polish and fixes need no experiment file and no principles reading beyond the headline rules.

## How work is run

- Treat each feature as a hypothesis: write it in Ink, play it through, port it to the 3D game in the v0.13 look, publish to a new Pages folder, and hand Petros a phone note. See [design/working-method.md](design/working-method.md).
- Work in a branch and open a PR. CI publishes a preview at `h/<branch>/`. Never overwrite an earlier build.
- When a design decision or build changes, update [design/design-log.md](design/design-log.md) in the same change. Keep idea IDs.
- Keep player details private. No tracking, backend, accounts or live AI dialogue without a separate decision from Petros.

## Checks

- `npm run check:principles` rejects banned wording in lines you add. CI runs it, and a Claude Code hook runs it before `git commit`. It catches wording only. Judge the design yourself with the tests in the principles file. Use `principles-ok: reason` on a line for a genuine false hit.
- `npm test` and the `test:*` scripts are the scripted checks. Run only what failed while fixing.

## Known debt

Older text already uses "errand" (`src/story/village.ts`, `src/story/morning.ts`, `src/story/palace.ts`). The check ignores existing lines. Remove them when those scenes are reworked. Do not copy the pattern.

## Where things are

`src/` is the 3D game, in four folders: `world/` (island, scenery, props), `people/` (characters and routines), `story/` (chapters, scenes, the Ink adapters) and `ui/` (story desk, frame rate), plus `main.ts` and the renderer at the top. Tests are in `tests/` (`logic/` without a browser, `browser/` with Playwright) and tools in `scripts/`. Ink sources are in `narrative/`. `narrative/Ithaca.ink` is a standalone copy of the story, kept in step with `src/story/` by `npm run test:agree`; `eumaeus` and `rumour` are compiled to JSON and read by the game. `design/` holds the brief, principles, backbone, log and experiments.

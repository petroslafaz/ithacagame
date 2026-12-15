# Ithaca

For a blind playtest, use only the assigned motivation, game and neutral visit instructions. Skip all project reading. Independent reviewers use only their assigned materials. Neither role updates the log.

For design and implementation, start with the [game brief](design/game-brief.md), [design log](design/design-log.md) and latest available experiment and playtest notes. Check the [mood board](design/Ithaca-mood-board.pdf) for visual changes.

Use the [working method](design/working-method.md) for design experiments. Keep one question per experiment. Keep independent reviews separate from [blind player visits](design/player-attitudes.md).

When a design decision, experiment or build changes, update the log in the same change. Preserve existing idea IDs. Distinguish proposals, producer feedback, scripted checks, AI observations and human findings. Record the reason when a decision changes. Keep player details private.

## Experiment models and usage

Use the [project model settings](design/working-method.md#model-settings-and-usage) for future Ithaca experiments. For delegated work run `python3 design/agents.py ROLE TASK "assignment"` and use its JSON as the spawn arguments. Give each player and reviewer a fresh context. Never silently inherit High for a simulation. Record requested and confirmed settings, run counts and available usage in the experiment Markdown. Preserve partial results when interrupted.

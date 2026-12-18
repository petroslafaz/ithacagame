// Ithaca · Book 14 · What the farmhand hears, and where his story goes.
// The game asks the questions and Ink decides. Each knot below is called
// from src/rumour.ts. In Inky, "in earshot" is always true unless you change it.
//
// Keep the variable names. The game copies them in before a knot runs and
// reads "word" back afterwards. The watcher on the road walks toward the gate
// when "word" is "spread". Nothing else about the world lives in this file.

EXTERNAL farmhand_in_earshot()

VAR word = "quiet"          // quiet, overheard, stopped or spread
VAR turn = 0                // actions spent so far, after this one
VAR private_claim = false   // Odysseus gave his name at the well
VAR heard_now = false       // set by name_spoken, read by the game

=== function farmhand_in_earshot()
// Fallback for Inky. The game replaces this with a question to the world.
~ return true

// Odysseus has just said his name aloud.
=== name_spoken ===
~ heard_now = farmhand_in_earshot()
{ heard_now:
    ~ word = "overheard"
}
-> END

// An action has ended and the clock has moved on.
=== action_done ===
{ turn >= 2 and word == "overheard":
    ~ word = "spread"
    Too late. The lad took your name to town. A suitor watches the road.
- else:
    { turn == 2 and word != "stopped":
        The farmhand has left for town.
    }
}
-> END

// The player left for town before the reunion.
=== road_taken ===
{ word == "overheard":
    ~ word = "spread"
}
-> END

// The journal line under "Word in town".
=== function town_note()
{ word:
- "spread":
    The suitors have heard a rumour of your return.
- "overheard":
    The lad knows your name. Reach the skiff before dusk.
- "stopped":
    The farmhand agreed to keep quiet.
- else:
    { private_claim:
        Only Eumaeus heard you at the well. The road is quiet.
    - else:
        No word of your return has reached town.
    }
}

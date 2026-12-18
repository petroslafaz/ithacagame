// Ithaca · Book 14 · Eumaeus's welcome and the first question in the yard.
// Press Play in Inky and choose an arrival. Edit the words before each #.
// Keep the tags and the text inside quotes in the conditions intact.

VAR arrival = "masked"
VAR visit = "masked"
VAR in_game = false

+ [Arrive in Athena’s disguise]
    -> welcome
+ [Arrive in my own face]
    ~ arrival = "bare"
    ~ visit = "bare"
    -> welcome
+ [Arrive openly, then return in disguise before speaking]
    ~ arrival = "bare"
    ~ visit = "late"
    -> welcome

=== welcome ===
Here, stranger. Share my bread. Zeus watches over every guest. # speaker:Eumaeus # id:bread
{ arrival == "bare":
    For a moment there, I nearly called you by his name. # speaker:Eumaeus # id:familiar
- else:
    Twenty years, and I still set a place for him. # speaker:Eumaeus # id:place
}
My son Telemachus is due at dawn. Will I know him when I see him? # thought:Odysseus # id:dawn
Up to three errands before nightfall. Take the east road to leave without him. # guidance # id:errands

// The game gives control back to the player here.
{ in_game: -> END }
+ [Speak to Eumaeus] -> yard
+ [Keep exploring] -> END

=== yard ===
{ visit:
- "masked":
    I could tell you about him by the fire. But who are you, stranger? # speaker:Eumaeus # id:fire
- "bare":
    Who are you? Careful, that lad hears everything. Beyond the olives, I draw water alone. # speaker:Eumaeus # id:olives
- "late":
    There’s something familiar about you. I draw water alone beyond the olives. Who are you, stranger? # speaker:Eumaeus # id:voice
- else:
    The lad’s gone down to the bay. Just us now. Who are you, stranger? # speaker:Eumaeus # id:bay
}

+ [Tell a Cretan tale # action:tale]
    You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.” # result # id:crete
    -> END
+ [Reveal my name # action:reveal]
    { visit == "bare":
        “I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand. # result # id:heard
    - else:
        “I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name. # result # id:private
    }
    -> END
+ [Keep exploring # action:leave]
    -> END

// ITHACA   •   The homecoming   •   Books 13–21
// Standalone story edition 0.13.4, based on the 0.13.3 game.
// Open this one file in an Ink player. No includes, game bindings or assets.
// Start at the bay for a continuous run. Later starts supply a possible past.
// Repeatable choices replace walking. A thought belongs to Odysseus alone.
// Each chapter ends with an optional comparison with the poem.
// Restart the player for a clean run. Search for === to find scenes.

VAR f_athena = false
VAR f_counted = false
VAR f_looked = false
VAR f_gifts = false
VAR f_bare = true
VAR f_seen = false
VAR f_late = false
VAR f_called = false
VAR f_rope = false
VAR f_helped = false
VAR f_observed = false
VAR f_tale = false
VAR f_claim = "none"
VAR f_word = "quiet"
VAR f_suspicion = 0
VAR f_turn = 0
VAR f_heard = false
VAR f_weaving = false
VAR f_asked = false
VAR f_well = false
VAR f_private = false
VAR f_helpSon = false
VAR f_result = "secret"
VAR f_early = false
VAR f_supplied = false
VAR f_met = false
VAR f_atWell = false
VAR f_trust = false
VAR f_empty = false
VAR f_listening = false
VAR f_proof = false
VAR v_escort = false
VAR v_exposed = false
VAR v_response = ""
VAR v_used = 0
VAR v_water = false
VAR v_help = false
VAR v_bread = false
VAR v_heard = false
VAR v_calmed = false
VAR v_message = false
VAR v_arrival = ""
VAR v_watched = false
VAR v_ally = false
VAR p_companion = false
VAR p_attention = 0
VAR p_wine = "none"
VAR p_herald = false
VAR p_side = false
VAR p_uninvited = false
VAR p_song = true
VAR p_verse = false
VAR p_prince = false
VAR p_meeting = false
VAR p_support = false
VAR p_alms = false
VAR p_heard = false
VAR p_knows = true
VAR p_fate = "dusk"
VAR p_serving = false
VAR p_invited = false
VAR a_left = 2
VAR a_clue = false
VAR a_maidGone = false
VAR a_son = true
VAR a_visited = false
VAR a_claim = false
VAR a_proof = false
VAR a_told = false
VAR a_leak = false
VAR a_known = false
VAR a_result = "dawn"
VAR a_spokeLate = false
VAR a_delay = false
VAR m_left = 3
VAR m_used = 0
VAR m_grain = false
VAR m_milled = false
VAR m_prayer = false
VAR m_red = false
VAR m_helped = false
VAR m_loyal = false
VAR m_recognised = false
VAR m_plot = false
VAR m_spoke = false
VAR m_cover = false
VAR m_exposed = false
VAR m_result = "omen"
VAR c_son = true
VAR c_seen = false
VAR c_people = false
VAR c_friend = false
VAR c_trust = false
VAR c_away = false
VAR c_sign = false
VAR c_met = false
VAR c_herds = false
VAR c_queen = false
VAR c_asked = false
VAR c_heard = false
VAR c_turn = 0
VAR c_result = "denied"
VAR c_hearing = false

-> contents

=== contents ===
ITHACA
The homecoming of Odysseus
+ [Begin at Phorcys Bay] -> shore
+ [Start at a chapter] -> chapters

=== chapters ===
These starts supply a previous journey. Begin at the bay to make every choice yourself.
+ [14 · Eumaeus’s welcome · disguised]
    ~ f_bare = false
    -> supplied_farm
+ [14 · Eumaeus’s welcome · undisguised] -> supplied_farm
+ [15–16 · The crossing and the reunion]
    ~ f_bare = false
    ~ f_gifts = true
    ~ f_athena = true
    ~ f_tale = true
    ~ f_turn = 3
    Story so far · A disguised guest has told Eumaeus a Cretan tale.
    -> crossing
+ [17 · The village] -> sample_village
+ [17 · Argos and the palace] -> sample_palace
+ [19 · Penelope and the scar] -> sample_night
+ [20 · Dawn] -> sample_dawn
+ [21 · The bow contest] -> sample_contest
+ [Compare earlier farm dialogue] -> earlier
+ [Back] -> contents

// For script review only. These older variants are not part of the current run.
=== earlier ===
Earlier versions · The welcome before the bread scene
+ [Call to Eumaeus]
    Eumaeus · I heard you shout just in time. Give them a wide berth.
    -> older_bread
+ [Crouch without a disguise]
    Eumaeus · Quick thinking, stranger. They nearly tore you to pieces.
    -> older_bread
+ [Crouch in disguise]
    Eumaeus · Quick thinking, old man. They nearly tore you to pieces.
    -> older_bread
+ [Other early responses]
    In the yard · Who are you, stranger? Mind your words. The lad in the straw hat carries every story to town.
    Overheard · “Another false king!” The farmhand heard you. Catch him at the skiff before your next errand.
    At the well · “I’ve fed too many false kings.” Eumaeus draws back. No one else heard your name.
    With proof · He touches the scar. “My king.” He sets out bread for two. “Let the boy hear it from you.”
    -> compare_done
+ [Back] -> chapters

=== older_bread ===
Eumaeus · The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers.
Odysseus thinks · My son Telemachus is due at dawn. Will I know him when I see him?
Up to three errands before nightfall. Take the east road to leave without him.
-> compare_done

=== compare_done ===
+ [Compare another line] -> earlier
+ [Back to chapters] -> chapters

=== supplied_farm ===
~ f_gifts = true
~ f_athena = true
~ f_supplied = true
Story so far · Eumaeus drove off the dogs.
-> bread

// BOOK 13   •   Phorcys Bay

=== shore ===
13 · An unknown shore
A grey mist lies on the sand. You wake wrapped in the linen and rug the Phaeacians laid over you. The ship that brought you is gone.
Odysseus thinks · Where have they left me? I know nothing of this shore.
-> waking

=== waking ===
+ {not f_counted} [Count the gifts]
    ~ f_counted = true
    Beside an olive tree lie the tripods, the cauldrons, the gold and the woven cloaks. Nothing has been taken.
    Odysseus thinks · Whatever land this is, no one has robbed me yet.
    -> waking
+ {not f_looked} [Look into the mist]
    ~ f_looked = true
    The mist hides the hills. A bay, the black shape of a boat, a path that climbs out of sight.
    Odysseus thinks · The Phaeacians swore to take me home. Have they left me among strangers?
    -> waking
+ [Call out]
    A young shepherd comes down the sand, fine-handed as a king’s son, a cloak folded on his shoulders.
    -> shepherd

=== shepherd ===
Odysseus · Friend, you are the first I have met here. Do not harm me or these goods. What land is this?
Shepherd · You must come from very far away. Even in Troy they know the name of Ithaca.
Odysseus · Ithaca! I heard of it in Crete, before I fled …
+ [The mist lifts]
    ~ f_athena = true
    Athena · A Cretan now? Even at home you can’t resist a good lie.
    Odysseus · Athena! Is it truly home?
    The mist thins. The olive tree, the bay of Phorcys, the cave of the Nymphs.
    Odysseus thinks · Twenty years away. What has become of my house?
    Athena · Look again. Let’s hide your gifts there.
    -> cave

=== cave ===
+ [Hide the gifts]
    Odysseus · Every piece of gold, every cloak. The Phaeacians left it all.
    Athena · Help me roll the stone across the entrance. No one will find them.
    -> stone
+ [Climb now · Leave the gifts] -> climb

=== stone ===
+ [Roll the stone]
    ~ f_gifts = true
    You roll the stone across the entrance.
    -> disguise
+ [Climb now · Leave the gifts] -> climb

=== disguise ===
+ [Return to Athena]
    Athena · Suitors feast in your halls. Penelope puts them off, but they’re eating through your wealth.
    Athena · Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son.
    Odysseus · Then give me a face that no one knows.
    -> accept
+ [Climb as I am] -> climb

=== accept ===
+ [Accept disguise]
    ~ f_bare = false
    Odysseus thinks · My hands … an old man’s hands. Even my own son would pass me by.
    -> climb
+ [Climb as I am] -> climb

=== climb ===
{not f_gifts:
    ~ f_suspicion += 1
}
{f_bare: You climbed in your own face.{not f_gifts: The gifts still lie on the shore.}}
+ [Climb to the farm] -> dogs
+ [Homer’s account · Book 13]
    Athena appears as a young shepherd. Odysseus invents a Cretan past. They hide his gifts in the cave of the Nymphs before she disguises him.
    Your journey · {f_bare:You climbed without a disguise. {f_gifts:The gifts are safe.|You left the gifts in sight.}|You hid the gifts and took the disguise, as in Homer.}
    Our adaptation · {f_bare:The game lets you climb in your own face and seek Athena’s help later. The farmhand is invented.|The game compresses the coastline. Athena’s owl is a visual clue. All dialogue is newly written.}
    -> to_farm

=== to_farm ===
+ [Climb to the farm] -> dogs

// BOOK 14   •   Eumaeus's farm

=== dogs ===
14 · The swineherd
Four dogs rush out barking. The swineherd looks up from his work.
+ [{f_bare:Crouch low|Crouch & drop staff}] -> rescue
+ [Call for help]
    ~ f_called = true
    -> rescue

=== rescue ===
Eumaeus · Back! Away with you!
-> bread

=== bread ===
~ f_seen = f_bare
Eumaeus · Here, stranger. Share my bread. Zeus watches over every guest.
Eumaeus · {f_bare:For a moment there, I nearly called you by his name.|Twenty years, and I still set a place for him.}
Odysseus thinks · My son Telemachus is due at dawn. Will I know him when I see him?
Up to three errands before nightfall. Take the east road to leave without him.
+ [Explore the farm] -> farm

=== farm ===
~ f_listening = f_turn == 0 and f_bare
~ f_empty = not f_seen and f_claim == "none" and f_suspicion == 0
~ f_trust = f_helped and f_suspicion == 0
~ f_proof = f_trust and f_observed
Eumaeus’s farm · {3 - f_turn} {f_turn == 2:errand|errands} left
+ {f_word == "overheard"} [Stop the farmhand] -> stop_hand
+ {f_word != "overheard" and f_turn < 2 and not f_heard} [{f_listening:Meet the farmhand|Visit the skiff}] -> skiff
+ {f_bare} [{f_athena:Speak to Athena|Speak to the shepherd} · Free] -> late_mask
+ {not f_helped and not f_rope} [Search the beach · Free] -> rope
+ {not f_helped} [Mend the pen{f_rope: · Free}] -> pen
+ {not f_observed} [Watch from the olives] -> prayer
+ {f_claim == "none" and (not f_tale or f_proof)} [Speak to Eumaeus] -> yard
+ {not f_well} [Follow the stepping stones · Free]
    ~ f_well = true
    A well behind the olives. From here I can barely hear the yard.
    Behind the wall, the voices in the yard fade.
    -> farm
+ {f_well and f_claim != "known" and (f_seen or (f_claim == "none" and (not f_tale or f_trust)))} [Speak by the well] -> well
+ {not f_asked} [Sit by the fire] -> fire
+ [Rest at the hut] -> rest
+ [Look around · Free] -> farm_notes
+ [Leave for town · Miss the reunion] -> leave_farm

=== farm_notes ===
Odysseus thinks · Who can I trust before nightfall?
{f_supplied:Story so far · The gifts were hidden. {f_seen:Odysseus reached the farm in his own face.|Athena disguised Odysseus before the climb.}{f_late: You returned for a disguise.}}
{f_seen:Over bread, Eumaeus almost called me by another name.|Eumaeus still sets a place for his absent master.}
{f_seen and not f_supplied:You climbed without a disguise. {f_late:You went back to Athena for one. }{f_gifts:The gifts are safe.|You left the gifts in sight.}}
{f_word == "overheard":The farmhand leaves with your name after the next action.|Walk and inspect freely. Each commitment uses one action unless marked free.}
Eumaeus · {f_claim == "known":He knows your name and has pledged his help.|{f_suspicion > 0:He’s wary of you and protective of the prince.|{f_claim == "doubted":He doubts your claim but won’t turn you away.|{f_trust:He trusts you as a guest. Your name is still safe.|He offers shelter to a stranger. His confidence must be earned.}}}}
Telemachus · {f_suspicion > 0 or f_word == "spread":Eumaeus fears for his safety. Expect a wary welcome.|{f_bare:He was a baby when you left. Will he know you?|He hasn’t seen through your disguise.}}
Word in town · {f_word == "spread":The suitors have heard a rumour of your return.|{f_word == "overheard":The lad knows your name. Reach the skiff before dusk.|{f_word == "stopped":The farmhand agreed to keep quiet.|{f_private:Only Eumaeus heard you at the well. The road is quiet.|No word of your return has reached town.}}}}
+ [Look inside]
    Odysseus thinks · A bed of brushwood. The smoke smells of olive wood.
    -> farm
+ [Watch the pigs]
    Odysseus thinks · He keeps the pen in good repair. Whom does he expect to come home?
    -> farm
+ [Keep exploring] -> farm

=== stop_hand ===
He’s untying the skiff. Give him your last silver to keep the story out of town?
+ [Buy his silence]
    ~ f_word = "stopped"
    {f_bare:The lad pockets your silver. “I saw a traveller. That’s all.” Your name is safe. Eumaeus still has doubts.|The lad pockets your silver. “One old beggar on the hill. That’s all I saw.” Your name is safe. Eumaeus still has his doubts.}
    -> spend_farm
+ [Leave it] -> farm

=== skiff ===
The lad knows every sailor in the bay. Ask him why the harbour is so quiet?
+ [Ask about ships]
    ~ f_heard = true
    “The suitors took a ship to lie in wait for the prince.” You can warn Telemachus that his enemies may follow him home.
    -> spend_farm
+ [Leave it] -> farm

=== late_mask ===
Athena · {f_athena:A familiar face draws eyes. Shall I give you the face of an old beggar?|You walked past a goddess, Odysseus. Shall I give you a face no one here will know?}
+ [Take the disguise]
    ~ f_bare = false
    ~ f_late = true
    ~ f_athena = true
    {f_word == "quiet":Athena brushes your cheek. Your back bends. A beggar’s staff rests in your hand.|Athena changes your face. The farmhand still remembers the name you gave.}
    -> farm
+ [Stay as I am] -> farm

=== rope ===
Odysseus thinks · {not f_gifts:The gifts still glint in the open. Hide them and bring the rope back for the pen?|A coil of good rope lies beside the cave. I could put it to use at the pen.}
+ [Take the rope]
    ~ f_rope = true
    {not f_gifts:
        ~ f_gifts = true
        ~ f_suspicion = MAX(0, f_suspicion - 1)
        You hide the gifts in the cave and take the rope. No riches left to give you away.
    - else:
        You take the coil. Mending the pen will cost no daylight.
    }
    -> farm
+ [Leave it] -> farm

=== pen ===
Odysseus thinks · {f_rope:The rope I found fits the gate. I can mend it in minutes.|The latch is fraying. Splicing it takes time. Perhaps there’s spare rope by the cave.}
+ [{f_rope:Use the rope|Splice the latch}]
    ~ f_helped = true
    ~ f_suspicion = MAX(0, f_suspicion - 1)
    {f_suspicion > 0:The gate holds. Eumaeus nods, but keeps watching you.|Eumaeus tests the knot and smiles. He beckons you closer to the fire.}
    {f_rope: -> farm}
    -> spend_farm
+ [Leave it] -> farm

=== prayer ===
Odysseus thinks · From here I can hear Eumaeus at his evening prayers. Should I stay a while?
+ [Listen quietly]
    ~ f_observed = true
    {f_claim == "doubted":“Zeus, send my master home.” He still hopes, even though he doubted me.|{f_claim == "known":Eumaeus sets aside the finest cut. “Zeus, let his son come home safely too.”|“Zeus, send my master home.” He’s loyal. If I earn his trust, my scar could prove my name.}}
    -> spend_farm
+ [Leave it] -> farm

=== yard ===
~ f_atWell = false
{
- f_proof:
    Eumaeus · I’d know my king by the old scar on his leg. We’re alone. You can speak freely.
- f_turn > 0:
    Eumaeus · You ask after Odysseus like a friend. Who are you, stranger?
- f_empty:
    Eumaeus · I could tell you about him by the fire. But who are you, stranger?
- f_seen:
    Eumaeus · {f_listening:Who are you? Careful, that lad hears everything. Beyond the olives, I draw water alone.|There’s something familiar about you. I draw water alone beyond the olives. Who are you, stranger?}
- else:
    Eumaeus · The lad’s gone down to the bay. Just us now. Who are you, stranger?
}
-> claim

=== well ===
~ f_atWell = true
~ f_proof = f_seen or f_trust
{f_seen:
    Eumaeus · {f_late:You have a different face, but I know that voice. My king carried a scar from a boar.|I’d still stand by my king. A boar left a scar on his leg. Could you be him?}
- else:
    Eumaeus · {f_proof:You mended my gate. I’ll hear you out. My king had a scar from a boar. Do you?|{f_turn == 0:Even that lad can’t hear us here. Now, stranger, who are you?|Only the olives are listening. Who are you, stranger?}}
}
-> claim

=== claim ===
+ {not f_tale and f_claim == "none"} [Tell a Cretan tale]
    ~ f_tale = true
    You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.”
    -> spend_farm
+ {f_tale and f_claim == "none"} [Keep my secret] -> farm
+ [{f_proof:Show my scar|Reveal my name}]
    { f_proof:
        ~ f_private = f_atWell
        {f_claim == "doubted":
            ~ f_suspicion = MAX(0, f_suspicion - 1)
        }
        ~ f_claim = "known"
        {f_atWell:He traces the scar and embraces you. “My king. Let the boy hear it from you.”|He traces the scar. “My king!” He embraces you. “Your son must hear it from you.”}
    - else:
        ~ f_claim = "doubted"
        ~ f_suspicion += 1
        {
        - f_atWell:
            ~ f_private = true
            “I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name.
        - f_listening:
            ~ f_word = "overheard"
            “I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand.
        - f_turn == 0:
            “I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name.
        - else:
            “Don’t trade on a dead man’s name.” Eumaeus steps back. “I’ll warn the boy.”
        }
    }
    -> spend_farm
+ [Keep exploring] -> farm

=== fire ===
Eumaeus · {f_suspicion > 0:I’ll share my bread. I won’t share the queen’s business with someone I can’t trust.|{f_empty:My master sat there. His wife still keeps his place, too.|{f_trust or f_observed:Come closer. What do you want to know of the queen?|The queen has troubles enough. Why would a stranger ask about her?}}}
+ [{f_suspicion > 0:Offer an apology|{f_empty:Ask about his wife|{f_observed:Mention his prayer|Ask about Penelope}}}]
    ~ f_asked = true
    {
    - f_suspicion > 0:
        ~ f_suspicion -= 1
        You apologise. “We’ve both known hard days,” he says. “I’ll speak more gently of you.”
    - f_empty or f_trust or f_observed:
        ~ f_weaving = true
        {f_empty:“Penelope unpicked her weaving each night to keep the suitors waiting. She bought her son time.”|“The queen still weeps for him. She unpicked her weaving each night to keep the suitors waiting.” Your son might listen if you speak of her.}
    - else:
        ~ f_suspicion += 1
        “What business is she of yours?” Eumaeus draws the door shut. He suspects you’re here for the suitors.
    }
    -> spend_farm
+ {f_claim != "known"} [Press for names]
    ~ f_asked = true
    ~ f_suspicion += 1
    “Who sent you to ask which servants are loyal?” Eumaeus turns away. He’ll keep you away from the prince.
    -> spend_farm
+ [Keep exploring] -> farm

=== rest ===
Odysseus thinks · If I take my place by the hearth now, the day’s opportunities will pass.
+ [Rest until morning]
    ~ f_turn = 2
    You settle by the fire and let the last of the daylight slip away.
    -> spend_farm
+ [Keep exploring] -> farm

=== spend_farm ===
~ f_turn += 1
{
- f_turn >= 2 and f_word == "overheard":
    ~ f_word = "spread"
     Too late. The lad took your name to town. A suitor watches the road.
- f_turn == 2 and f_word != "stopped":
     The farmhand has left for town.
}
{f_turn >= 3: -> cloak}
-> farm

=== cloak ===
Nightfall
+ [Seek shelter at the hut]
    Odysseus · One cold night outside Troy I had no cloak. Odysseus sent a man off on an errand so I could use the cloak he left behind.
    Eumaeus · A clever way to ask. Here, take my spare cloak for the night.
    -> next_sea
+ [Leave for town · Miss the reunion] -> leave_farm

=== next_sea ===
+ [The crossing] -> crossing
+ [Homer’s account · Book 14]
    Odysseus sits down and drops his stick. Eumaeus drives off four dogs, feeds him and hears a long Cretan tale. He lends him a cloak.
    Your journey · {f_supplied:Story so far · Eumaeus drove off the dogs. |{f_called:You called for help instead of crouching. |{f_seen:You crouched without a staff. |You dropped the staff. }}}
    {f_claim != "none":{f_private:{f_word != "quiet":You gave your name in the yard, then proved it by the well. |Only Eumaeus heard your claim at the well. }|You spoke your name early. }In Homer, Eumaeus recognises the scar in Book 21.|{f_tale:You told the Cretan story.|You kept your name secret without the Cretan story.}}
    Our adaptation · The empty stool and the early chance to prove your name are inventions. In Homer, Eumaeus sees the scar in Book 21.
    -> crossing

// BOOKS 15–16   •   The return of Telemachus

=== crossing ===
15 · The crossing
At sea · In Sparta, Athena warned Telemachus of the suitors’ ambush. His ship slips past them in the night.
Telemachus · Put me ashore here at first light. Take the ship on to town. I’ll go to the swineherd.
+ [Footsteps at dawn] -> dawn
+ [Homer’s account · Book 15]
    Athena warns Telemachus in Sparta. He avoids the ambush, lands away from town and sends his ship ahead.
    Your journey · Your son came home under Athena’s guidance. He needed no signal from shore.
    Our adaptation · We reuse Phorcys Bay to show a landing elsewhere on Ithaca. The game skips his companions’ stories and the prophet Theoclymenus.
    -> dawn

=== dawn ===
16 · Footsteps at dawn
Odysseus · Listen. Footsteps, yet not a bark. Look at their tails! A friend is coming.
Eumaeus · Telemachus! My sweet boy, you’re alive. Let me look at you.
+ [Join Telemachus] -> message
+ [Leave for town · Miss the reunion] -> leave_farm

=== message ===
Telemachus · {f_suspicion > 0 or f_word == "spread":Stay there, stranger. What do you want with me?|Stay seated, stranger. We’ll find room.}
Eumaeus · {f_claim == "known":A friend of our house, my boy. You can trust him.|{f_word == "spread":The farmhand’s taken this man’s claim to town. The suitors will hear.|{f_suspicion > 0:Be careful, my boy. I don’t trust his questions.|{f_helped:He mended my gate without asking for a thing.|A guest under my roof. I leave him in your care.}}}}
Telemachus · Go quickly, Eumaeus. Tell my mother I’m safe. Tell her alone.
+ {f_heard or f_weaving} [{f_heard and f_weaving:Tell of loom and ambush|{f_heard:Warn of the ambush|Speak of the loom}}]
    ~ f_helpSon = true
    Odysseus · {f_heard and f_weaving:Your mother undid the weaving to protect you. Now the suitors have a ship watching for you.|{f_heard:Those men at sea will be coming back. Don’t let them catch you on the road.|Your mother undid the web at night. She’s been protecting your place here.}}
    Telemachus · You’ve been listening. Perhaps I was too quick to judge you.
    -> visit
+ [{f_heard or f_weaving:Say nothing|Follow the dogs’ gaze}] -> visit
+ [Leave for town · Miss the reunion] -> leave_farm

=== visit ===
Athena · Your son can’t see me. But the dogs can. See how they shrink away?
Athena · {f_suspicion >= 2 and not f_helpSon:He won’t stay alone with you. You gave him too many reasons for doubt. He’s leaving for town.|{f_bare:He was a baby when you left. Tell him who you are now, or let him go.|{(f_suspicion > 0 or f_word == "spread") and not f_helpSon:Your son is wary. Show him your face now or he’ll leave without you.|It’s time. Let him see his father. If you wait, he’ll leave for town.}}}
+ {f_suspicion < 2 or f_helpSon} [{f_bare:Tell him my name|Show my face}] -> reveal
+ [{f_bare:Say nothing|Stay hidden}]
    Telemachus · Tell Eumaeus I’ve gone ahead.
    {f_bare:Odysseus · I watched him go. Athena, give me a beggar’s face. I’ll find my son in the palace.|Odysseus thinks · I watched him go. Now I’ll have to find my son in a palace full of enemies.}
    ~ f_result = "missed"
    -> farm_end
+ [Leave for town · Miss the reunion] -> leave_farm

=== reveal ===
~ f_met = true
{
- f_word == "spread":
    ~ f_result = "rumour"
- f_suspicion > 0 and not f_helpSon:
    ~ f_result = "uneasy"
- f_claim == "known":
    ~ f_result = "household"
}
{f_bare:
    Telemachus · Why do you look at me like that?
    Odysseus · You were small enough to carry in one arm. I’m your father.
    Telemachus · Strangers have promised his return all my life. How can I believe you?
    Odysseus · Look at me, Telemachus. You have my eyes. Your mother always said so.
- else:
    Telemachus · {(f_suspicion > 0 or f_word == "spread") and not f_helpSon:Eumaeus warned me about you. An old man one moment, a god the next!|Your clothes, your face … you must be a god!}
    Odysseus · No god. I’m your father, the man you grieve for.
    Telemachus · No mortal could change like this. Some spirit is playing with me.
    Odysseus · Athena made me old and made me young again. After twenty years, my son, I’m home.
}
+ [Father and son] -> embrace

=== embrace ===
They hold each other and weep. For a long time neither can speak.
Telemachus · There are more than a hundred of them. How can the two of us stand against so many?
Odysseus · Athena and Zeus stand with us. Go on to the palace tomorrow. I’ll come later, as a beggar.
Telemachus · {f_result == "household":Eumaeus can let you in by the servants’ door. The three of us will keep the secret.|{f_result == "rumour":Your name’s already on the road to town. They’ll watch the gate. I’ll look for another way in.|{f_result == "uneasy":Father, you risked too much. I won’t bring the servants into this. You’ll have to enter alone.|Even Mother must wait. We’ll keep this between us.}}}
+ [{f_bare:A beggar’s face|The disguise returns}]
    Dusk · {f_bare:Before Eumaeus returns, Athena gives you a beggar’s face for the road to town.|Athena makes you old again before Eumaeus returns.}
    Eumaeus · The queen knows you’re safe. I saw another ship coming in. The suitors are back.
    Telemachus · {f_result == "household":Watch the servants’ door for us tomorrow, old friend.|{f_result == "rumour":Keep him clear of the main gate. Word travels fast.|{f_result == "uneasy":I’ll go ahead. Let the stranger find his own way.|Tomorrow, bring our guest to town. I’ll go ahead.}}}
    -> farm_end

=== leave_farm ===
~ f_early = true
~ f_result = "missed"
{f_word == "overheard":
    ~ f_word = "spread"
}
{f_bare:Athena masks you for town. You missed your son. The weaver may help.|You left before the reunion. The weaver may help you reach your son.}
-> farm_end

=== farm_end ===
{f_result:
- "secret":
    The secret reunion
    Your son goes ahead. Eumaeus will escort a stranger through the palace gates. Only Telemachus knows your face.
- "household":
    A trusted household
    Eumaeus and Telemachus both know you. The swineherd will admit you through the servants’ entrance and keep watch.
- "uneasy":
    An uneasy alliance
    Your son believes you but refuses to bring the household into your plans. You must approach the palace without his escort.
- "rumour":
    A dangerous rumour
    A farmhand carried your name to town. The suitors are watching the main gate. Your son must find another way in for you.
- "missed":
    A missed reunion
    Telemachus left for town without recognising you. You must find another chance to speak to him in private.
}
+ [Take the road to town] -> village
+ [Journal · Your son]
    {f_early:You chose the road before the reunion. The weaver in town might help you reach your son.}
    Telemachus · {not f_met:He left without learning who you are.|{f_result == "uneasy":He knows you but doubts your judgement.|He knows you and will help.}}
    -> farm_end
+ {not f_early} [Homer’s account · Book 16]
    The dogs welcome Telemachus. He sends Eumaeus to Penelope. Only Odysseus and the dogs see Athena. Father and son reunite and plan in secret.
    {not f_met:You left without telling Telemachus who you are. He still thinks his father is missing.}
    Our adaptation · The farmyard stands in for the hut and its surroundings. The conversation and the suitors’ return are condensed.
    -> village

// BOOK 17   •   The road and the market

=== sample_village ===
~ f_gifts = true
~ f_bare = false
~ f_met = true
~ f_tale = true
Story so far · Telemachus knows your name. Eumaeus walks beside you.
-> village

=== village ===
~ v_exposed = not f_gifts
~ v_escort = f_result == "secret" or f_result == "household" or f_result == "rumour"
17 · The road to town
{f_result:
- "secret": Telemachus has gone ahead. Eumaeus walks beside you, keeping his promise to shelter a stranger.
- "household": Eumaeus knows you. He’s arranged for the servants to open the kitchen door.
- "uneasy": Telemachus doubts your judgement. You’re travelling alone. The villagers may know another way in.
- "rumour": Word of your return reached the palace overnight. The main gate is watched.
- "missed": Your son is already in town. Someone here might carry a private message to him.
}
+ [Stop at the fountain]
    Melanthius · {v_escort:Where are you taking that beggar, swineherd? To eat the scraps from our tables?|A beggar bound for the king’s house? Even my goats would turn their noses up at you.}
    Odysseus thinks · He kicks my hip as he passes. I hold my ground. The whole square is listening.
    -> spring
+ [Walk past the goatherd] -> walk_past

=== spring ===
+ [Endure in silence]
    ~ v_response = "quiet"
    {v_escort:Eumaeus rebukes Melanthius and prays to the nymphs for your return. The goatherd strides off.|You let him pass. Melanthius hurries toward the palace without a second glance.}
    -> market
+ [Call out his cruelty]
    ~ v_response = "challenge"
    The villagers applaud your courage. Melanthius hurries ahead to report you to the suitors.
    -> market
+ [Walk past the goatherd] -> walk_past

=== walk_past ===
~ v_response = "passed"
~ v_heard = true
You skirted Melanthius and spotted the flock. Follow it before the market closes, or spend time earning the neighbours’ trust.
-> market

=== market ===
~ v_watched = not v_calmed and (f_word == "spread" or f_result == "rumour" or v_response == "challenge")
~ v_ally = v_help or v_response == "challenge"
Market square · {2 - v_used} {v_used == 1:action|actions} left
+ {v_used < 2 and not v_water and not v_help} [Fill a water jar · Free] -> water
+ {v_used < 2 and not v_help} [Visit the weaver] -> loom
+ {v_used < 2 and not v_bread} [Help the baker] -> baker
+ {v_used < 2 and (not v_heard or (v_response == "passed" and v_help and not v_message and not v_calmed))} [Listen in the square] -> crowd
+ {v_used < 2 and v_heard and v_response != "challenge"} [Follow the shepherds] -> flock
+ {v_bread or f_result == "household"} [Take the servants’ door] -> kitchen
+ [Approach the main gate] -> gate
+ [Journal · Market square]
    Odysseus thinks · The feast is approaching. How will I reach the palace?
    In the square · {v_message:A messenger has gone to Telemachus.|{v_ally or v_calmed:The neighbours are on your side.|The villagers are weighing you up.}}
    At the palace · {v_watched:The suitors are watching for you.|{v_calmed:The neighbours have vouched for you.|Your arrival is still a secret.}}
    Carrying · {v_water:A full water jar{v_bread: · } }{v_bread:The baker’s basket}{not v_water and not v_bread:A traveller’s staff.}
    -> market

=== water ===
A woman at the loom is calling for fresh water. A jar stands empty by the spring.
+ [Fill the jar]
    ~ v_water = true
    The jar is full. Look for the blue cloth by the weaver’s doorway.
    -> market
+ [Keep exploring] -> market

=== loom ===
Weaver · {v_water:My dye pot’s dry. Is that water for me? I’ll remember what you’ve done.|Can you bring me water from the fountain? I can’t leave the loom while the wool is wet.}
+ [{v_water:Give her the jar|I’ll fetch it}]
    {not v_water:
        Fill a jar at the fountain, then return to the loom. No time has passed.
        -> market
    }
    ~ v_water = false
    ~ v_help = true
    ~ v_used += 1
    The weaver calls across the square. “Take care of this stranger. He helped me when no one else would.”
    -> market
+ [Keep exploring] -> market

=== baker ===
Baker · The suitors want their bread. Will you take this basket to the servants’ door? They’ll let you through with it.
{v_exposed:Baker · Fishermen at Phorcys Bay found a chest of foreign gold under an olive tree. Bronze, too, in a pile. Nobody dares claim it. The suitors have heard.}
+ [Carry the bread]
    ~ v_bread = true
    ~ v_used += 1
    You take the basket. Look for the small green door beside the palace.
    -> market
+ [Keep exploring] -> market

=== crowd ===
{v_ally:Neighbours · We’ve seen what sort of man you are. Shall we put in a word or tell you how the flocks get in?|You catch the names of two men in the crowd. Melanthius and Eurymachus. Stay and listen?}
+ [Listen quietly]
    ~ v_heard = true
    {v_response == "quiet" and v_used == 0:Melanthius eats with Eurymachus. His shepherds are still outside. Follow them now, before the feast.|The goatherd sits beside Eurymachus. The servants will believe anything he tells them.}
    {v_exposed:Two men argue by the spring. “Tripods, I tell you, and cloaks like no Ithacan loom makes. Left on the beach at Phorcys.” “Then someone landed there in the night. A stranger, with friends who sail by night.”}
    ~ v_used += 1
    -> market
+ {v_ally} [{f_result == "missed":Send word to my son|{v_watched:Dispel the rumour|Ask for an escort}}]
    ~ v_heard = true
    ~ v_used += 1
    {f_result == "missed":
        ~ v_message = true
        A neighbour runs ahead. Your son will hear that a stranger from the farm asks for a private audience.
    - else:
        ~ v_calmed = true
        The neighbours put their names behind yours. “He’s a guest of ours. Leave him be.”
    }
    -> market
+ [Keep exploring] -> market

=== flock ===
The last goats are passing. Melanthius has gone to dine with Eurymachus. Follow the shepherds?
+ [Join the flock]
    ~ v_arrival = "shadow"
    -> village_end
+ [Keep exploring] -> market

=== kitchen ===
{v_bread:They’re expecting the bread. Carry it inside?|Eumaeus taps twice. A familiar voice answers. Take the quiet way in?}
+ [Use this door]
    ~ v_arrival = "bread"
    -> village_end
+ [Keep exploring] -> market

=== gate ===
{v_watched:The suitors have someone looking for you. Go forward under their eyes?|The court is just ahead. You can hear Phemius tuning his lyre. Leave the village?}
+ [Go to the gate]
    {
    - v_watched:
        ~ v_arrival = "seen"
    - v_calmed or v_help or v_message:
        ~ v_arrival = "welcome"
    - v_escort:
        ~ v_arrival = "guest"
    - else:
        ~ v_arrival = "alone"
    }
    -> village_end
+ [Keep exploring] -> market

=== village_end ===
{v_arrival:
- "guest":
    A guest at the gate
    Eumaeus asks you to wait while he goes ahead. Beyond the doors, a lyre begins to play.
- "shadow":
    Among the flocks
    You slip behind the shepherds as the last goats pass. The servants take you for a hired hand.
- "bread":
    The servants’ door
    The kitchen door opens. You have a place among the servants before the feast begins.
- "welcome":
    The village stands with you
    The neighbours make room for you in their company. Their word gets you past the curious faces at the gate.
- "alone":
    A stranger at the door
    You reach the palace alone, one more hungry traveller asking for bread.
- "seen":
    A watched arrival
    A servant points you out to the suitors. You reach the threshold with their eyes already on you.
}
+ [Enter the palace grounds] -> palace
+ [Homer’s account · The fountain]
    Melanthius insults and kicks Odysseus at the fountain. Odysseus stands firm. Eumaeus prays to the nymphs. The two continue to the palace together.
    Your journey · {v_response == "passed":You avoided Melanthius and found the flock. |{v_response == "quiet":You held your tongue. |You answered Melanthius. }}
    Our adaptation · The weaver, baker, town gossip, errands and alternate entrances are inventions. The village compresses the road to the palace. Argos waits at the palace entrance.
    -> palace

// BOOK 17   •   Argos, the courtyard and the feast

=== sample_palace ===
~ v_arrival = "guest"
~ v_escort = true
Story so far · Your son knows you. You enter as a guest with Eumaeus.
-> palace

=== palace ===
~ p_companion = v_escort and v_arrival != "shadow" and v_arrival != "bread"
~ p_knows = f_result != "missed"
{v_arrival == "seen":
    ~ p_attention = 2
- else:
    {v_arrival == "alone":
        ~ p_attention = 1
    }
}
{v_exposed and v_arrival != "bread" and v_arrival != "shadow" and v_arrival != "welcome":
    ~ p_attention += 1
}
17 · The stable doors
+ [Look by the stables · Argos] -> argos
+ [Walk straight into the hall]
    At the stables Argos knew you. Too weak to rise, he wagged his tail once and died.
    -> enter_door
+ [Walk straight through the kitchen]
    At the stables Argos knew you. Too weak to rise, he wagged his tail once and died.
    ~ p_serving = v_arrival == "bread" or v_arrival == "shadow"
    -> enter_side

=== argos ===
An old hound lies on the manure heap. At the sound of your voice, his head lifts.
Odysseus thinks · Argos.
His ears fall back. His tail brushes the straw. He hasn’t the strength to come to you.
{p_companion:
    Odysseus · What a fine hound, Eumaeus. Was he as swift as he looks?
    Eumaeus · He belonged to my master. Nothing escaped him on the trail. Now no one looks after him.
- else:
    You turn away before anyone can see the tear on your cheek.
    Odysseus · Once you could follow any trail. You knew me even in these rags.
}
After twenty years, Argos has seen his master again. His head comes to rest. He breathes his last.
+ [Enter the courtyard] -> courtyard

=== courtyard ===
~ p_serving = v_arrival == "bread" or v_arrival == "shadow" or p_wine == "gift"
The courtyard
+ {p_wine == "none" and (not p_herald or not p_heard)} [Take the last wine jug] -> jug
+ {not p_herald} [Speak to Medon] -> medon
+ {not p_heard} [Approach Melanthius] -> jars
+ [Use the service passage] -> side
+ [Take the ash threshold] -> door
+ [Journal · Courtyard]
    Odysseus thinks · Can I slip through my own doors unnoticed?
    There’s just one jug of wine. Go straight inside or use the jug to win a friend first.
    -> palace_notes ->
    -> courtyard

=== jug ===
The kitchen · A servant is struggling to finish the meal. Across the yard, Melanthius calls for wine.
+ [Carry the jug]
    ~ p_wine = "held"
    {p_herald:Melanthius is calling for more wine.|{p_heard:The servants need this. Medon is by the door.|The jug is heavy. Medon needs it for the household. Melanthius wants it for himself.}}
    -> yard_return
+ [Keep exploring] -> courtyard

=== medon ===
Medon · {p_wine == "held":Our tables are empty. Leave the wine here and I’ll put you on kitchen duty.|I once warned the queen about a plot against her son. Is the prince in danger again?}
+ {p_wine == "held"} [Leave the wine]
    ~ p_wine = "gift"
    ~ p_herald = true
    Medon takes the wine and waves you towards the servants’ passage. You have a friend in the kitchen.
    -> yard_return
+ [Ask about the prince]
    ~ p_herald = true
    “Speak to the prince while Phemius sings,” Medon whispers. “I’ll let him know you’re coming.”
    -> yard_return
+ [Keep exploring] -> courtyard

=== jars ===
Melanthius · {p_wine == "held":Wine at last! Is that for me, stranger?|I’ve seen you at the fountain. Who brought you into this house?}
+ [{p_wine == "held":Offer the jug|Claim hospitality}]
    ~ p_heard = true
    {
    - p_wine == "held":
        ~ p_wine = "decoy"
        ~ p_attention = 0
        Melanthius takes the wine to Eurymachus. He’s forgotten all about you.
    - v_arrival == "welcome":
        A neighbour speaks up for you. Melanthius lets you pass.
    - else:
        ~ p_attention += 1
        He calls out to the suitors. “The beggar from the spring is here!” Heads turn.
    }
    -> yard_return
+ [Keep exploring] -> courtyard

=== yard_return ===
{p_attention >= 2: The suitors are watching you.}
-> courtyard

=== side ===
The servants · {p_serving:The last dishes are going in. Come with us if you mean to help.|No basket? No invitation? They’ll all see you slip inside.}
+ [{p_serving:Join the servants|Risk being seen}] -> enter_side
+ [Keep exploring] -> courtyard

=== enter_side ===
~ p_side = true
{p_serving:
    ~ p_attention = MAX(0,p_attention - 1)
    You enter among the servants. Phemius is singing. A quiet word might go unheard.
- else:
    ~ p_uninvited = true
    ~ p_attention += 2
    The servants call after you. Antinous turns to watch the passage.
}
-> hall_return

=== door ===
The threshold · A seat lies empty beside the cypress post. From there you can see every face in the hall.
+ [Enter the hall] -> enter_door
+ [Keep exploring] -> courtyard

=== enter_door ===
Eumaeus brings you bread and meat from Telemachus. “The prince says to go round the tables. A beggar mustn’t be shy.”
-> hall_return

=== hall_return ===
{p_attention >= 2: The suitors are watching you.}
-> hall

=== hall ===
~ p_invited = p_herald or v_message or v_arrival == "welcome"
The great hall · {p_song:Music covers your words|The song has ended}
+ {not p_prince} [Approach Telemachus] -> prince
+ {p_song} [Hear the last verse] -> singer
+ {not p_alms} [Test the suitors] -> guests
+ {(p_side and not p_uninvited and (p_herald or p_verse)) or (p_support and p_invited)} [Send a private message] -> passage
+ [Face Antinous] -> chief
+ [Journal · The hall]
    Odysseus thinks · Who will share my bread with a stranger?
    {p_song:Speak under cover of the music. Begging at the tables or waiting ends the song.|Every voice carries. Choose whether to risk being heard.}
    -> palace_notes ->
    -> hall

=== palace_notes ===
Your arrival · {v_arrival == "guest":A guest at the gate|{v_arrival == "bread":The servants’ door|{v_arrival == "shadow":Among the flocks|{v_arrival == "welcome":The village stands with you|{v_arrival == "seen":A watched arrival|A stranger at the door}}}}}
The household · {p_herald:Medon has spoken for you.|{p_serving:The servants will let you through.|Medon knows the household’s secrets.}}
The suitors · {p_attention >= 2:The suitors are watching you.|{p_attention > 0:A few curious glances follow you.|Your disguise is holding.}}
Telemachus · {p_meeting:He’ll meet you in private.|{p_knows:He knows you and must hide it.|{v_message:He expects a messenger.|He still sees a stranger.}}}
->->

=== prince ===
Telemachus · {p_knows:We must look like strangers. Do you need me to speak for you?|{p_invited:I was told you have a message for me. Can it wait until we’re alone?|I don’t know you. What would you have of me?}}
+ [{p_knows:Ask for his help|Ask to meet privately}]
    ~ p_prince = true
    {
    - not p_song:
        ~ p_attention += 1
        A dozen men hear you ask for a private word. The prince turns away.
    - p_knows or p_invited:
        ~ p_support = true
        ~ p_meeting = not p_knows
        ~ p_attention = MAX(0,p_attention - 1)
        {p_knows:“Let my guest eat in peace.” The prince draws their attention away from you.|“Later, at the stair.” Your son will hear you in private.}
    - else:
        ~ p_attention += 1
        “I’ve never met this man.” A suitor leans in to listen.
    }
    -> hall_return
+ [Keep exploring] -> hall

=== singer ===
Phemius · The bard sings of the long road home. The men stop talking. Wait for the last note?
+ [Stay and listen]
    ~ p_song = false
    ~ p_verse = true
    {p_side:At the last note, the servants slip away. One beckons from the passage. She can carry a message upstairs.|As the last notes fade, Melanthius takes his place beside Eurymachus. He can see the tables from there.}
    -> hall
+ [Keep exploring] -> hall

=== guests ===
Odysseus thinks · Athena urges me to ask each man for bread. Who will give a stranger something from my own table?
+ [Go round begging]
    ~ p_song = false
    ~ p_alms = true
    {not p_heard and v_arrival != "welcome" and not p_side and not p_verse:
        ~ p_attention += 1
    }
    ~ p_heard = true
    Hands fill your wallet with bread and meat. Only Antinous gives nothing. The room falls silent.
    {v_exposed:Eurymachus drinks from a bronze cup, hammered thin as no Ithacan smith works it. Antinous wears a teal cloak with a gold clasp. A suitor mutters, “Strange, how that beggar came from the bay.”}
    -> hall_return
+ [Keep exploring] -> hall

=== passage ===
A servant · I can pass a few words upstairs. Once you leave, there’s no coming back to the tables.
+ [Send word]
    {
    - p_attention >= 2:
        ~ p_fate = "danger"
    - p_meeting:
        ~ p_fate = "family"
    - else:
        ~ p_fate = "quiet"
    }
    -> palace_end
+ [Keep exploring] -> hall

=== chief ===
Antinous · {v_exposed:Beggars and foreign treasure both washing up at Phorcys Bay. I wonder if it’s one story. Get out before I give you something to remember.|Another beggar at the feast? Get out before I give you something to remember.}
+ [Answer him]
    {not p_alms:
        ~ p_attention += 1
    }
    ~ p_song = false
    Odysseus · You would not spare a pinch of salt from your own house. Yet here you sit, eating another man’s bread.
    The hall · Antinous hurls his footstool. It strikes your shoulder. You hold your ground.
    A young suitor · What if he’s a god in disguise? You’ve done wrong, Antinous.
    The hall · {p_knows:Your son lowers his eyes. His hands are shaking with anger.|Telemachus falls silent. He still knows you only as a stranger.}
    -> summoned
+ [Keep exploring] -> hall

=== summoned ===
+ [Return to the threshold] -> reply

=== reply ===
Eumaeus · The queen heard what happened. She wants to know if you have news of her husband.
Eumaeus · {p_attention >= 2:{p_herald:Medon can draw them away if we wait. Go now and they’ll see us on the stairs.|They’re watching the stairs. I fear the queen will have to put off the visit.}|Shall I take you to her now, or ask her to wait until dark?}
+ [Wait until dark]
    {p_attention >= 2 and p_herald:
        Medon calls the suitors back to their cups. The stairs are clear.
        ~ p_attention = 1
    }
    ~ p_fate = "dusk"
    -> stairs
+ [Go to her now]
    ~ p_fate = "now"
    -> stairs

=== stairs ===
{p_attention >= 2:
    ~ p_fate = "danger"
}
-> palace_end

=== palace_end ===
{p_fate:
- "dusk":
    An audience at dusk
    Penelope agrees to wait for darkness. You have a private audience ahead and your disguise is intact.
- "now":
    In full view
    You follow Eumaeus at once. The queen will hear your story, but the suitors have seen where you went.
- "danger":
    The price of attention
    The suitors have taken too much interest in you. Penelope postpones the meeting while they watch the stairs.
- "quiet":
    A servant’s invitation
    A kitchen servant carries your story upstairs. Penelope will send for you privately after the feast.
- "family":
    A second chance
    Your son agrees to meet the stranger in private. You have a chance to tell him the truth before you face the queen.
}
+ [Go upstairs] -> night
+ [Homer’s account · Argos and the feast]
    Argos recognises his master, lowers his ears and wags his tail. He cannot rise. Odysseus hides a tear. Argos dies as Eumaeus enters. At the feast, Antinous strikes the stranger with a stool. Odysseus asks to see Penelope after dark.
    Your journey · {p_uninvited:You slipped through the kitchen in full view. |{p_side:You joined the kitchen staff. |You crossed the ash threshold. }}
    {p_fate == "quiet" or p_fate == "family":You slipped away before facing Antinous. |Antinous struck me in front of the whole hall.}
    Our adaptation · The layout, wine errand, timing of the song and private routes are inventions. In Homer, Medon has already warned Penelope of the plot in Book 4. The game lets you change whom the suitors notice. The farewell to Argos is fixed.
    -> night

// BOOK 19   •   The interview

=== sample_night ===
Story so far · Telemachus knows you. You have asked to see Penelope after dark.
-> night

=== night ===
19 · The hearth
~ a_son = p_knows
~ a_maidGone = p_fate == "quiet"
{p_fate == "danger" or p_fate == "now":
    ~ a_left = 1
}
{p_fate:
- "dusk": The suitors have gone. The queen comes down to the fire. A maid lingers by the door.
- "now": They saw you follow Eumaeus. Melantho is listening for a name to carry back to the feast.
- "danger": Hours pass before Penelope sends for you again. Melantho has been told to report every word.
- "quiet": A servant has found you a quiet corner. Melantho is busy clearing the last cups.
- "family": Your son is waiting by the stair. This may be your last chance to speak to him alone.
}
-> prepare

=== prepare ===
{a_left > 0:Before the interview · {a_left} left|The time for preparations has passed. The queen is waiting.}
+ {a_left > 0 and not a_clue} [Inspect the weaving] -> thread
+ {a_left > 0 and not a_maidGone} [Confront the maid] -> maid
+ {a_left > 0 and p_fate == "family" and not a_visited} [Keep your promise] -> kinsman
+ [Sit with Penelope] -> queen
+ [Journal · The stair]
    {a_maidGone:You have privacy now.|{a_visited:Your son has left the stair.| Walking is free. Speaking to the queen ends your preparations.}}
    -> night_notes ->
    -> prepare

=== night_notes ===
The stair · {a_leak:A listener has heard your name.|{a_maidGone:No one is listening.|{p_fate == "now" or p_fate == "danger":Melantho is watching the hearth.|Melantho lingers near the queen.}}}
Telemachus · {a_son:Your son knows you.|He still sees a stranger.}
Penelope · {a_claim or a_told:She’s heard your claim.|{a_proof:She believes you met her husband.|She awaits proof.}}
{a_clue:The clasp · A hound and a spotted fawn, worked in gold.}
->->

=== thread ===
Odysseus thinks · A fold of purple wool. My wife wove a cloak like this before I sailed. What held it at my shoulder?
+ [Follow the thread]
    ~ a_clue = true
    ~ a_left -= 1
    A memory · A gold clasp with two catches. A hound held a spotted fawn between its paws. Penelope pinned it there herself.
    -> prepare
+ [Keep exploring] -> prepare

=== maid ===
Melantho · Still here, beggar? I could tell Eurymachus how you creep about the house at night.
+ [Call the queen’s attention]
    ~ a_maidGone = true
    ~ a_left -= 1
    The doorway · “That man is my guest,” Penelope says. “Go, Melantho.” The maid slips out through the curtain.
    -> prepare
+ [Keep exploring] -> prepare

=== kinsman ===
Telemachus · No one can hear us now. What did you come all this way to tell me?
+ [I’m your father]
    ~ a_son = true
    -> stair_answer
+ [Keep my disguise]
    ~ a_son = false
    -> stair_answer
+ [Keep exploring] -> prepare

=== stair_answer ===
~ a_visited = true
~ a_left -= 1
The stair · {a_son:You tell him of Athena’s disguise and the farm. His arms close about you. “Father. This time I’ll stay close.”|Your son walks away, still a stranger to you.}
-> prepare

=== queen ===
Penelope · Stranger, I kept these men waiting for three years. Each night I undid the shroud I wove by day. Now tell me, who are you?
+ [Aethon of Crete] -> test
+ [I am Odysseus]
    ~ a_claim = true
    ~ a_leak = not a_maidGone
    -> test
+ [Keep exploring] -> prepare

=== test ===
Odysseus · {a_claim:Twenty years, Penelope. I have come home.|I gave your husband shelter in Crete. The wind held his ships there for twelve days.}
Penelope · {a_claim:Others have lied to me. Tell me what I fastened to my husband’s cloak.|Then tell me what he wore. What was worked in gold on the clasp of his cloak?}
+ [An eagle and geese]
    Penelope · No. There was a hound on that clasp. Have the years dulled your memory? Nurse, wash our guest’s feet.
    -> basin
+ [A hound and fawn]
    ~ a_proof = true
    Penelope · A hound holding a spotted fawn. I pinned it to his purple cloak myself. Nurse, bring warm water for our guest.
    -> basin

=== basin ===
+ [Visit Eurycleia] -> scar

=== scar ===
Eurycleia · Give me your foot, stranger. I nursed the king when he was a baby. You have his hands. His voice, too.
The bronze basin · Her fingers find the old scar above your knee. Your foot drops. Bronze rings against stone and water spills.
Eurycleia · The boar on Parnassus… My child! It is you!
The hearth · {a_claim:Penelope turns at the sound. Eurycleia looks to you for permission to speak.|Athena draws Penelope’s gaze to the fire. The nurse is about to call out.}
+ [Ask for silence]
    Eurycleia · “I can be as silent as stone,” she whispers. “Trust me.”
    -> after_bath
+ [Let her tell Penelope]
    ~ a_told = true
    {not a_maidGone:
        ~ a_leak = true
    }
    Eurycleia · “My queen, I know the scar he brought home from Parnassus. Your husband has returned.”
    -> after_bath

=== after_bath ===
{a_leak: Footsteps fade on the stairs.}
+ [Return to Penelope] -> dream

=== dream ===
~ a_known = a_claim or a_told
Penelope · {a_told:The nurse swears she knows that scar. Sit with me once more.|{a_claim:I will weigh your claim in my own time. First, hear my dream.|Listen, stranger. I dreamed an eagle swept down upon my twenty geese.}}
Penelope · {a_known:An eagle took my twenty geese. It spoke with my husband’s voice.|I grieved for them. Then the eagle spoke. He was my husband, he said. The geese were my suitors.}
Penelope · True dreams pass through horn, false ones through ivory. Tomorrow I shall hold the contest. Must I give up this house?
+ [Trust the dream]
    I urged her to trust the dream.
    -> night_end
+ [{a_known:Ask her to wait|Reveal my name}]
    ~ a_delay = a_known
    ~ a_spokeLate = not a_known
    {not a_known:
        ~ a_claim = true
        ~ a_leak = not a_maidGone and (p_fate == "now" or p_fate == "danger")
    }
    {a_known:I asked her to wait.|I asked her to believe me.}
    -> night_end
+ [Journal · By the hearth]
    -> night_notes ->
    Eurycleia · {a_told:She has spoken to Penelope.|She guards your secret.}
    -> dream

=== night_end ===
{
- a_leak:
    ~ a_result = "exposed"
    A whisper on the stairs
    Melantho slips away with your name. By morning the suitors will know who came to the hearth.
- (a_claim or a_told) and not a_son:
    ~ a_result = "divided"
    The son left behind
    Penelope hears your true name before your son does. She sends you away until you have earned his trust.
- not a_proof and not a_told:
    ~ a_result = "doubt"
    A doubtful guest
    Penelope remembers the clasp too well to believe you. She leaves the hearth unconvinced. Eurycleia still guards your secret.
- a_delay:
    ~ a_result = "delay"
    One more night
    Penelope grants you one night to convince her. The contest is postponed, giving the suitors another day in the palace.
- a_claim or a_told:
    ~ a_result = "pact"
    The queen’s confidence
    Penelope agrees to help you in secret. She will test your claim herself when the hall is safe.
- else:
    A promise at dawn
    Penelope will hold the contest. She trusts the stranger’s story. Eurycleia keeps your name to herself.
}
+ [Continue to dawn] -> morning
+ [Homer’s account · Book 19]
    After the feast, Odysseus tells Penelope a Cretan tale and describes his gold clasp. Eurycleia recognises the scar. Athena distracts Penelope. The nurse keeps silent. Penelope tells her dream and announces the contest.
    Your journey · {a_known and a_claim and not a_spokeLate:I spoke my name to Penelope.|I told Penelope I was Aethon of Crete.}
    {a_proof:Penelope recognised the gold clasp.|I described the wrong clasp.}
    {a_told:Eurycleia told the queen about the scar.|The nurse knows me and has sworn silence.}
    {a_spokeLate:I spoke my name after the dream.}
    Our adaptation · We skip the events of Book 18. The weaving clue, errands and eavesdropping are inventions. Odysseus asks gently for silence here. In the poem he restrains and threatens the nurse. Penelope’s recognition comes in Book 23.
    -> morning

// BOOK 20   •   The yard, the feast and the seer

=== sample_dawn ===
Story so far · Your son knows you. The nurse has kept her silence. Penelope trusts the stranger’s story.
-> morning

=== morning ===
20 · Dawn
~ m_grain = a_result == "pact"
~ m_exposed = a_result == "exposed"
{a_result == "delay":
    ~ m_left = 4
}
{a_result:
- "dawn": Penelope has called the contest. The miller is still at work and the feast is almost ready.
- "delay": Penelope has bought one more day. The extra time gives you a fourth errand.
- "pact": Penelope has sent barley for the cattle. You can lead the heifer straight away.
- "doubt": Penelope doubts your tale. Your son needs the miller or cowherd to vouch for you.
- "exposed": Melantho has spread your name. Your son needs someone who can give you a cover story.
- "divided": Penelope has sent you to make things right with your son. Find out what the suitors are planning.
}
-> morning_yard

=== morning_yard ===
{m_left > 0:Dawn · {m_left} left|The servants are calling everyone to the feast.}
+ {m_left > 0 and not m_milled and not m_prayer} [Visit the last miller] -> mill
+ {m_left > 0 and not m_loyal} [Test the cowherd] -> drover
+ {m_left > 0 and not m_loyal and (not m_prayer or m_grain)} [Lead the heifer] -> heifer
+ {m_left > 0 and not m_plot and m_used < 2} [Listen at the arcade] -> listeners
+ {m_left > 0 and not m_spoke} [Speak to Telemachus] -> heir
+ [Take your seat] -> banquet
+ [Journal · The household]
    Telemachus · {a_son:{m_cover:He has promised to speak for you.|He knows who you are.}|He knows you only as a guest.}
    Philoetius · {m_recognised:He knows his king.|{m_loyal:He is loyal to his absent master.|He is weighing whether to leave.}}
    The household · {m_exposed:The suitors are watching you.|{m_milled:The miller will vouch for you.|Your disguise is holding.}}
    The yard · {m_plot:You discovered a plot against your son.|{m_grain:You have barley.|{m_prayer:You heard the miller’s prayer.|{m_loyal:The herdsman has gone ahead.|The heifer likes barley.}}}}
    {m_exposed:Your name is circulating. Can your son quiet the rumour?}
    -> morning_yard

=== spend_morning ===
~ m_used += 1
~ m_left -= 1
-> morning_yard

=== mill ===
The miller · Eleven women have put down their stones. I’m the last. Will you take a turn before the suitors come?
+ [Grind the barley]
    ~ m_milled = true
    ~ m_grain = true
    The miller · Thunder from a clear sky! Zeus, let this be the last meal I grind for those men.
    The miller · Here, take some barley. That heifer will follow you anywhere. If they ask, you work with me.
    -> spend_morning
+ [Listen for a sign]
    ~ m_prayer = true
    The miller · Thunder in a cloudless sky! Father Zeus, let this be the last time I grind wheat for the suitors.
    Odysseus thinks · A sign from Zeus and a voice to confirm it. I can remind the suitors of this omen.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== drover ===
Philoetius · My master put me in charge of his cattle when I was a boy. Now I bring his best stock for these men. Should I stay?
+ [Swear the king will return]
    ~ m_loyal = true
    “If only Zeus would bring him back! You’d see what these hands could do for him.” Philoetius will stand by the king.
    -> spend_morning
+ [Tell him your name]
    ~ m_loyal = true
    ~ m_recognised = true
    ~ m_exposed = true
    The cowherd bows. Too late, you see Melanthius watching him.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== heifer ===
Philoetius · {m_grain:She’ll follow the barley. Blue tiles pass under the olives. Red tiles run past men who know every face.|She won’t budge. The woman by the millstone may spare us a handful of barley.}
+ {not m_grain} [Look for barley]
    Odysseus thinks · The mill is on the left, by the wheat sacks.
    -> morning_yard
+ {m_grain} [Take the lead]
    ~ m_grain = false
    She’s following you. Choose a lane.
    -> lanes
+ [Keep exploring] -> morning_yard

=== lanes ===
Follow the blue tiles for privacy or the red for news.
+ [Blue lane · Under the olives]
    We passed unseen through the olive trees.
    -> fold
+ [Red lane · Past the arcade]
    ~ m_red = true
    ~ m_plot = true
    By the red tiles I heard them plotting against Telemachus. Melanthius saw us pass.
    -> fold

=== fold ===
~ m_helped = true
~ m_loyal = true
Philoetius · {m_red:I heard their plot too. Melanthius has eyes on us. Choose your words carefully.|No one followed us under the olives. Tell me, stranger, is my master still alive?}
Philoetius · I’ve thought of leaving. Every day I watch these men eat through his herds.
+ [Promise his return]
    Philoetius · “If my master returns, he’ll find me ready.” The cowherd offers you his hand.
    -> spend_morning
+ [Show him the scar]
    ~ m_recognised = true
    {m_red:
        ~ m_exposed = true
    }
    Philoetius · {m_red:The cowherd recognises the scar. So does the listener behind him.|He grips your hand. “My king. I’ll keep your secret.”}
    -> spend_morning

=== listeners ===
Amphinomus · Keep your voices down. The prince is back from the assembly. The others want him dead before he comes of age.
+ [Stay in the shadows]
    ~ m_plot = true
    They mean to take your son’s life. Amphinomus keeps looking up at the sky.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== heir ===
Telemachus · {not a_son:{m_plot:You heard them planning my death? Who would take such a risk for me?|I’ve heard enough stories. Tell me something I can believe.}|{m_exposed:They say the king has returned. Give me a reason for a stranger to be here.|I can give you a place at the table. Shall I speak for you if they insult you?}}
+ [{not a_son:{m_plot:I’m your father|Ask for his trust}|{m_exposed:Give him your story|Ask for his help}}]
    ~ m_spoke = true
    {
    - not a_son and not m_plot:
        “I can offer you bread, stranger. No more.” Without news of the plot he won’t hear your claim.
    - a_result == "doubt" and not m_milled and not m_helped:
        “My mother doubts you. Before I speak for you, I need someone from the household to vouch for you.”
    - else:
        {a_son:“Whatever they say, let me answer for you.”|You warn him and tell him about Athena. “Father,” he whispers. “Leave the talking to me.”}
        ~ a_son = true
        ~ m_cover = true
        {m_exposed:
            ~ m_exposed = not (m_milled or m_helped)
            {m_exposed: No one can account for you. The rumour persists.| Your work in the yard gives him a story the servants can confirm.}
        }
    }
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== banquet ===
Telemachus · Sit here on the stone pavement. A guest in my father’s house has the right to eat in peace.
+ [Join the feast] -> feast
+ [Keep exploring] -> morning_yard

=== feast ===
The portico · An eagle passes on the left, a dove in its talons. The suitors fall silent.
Amphinomus · The gods are against our plot. Leave Telemachus alone. Come and eat.
Ctesippus · A guest deserves a gift. Here, beggar!
The portico · A heifer’s hoof flies past your head. You turn aside. It strikes the wall.
Telemachus · {m_cover:We agreed. Let me answer him.|That’s my guest, Ctesippus!}
+ [Keep your silence]
    Telemachus rebukes Ctesippus. The suitors break into strange, helpless laughter.
    -> vision
+ [{m_prayer:Invoke the omen|Demand an apology}]
    {
    - m_prayer:
        You repeat the miller’s prayer. Even Ctesippus looks up at the cloudless sky. Then the laughter begins.
    - m_cover:
        Your son backs you. Ctesippus looks away.
    - else:
        ~ m_exposed = true
        “Who does this beggar think he is?” The whole table studies your face.
    }
    -> vision

=== vision ===
+ [Find the seer] -> seer

=== seer ===
Theoclymenus · Why are they laughing? There are tears on their faces. The sun has gone out. The court is full of shadows.
Eurymachus · Show the prophet to the door. He needs more light!
Theoclymenus · {m_loyal:I can find my own way out. Your friend the cowherd can keep your place if you walk with me.|I’m going into town. Come with me, if you can afford to give up your seat.}
+ [Stay in the hall]
    {
    - m_exposed:
        ~ m_result = "watched"
    - not a_son:
        ~ m_result = "stranger"
    - not m_loyal:
        ~ m_result = "alone"
    - m_recognised:
        ~ m_result = "oath"
    }
    -> dawn_end
+ [Walk out with him]
    {m_loyal and not m_exposed:
        ~ m_result = "witness"
    - else:
        ~ m_result = "outside"
    }
    -> dawn_end

=== dawn_end ===
{m_result:
- "omen":
    A place at the table
    Telemachus keeps your seat beside him. Philoetius will stand by the king, though he has yet to recognise you. The suitors still see a beggar.
- "oath":
    An oath in secret
    Philoetius knows his king and promises his help. Your son has the household’s support before the contest.
- "watched":
    The hall on watch
    The suitors have heard enough to question your disguise. They surround your place at the feast. You lose your chance to speak freely.
- "stranger":
    A stranger to your son
    Your son protects a guest out of duty. He still has no reason to follow your lead when the contest begins.
- "outside":
    Beyond the portico
    You leave with Theoclymenus. He will carry word to the townspeople, but your place in the hall goes to another guest.
- "alone":
    An empty bench
    The suitors turn back to their wine. Your son knows you, but the herdsmen have made no promises. You face the contest with only family beside you.
- "witness":
    A witness in town
    Theoclymenus goes ahead to speak for you in town. Philoetius keeps your place at the feast while you see the seer out.
}
+ [Enter the bow contest] -> contest
+ [Homer’s account · Book 20]
    Zeus thunders and the last miller prays. Philoetius brings a heifer and pledges support if the king returns. An eagle carrying a dove turns the suitors from their plot. Odysseus dodges the hoof. Telemachus speaks up. Theoclymenus sees darkness and leaves alone.
    {m_prayer:Zeus thundered. The miller prayed for an end to the feasts. I can invoke the omen at the table.}
    {m_milled:I heard the miller’s prayer. She will vouch for me.}
    Our adaptation · Invoking the omen at the table, the mill work, leading the heifer, the two lanes and walking out with the seer are inventions. The portico combines the court and hall. In Homer the cowherd learns the king’s identity in Book 21.
    -> contest

// BOOK 21   •   The contest

=== sample_contest ===
~ m_loyal = true
Story so far · Your son knows you. Penelope trusts the stranger. Philoetius has pledged his loyalty.
-> contest

=== contest ===
~ c_son = a_son
~ c_seen = m_exposed
~ c_people = m_result == "outside" or m_result == "witness" or v_arrival == "welcome"
~ c_friend = m_loyal or f_claim == "known"
~ c_trust = a_result == "pact" or a_result == "dawn"
~ c_away = m_result == "outside"
21 · The bow contest
{c_away:The seer has gone ahead to town. You must ask for your place back.|Penelope offers her hand to the winner of Odysseus’s bow contest. Even a stranger can ask for a turn.}
-> contest_floor

=== contest_floor ===
~ c_hearing = c_queen or c_sign or c_herds or (not c_away and (m_cover or (c_son and not c_seen)))
{
- c_turn == 0: Penelope will marry the winner. Take a turn now or look around. Your son looks up only once. The queen leaves after three commitments.
- c_turn == 1: Two more commitments before Penelope leaves. You can still step forward now.
- c_turn == 2: One more commitment before Penelope leaves. Walking and looking cost nothing.
- else: Penelope has gone upstairs. The floor is still yours if you can get a hearing.
}
+ [Ask for a turn] -> dais
+ {c_turn == 0} [Meet your son’s eyes] -> signal
+ {not c_asked and c_turn < 3} [Appeal to Penelope] -> appeal
+ {not c_met} [Meet the herdsmen] -> herds
+ {not c_heard} [Hear Antinous out] -> delay
+ [Go to the people] -> town
+ [Look around · Free] -> contest_notes

=== contest_notes ===
Telemachus · Your son · {c_sign:He has promised you a turn.|{c_son:He knows you.|He sees a stranger.}}
Eumaeus & Philoetius · {c_herds:The herdsmen stand with you.|{c_met:They turned away.|{c_friend:An old friend waits in the courtyard.|You have yet to earn their trust.}}}
The hall · {c_seen:The suitors suspect you.|Your disguise still holds.}
The village · {c_people:You have a witness in the square.|Nobody has agreed to vouch for you.}
+ [Return to the contest] -> contest_floor

=== dais ===
Odysseus thinks · Penelope has offered her hand to the winner. I can ask as a guest or tell the whole hall who I am. Who will believe me?
{c_hearing:Someone will speak for you|Risk being shouted down}
+ [As a stranger]
    {not c_hearing:
        {c_away:You gave up your seat to walk the seer out. Nobody will give it back.|{c_seen:The suitors already suspect you. Your request brings the whole table to its feet.|Your son has no reason to insist on a stranger’s turn.}}
        -> outcome
    }
    {c_queen:Penelope insists that a guest deserves a turn.|{c_herds:Eumaeus comes forward for you. Thunder rolls over the hall.|Telemachus silences the table and calls you forward.}}
    {
    - c_herds and c_son and not c_seen:
        ~ c_result = "secret"
    - c_seen:
        ~ c_result = "open"
    - else:
        ~ c_result = "lone"
    }
    -> outcome
+ [Name myself]
    {c_herds or c_sign or (c_queen and c_trust):
        ~ c_result = "open"
        You speak your name. A familiar voice answers, “I know this man.”
    - else:
        You declare yourself king. No one steps forward to confirm your name.
    }
    -> outcome
+ [Keep exploring] -> contest_floor

=== signal ===
Telemachus · {c_son:Father, three times I’ve fallen short. One more try and I could keep Mother here. Give me a sign.|Stranger, why do you look at me like that? My father alone could ask me to stand aside.}
+ [{c_son:Ask him to stop|Show him the scar}]
    {not c_son:
        ~ c_seen = true
    }
    {c_son:Your son steps back. “I’ll see that you get your turn.”|Your son recognises the scar and backs you. A suitor catches his startled whisper.}
    ~ c_son = true
    ~ c_sign = true
    -> commitment
+ [Let him win]
    You hold his gaze and nod. The room falls silent as he tries again.
    ~ c_result = "heir"
    -> outcome
+ [Keep exploring] -> contest_floor

=== appeal ===
Penelope · They fear a stranger might shame them. What would you have me tell them?
+ [Invoke hospitality]
    ~ c_asked = true
    ~ c_queen = not c_seen or c_heard
    {c_queen:“They won’t refuse my guest.” Penelope gives you her word.|The suitors shout you down. Penelope can’t make herself heard.}
    -> commitment
+ [Trust my story]
    ~ c_asked = true
    ~ c_queen = c_trust
    {c_queen:
        ~ c_people = true
        “They won’t refuse my guest.” Penelope gives you her word.
         She sends a witness to the square.
    - else:
        She still doubts the story you told by the fire.
    }
    -> commitment
+ [Keep exploring] -> contest_floor

=== herds ===
Eumaeus · {c_friend:We’d give anything to see our king. The cowherd and I are listening.|Philoetius and I still pray for our master. But how do we know you’re his friend?}
+ [Show the scar]
    ~ c_met = true
    ~ c_herds = true
    {not c_friend:
        ~ c_seen = true
    }
    {c_friend:They know the old scar. You embrace in the courtyard and promise them homes beside your own.|They recognise the scar and cry out for joy. Antinous hears your name.}
    -> commitment
+ [Promise them homes]
    ~ c_met = true
    ~ c_herds = c_friend
    {c_friend:Your old friends accept the promise of homes beside yours. They will speak for you.|“Promises are cheap.” Both men withdraw. You offered no proof.}
    -> commitment
+ [Keep exploring] -> contest_floor

=== delay ===
Antinous · Today is sacred to Apollo. Let’s put the contest off until tomorrow. No one need go home ashamed.
+ [Listen in silence]
    ~ c_heard = true
    Antinous is afraid of losing face. His excuse gives Penelope a way to ask for a guest’s turn without shaming him.
    -> commitment
+ [Agree to wait]
    ~ c_result = "truce"
    You add your voice to Antinous’s plea for a delay.
    -> outcome
+ [Keep exploring] -> contest_floor

=== town ===
Odysseus thinks · {c_people:Someone in the square will speak for me. Shall I take the question of my house to the people?|I have no witness in town. Will the neighbours listen to me if I leave the contest now?}
+ [Call an assembly]
    {c_people:
        ~ c_result = "assembly"
        Your earlier friends have kept their word. A voice in the square calls for silence.
    - else:
        ~ c_result = "exile"
        You leave the hall without anyone to vouch for you.
    }
    -> outcome
+ [Keep exploring] -> contest_floor

=== commitment ===
~ c_turn += 1
{c_turn == 1 and not c_sign: Your son steps away from the contest.}
{c_turn == 3: Penelope retires upstairs.}
-> contest_floor

=== outcome ===
{c_result:
- "secret":
    A sign between us
    The stranger wins. Your son catches your glance. Both herdsmen stand with you, and the suitors still have no idea who you are.
- "lone":
    The stranger wins
    Your claim to a turn held. You win the contest, but the household is divided. Some still see only a beggar.
- "open":
    ~ c_seen = true
    The king in daylight
    Those who know you speak up. The hall accepts the result, but everyone knows your name. The suitors close ranks.
- "denied":
    Shouted down
    Antinous drowns you out. No one with the authority to insist on your turn speaks up. The suitors put off the contest.
- "heir":
    The prince’s turn
    You let Telemachus finish. He wins in his own right and keeps his mother at home. You remain a guest in your own hall.
- "truce":
    Apollo’s day
    You let Antinous claim the festival as a reason to wait. Penelope gains a night. The suitors keep their places.
- "assembly":
    The square answers
    Your witnesses call the neighbours together. The contest stops. For the first time, the people of Ithaca have a voice in who rules.
- "exile":
    An empty square
    Nobody in town will speak for a stranger. By the time you return, the hall is closed to you.
}
+ [Homer’s account · Book 21]
    Penelope offers her hand to the victor. Odysseus signals his son to stop, shows the herdsmen his scar and promises them homes. Penelope and Telemachus defend the guest’s right to compete. The stranger wins.
    Our adaptation · Twelve gold circles stand for the trial. The order of the appeals is yours. The prince’s victory, postponement, public recognition and village assembly are alternate histories.
    -> finish
+ [Finish this journey] -> finish

=== finish ===
End of the current story · Book 21
-> END

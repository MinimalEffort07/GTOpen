# How other poker trainers choose what to deal

**Question.** How do existing poker trainers decide what to deal next, and what
do they count as progress? Asked while planning a preflop trainer for the
PRACTICE tab: an unending drill per game, one starting hand in one exact
preflop situation at a time, problem areas first, then situations never seen,
and at the end proof for every hand in every situation.

**Date.** Researched on 2026-12-25. Every source below was read on that day.
Product pages change; the source list at the end gives each page's own date
where the page shows one.

**Rule for sources.** Only what a vendor says in its own help pages, manual,
release notes, blog or store listing (a store listing is the vendor's own
advertising text). No reviews, no affiliate pages, no accounts, no trials.
"Not documented" means: no statement in the vendor's public pages that I read.
The feature may still exist inside the product. Nothing here was tested.

## Summary

The source of every statement here is given in the sections below.

- **Most trainers leave the choice to the user.** GTO Wizard, DTO Poker,
  Simple GTO Trainer, Deepsolver, Lucid Poker, GTO Sensei and the Craftywheel
  apps document how the user sets up a spot. Where they say how hands are
  then dealt, it is at random, by the solution's frequencies. None of them
  documents choosing the next hand from the user's own history.
- **One listed product documents almost the whole loop: RangeConverter.** Its
  guide (updated December 2026) describes an endless queue that "leans toward
  your weak areas", weaves past mistakes back in, and a Mistakes queue on a
  spaced schedule in days: wrong, back tomorrow; right once, back in three
  days; right twice in a row, "mastered".
- **Poker Academy (not on the list) documents flashcards for hands:** packs of
  100 hands, each hand a card that remembers how often it was played and got
  right; 7 review cards to 3 new ones; a card is mastered after 2 correct
  answers; progress is the number of cards mastered.
- **Several small apps advertise spaced repetition, or that missed hands come
  back more often, without giving a rule** (GTO Gecko, PlusEV, Live Poker
  Theory, Preflop Genius, Poker Trainer).
- **The unit on record is usually a drill, a session or a kind of spot.** A
  single hand in a single situation is the unit only in RangeConverter's
  Mistakes queue, Poker Academy's flashcards, the flashcard apps and the Anki
  decks.
- **Mixed strategies are graded in three ways:** any action in the mix is
  right (Deepsolver above 0%, RangeConverter "Easy" from 2%); the most played
  action is best and the others are a lesser "correct" (GTO Wizard, Lucid,
  RangeConverter "Normal"); or a dice number or frequency sliders make the mix
  itself the answer (RNG modes, Simple GTO Trainer, Vision). EV lost is shown
  almost everywhere and sets the "blunder" label in several.
- **Progress is mostly a score:** accuracy, EV lost, a 0 to 100 grade, ELO,
  streaks, leaderboards. A state such as "mastered" exists only in
  RangeConverter (badge levels, crowns, mastered leaks), Poker Academy and
  Preflop Genius.
- **Drills are 5 to 100 hands, or have daily caps, or are endless.**
- **No vendor documents** a finish line of every hand in every situation, a
  pass through what was never dealt, a standard of proof for hands never
  missed, a mastery rule for mixed hands, review timing set by EV lost, or
  mastery that expires. See "Ideas no product documents".

## How to read the five points

Each product below is reported on the same five points:

1. **Next hand:** at random by how often it comes up, weighted to earlier
   mistakes, by difficulty, on a spaced schedule, or picked by the user.
2. **Unit on record:** a spot, a hand, a chart, a drill.
3. **Grading:** what happens when the solution mixes actions, and whether the
   size of the mistake (EV lost) counts.
4. **Progress and review:** what is shown as progress or mastery, and whether
   anything comes back.
5. **Length:** how long one drill is, and whether anything is endless.

## Products on the list

### GTO Wizard (Practice: Trainer, Drills, Range Builder)

1. **Next hand.** The user builds the drill: format, solution, stack depth,
   where the hand starts, the action so far, hero and opponent positions
   (which can be set "to alternate"), boards and hands ([GW-trainer]). Inside
   those limits the deal follows the solution: "All players are simulated
   according to actual GTO frequencies, so you'll face more common spots more
   often." ([GW-trainer]). Hands can be filtered by a menu, by a slider "to
   remove both top and bottom of the range" ([GW-2022-08]), or by "Only Close
   Decisions": "Close hands are defined by having similar EV between two or
   more actions" ([GW-trainer]); the release note says it deals only "hands
   that have a close decision on their first action" ([GW-2023-02]). Spot mode
   will "Drill one decision point repeatedly" ([GW-trainer]). A drill can be
   opened from a spot in the solution browser or from one of the user's
   analysed hands ([GW-practice]). Since 2026-12-21 a drill can be a line with
   no board: "Each hand deals a new board" ([GW-2026-12]).
   **Not documented:** any weighting of the next hand by the user's earlier
   answers, and any schedule that brings a hand back. The vendor's study
   articles leave the choice to the user: a ladder of ready-made drills from
   "Level 1: The Apprentice" (preflop opens and defence) to "Level 5" (all
   spots) ([GW-levels]).
2. **Unit on record.** The drill (hands played, "GTOW Score%", a STATS button
   per drill) ([GW-drills]); the session and the single played hand
   ("Practiced sessions", "Practiced hands") ([GW-measure]); a lifetime Stats
   page filtered "by format, date, and preflop actions" ([GW-2022-09]). "Now
   you can see exactly what hands you've practiced using specific drills"
   ([GW-2023-01]). No record per starting hand per spot is documented.
3. **Grading.** The GTOW Score gives "a value between (-100% to +100%) to
   each move". Five kinds of move: "Best Move – The highest frequency move (or
   best action according to your RNG)", "Correct Move – Moves that are correct
   at some frequency", "Inaccuracy – Moves that are taken less than 3.5% of
   the time in GTO, but don't lose significant EV", "Wrong Move – Moves that
   are not taken in GTO", "Blunder – Blunders that are never taken and lose
   significant EV" ([GW-measure]). "Making the best actions will net you
   maximum points, while lower frequency actions are scored according to their
   percentages. Blunders lose points according to their loss in percentage
   pot." ([GW-trainer]). The scale was changed in 2022 to "-100 to 100, with
   inaccuracies being 0" ([GW-2022-09]). With RNG mode on, the action the
   rolled number points to is the best one ([GW-trainer]). A second input mode
   asks for frequencies: "Choose how often you raise/call/fold, or bet/check"
   ([GW-trainer]). EV lost is kept beside the score: total, per hand, per
   mistake, in big blinds and as a share of the pot, plus "Avg. Frequency
   Difference" ([GW-measure]).
4. **Progress and review.** Stats page, sessions page, practiced hands that
   can be sorted "by EV loss, date, frequency difference" ([GW-measure]), a
   session summary "with best and worst hands" ([GW-2022-09]), "Mistakes
   highlighted in the Practiced Hands table" ([GW-2023-02]), and drills sorted
   by score ([GW-drills]). A Study Plan is a checklist: a "30-step plan" where
   the user will "Mark completed steps by checking off" ([GW-2023-02]). Review
   is by hand: replay a hand from the history, or let the game pause "after
   each action, or mistake" ([GW-trainer]). **Not documented:** anything that
   comes back by itself, and any state such as mastered.
5. **Length.** Under "Session Mode": "Select how many hands you would like to
   practice. After you finish, you'll get an overview of your session!"
   ([GW-2022-06]). No other end is described. Free accounts get "10 free hands
   per day" ([GW-trainer]). A study article advises "no more than 20 minutes
   at a time" per spot ([GW-levels]). The weekly free spot has "a new ranked
   drill every day" and "Free players get 1 ranked drill run a day"
   ([GW-2026-12]); the number of hands in a run is not stated.

The Range Builder is a different unit: the user paints the whole range for a
spot and "Each hand is graded based on the frequencies of the actions you've
chosen, compared to the frequencies of the GTO actions", with "a grade between
0%-100%" and the "best and worst categories" ([GW-builder]).

### DTO Poker (DTO Tournament, DTO Cash)

1. **Next hand.** The user picks the spot: "Practice against our GTO bot in a
   vast variety of common tournament spots" ([DTO-mtt]); "Craft specific
   scenarios to practice, with control over variables like stack sizes and
   table position" ([DTO-as-mtt]). A separate "Drill" feature covers preflop:
   "work on perfecting your ranges with our Drill feature" ([DTO-mtt]).
   **Not documented:** how hands are dealt inside a spot, and any use of the
   user's history.
2. **Unit on record.** The spot: "Track your performance in any spot",
   "Leaderboards for any scenario" ([DTO-mtt]).
3. **Grading.** "Each hand you play is graded" ([DTO-as-mtt]); "Receive
   immediate grades for each hand you play" ([DTO-as-cash]). The free plan has
   "Basic Evaluation (no EV Loss or frequencies)", so the paid evaluation
   shows both ([DTO-mtt]). **Not documented:** how a mixed spot is graded.
4. **Progress and review.** "Find weaknesses in your game simply by playing
   and comparing your performance results to other DTO users" ([DTO-mtt]).
   **Not documented:** review of mistakes, mastery.
5. **Length.** Not documented.

### PokerSnowie (Training)

1. **Next hand.** Training is play against the program at a table (Freezeout,
   Cash Game or Custom). Custom lets the user "pick a position from where to
   play every hand, pick a situation from where you would like to train, and
   select a customised range"; the chosen hole cards "will be randomly
   distributed to you at the beginning of each hand"; there is a checkbox
   "Open Raise situations only" and a fast fold button ([PS-training]).
   **Not documented:** any choice of hands from earlier errors.
2. **Unit on record.** The session, saved as a hand file ("cash_xxxxx,
   freezeout_xxxxx, or custom_xxxxx") and analysed like imported hands
   ([PS-training]); the error rate "For every betting round" ([PS-analyze]).
3. **Grading.** A move is "labelled as 'correct' or 'wrong'"; a mixed advice is
   shown as percentages, "90% 0% 10% means that the hand should be folded 90%
   of the time, never called and 10% bluff-raised" ([PS-eval]). Size counts:
   "the error rate sums up the EV cost of all errors, divided by the number of
   moves played", and "A blunder is a costly error. By default, the threshold
   for a blunder is set to an EV loss of 2.0 big blinds" ([PS-analyze]). Live
   advice can be limited to errors or to blunders ([PS-training]).
   **Not documented:** how a choice inside a mixed advice is judged.
4. **Progress and review.** The error rate (the manual gives about 7 for
   "Very strong high stakes players" in ring games and "over 20" for
   beginners, and asks for "5,000 to 10,000 imported hands" for a stable
   figure) ([PS-analyze]); "My Evolution tracks changes to your error rate
   over time" ([PS-evolution]); "'Browse blunders' lets you conveniently
   browse through all big errors" ([PS-analyze]). Nothing is dealt again by
   the program.
5. **Length.** "Cash Game training allows you to reload your bankroll for as
   long as you wish. The session only ends when you decide to finish it."
   ([PS-training]).

The manual warns that parts of it may be outdated.

### Simple GTO Trainer (desktop) and GTO Sensei (mobile)

Simple GTO Trainer:

1. **Next hand.** The user picks a training from a pack or builds a custom
   one. "In mode Drill one specific action is practiced many times."
   ([SGT-drill]). A custom drill has the option "Deal hands due frequency",
   explained as "Deal hands by the frequency of entry into the range"
   ([SGT-drill]). Hero's seat can be "ANY, IP, OOP and Rotation(IP,OOP)"
   ([SGT-training]).
   **Not documented:** weighting by earlier mistakes.
2. **Unit on record.** The session (mode, start, duration, hands, "-EV
   Errors", "Mixing Errors", "EV/100 (BB)") ([SGT-summary]), with a
   "Combinations" report per session ([SGT-sessions]).
3. **Grading.** In a drill the answer is the mix: "The percentage for each
   action is selected, not the action itself." ([SGT-drill]). Results are
   "Mixing Error - chosen actions are correct but specified % are wrong",
   "Correct - actions are chosen correctly, there could be some small error in
   specified % of play" and "Ev Loss - chosen action is not played according
   solution" ([SGT-summary]). Two settings draw the lines: "Error threshold
   (%) [0,1 … 5] – all actions with Played % < ET will be marked as non-played
   hands (errors)" and "Mixing threshold (%) [5 … 30] – for drills only,
   defines maximum allowed deviation between frequencies of correct player
   action and GTO action" ([SGT-1.3]). In Regular (Train) mode the hand also
   ends on an error, "choosing the wrong actions that do not play on GTO"
   ([SGT-modes]). EV lost is shown per action ("Diff. EV", [SGT-training])
   and per session.
4. **Progress and review.** Session graphs of "EV Loss" and "GTO Deviation"
   ([SGT-summary]); a "REPLAY HAND" button to "Start the previous hand again"
   ([SGT-training]). **Not documented:** mastery, anything coming back.
5. **Length.** Not documented.

GTO Sensei (same company): "Users can choose a situation to practice and then
play directly against an AI" ([GS-site]). Its release notes list 'New
"training" mode - play hand till mistake' and "Stats of trainings by packs"
(version 2.7, 2021-05-12) ([GS-as]). Nothing else is documented on the five
points.

### GTOx

The address gtox.io did not answer on 2026-12-25 and a search found no vendor
page. Nothing could be verified, not even that the product still exists.

### Odin Poker

odinpoker.io serves only a script-drawn app whose page description reads
"Never Use a Solver Again" ([OD-site]); it has no public help pages. Nothing
on the five points could be read. Press articles (not first-party) call GTO
Strategy its successor. GTO Strategy's own home page does not mention Odin;
it advertises play with "instant coach feedback", "Competitive game modes",
"Leaderboards and competition" and a promise to "See Your Leaks Before They
Cost You", and a quoted customer names a "Daily Challenge" ([GSY-home]). It
does not describe how hands are chosen or graded.

### Deepsolver (GTO Trainer)

1. **Next hand.** The user builds the scenario: "You choose stack sizes, game
   format and the positions", may change the ranges, and may use "the option
   to randomize the position and board texture" ([DS-blog]). Every street is
   solved live ([DS-faq]). **Not documented:** how the hand is drawn, any use
   of history.
2. **Unit on record.** Not documented.
3. **Grading.** By frequency, on purpose: "Since the frequencies provided by
   the solver are quicker to converge to the correct values than their EVs
   they are a better measure of what the solver believes the right decision
   is. If a solver suggests an action more than 0% that is likely the correct
   decision." ([DS-faq]). "your performance is graded with the GTO score"
   ([DS-blog]).
4. **Progress and review.** "Verify your knowledge. Track your progress."
   ([DS-home]). No detail is given.
5. **Length.** Two modes, "Educational" (one table) and "Challenge" (up to
   four); "You can stop anytime" ([DS-blog]). No fixed length is documented.

### Lucid Poker (lucidgto.com and Upswing's Lucid trainer address forward to it)

1. **Next hand.** Three drill modes ([LU-drills]). Preflop GTO Trainer: "You
   choose a game type, set a hand count, and work through each situation one
   at a time" ([LU-preflop]). Leaderboard Drills: "Hands are dealt randomly
   starting from preflop, mirroring what you see at the table"
   ([LU-leaderboard]). Custom Drills: the user sets pack, stack depth, pot
   type, both positions, where the hand ends ("First Action", "Street End",
   "Hand End"), a hand-class filter and a flop filter ([LU-custom]). The daily
   "Cardle" is chosen by editors: "five-hand daily sets, each handpicked and
   solver-verified" ([LU-cardle]). **Not documented:** dealing from the user's
   own mistakes. The docs tell the user to do it by hand: "Build a Custom
   Drill around a spot type you keep misplaying" ([LU-drills]).
2. **Unit on record.** The session (hands played, accuracy, EV differential,
   score), the leaderboard contest, the daily Cardle ([LU-drills],
   [LU-cardle]).
3. **Grading.** "Best: Your decision matched the solver's top action at your
   exact RNG number"; "Good: The solver makes this play at a meaningful
   frequency, but your RNG number fell outside that window"; "Inaccuracy: The
   solver makes this play, but only at a very low frequency"; "Mistake: The
   solver would never make this play, but the EV loss is small"; "Blunder: The
   solver would never make this play and the EV loss is significant"
   ([LU-drills]). The preflop trainer has three outcomes: "Correct",
   "Solver-approved at a low frequency" ("Not a mistake, but worth studying")
   and "Mistake" with "the correct play and EV lost" ([LU-preflop]). A pop-up
   warns above an EV loss that the user sets; "The default is 0.1 big blinds"
   ([LU-settings]).
4. **Progress and review.** After a session a "grade from 0 to 100" and a
   "biggest blunder" callout ([LU-home]); a streak that "resets when you
   receive an Inaccuracy rating or worse" ([LU-drills]); leaderboard rank; for
   the Cardle "Your first score is your official score" ([LU-cardle]). "Review
   Hands" lists the session's decisions ([LU-preflop]). The docs name
   "Progress Tracking" ([LU-preflop]) and "Study Plans" ([LU-drills]) without
   describing them, and the home page lists "Player Insights for progress
   tracking and analysis" under current priorities ([LU-home]).
   **Not documented:** mastery, anything coming back.
5. **Length.** Preflop: "Pick how many hands to drill. 10 is a good starting
   point." ([LU-preflop]). Cardle: five hands a day. Leaderboard drills run on
   without a set end, "20 leaderboard hands per day" on the free plan
   ([LU-drills]). The vendor's pitch is "Spend 5 minutes getting better at
   poker" ([LU-home]).

### Vision GTO Trainer (Run It Once)

Vision is for Omaha only: its page title calls it a "Study Tool For 4 &
5-card PLO" ([VI-home]). Asked about Hold'em, the vendor answers only "New
features will be added to Vision on an ongoing basis" ([VI-faq]).

1. **Next hand.** "have Vision quiz you with randomly selected situations that
   fit the criteria you specified" ([VI-guide]). The 6-card plan has a hand
   history uploader: "Players can upload their own hand histories, have Vision
   assess their preflop decisions, identify mistakes, and then return to those
   exact spots for targeted training." ([VI-home]).
2. **Unit on record.** Not documented.
3. **Grading.** An option asks for the mix: "a graph with draggable handles
   which you can position to estimate what percentage of the time you should
   take certain actions" ([VI-guide]). Nothing else is documented.
4. **Progress and review.** "challenges, leaderboards, and allow you to track
   your progress over time"; a "Streak Mode" to "Compete for prizes while you
   train & get feedback on which areas you should study more" ([VI-home]).
5. **Length.** Not documented.

### RangeConverter (GTO Trainer)

This is the closest match to the planned trainer. The vendor's guide was
updated in December 2026.

1. **Next hand.** The "General" course is "an endless queue across the whole
   sim that leans toward your weak areas and quietly weaves your past mistakes
   back in". A line above the table says why a spot was chosen: "Weak area",
   "Reviewing a past mistake", "Fixing a blunder". The "Mistakes" course is on
   a schedule: "Every blunder or mixing error you make goes into an inbox, and
   the Mistakes course deals them back to you on a spaced-repetition schedule,
   measured in days. Get it wrong and it comes back tomorrow. Fix it once and
   it returns in three days to check the fix held. Get it right twice in a row
   and the leak is marked mastered. Up to 20 returning mistakes come back each
   day; new ones are never held back." The user can instead pick one skill
   ("Click any badge and the dealer pulls spots from that skill alone"), one
   exact spot ("Drill this exact spot"), a seat (by default "the Trainer
   rotates you through every seat that has spots to train") or a hand filter
   ("tick Playable hands only to skip the trivial folds"). The welcome screen
   offers "up to three cards built from your own record: a leak to fix, a step
   of progress and something to explore". Mistakes from the user's real hands
   can be dealt again: "Replay my mistakes re-deals the hands you misplayed,
   worst first, with your own hole cards" ([RC-guide]).
2. **Unit on record.** The "Key Skill" badge inside one sim ("First In, vs RFI
   IP, Blind Defence, Blind vs Blind, vs 3bet, vs 4bet, vs Limp", then postflop
   lines), and the missed decision in the Mistakes queue. Reports add a grid
   of preflop statistics by position and "Hand classes", which "colours every
   starting hand by GTO %, Mistake % or EV lost". The vendor's words are that
   the trainer "tracks your progress spot by spot" ([RC-guide]). The sim is a
   unit too: "Each sim's row shows your crown, your accuracy, your hands and
   when you last trained" ([RC-progress]).
3. **Grading.** Four verdicts: "Correct", "Small Mix and Large Mix. A real
   line, but not the one you should lean on", and "Blunder. A line the solver
   plays less than 2% of the time." Three ways to be graded: "Easy counts any
   action the solver plays at 2% or more as correct"; "Normal grades you
   against the solver's most-played action. A different but valid line counts
   as a mixing error rather than a blunder, and a line within 5 points of the
   top one still counts as correct, so a true coin flip never reads as a
   leak"; "RNG deals a number from 1 to 100 alongside each spot, and your job
   is to pick the action whose frequency band the number lands in". On EV:
   "mixing errors share EV with the main line, so they never cost bb in your
   stats. Only blunders show an EV loss." A hand the solver never brings to
   the spot "ends there with no grade" ([RC-guide]).
4. **Progress and review.** Each badge has a ring: "Ring fill is milestone
   progress, through five levels" and "Ring colour is accuracy: red, orange,
   yellow, green". From the first milestone a crown records the hardest mode
   reached, "Silver on Easy, Gold on Normal and Amethyst on RNG", and "badge
   accuracy and mastery work the same in every mode, so grinding Easy cannot
   inflate a badge". Courses and pathways show a "completion percentage". In
   the queue, "pips that fill as your streak on the spot grows, then 'Leak
   fixed' when it sticks". Reports give "Blunder rate and EV lost" and "Your
   biggest leaks · bb lost" ([RC-guide]). The lobby has a daily goal "from 5
   to 500 hands" and a streak ([RC-progress]). **Not documented:** what the
   five milestones require, and what 100% completion of a course means.
5. **Length.** General is endless. A spot drill: "Set a hand limit or leave it
   unlimited." A practice session: "25, 50, 100 or endless hands". The skill
   tree's "Play this line starts a 25-hand practice session" ([RC-guide]).

### Preflop+, Postflop+ and GTO Ranges+ (Crafty Wheel Studios, now "ThinkGTO")

1. **Next hand.** The user picks a spot or a ready-made drill and filters:
   "Pick a spot and start training" ([CW-postflop]); "filter by position,
   board texture, SPR, and bet sizing to focus on your weakest areas"
   ([TG-postflop]); GTO Ranges+ has "Targeted Drills — pre-packaged scenarios
   for Defending BB, Facing 3-Bets in and out of position, Blind vs Blind"
   ([CW-as-ranges]); Preflop+ can "create, save, and drill your own ranges"
   ([CW-as-preflop]). **Not documented:** how hands are drawn, any use of
   history.
2. **Unit on record.** One rating for the player, and in GTO Ranges+ the
   session ("accuracy streak, GTO score, session EV loss") ([CW-as-ranges]).
3. **Grading.** "Instant feedback — Perfect, OK, Mistake, or Blunder on every
   action" and "the EV cost of each mistake" ([CW-as-postflop]). In Battle+
   "The player with the lowest EV loss wins the battle" ([CW-battle]).
   **Not documented:** where the lines between the four grades lie.
4. **Progress and review.** "Your ELO starts at 1200 and adjusts based on the
   difficulty and accuracy of your decisions against the GTO bot"
   ([TG-postflop]); leaderboards "weekly, monthly, all-time"
   ([CW-as-postflop]); in GTO Ranges+ "The streak tracker rewards consecutive
   correct answers, while the EV tracker shows you the cumulative cost of your
   mistakes" ([TG-ranges]). **Not documented:** review of mistakes, mastery.
5. **Length.** Not documented.

### Range quizzes and trainers of training sites

- **PokerCoaching.com app.** "PREFLOP GTO QUIZZES Think you know your ranges?
  Test yourself with rapid-fire preflop quizzes that expose leaks in your
  game. Get instant feedback and track which spots give you trouble."
  ([PC-as]). No more is documented.
- **PeakGTO (same company).** A "Leak Finder" ranks the user's EV loss and
  "Each leak links directly to the drill that fixes it"; "Daily drills target
  the exact holes in your game and repeat them until the right play becomes
  automatic"; after a session an "EV loss breakdown by spot type and position,
  with personalized drill recommendations"; a monthly challenge is "25 hands"
  against a coach's EV loss ([PK-home]). How the drills are built, graded or
  repeated is not documented.
- **Fearless River GTO Trainer.** Postflop only: a session starts "with a
  postflop decision based on the Scenario you select". Each action shows "EV
  Loss" and "Played %"; "If the Percentage Played for an action is 1% or less,
  then that action is rarely taken by a GTO Player and you should generally
  avoid that play". The summary gives "Overall EV Loss in big blinds Per 100
  hands played" and "A minimum of 200 hands is the recommended sample size".
  One marker of what was never trained: "Any scenarios with a green PLAY NOW
  button are packs available to your current membership that you have not
  trained with yet." ([FR-guide]).
- **Red Chip Poker.** Its app listing describes preflop charts only and no
  quiz ([RCP-as]).
- **Pokercode, Raise Your Edge, BBZ.** A search found no public vendor page
  that describes a range trainer. Not examined further.

## Products not on the list

### Poker Academy (poker.academy)

The vendor publishes two descriptions, both live on 2026-12-25.

The flashcard trainer ([PA-flash], published 2026-01-11, updated 2026-09-17;
[PA-spec]):

1. **Next hand.** A saved training becomes a pack: the program "Finds all GTO
   solutions that match your filters", "Builds a balanced mix of situations",
   "Randomly selects 100 hands". Then the queue "always contains" two things,
   "Mostly hands you still struggle with" and "Some new hands to expand your
   range": "Hands you play well appear less often." "Hands you misplay come
   back sooner." ([PA-flash]). The specification page says "Spaced repetition
   mixes 7 review cards with 3 new ones" and also "Every training session
   turns the spots you got wrong into flashcards" ([PA-spec]).
2. **Unit on record.** The flashcard, one hand of the pack, which remembers
   three things: "How often you played it", "How often you got it right" and
   "When you last saw it" ([PA-flash]).
3. **Grading.** "Answer correctly (score above 6) to move on" ([PA-spec]). The
   score is not explained.
4. **Progress and review.** "A card needs 2 correct answers to count as
   mastered"; "Cards you find hard come back more often until you master them"
   ([PA-spec]). "Your progress is measured automatically based on how many
   flashcards you have mastered. You always know exactly how close you are to
   fully learning your selected training." ([PA-flash]).
5. **Length.** The pack is 100 hands; a round of 7 review and 3 new cards is
   implied by [PA-spec].

The full-hand trainer "Practice" ([PA-practice], 2026-09-10; [PA-trainer]):

1. **Next hand.** The user sets format, stack range, eleven preflop
   categories, both seats ("Leave one empty and it is random"), starting hands
   and board textures. Or the program builds the drill: "Eight kinds, all
   built from your own sessions, among them weakest spot, review due, close
   decisions, blunder buster, mistake replay and daily challenge"
   ([PA-trainer]). Marked hands can be dealt "back to back" ([PA-practice]).
2. **Unit on record.** The drill ("Every drill keeps its own record – runs,
   dates, accuracy") and the session ([PA-practice]).
3. **Grading.** By EV against the pot: "Best, correct, inaccuracy, mistake,
   blunder – and the grade comes from how much EV you gave up against the pot,
   not from a list of approved buttons" ([PA-practice]). The product page
   lists four grades instead: "Perfect", "Good" ("Inside the mix, but not the
   branch carrying the most of it"), "Mistake", "Blunder" ([PA-trainer]).
   "Only After and Errors only count towards your ranked stats"
   ([PA-practice]).
4. **Progress and review.** "accuracy, and average EV loss per decision", cut
   "by position and by street", and the "weakest measured track" with a button
   that drills it ([PA-practice]). Levels count effort only: "None of it rates
   how good you are. It records the hours you put in" ([PA-trainer]).
5. **Length.** "Hands 5 · 10 · 20 · 50 · no limit" ([PA-trainer]). Free
   accounts get "10 trainer hands a day". Plans are "six sessions a week"
   ([PA-trainer]).

### ICMIZER MTT Coach (push or fold quizzes)

1. **Next hand.** By difficulty: "A short placement test sets your starting
   level for each tournament type"; "The better you answer, the harder the
   questions get, in every type of spot"; "We won't ask you what to do with AA
   or 72o: you already know that." ([IC-coach]). The user picks the stage and
   zone (push or call, table size, stack, position).
2. **Unit on record.** The zone, and a question of four hands: "The Coach
   deals four starting hands in one real tournament spot: choose Push or Fold
   for each" ([IC-coach]).
3. **Grading.** Two actions only. The cost of each decision is shown "in
   percent of the prize pool in an ICM quiz, in big blinds in Chip EV"
   ([IC-coach]).
4. **Progress and review.** "Your rating from 0 to 100 shows your progress,
   and the leaderboard shows your place among all players" ([IC-coach]).
5. **Length.** Daily caps: "Pro includes 5 mobile questions a day", and with
   the add-on "120 mobile questions a day" ([IC-coach]).

### Advanced Poker Training (play against computer players, no solver)

The user can fix what is dealt: "only deal you Raising Hands, or only Pocket
Pairs. Or even only deal you one specific hand, such as Ace-Queen"; such hands
are kept out of the main statistics as "non-random" ([APT-random]). A weekly
plan chooses for the user: "Your training plan is updated once a week. Our
analyzer looks at data from all the pages of your reports, examines recent
trends, and recommends where you should be focusing your training efforts",
and its "Practice Now" button "immediately deals 50 hands of Ace-Queen"
([APT-plan]). The unit is the starting hand and the position.

### PLO Trainer (PLO Mastermind, Omaha)

"You can train either your entire range or a filtered range." After a session
the scorecard has "the option to retry the mistakes". The dashboard shows
statistics "for each node that you've trained" and "for each node that you
haven't trained yet (there will be no data and stats for these nodes)". A
"Training of the day" is "a random challenge where you train 50 hands from a
random node" ([PM-guide]).

### Smaller apps, from their own store listings and sites

These are advertising texts. None gives a rule, an interval or a threshold.

| App | What the vendor says about choosing and progress |
| --- | --- |
| GTO Gecko | "Miss a preflop decision? Bring it back in a later drill. Review intervals grow as you get the spot right." ([GG-as]); "An adaptive trainer that aims hands at your leaks"; grades "Accurate, inaccurate, mistake or blunder" ([GG-home]) |
| PlusEV GTO Poker Trainer: Preflop | "using space repetition and an automated algorithm that updates your skill level"; "making sure you practice spots, hands and situations that result in biggest EV leaks"; "5-minute daily training" ([PE-as]) |
| Live Poker Theory GTO Preflop | "we generate a deck of flashcards, so we can track your individualized performance"; "We manually review charts and only add challenging questions to the flashcard deck"; charts "rounded to be more practical for live players"; spaced repetition; progress tracking listed as "Coming Soon" ([LPT-home], [LPT-as]) |
| Preflop Genius | "Smart Training: the hands you miss come back more often until you master them"; lessons unlock in order ([PG-as]); the site shows a success rate per hand with the labels "maîtrisé" and "à travailler" ([PG-home]) |
| Poker Trainer (pokertrainer.se) | "Complete Daily Drills, build your streak and revisit common mistakes over time with spaced repetition"; "a training plan with recommendations based on your weakest areas" ([PT-as]) |
| Preflop GTO Poker | "Track your learning progress by position, hand combo, and situation"; "3-Minute Study Sessions"; "10 daily questions" on the free plan ([PGP-as]) |
| GTO Preflop: Poker Trainer | "Each answer is graded correct, inaccuracy, mistake or blunder, with the expected value it gives up"; "An ELO-style rating tracks your progress in each format" ([PEK-pre]) |
| GTO Poker Trainer: Postflop | "Daily 5: five fresh spots a day, streaks and an ELO rating"; "the leak drill brings those spots back" ([PEK-post]) |
| GTO Preflop Wizard Poker AI | "Every day we generate a personalize quiz specifically targeting your strengths and weaknesses"; "feeding you more difficult spots"; "Shuffle mode for unlimited training" ([PW-as]) |
| Poker Reflex | "Daily Preflop Path": "Complete short focused blocks, unlock the next drill as you progress"; "accuracy, session stats, game results, top scores, difficulty progress, Elo, and streaks" ([PR-as]) |
| LeakSeek | "reads your game across 34 skills in 6 areas, shows you what is costing you the most, and builds targeted drills to train it out" ([LS-as]) |
| Poker Preflot Trainer | After each hand the range table is shown and "Incorrect hands are marked", which "will show you which hands you are likely to make mistakes with" ([PPT-as]) |

## Flashcard software: Anki

### What the maker of Anki documents

- **Unit.** The card: "A question and answer pair is called a card." One note
  with several fields can make several cards, so "Anki takes care of creating
  the cards for you" ([AK-start]). Cards of one note are "siblings" and can be
  kept apart for a day ("burying") ([AK-study]).
- **Next card.** A schedule, not a draw: "Anki will proceed to show you cards
  until the cards to be shown for the day have run out." ([AK-study]). New
  cards come in up to a daily limit; reviews come when due; a card in its
  first learning steps is shown "as soon as the delay has passed, in
  preference to review cards and new cards" ([AK-options]). The order of new
  cards can be by deck, by position or random ([AK-options]).
- **Grading.** The user grades the answer with four buttons: "Again", "Hard",
  "Good", "Easy". The manual asks for strictness: "if it counts as a fail in a
  real-life context outside of Anki, then it counts as a fail in Anki as well"
  ([AK-study]). There is no part credit and no notion of a mixed answer.
- **Schedule.** Learning steps (the manual's example is "1m 10m 1d",
  [AK-options]), then growing intervals from one of two algorithms: "The
  first one is based on the SuperMemo 2 algorithm, and the second one is
  called FSRS" ([AK-algo]). With FSRS the user sets "desired retention: the
  proportion of cards recalled successfully when they are due"; "The default
  is 90%" ([AK-options]).
- **Failures.** A failed review card is relearned. A card that keeps failing
  is a leech: "When this counter reaches 8, Anki tags the note as a leech and
  suspends the card." The manual's remedy is to change the card: "break it
  down into smallest possible components" ([AK-leeches]).
- **Progress.** Card states: "New", "Learning", "Review" ("Young: A young card
  is one that has an interval of less than 21 days"; "Mature: A mature card is
  one that has an interval of 21 days or greater") and "Relearn"
  ([AK-start]). The statistics screen counts "mature, unseen, young/learn, and
  suspended cards" and reports true retention ([AK-stats]).
- **Length.** Set by daily limits: "If you are consistently learning 20 new
  cards a day, you can expect your daily reviews to be roughly about 200
  cards/day." ([AK-options]). It never ends; reviews go on at longer
  intervals. Studying outside the schedule needs a "filtered deck", for
  example for "going over the day's failed cards" ([AK-filtered]).

### What deck authors document

AnkiWeb's shared decks, search word "poker": 14 decks on 2026-12-25
([AW-list]). Six are about starting hands or preflop ranges. AnkiWeb draws its
pages by script, so the descriptions and sample notes were read from the
public data address that the page itself loads.

| Deck (notes, date shared) | The author's description | What a sample note holds |
| --- | --- | --- |
| "Preflop hand ranges from Ed Miller's book, The Course" (169, 2016-09-14) ([AW-miller]) | "Flash cards correspond to specific hands, in specific situations (e.g., 'AQs, in the cutoff, facing a strong raise')." | One note per starting hand; one field per situation ("EP:O", "EP:vWR", "EP:vSR", "CO:O" … "BB:LP"), each with one letter ("r", "c", "f", "3") |
| "Starting Hands" (369, 2020-05-23) ([AW-starting]) | "Starting Hands for UTG" | Position "Under The Gun", hand "43o", "You're First to go", answer "I Fold"; a second kind of note asks seat names |
| "cashgame 6 max ranges" (307, 2022-11-09) ([AW-6max]) | "This deck is based on GTO Wizard's free preflop ranges." | A front and a back; the visible fronts name a position only |
| "Poker RFI" (108, 2026-01-13) ([AW-rfi]) | "RFI ranges based in 6max, 100bb stack depth" | Pictures on both sides |
| "HoldEmStartingHands" (169, 2012-08-25) ([AW-buckets]) | "a memorization aid to quickly sort HoldEm starting hands into strength buckets of Top 5%, Top 10%, Top 20%, Top 30% and Top 50%" | Hand on the front, bucket on the back |
| "Pre-Flop Pocket Pairs for PokerProfessor" (422, 2022-01-30) ([AW-pairs]) | "With this deck you can learn which pocket pair belongs to which group." | Hand, picture, group |

No description mentions mixed strategies, frequencies or EV. In every visible
sample the answer is one action or one label.

Two public tools build such decks:

- **anki-poker-generator** ([APG-readme], [APG-script]). "The script in this
  repository generates an Anki deck from a set of poker charts. This lets you
  more easily and durably memorize the charts, compared to just eyeballing
  them periodically." The charts are opens, against a limp, against an open
  and against a 3-bet. One card per hand per situation: the front reads "You
  have {{Hand}} {{Position}}. {{Situation}}." and the back "You should
  {{Action}}." The suits shown are drawn from the clock, so the same hand
  looks different on another day.
- **AnkiPokerMaster.** The user writes each situation as named sets of hands
  (for example "Raise"), and "All hands that are not specified will default
  to 'Fold'" ([APM-example]). Four kinds of card are shown: one hand ("When
  opening as the small blind, how should you play King Three offsuit?"); a
  group of hands ("how should you play Jack and another suited card?"); the
  chart itself ("What table position does the following range table
  correspond to? (this question is a memorization aid)"); and a part of the
  chart ("Fill in the blank cells in this range table.") ([APM-range]). The
  documented format has no frequency per hand.

Read together: deck authors make the card a hand in a situation with one
action as the answer, some add cards for the whole chart, and none documents a
way to hold a mixed strategy. Anki itself knows only cards: it has no notion
of a weak area beyond the single failing card, and no end.

## Across the products

This section and the two after it repeat findings from the product sections
above; the source of each quote is given there.

1. **Next hand.**
   - *Picked by the user* is everywhere. In GTO Wizard, DTO, Simple GTO
     Trainer, GTO Sensei, Deepsolver, Lucid, Vision and the Craftywheel apps
     it is the only documented way a drill gets its subject.
   - *At random by how often it comes up* inside the chosen limits: GTO Wizard
     ("actual GTO frequencies"), Simple GTO Trainer ("by the frequency of
     entry into the range"), Lucid's leaderboard drills, PokerSnowie's table
     play, Vision.
   - *Weighted to earlier mistakes:* RangeConverter (General course), Poker
     Academy (flashcard queue, generated drills), and by their own
     advertising GTO Gecko, Preflop Genius, PlusEV, PeakGTO and LeakSeek;
     Advanced Poker Training once a week.
   - *By difficulty:* ICMIZER MTT Coach (placement test, then harder as
     answers improve); GTO Wizard's "Only Close Decisions" and Live Poker
     Theory's "only add challenging questions" leave easy hands out; GTO
     Wizard's five levels are a reading list of drills, not an algorithm.
   - *On a spaced schedule:* RangeConverter (next day, three days, mastered)
     and Anki give rules. Poker Academy gives a ratio (7 to 3) and a "review
     due" drill. GTO Gecko, PlusEV, Live Poker Theory and Poker Trainer only
     name the method.
2. **Unit on record.** Drill and session: GTO Wizard, Simple GTO Trainer,
   Lucid, Poker Academy's Practice. Kind of spot: DTO (spot), RangeConverter
   (Key Skill), ICMIZER (zone), PLO Trainer (node), Fearless River (pack). A
   hand in a situation: RangeConverter's Mistakes queue, Poker Academy's
   flashcards, Live Poker Theory, the Anki decks. A statistic per starting
   hand: RangeConverter's "Hand classes", Preflop Genius, Preflop GTO Poker,
   Advanced Poker Training. A whole chart: GTO Wizard's Range Builder, two of
   AnkiPokerMaster's card kinds.
3. **Grading a mix, and EV.**
   - Any action the solution plays is right: Deepsolver (more than 0%),
     RangeConverter Easy (2% or more), Fearless River (advice to avoid 1% or
     less).
   - The most played action is best, other played actions are a lesser
     "correct": GTO Wizard (scored "according to their percentages"), Lucid
     ("Good", "Inaccuracy"), RangeConverter Normal (mixing error; within 5
     points still correct), Poker Academy ("Good").
   - The mix itself is the answer: a rolled number decides (GTO Wizard, Lucid,
     RangeConverter RNG modes) or the user enters frequencies (Simple GTO
     Trainer drills with a "Mixing threshold", GTO Wizard's frequency mode,
     Vision's sliders).
   - EV lost is shown by nearly all. It sets the worst grade in GTO Wizard
     ("lose significant EV"), PokerSnowie (2.0 big blinds), Lucid and Poker
     Academy ("how much EV you gave up against the pot"). RangeConverter
     defines the blunder by frequency (under 2%) and books EV only for
     blunders. Deepsolver argues against grading by EV.
4. **Progress and review.** Scores and trends everywhere: accuracy, EV lost
   per hand or per 100, GTOW Score, 0 to 100 grades, ELO (Postflop+, GTO
   Gecko, GTO Preflop, Poker Reflex), streaks, leaderboards (DTO, Lucid,
   Vision, Postflop+, GTO Strategy). A named state of knowing: RangeConverter
   (five ring levels, crowns, "mastered" leaks), Poker Academy (cards
   mastered), Preflop Genius ("maîtrisé" per hand), Anki ("mature").
   Automatic return of missed items:
   RangeConverter, Poker Academy, and the small apps above; by hand in PLO
   Trainer ("retry the mistakes"), GTO Wizard (replay) and PokerSnowie (browse
   blunders).
5. **Length.** Fixed counts: Lucid (user-set, 10 suggested; 5 in the daily
   quiz), Poker Academy (5 to 50, packs of 100), RangeConverter sessions (25,
   50, 100), PeakGTO's challenge (25), Advanced Poker Training (50), PLO
   Trainer's daily challenge (50), GTO Wizard's session mode (user-set).
   Daily caps on free plans: GTO Wizard 10 hands, Lucid 20 leaderboard hands,
   Poker Academy 10. Endless by design: RangeConverter's General course and
   its "endless" sessions, Poker Academy "no limit", PokerSnowie's cash
   training, Anki.

## Comparison table

"n/d" means not documented in the vendor pages read.

| Product | 1. Next hand | 2. Unit on record | 3. Mixed answers and EV | 4. Progress and review | 5. Length |
| --- | --- | --- | --- | --- | --- |
| GTO Wizard | User-built drill; inside it by solver frequency; hand filters incl. close decisions; no use of history documented | Drill, session, played hand | Best / correct / inaccuracy / wrong / blunder; score −100 to +100 by frequency, blunders by share of pot lost; RNG and frequency-entry modes | Stats, sessions, hands sorted by EV lost, study-plan checklist; review by hand | User-set count or open; 10 a day free |
| DTO Poker | User picks spot; dealing n/d | Spot | "graded"; EV loss and frequencies in paid plans; mix rule n/d | Per-spot results, leaderboards | n/d |
| PokerSnowie | Table play, random cards; optional fixed seat and range | Session; error rate per street | Correct or wrong; errors summed by EV; blunder from 2.0 bb | Error rate over time; browse blunders | Until the user stops |
| Simple GTO Trainer | User picks pack or spot; option to deal by range frequency | Session | User enters frequencies; mixing error and EV-loss error, each with a threshold | Session graphs; replay hand | n/d |
| GTO Sensei | User picks situation | Pack | n/d | Stats by pack | n/d |
| Deepsolver | User builds scenario; may randomise seat and board | n/d | Any action above 0% is right; frequency preferred to EV | "GTO score"; no detail | n/d |
| Lucid Poker | Random from preflop, user filters, or five editor-picked hands a day | Session, contest, daily quiz | Best / Good / Inaccuracy / Mistake / Blunder; RNG decides "Best"; EV lost shown | 0 to 100 grade, streak, rank; progress tracking on the roadmap | User-set (10 suggested); 5 a day |
| Vision (Omaha only) | Random within user criteria; return to spots from uploaded hands | n/d | Optional frequency sliders | Leaderboards, streak mode; no detail | n/d |
| RangeConverter | Endless queue leaning to weak areas and past mistakes; spaced Mistakes queue; or user-picked skill or spot | Key Skill badge; missed decision; sim | Easy: 2% or more is right. Normal: top action, others a mixing error. RNG. Under 2% is a blunder; only blunders cost EV | Five-level rings, accuracy colour, crowns, "mastered" after two right in a row | Endless; or 25 / 50 / 100; up to 20 returning mistakes a day |
| Preflop+, Postflop+, GTO Ranges+ | User picks spot or drill, filters | Player rating; session | Perfect / OK / Mistake / Blunder; EV cost shown | ELO from 1200, leaderboards, streaks | n/d |
| Poker Academy | Queue of mostly struggled hands plus some new (7 to 3); drills built from history; or user-built | Flashcard (hand in a spot); drill; session | Graded by EV given up against the pot; in the mix but not the main branch is "Good" | Cards mastered (2 correct answers); drill history; levels for effort | Packs of 100; sessions of 5 to 50 or no limit |
| ICMIZER MTT Coach | Harder as answers improve; four hands per spot; trivial hands left out | Zone | Push or fold; cost in % of prize pool or bb | Rating 0 to 100 per zone, leaderboard | Daily caps |
| PeakGTO | Daily drills aimed at found leaks | Leak, kind of spot | EV loss per decision | EV-loss breakdown, leak report | 25-hand challenge; else n/d |
| Anki and the decks found | Schedule: due reviews plus a daily number of new cards | Card: a hand in a situation | Self-graded; decks hold one action per hand | Card states, "mature" from 21 days, statistics | Daily limits; never ends |

## Ideas no product documents

None of the pages read documents the following. Each would be new, as far as
vendors' own documents go.

1. **A finish line of every hand in every situation.** No vendor defines being
   done as all starting hands in all spots of a game. The nearest are Poker
   Academy's count of mastered cards in a pack of 100 randomly chosen hands,
   and RangeConverter's five-level badges and completion percentages, whose
   meaning is not defined.
2. **A pass through what was never dealt.** Vendors mix new material in
   (Poker Academy's "Some new hands", RangeConverter's "something to explore")
   or show where there is no data yet (PLO Trainer's nodes, Fearless River's
   untrained packs). None documents keeping a list of hand and spot pairs
   never seen and working through it.
3. **A stated order of phases.** RangeConverter blends weak areas and old
   mistakes into one queue. No vendor documents an order such as problems
   first, then the unseen, then proof.
4. **A standard of proof for hands never missed.** The mastery rules found
   apply to items that were missed (RangeConverter: right twice in a row) or
   to a sampled pack (Poker Academy: 2 correct answers). RangeConverter's
   crowns count right answers per skill, not per hand. No vendor says how
   many right answers make a hand count as known when it was never wrong, and
   none gives a statistical reason for its number.
5. **A mastery rule for mixed hands.** Grading a mixed spot is well
   documented; knowing one is not. No vendor says what it takes for a mixed
   hand to count as learned, such as showing both actions over repeats or
   entering the frequencies. The Anki decks found avoid the question by
   holding one action per hand.
6. **Review timing set by the size of the mistake.** The documented schedules
   are fixed steps (RangeConverter) or unexplained. PlusEV says it favours the
   "biggest EV leaks" without a rule. No vendor documents intervals or
   priority computed from EV lost.
7. **Mastery that expires.** In RangeConverter and Poker Academy "mastered" is
   the last state. Only Anki, which is not a poker product, keeps asking at
   longer intervals; GTO Gecko says intervals grow and no more. No vendor
   documents checking a known hand again after a long gap, or after the
   solution behind it changed.
8. **Counting the hands that are skipped.** Vendors leave trivial hands out by
   filter (GTO Wizard, RangeConverter's "Playable hands only", ICMIZER, Live
   Poker Theory). As none counts coverage, none says how a skipped hand counts
   towards being done.

Already documented by at least one vendor, so not new:

- Spaced return of single missed decisions (RangeConverter; Poker Academy;
  named by GTO Gecko, PlusEV, Live Poker Theory, Poker Trainer).
- An endless queue weighted to weak areas (RangeConverter).
- Telling the user why a question was chosen (RangeConverter's line above the
  table).
- A hand in a spot as a flashcard with its own record (Poker Academy, Live
  Poker Theory, Anki decks).
- A success rate shown per starting hand (Preflop Genius; RangeConverter's
  "Hand classes"; Preflop GTO Poker).
- Starting from mistakes in the user's real hands (RangeConverter's imports,
  GTO Wizard's drill from an analysed hand, Vision's uploader, PeakGTO's Leak
  Finder).
- Training on the user's own charts or solves (Preflop Genius, Live Poker
  Theory's custom charts, Preflop+, Deepsolver, GTO Ranges+ with imported
  sims).

## Not verified

- **GTOx.** gtox.io did not answer. No vendor page was read. Nothing verified.
- **Odin Poker.** Only an app shell is public. That GTO Strategy is its
  successor comes from press articles, not from either vendor. How either
  product picks hands, grades or shows progress was not verified; GTO
  Strategy's trainer page is also an app shell.
- **DTO Poker.** www.dto.poker did not answer; only dtopoker.com and the two
  store listings were read. Not verified: how hands are dealt, how a mixed
  spot is graded, how the preflop "Drill" works, how long a drill is.
- **GTO Wizard.** The number of hands in a "ranked drill" run. Whether the app
  has trainer features that its help pages and release notes do not describe.
- **RangeConverter.** Whether the Mistakes queue deals the same hole cards
  again or only the same spot (the guide says "spot" and "leak"; only the
  replay of imported hands is said to use "your own hole cards"). What the
  five badge milestones require.
- **Lucid Poker.** What "Progress Tracking" and "Study Plans" do: the docs
  name them, no page describes them, and the home page lists progress
  tracking as a current priority. That Lucid was Upswing's trainer rests on
  the old address forwarding to lucidpoker.com.
- **Poker Academy.** Which of its two descriptions (flashcard packs, or the
  full-hand Practice with generated drills) matches the app today; they give
  different grade names. What the "score above 6" is.
- **PokerSnowie.** The manual says parts may be outdated. How a choice inside
  a mixed advice is judged.
- **Vision.** The user guide is an undated PDF of an older screen design.
- **Simple GTO Trainer and GTO Sensei.** Drill length; anything newer than the
  help pages and the 2021 release note.
- **Small apps.** Every claim in that table is store or site advertising.
  No rule, interval or threshold is published, and nothing was tried.
- **Poker Trainer (pokertrainer.se).** The site refused a direct download;
  only its store listing is cited.
- **AnkiWeb.** Only the search words "poker" and "preflop" were run (a further
  request was refused for sending too many). Card templates are not public;
  only sample notes were read.
- **Not examined:** the WPT GTO Trainer pages of LearnWPT, HoldemResources
  Calculator's trainer, GTOBase (its listing says a training tool "will be
  added soon", [GB-as]), Octopi Poker, Pokercode, Raise Your Edge, BBZ, and
  Flopzilla or Equilab quiz modes.
- **In general.** Whether any product behaves as its documents say.

## Sources

All read on 2026-12-25. "Page date" is the date the page itself shows or
carries in its markup; "none" means I found no date on the page.

| Label | Page | Page date |
| --- | --- | --- |
| GW-trainer | GTO Wizard help, "How To Use the Trainer": https://help.gtowizard.com/how-to-use-the-trainer/ | updated 2025-03-24 |
| GW-measure | GTO Wizard help, "Measure Performance": https://help.gtowizard.com/measure-performance/ | updated 2025-01-14 |
| GW-drills | GTO Wizard help, "Manage Training Drills": https://help.gtowizard.com/manage-training-drills/ | updated 2024-03-04 |
| GW-builder | GTO Wizard help, "How To Use The Range Builder": https://help.gtowizard.com/how-to-use-the-range-builder/ | updated 2023-10-03 |
| GW-2022-06 | GTO Wizard release note: https://blog.gtowizard.com/icm-mtt-9max-cash-solutions-great-improvements/ | 2022-06-09 |
| GW-2022-08 | GTO Wizard release note: https://blog.gtowizard.com/multitabling-new-solutions/ | 2022-08-08 |
| GW-2022-09 | GTO Wizard release note, "Train Like a Pro": https://blog.gtowizard.com/train-like-a-pro/ | 2022-09-06 |
| GW-2023-01 | GTO Wizard release note: https://blog.gtowizard.com/pko-solutions-and-new-dashboard/ | 2023-01-06 |
| GW-2023-02 | GTO Wizard release note: https://blog.gtowizard.com/new-spins-solutions-study-plans-and-ev-comparison/ | 2023-02-23 |
| GW-levels | GTO Wizard blog, "The 5 Levels of Trainer Mastery for Cash Games": https://blog.gtowizard.com/the-5-levels-of-trainer-mastery/ | 2024-06-17 |
| GW-practice | GTO Wizard blog, "How to Use Practice Mode": https://blog.gtowizard.com/how-to-use-practice-mode-in-gto-wizard-to-improve-your-game/ | 2025-03-25 |
| GW-2026-12 | GTO Wizard release note, "Mega Release": https://blog.gtowizard.com/mega-release-20-upgrades-for-holdem-and-plo4/ | 2026-12-21 |
| DTO-mtt | DTO Tournament product page: https://www.dtopoker.com/tournament | none |
| DTO-as-mtt | App Store listing, DTO MTT: https://apps.apple.com/us/app/dto-mtt-gto-poker-trainer/id1458491856 | none |
| DTO-as-cash | App Store listing, DTO Cash: https://apps.apple.com/us/app/dto-cash-gto-poker-trainer/id6471915869 | none |
| PS-training | PokerSnowie manual, "Training": https://pokersnowie.com/online-manual/training | none |
| PS-analyze | PokerSnowie manual, "Import and Analyze": https://www.pokersnowie.com/online-manual/import-and-analyze | none |
| PS-eval | PokerSnowie manual, "Evaluation and Hand Strength": https://www.pokersnowie.com/online-manual/evaluation-and-hand-strength | none |
| PS-evolution | PokerSnowie manual, "My Evolution": https://www.pokersnowie.com/online-manual/my-evolution | none |
| SGT-modes | Simple GTO Trainer help, "Training Modes": https://simplepoker.com/en/Help/Training_Modes_62 | none |
| SGT-drill | Simple GTO Trainer help, "Create Custom Drill": https://simplepoker.com/en/Help/Create_Custom_Drill_64 | none |
| SGT-training | Simple GTO Trainer help, "Training": https://simplepoker.com/en/Help/Training_67 | none |
| SGT-summary | Simple GTO Trainer help, "Summary": https://simplepoker.com/en/Help/Summary_68 | none |
| SGT-sessions | Simple GTO Trainer help, "Sessions": https://simplepoker.com/en/Help/Sessions_69 | none |
| SGT-1.3 | Simple GTO Trainer release notes v1.3: https://simplepoker.com/en/News/New_version_of_Simple_GTO_Trainer_v1.3_59 | 2019-10-15 |
| GS-site | GTO Sensei site: https://gtosensei.com/ | none |
| GS-as | App Store listing and version history, GTO Sensei: https://apps.apple.com/us/app/gto-sensei/id1523876570 | v2.7, 2021-05-12 |
| OD-site | Odin Poker: https://www.odinpoker.io/ | none |
| GSY-home | GTO Strategy home page: https://gtostrategy.com/ | none |
| DS-home | Deepsolver home page: https://deepsolver.com/ | none |
| DS-faq | Deepsolver tutorials and FAQ: https://deepsolver.com/tutorials | none |
| DS-blog | Deepsolver blog, "Meet Your Personal GTO Poker Trainer": https://deepsolver.com/blog/meet-your-personal-gto-poker-trainer | none |
| LU-home | Lucid Poker home page: https://lucidpoker.com/ | none |
| LU-drills | Lucid docs, "Drills Overview": https://lucidpoker.com/docs/drills-overview | 2026-08-26 |
| LU-preflop | Lucid docs, "Preflop GTO Trainer": https://lucidpoker.com/docs/preflop-gto-trainer | 2026-08-26 |
| LU-leaderboard | Lucid docs, "Leaderboards": https://lucidpoker.com/docs/leaderboard-drills | 2026-08-26 |
| LU-custom | Lucid docs, "Custom Drills": https://lucidpoker.com/docs/custom-drills | 2026-08-26 |
| LU-cardle | Lucid docs, "Cardle": https://lucidpoker.com/docs/play-the-cardle-everyday-in-lucid-poker | 2026-08-26 |
| LU-settings | Lucid docs, "Settings": https://lucidpoker.com/docs/settings-page | 2026-08-26 |
| VI-home | Vision GTO Trainer page: https://www.runitonce.com/vision-gto-trainer/ | none |
| VI-guide | Vision User Guide (PDF): https://media.runitonce.com/vision/VisionUserGuide_.pdf | none |
| VI-faq | Vision FAQ thread by the vendor: https://www.runitonce.com/chatter/welcome-to-the-vision-gto-trainer-forum/ | none |
| RC-guide | RangeConverter, "The GTO Poker Trainer guide": https://rangeconverter.com/articles/gto-poker-trainer-guide | updated 2026-12-23 |
| RC-progress | RangeConverter, "What is GTO Poker Trainer and how do I know if I am making progress?": https://rangeconverter.com/articles/what-is-gto-poker-trainer-and-how-do-i-know-if-i-am-making-progress- | updated 2026-12-23 |
| CW-postflop | Crafty Wheel, Postflop+ page: https://www.craftywheel.com/postflopplus.html | none |
| CW-battle | Crafty Wheel, Battle+ page: https://www.craftywheel.com/battleplus.html | none |
| TG-postflop | ThinkGTO, Postflop+ page: https://thinkgto.com/apps/postflop-plus | none |
| TG-ranges | ThinkGTO, GTO Ranges+ page: https://thinkgto.com/apps/gto-ranges-plus | none |
| CW-as-postflop | App Store listing, Postflop+: https://apps.apple.com/us/app/postflop-gto-poker-trainer/id1488850006 | none |
| CW-as-preflop | App Store listing, Preflop+: https://apps.apple.com/us/app/preflop-poker-gto-nash-charts/id1435468870 | none |
| CW-as-ranges | App Store listing, GTO Ranges+: https://apps.apple.com/us/app/gto-ranges-poker-solver-app/id6458732631 | none |
| PC-as | App Store listing, Poker Coaching: https://apps.apple.com/us/app/id1444569705 | none |
| PK-home | PeakGTO home page: https://peakgto.com/ | none |
| FR-guide | Fearless River, "The Fearless River GTO Trainer: Getting Started": https://app.fearlessriver.com/blog/gto-trainer-get-started/ | 2026-01-01 |
| RCP-as | App Store listing, GTO Poker Ranges By Red Chip: https://apps.apple.com/us/app/id1619585130 | none |
| PA-flash | Poker Academy blog, "GTO Trainer Update: Smart Trainings & Flashcards": https://poker.academy/blog/post/new-gto-trainer-smart-trainings-flashcards | 2026-01-11, updated 2026-09-17 |
| PA-spec | Poker Academy, trainer specification: https://poker.academy/gto-trainer.md | none |
| PA-trainer | Poker Academy, trainer product page: https://poker.academy/gto-trainer | none |
| PA-practice | Poker Academy blog, "Practice: Know what your mistakes actually cost": https://poker.academy/blog/post/practice-full-hand-training-guide | 2026-09-10 |
| IC-coach | ICMIZER, MTT Coach features: https://www.icmizer.com/icmizer/sng-coach-features/ | none |
| APT-random | Advanced Poker Training, random and non-random hands: https://www.pokertraining.com/poker/reports/info/random_hands/ | none |
| APT-plan | Advanced Poker Training, reports and training plan: https://www.pokertraining.com/poker/reports_training_plan_demo.php | none |
| PM-guide | PLO Mastermind help, "PLO Trainer Guide": https://intercom.help/plo-mastermind/en/articles/12851145-plo-trainer-guide | updated 2026-11-03 |
| GG-as | App Store listing, GTO Gecko: https://apps.apple.com/us/app/id6738748434 | none |
| GG-home | GTO Gecko home page: https://gtogecko.com/ | none |
| PE-as | App Store listing, GTO Poker Trainer: Preflop (PlusEV): https://apps.apple.com/us/app/id6450212963 | none |
| LPT-home | Live Poker Theory home page: https://www.livepokertheory.com/ | none |
| LPT-as | App Store listing, Live Poker Theory GTO Preflop: https://apps.apple.com/us/app/id6504085713 | none |
| PG-as | App Store listing, Preflop Genius: https://apps.apple.com/us/app/id6827138987 | none |
| PG-home | Preflop Genius home page (French): https://preflopgenius.com/ | none |
| PT-as | App Store listing, Poker Trainer - Learn Poker: https://apps.apple.com/us/app/id6478522482 | none |
| PGP-as | App Store listing, Preflop GTO Poker: https://apps.apple.com/us/app/id6753897585 | none |
| PEK-pre | App Store listing, GTO Preflop: Poker Trainer: https://apps.apple.com/us/app/id1629141961 | none |
| PEK-post | App Store listing, GTO Poker Trainer: Postflop: https://apps.apple.com/us/app/id6448717874 | none |
| PW-as | App Store listing, GTO Preflop Wizard Poker AI: https://apps.apple.com/us/app/id6590603158 | none |
| PR-as | App Store listing, Poker Reflex: https://apps.apple.com/us/app/id6761329446 | none |
| LS-as | App Store listing, LeakSeek: https://apps.apple.com/us/app/id6759055250 | none |
| PPT-as | App Store listing, Poker Preflot Trainer: https://apps.apple.com/us/app/id1586259031 | none |
| GB-as | App Store listing, GTOBase: https://apps.apple.com/us/app/id1591933670 | none |
| AK-start | Anki manual, "Getting Started": https://docs.ankiweb.net/getting-started.html | none |
| AK-study | Anki manual, "Studying": https://docs.ankiweb.net/studying.html | none |
| AK-options | Anki manual, "Deck Options": https://docs.ankiweb.net/deck-options.html | none |
| AK-leeches | Anki manual, "Leeches": https://docs.ankiweb.net/leeches.html | none |
| AK-stats | Anki manual, "Card Info, Graphs and Statistics": https://docs.ankiweb.net/stats.html | none |
| AK-filtered | Anki manual, "Filtered Decks & Cramming": https://docs.ankiweb.net/filtered-decks.html | none |
| AK-algo | Anki FAQ, "What spaced repetition algorithm does Anki use?": https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm | none |
| AW-list | AnkiWeb shared decks, search "poker": https://ankiweb.net/shared/decks?search=poker | none |
| AW-miller | AnkiWeb deck: https://ankiweb.net/shared/info/2088650455 | shared 2016-09-14 |
| AW-starting | AnkiWeb deck: https://ankiweb.net/shared/info/479397069 | shared 2020-05-23 |
| AW-6max | AnkiWeb deck: https://ankiweb.net/shared/info/1612877730 | shared 2022-11-09 |
| AW-rfi | AnkiWeb deck: https://ankiweb.net/shared/info/45801149 | shared 2026-01-13 |
| AW-buckets | AnkiWeb deck: https://ankiweb.net/shared/info/1094731573 | shared 2012-08-25 |
| AW-pairs | AnkiWeb deck: https://ankiweb.net/shared/info/657761719 | shared 2022-01-30 |
| APG-readme | anki-poker-generator, README: https://github.com/TheJakeSchmidt/anki-poker-generator | none |
| APG-script | anki-poker-generator, card template: https://github.com/TheJakeSchmidt/anki-poker-generator/blob/master/generate_deck.py | none |
| APM-range | AnkiPokerMaster, "Study Preflop Ranges": https://github.com/omarkohl/anki-poker-master/blob/main/docs/usage/range.md | none |
| APM-example | AnkiPokerMaster, example scenario file: https://github.com/omarkohl/anki-poker-master/blob/main/example_scenarios.yml | none |

[GW-trainer]: https://help.gtowizard.com/how-to-use-the-trainer/
[GW-measure]: https://help.gtowizard.com/measure-performance/
[GW-drills]: https://help.gtowizard.com/manage-training-drills/
[GW-builder]: https://help.gtowizard.com/how-to-use-the-range-builder/
[GW-2022-06]: https://blog.gtowizard.com/icm-mtt-9max-cash-solutions-great-improvements/
[GW-2022-08]: https://blog.gtowizard.com/multitabling-new-solutions/
[GW-2022-09]: https://blog.gtowizard.com/train-like-a-pro/
[GW-2023-01]: https://blog.gtowizard.com/pko-solutions-and-new-dashboard/
[GW-2023-02]: https://blog.gtowizard.com/new-spins-solutions-study-plans-and-ev-comparison/
[GW-levels]: https://blog.gtowizard.com/the-5-levels-of-trainer-mastery/
[GW-practice]: https://blog.gtowizard.com/how-to-use-practice-mode-in-gto-wizard-to-improve-your-game/
[GW-2026-12]: https://blog.gtowizard.com/mega-release-20-upgrades-for-holdem-and-plo4/
[DTO-mtt]: https://www.dtopoker.com/tournament
[DTO-as-mtt]: https://apps.apple.com/us/app/dto-mtt-gto-poker-trainer/id1458491856
[DTO-as-cash]: https://apps.apple.com/us/app/dto-cash-gto-poker-trainer/id6471915869
[PS-training]: https://pokersnowie.com/online-manual/training
[PS-analyze]: https://www.pokersnowie.com/online-manual/import-and-analyze
[PS-eval]: https://www.pokersnowie.com/online-manual/evaluation-and-hand-strength
[PS-evolution]: https://www.pokersnowie.com/online-manual/my-evolution
[SGT-modes]: https://simplepoker.com/en/Help/Training_Modes_62
[SGT-drill]: https://simplepoker.com/en/Help/Create_Custom_Drill_64
[SGT-training]: https://simplepoker.com/en/Help/Training_67
[SGT-summary]: https://simplepoker.com/en/Help/Summary_68
[SGT-sessions]: https://simplepoker.com/en/Help/Sessions_69
[SGT-1.3]: https://simplepoker.com/en/News/New_version_of_Simple_GTO_Trainer_v1.3_59
[GS-site]: https://gtosensei.com/
[GS-as]: https://apps.apple.com/us/app/gto-sensei/id1523876570
[OD-site]: https://www.odinpoker.io/
[GSY-home]: https://gtostrategy.com/
[DS-home]: https://deepsolver.com/
[DS-faq]: https://deepsolver.com/tutorials
[DS-blog]: https://deepsolver.com/blog/meet-your-personal-gto-poker-trainer
[LU-home]: https://lucidpoker.com/
[LU-drills]: https://lucidpoker.com/docs/drills-overview
[LU-preflop]: https://lucidpoker.com/docs/preflop-gto-trainer
[LU-leaderboard]: https://lucidpoker.com/docs/leaderboard-drills
[LU-custom]: https://lucidpoker.com/docs/custom-drills
[LU-cardle]: https://lucidpoker.com/docs/play-the-cardle-everyday-in-lucid-poker
[LU-settings]: https://lucidpoker.com/docs/settings-page
[VI-home]: https://www.runitonce.com/vision-gto-trainer/
[VI-guide]: https://media.runitonce.com/vision/VisionUserGuide_.pdf
[VI-faq]: https://www.runitonce.com/chatter/welcome-to-the-vision-gto-trainer-forum/
[RC-guide]: https://rangeconverter.com/articles/gto-poker-trainer-guide
[RC-progress]: https://rangeconverter.com/articles/what-is-gto-poker-trainer-and-how-do-i-know-if-i-am-making-progress-
[CW-postflop]: https://www.craftywheel.com/postflopplus.html
[CW-battle]: https://www.craftywheel.com/battleplus.html
[TG-postflop]: https://thinkgto.com/apps/postflop-plus
[TG-ranges]: https://thinkgto.com/apps/gto-ranges-plus
[CW-as-postflop]: https://apps.apple.com/us/app/postflop-gto-poker-trainer/id1488850006
[CW-as-preflop]: https://apps.apple.com/us/app/preflop-poker-gto-nash-charts/id1435468870
[CW-as-ranges]: https://apps.apple.com/us/app/gto-ranges-poker-solver-app/id6458732631
[PC-as]: https://apps.apple.com/us/app/id1444569705
[PK-home]: https://peakgto.com/
[FR-guide]: https://app.fearlessriver.com/blog/gto-trainer-get-started/
[RCP-as]: https://apps.apple.com/us/app/id1619585130
[PA-flash]: https://poker.academy/blog/post/new-gto-trainer-smart-trainings-flashcards
[PA-spec]: https://poker.academy/gto-trainer.md
[PA-trainer]: https://poker.academy/gto-trainer
[PA-practice]: https://poker.academy/blog/post/practice-full-hand-training-guide
[IC-coach]: https://www.icmizer.com/icmizer/sng-coach-features/
[APT-random]: https://www.pokertraining.com/poker/reports/info/random_hands/
[APT-plan]: https://www.pokertraining.com/poker/reports_training_plan_demo.php
[PM-guide]: https://intercom.help/plo-mastermind/en/articles/12851145-plo-trainer-guide
[GG-as]: https://apps.apple.com/us/app/id6738748434
[GG-home]: https://gtogecko.com/
[PE-as]: https://apps.apple.com/us/app/id6450212963
[LPT-home]: https://www.livepokertheory.com/
[LPT-as]: https://apps.apple.com/us/app/id6504085713
[PG-as]: https://apps.apple.com/us/app/id6827138987
[PG-home]: https://preflopgenius.com/
[PT-as]: https://apps.apple.com/us/app/id6478522482
[PGP-as]: https://apps.apple.com/us/app/id6753897585
[PEK-pre]: https://apps.apple.com/us/app/id1629141961
[PEK-post]: https://apps.apple.com/us/app/id6448717874
[PW-as]: https://apps.apple.com/us/app/id6590603158
[PR-as]: https://apps.apple.com/us/app/id6761329446
[LS-as]: https://apps.apple.com/us/app/id6759055250
[PPT-as]: https://apps.apple.com/us/app/id1586259031
[GB-as]: https://apps.apple.com/us/app/id1591933670
[AK-start]: https://docs.ankiweb.net/getting-started.html
[AK-study]: https://docs.ankiweb.net/studying.html
[AK-options]: https://docs.ankiweb.net/deck-options.html
[AK-leeches]: https://docs.ankiweb.net/leeches.html
[AK-stats]: https://docs.ankiweb.net/stats.html
[AK-filtered]: https://docs.ankiweb.net/filtered-decks.html
[AK-algo]: https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm
[AW-list]: https://ankiweb.net/shared/decks?search=poker
[AW-miller]: https://ankiweb.net/shared/info/2088650455
[AW-starting]: https://ankiweb.net/shared/info/479397069
[AW-6max]: https://ankiweb.net/shared/info/1612877730
[AW-rfi]: https://ankiweb.net/shared/info/45801149
[AW-buckets]: https://ankiweb.net/shared/info/1094731573
[AW-pairs]: https://ankiweb.net/shared/info/657761719
[APG-readme]: https://github.com/TheJakeSchmidt/anki-poker-generator
[APG-script]: https://github.com/TheJakeSchmidt/anki-poker-generator/blob/master/generate_deck.py
[APM-range]: https://github.com/omarkohl/anki-poker-master/blob/main/docs/usage/range.md
[APM-example]: https://github.com/omarkohl/anki-poker-master/blob/main/example_scenarios.yml

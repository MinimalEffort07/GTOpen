# Preflop trainer: which learning methods fit

**Question.** Which methods from learning research and from spaced-repetition
software fit a preflop trainer that asks one starting hand in one spot at a
time, and what does each one need?

**Date.** 2026-12-25. Planning research only: no product code, and no choice of
method. The choice belongs to later tickets.

## Summary

- The sources answer three different questions with three different kinds of
  tool. A *mastery rule* says when to stop asking (N right in a row, a score
  over a line, a knowledge-tracing probability). A *scheduler* says when a
  known item comes back (Leitner boxes, SM-2, FSRS, fixed re-check ladders). A
  *chooser* says what to ask next (queue rules, recall-probability ranking,
  target success rate, bandits). No single method does all three.
- **Known.** A plain rule of N right in a row decides about as well as
  model-based rules. Three in a row predicts the next answer; five predicts a
  harder follow-up better; items that can be guessed need more. A rule met
  inside one sitting overstates what is kept: one week later, learners who
  had just reached 3 in a row answered 82% right if they got there fast and
  59% if they got there slowly. The sources that followed learners past the
  sitting all found that the item must be checked again later.
- **Coming back.** Spacing the returns is the large effect; whether the gaps
  grow or stay equal matters little; adapting the gap to each item helps. A
  miss sends the item back (down a box in Leitner, to the start in SM-2 and
  Anki) or cuts its interval sharply (FSRS), and the item is practised again
  until it is right.
- **Choosing.** New items must be rationed, and held back while reviews are
  waiting: the rules of thumb of Anki and SuperMemo put them at roughly 5 to
  10% of the flow, and in one experiment learning collapsed somewhere between
  8% and 25%. Staying on one kind of question looks better during the sitting
  and tests worse later. A short block for new material followed by mixing
  did as well as mixing alone.
- **Scale.** Every scheduler here asks for roughly 4 to 7 right answers per
  item, spread over months, when the item is never missed. One answer per item
  is the floor for any per-item proof. For 100,000 items that is 100,000
  answers at the floor and about half a million with re-checks. No source
  describes one learner carrying that many separately proven items.
- **Sized and mixed answers.** SM-2, Anki and FSRS take 4 to 6 grades; a
  moving-average score, Elo and half-life regression take fractions; the rest
  take right or wrong. No source handles a question whose right answer is a
  mix of actions.
- **Prior evidence.** Knowledge tracing has a prior per skill, FSRS sets an
  item's first state from its first graded answer and can replay a dated
  history, the Elo system models prior knowledge separately. Testing an item
  cold, before any teaching, did not harm later learning in the studies read.
- **No generalising between spots.** Per-item ledgers (streaks, boxes, SM-2,
  FSRS state) respect the rule. Methods that get their power from shared
  structure (Elo's global skill, half-life regression's shared features,
  knowledge tracing with fitted parameters, bandits over activity types) do
  not, or lose what made them work.
- Three combinations that would work are set out in section 6, each with its
  cost. No winner is picked.

## How to read this note

- Each claim links to the source that owns it. The Sources table near the end
  says how each source was read: in full, in part, or as an abstract only.
- **Arithmetic** marks numbers worked out here from a source's formula or
  rule. They are not figures the source gives.
- **Reading for the trainer** marks an inference about the trainer. None of
  the sources is about poker.

## The trainer facts used below

- An item is one of 169 starting hands in one spot (the user's seat and all
  action before the user acts). The answer is one action: fold, call, raise to
  a size, or all-in.
- Item count. `web/js/preflop_reach.js` notes 10,779 spots on 20,000 sampled
  lines of one 6-max game. Arithmetic: 10,779 × 169 = 1,821,651 hand-spot
  pairs is the ceiling for that sample. Which spots are in scope is not
  settled here; the ticket's working range is tens to hundreds of thousands
  of items.
- Grading exists. `web/js/hand_check.js` prices an answer as the big blinds
  given up against the best solved action; a loss under 0.05 bb, or an action
  that is in the solver's mix for those cards, counts as no loss.
  `web/js/practice_deck.js` turns that into three grades: right, a small
  mistake (under 1 bb) and a big one. A practice round is 20 hands, and only
  the first answer to a hand counts.
- Evidence exists before the first question: the user's played hands, priced
  by the same check, grouped into leaks. Practice already deals rounds from
  those leaks.
- Wanted flow: stay on one problem area until X are right, take the next
  area, then check spots never seen, and end with proof for every hand in
  every spot.
- Nothing may be generalised from one spot to another.
- It runs for months, one sitting at a time, with no technical settings for
  the user.

## 1. When an item counts as known

### 1.1 N right in a row

"N consecutive correct" is the simplest mastery rule: count the current streak
and stop at N ([Pelánek and Řihák 2018][pr18]). ASSISTments, a widely used
maths tutor, uses 3 in a row, and counts an answer as right only when the
first attempt is right and no help was asked for ([Li 2013][li13],
[Gong 2014][gong14]).

What studies found about choosing N:

- **3 against 5.** In ASSISTments data, 80% of students who answered three in
  a row with no error also answered the fourth and fifth right. On a harder
  follow-up (a transfer question), five in a row sorted students better than
  three: with three, 16 of 37 students met the rule and still failed the
  transfer question; with five, 7 of 37 did. Of the students who reached five
  in a row, 90% got there without an error. A knowledge-tracing threshold of
  0.95 did about as well as three in a row and worse than five
  ([Kelly et al. 2015][kelly15], a two-page paper with a small transfer
  sample).
- **N depends on the learner and the question type.** In simulations where the
  true moment of learning is known, the best N lay between 1 and 8 for
  learners who learn in one step, and between 8 and 17 for learners whose
  skill grows gradually. N was 7 or 8 in the case where a learner who has not
  learned the skill still answers right half the time (and learns slowly).
  Knowledge tracing given its own true parameters was only slightly better
  than the streak, and the two rules declared mastery at nearly the same
  moment ([Pelánek and Řihák 2018][pr18]).
- **The cost of each kind of error sets N.** The same authors weigh declaring
  mastery too early five times as heavily as asking too long, and note that a
  test must avoid false "mastered" verdicts while voluntary practice must
  avoid needless repetition, or people leave ([Pelánek and Řihák 2018][pr18]).
- **Known weaknesses.** The streak forgets everything at one miss, which is
  harsh when answers are noisy and discouraging after a slip
  ([Pelánek 2018][p18]). It must resist guessing ([Pelánek and Řihák 2018][pr18]).
  It says nothing about forgetting.

Arithmetic: the chance of N right in a row by picking at random among k
equally likely actions is (1/k)^N. For two plausible actions that is 12.5% at
N = 3 and 3.1% at N = 5; for three actions, 3.7% at N = 3.

These studies are about a *skill practised with many different questions*.
That matches the wish for X right in a problem area. For the *same item*
answered repeatedly, see 1.4.

### 1.2 Knowledge-tracing thresholds

Bayesian Knowledge Tracing keeps, for each rule, the probability that the
learner has learned it. It assumes two states (learned or not) and no
forgetting. It has four parameters per rule: the chance the rule is already
learned before the first try, the chance of learning it at each try, the
chance of a lucky right answer, and the chance of a slip. The parameters are
estimated from earlier learners' data, separately for each rule. The tutor
keeps giving exercises until the probability reaches 0.95 for every rule in
the section ([Corbett and Anderson 1992][ca92], [Corbett et al. 1994][ca94];
the journal article usually cited, [Corbett and Anderson 1995][ca95], could
not be opened).

What its own authors and later work found:

- The more exercises a student needed to reach the 0.95 line, the worse the
  student did on the later test (r = -0.52), although every student ended
  "mastered" ([Corbett and Anderson 1992][ca92]). On later tests the model
  overestimated performance by about 15% ([Corbett et al. 1994][ca94]).
- The threshold trades two errors: declaring mastery too early, and asking for
  practice after the skill is learned. Some lag between learning and detecting
  it cannot be avoided ([Fancsali, Nixon and Ritter 2013][fnr13]).
- Reading 0.95 as "mastery is declared when there is 95% certainty that the
  learner mastered the skill" is "misleading" unless knowledge really has two
  states. Where it comes in degrees, the model "nearly always declares mastery
  too early" in simulation. The author advises keeping the degree of knowledge
  and the certainty about it apart, and says plain statistics such as average
  performance and number of attempts may be enough ([Pelánek 2018][p18]).
- A 2025 study of a maths tutor found 0.95 still reasonable and 0.98 better
  for the next lesson ([Zhang et al. 2025][zhang25]).

Reading for the trainer: the four parameters come from many learners per
skill. One user with one item per skill has no data to fit them.

### 1.3 A moving-average score

An exponential moving average keeps one number per skill: after each answer,
new score = α × old score + (1 − α) × this answer. Mastery is declared when
the score passes a line T. It can copy the streak rule exactly, and unlike
the streak it remembers older answers. With T = 0.95, the number of right
answers in a row that is sure to pass is 9 for α = 0.7, 14 for α = 0.8 and
29 for α = 0.9 ([Pelánek and Řihák 2018][pr18]).

The answer does not have to be 0 or 1. The same paper describes the version
used in a large Czech practice system: each answer is weighted by how long the
question takes and by how persuasive the answer is. A fast right answer has
weight 1; a slow right answer, or a right answer where guessing is likely,
0.75; a near miss pulls the score down with weight 0.2 and an ordinary wrong
answer with 0.75. The line is 0.95, tuned so that someone who answers
everything right is done in about three minutes ([Pelánek and Řihák 2018][pr18]).

Known weaknesses: the two constants have no clear meaning and are hard to set
([Pelánek 2018][p18]); the score does not model forgetting. The authors add
that mastery is better treated "as a temporary state that needs reassessment"
([Pelánek and Řihák 2018][pr18]).

### 1.4 The same item, right several times

Memory studies ask how many correct recalls of one item are enough.

- Once a word had been recalled right one time, studying it again did nothing
  for delayed recall, while testing it again helped a great deal.
  Students' own predictions did not match their results
  ([Karpicke and Roediger 2008][kr08]).
- Dropping an item from practice once it met a criterion gave similar results
  in fewer trials, but how well this worked "depended critically" on the gap
  between two presentations of the item ([Pyc and Rawson 2007][pr07]). Dropping
  after a single correct recall cost final-test performance compared with
  three test-and-restudy rounds for every item ([Pyc and Rawson 2011][pyc11]).
- 533 students practised items to 1 to 4 correct recalls in a first session,
  then again to 1 correct recall in 1 to 5 later sessions, and were tested 1
  to 4 months later. A higher first-session criterion helped before any
  relearning and mattered less and less as relearning sessions were added.
  Relearning had large effects at small cost. The authors' advice: 3 correct
  recalls in the first session, then relearn 3 times at widely spaced
  intervals ([Rawson and Dunlosky 2011][rd11]).
- With a first-session criterion of 1 to 7 correct recalls followed by weekly
  relearning, the benefit of the higher criterion did not last. "If relearning
  is to occur, using extra time to learn to a higher initial learning
  criterion is not efficient" ([Vaughn, Dunlosky and Rawson 2016][vdr16]).
- Continuing in the same session after the material is right ("overlearning")
  helped a lot one week later and little after four weeks or more
  ([Rohrer et al. 2005][roh05]). Solving 9 problems instead of 3 in one
  session made no difference one or four weeks later, while spreading 10
  problems over two sessions nearly doubled the four-week score. Students who
  solve several problems of a kind right "have little to gain by working more
  problems of the same type within the same session"
  ([Rohrer and Taylor 2006][rt06]).

### 1.5 "Graduation" in spaced-repetition software

- **Leitner boxes.** Cards move up a box when answered right and down when
  missed; higher boxes are seen less often. In one description the boxes stand
  for 1, 2, 4, 8 and 16 days ([Settles and Meeder 2016][sm16]). In another,
  a card answered right in the last deck (the fifth, in the experiment) is
  "mastered" and leaves the system ([Reddy et al. 2016][reddy16]). Leitner's
  own book was not read; see Not verified.
- **SM-2.** There is no graduation. Every item always has a next interval.
  Within a day, items graded under 4 (on its scale of 0 to 5) are repeated
  until they are graded at least 4 ([Wozniak 1990][sm2]).
- **Anki.** A new card passes through learning steps (for example 1 minute,
  10 minutes) and then "graduates" into the review schedule. Graduating means
  the card has entered the long-term schedule, not that it is known. A card
  that lapses 8 times is tagged a leech and suspended
  ([Anki manual, deck options][anki-opt], [leeches][anki-leech]). Anki's own
  note on its design: "Performance during the learning stage does not reflect
  performance in the retaining stage" ([Anki FAQ][anki-faq]).
- **FSRS.** There is no known state. Each card has a difficulty and a
  stability, and from these a probability of recall at any moment. The
  schedule keeps that probability at a chosen level, 90% by default
  ([FSRS, ABC][fsrs-abc], [Anki manual][anki-opt]).

### 1.6 Mastery in one sitting is not retention

- ASSISTments re-tested skills 7 days after "3 in a row". Students who had
  needed 3 or 4 questions to reach it answered 82% right; 5 to 8 questions,
  70%; more than 8, 59%; those who never reached it, 44%. In the author's
  words, "not all mastery is alike". How fast mastery was reached remained a
  useful predictor of retention across three months ([Li 2013][li13]).
- Some learners never get there. In ASSISTments, 45% of student-skill pairs
  had not reached 3 in a row after 10 questions, and only another 4% did in
  the next 20 questions. About a third of pairs reached it at the first three
  questions, which means the skill was already known ([Gong 2014][gong14], the
  thesis version of Beck and Gong's "wheel-spinning" paper).
- A review of the wider literature: performance during training "is often an
  unreliable index" of lasting learning, and some conditions raise one while
  lowering the other ([Soderstrom and Bjork 2015][sb15]).

### 1.7 What the sources agree on

- A small N inside a sitting is enough to stop for now; more of the same in
  the same sitting buys little that lasts.
- "Known" needs a date. The evidence that counts is a right answer after a
  gap.
- How the rule was met carries information: fast and clean predicts better
  retention than slow and error-ridden.
- Guessable questions need a stricter rule.
- The rule matters less than the line drawn and the data fed to it.

## 2. When a known item should come back

### 2.1 Spacing and testing

- A review of 317 experiments: spaced beats massed, and the gap that gives the
  best retention grows with the time the knowledge must last. "For most
  practical purposes, this retention interval will be months or years, so the
  optimal ISI [gap] will likely be well in excess of one day"
  ([Cepeda et al. 2006][cep06]).
- With more than 1,350 people, a gap of up to 3.5 months and a test up to a
  year later: the best gap was about 20 to 40% of the delay for a one-week
  test and about 5 to 10% for a one-year test ([Cepeda et al. 2008][cep08]).
  Arithmetic: 5 to 10% of a year is 18 to 37 days.
- Over nine years, 13 relearning sessions 56 days apart kept vocabulary as
  well as 26 sessions 14 days apart. Longer gaps slowed learning a little
  during training and paid back in retention ([Bahrick et al. 1993][bah93]).
- Being tested keeps material better than studying it again, although
  restudying feels better and scores higher five minutes later
  ([Roediger and Karpicke 2006][rk06]).

### 2.2 Growing gaps or equal gaps

- Expanding gaps helped ten minutes later; equal gaps helped two days later.
  What mattered was that the first test came after a delay
  ([Karpicke and Roediger 2007][kr07]).
- Three tests with long gaps tripled retention compared with three tests in a
  row; no pattern of gaps (growing, equal, shrinking) was better than another
  ([Karpicke and Bauernschmidt 2011][kb11]).
- Over four weeks of training, growing and equal gaps gave the same result
  eight weeks later, but growing gaps kept recall much higher during the
  training period ([Kang et al. 2014][kang14]).
- Gaps adapted to each item and learner, from accuracy and response time,
  beat fixed schedules; growing and equal fixed gaps did not differ
  ([Mettler, Massey and Kellman 2016][mmk16]).
- The 2006 review: growing gaps "rarely seem to produce much harm" over long
  delays, "but there is insufficient data to say whether they help"
  ([Cepeda et al. 2006][cep06]).

### 2.3 The schedulers

| Scheduler | Rule for the next gap | Source |
| --- | --- | --- |
| Leitner boxes | The box sets the gap, for example 1, 2, 4, 8, 16 days | [Settles and Meeder 2016][sm16] |
| ASSISTments re-check ladder | After mastery: 7 days, then 14, 28, 56 (at least 105 days in all) | [Li 2013][li13] |
| SM-2 | 1 day, 6 days, then the last gap times the item's own ease factor (starts at 2.5, never under 1.3) | [Wozniak 1990][sm2] |
| FSRS | The gap after which predicted recall falls to the wanted level (90% by default); computed from the item's difficulty and stability | [FSRS algorithm][fsrs-algo] |
| Half-life regression | Predicted recall = 2^(−time since last seen / half-life); half-life from counts of right and wrong answers | [Settles and Meeder 2016][sm16] |
| MEMORIZE | Review at random moments, at a rate proportional to the chance the item is forgotten | [Tabibian et al. 2019][tab19] |
| Model-based | Pick the gap where the long-term gain per minute of practice is largest | [Pavlik and Anderson 2008][pa08] |

Arithmetic from the published formulas, for an item that is never missed:

- SM-2 with every answer graded 4 (on its scale of 0 to 5): gaps of 1, 6,
  15, 38, 95, 238, 595 days. That is seven answers in the first 13 months.
- FSRS-6 with the project's default parameters and every answer "Good": gaps
  of about 2, 11, 46, 163, 497 days at 90% wanted recall; 8, 75, 521 days at
  80%; 1, 3, 8, 19, 43, 89, 175 days at 95%. (A simplified run: one answer
  per gap, no same-day steps, no random spread.)

A semester-long classroom test of a scheduler that personalised review from
all students' data gave 16.5% better course retention than massed study and
10.0% better than one spaced schedule for everyone
([Lindsey et al. 2014][lind14]).

### 2.4 What a miss does

| Method | A miss does this |
| --- | --- |
| Streak | Back to zero ([Pelánek and Řihák 2018][pr18]) |
| Moving average | The score falls by a factor; a near miss can be made to count less ([Pelánek and Řihák 2018][pr18]) |
| Knowledge tracing | The probability of "learned" falls by Bayes' rule ([Pelánek and Řihák 2018][pr18]) |
| Leitner | Down to a box with a shorter gap ([Settles and Meeder 2016][sm16]); one deck down in the queue model ([Reddy et al. 2016][reddy16]) |
| SM-2 | A grade under 3 restarts the gaps at 1 and 6 days "as if the item was memorized anew", "without changing the E-Factor". Grades under 4 lower the E-Factor. The item is repeated the same day until it scores 4 ([Wozniak 1990][sm2]) |
| Anki | A "lapse": the card goes through relearning steps, its gap is reset by default (the manual advises against keeping part of it), a lapse counter rises, and at 8 lapses the card is suspended ([Anki manual][anki-opt], [leeches][anki-leech]) |
| FSRS | "Again" is a lapse: a new, lower stability from a separate formula, never above the old one; difficulty rises ([FSRS algorithm][fsrs-algo]). Arithmetic with the FSRS-6 defaults: a miss at a 163-day gap gives a next gap of about 5 days, then 12, 28, 59 |
| Half-life regression | The count of wrong answers is one input to the half-life; in the Leitner special case each miss halves it ([Settles and Meeder 2016][sm16]) |
| MEMORIZE | The item's forgetting rate is multiplied by (1 + β) ([Tabibian et al. 2019][tab19]) |
| Successive relearning | The item stays in the sitting until it is answered right ([Rawson and Dunlosky 2011][rd11]) |
| ASSISTments ladder | A relearning assignment, then the same re-check again ([Li 2013][li13]) |

On errors themselves: trying to answer before being taught, and failing,
helped later learning compared with just reading the answer
([Richland, Kornell and Kao 2009][rkk09], [Kornell, Hays and Bjork 2009][khb09]).
The authors of the interleaving trials list feedback after each error as a
condition their results may depend on ([Rohrer et al. 2020][roh20]).

## 3. Choosing the next question among very many

### 3.1 New against review

- **Anki** keeps separate daily limits for new cards and for reviews. Its rule
  of thumb: "If you are consistently learning 20 new cards a day, you can
  expect your daily reviews to be roughly about 200 cards/day." It warns that
  users who start with hundreds of new cards are soon overwhelmed, applies the
  review limit to new cards too by default, and advises stopping new cards
  while a backlog exists ([Anki manual][anki-opt]).
- **A queue model of Leitner boxes.** With a fixed budget of answers per
  minute shared between new items and the boxes, there is a threshold rate of
  new items. Above it the first box grows without limit and the rate of items
  mastered falls to zero. An experiment with 331 people in 15-minute sessions
  showed this "phase transition" ([Reddy et al. 2016][reddy16]). Arithmetic
  from the paper's figure labels: with 0.19 answers per second, new-item rates
  of 0.004 and 0.015 per second were before the collapse and 0.048 and 0.114
  after it, so the limit lay between 8% and 25% of all answers.
- **SuperMemo.** In a long-running process at 10% forgetting, time spent on
  new items is about 5% of the time spent on repetitions
  ([Wozniak 1990-2000][woz-theory]).
- **Unseen first.** In a randomised trial with about 50,700 learners and 1,900
  questions for the German driving theory test, the algorithm showed each
  question once, easiest first, before it began choosing by predicted recall
  ([Upadhyay et al. 2021][upa21]).

### 3.2 Weak against strong

- **Most likely forgotten first.** Anki's default review order is by due date.
  For a backlog it recommends showing first the cards most likely to have been
  forgotten ("relative overdueness", or "ascending retrievability" under
  FSRS) ([Anki manual][anki-opt]).
- **In proportion to forgetting.** If the aim is high recall at a limited
  number of reviews, the best review rate for an item is proportional to
  (1 − its recall probability) ([Tabibian et al. 2019][tab19]). Turned into a
  rule for filling a sitting whose time the learner picks, each item is
  included with probability proportional to (1 − recall probability); learners
  given such sittings remembered the content about 69% longer than the
  comparison groups, whose questions came in order of difficulty or at random
  ([Upadhyay et al. 2021][upa21]).
- **At a target success rate.** A geography practice system picks the item
  whose predicted chance of a right answer is closest to a target (for example
  75%), and adds two terms: not too soon after the same item, and a bonus for
  items rarely asked. Its own experiment with targets from 50% to 95% gave no
  strong support for one best difficulty
  ([Pelánek et al. 2017][pel17], [Pelánek 2016][pel16]).
- **Where progress is fastest.** A bandit tutor rewards an activity by how
  much the success rate rose between the older and the newer half of the last
  few answers. Activities already mastered and activities far too hard both
  earn nothing. An expert's graph says which activities may be tried next
  ([Clement et al. 2015][clem15]).
- **A few items eat the time.** In SuperMemo's own measurements, the 5% of
  items with gaps under 60 days took 63% of the work (a ten-year record), and
  the 5% of items with five or more lapses took 12%
  ([Wozniak 1990-2000][woz-theory]). Anki suspends such "leeches" and
  suggests rewriting or dropping them ([Anki manual][anki-leech]).

### 3.3 Staying on one area, or mixing

What the studies found:

- **Blocked looks better now and tests worse later.** Children who practised
  four kinds of problem mixed together did worse during practice and scored
  twice as high a day later as children who practised them in blocks, with
  spacing held equal ([Taylor and Rohrer 2010][tr10]). College students who
  practised mixed problems scored far higher one week later than those who
  practised in blocks ([Rohrer and Taylor 2007][rt07]).
- **In classrooms.** Seventh-graders given mostly mixed assignments over
  months outscored those given mostly blocked ones on a surprise test a month
  later: 61% against 38% in a preregistered trial with 54 classes
  ([Rohrer et al. 2020][roh20]), and by d = 0.79 after 30 days in an earlier
  one ([Rohrer, Dedrick and Stershic 2015][rds15]).
- **Why.** With blocked practice "students know which strategy is needed to
  solve each problem before they read the problem". Mixed practice makes them
  choose the strategy from the problem itself, and it also spaces each kind of
  problem ([Rohrer, Dedrick and Stershic 2015][rds15], [Rohrer et al. 2020][roh20]).
- **Learners judge it wrongly.** People rated blocked study as more effective
  even after their own test showed the opposite ([Kornell and Bjork 2008][kb08]).
  With flashcards, one large stack (more spacing) beat four small stacks.
  Across those experiments spacing was better for 90% of participants, yet
  72% believed massing had worked better ([Kornell 2009][kor09]).
- **It depends on the material.** Across 59 studies mixing helped on average
  (g = 0.42), more when the categories resemble each other and less when
  items within a category resemble each other; in studies that used words,
  blocking was better (g = −0.39) ([Brunmair and Richter 2019][br19]). Mixing
  brings out the differences between categories; blocking brings out what the
  members of one category share ([Carvalho and Goldstone 2014][cg14]).
- **A block first, then mixing.** Starting blocked and moving to mixed, or
  using small blocks, did as well as pure mixing and not better; pure blocking
  was worst ([Yan et al. 2017][yan17]). The authors of the classroom trials
  picture a mixed assignment as a small block on the new skill plus problems
  from earlier lessons ([Rohrer, Dedrick and Stershic 2015][rds15]). They note
  that the pupils in their mixed groups almost certainly had some blocked
  practice when a skill was first taught, and that mixing "might be less
  effective or too difficult" without it ([Rohrer et al. 2020][roh20]).
- **Software practice.** Anki advises against always showing material in the
  same order, because order becomes a cue. For two items that keep being
  confused, it suggests learning one well before bringing in the other
  ([Anki manual][anki-opt], [leeches][anki-leech]).
- **Overall rating.** A broad review rates practice testing and spaced
  practice as high-utility techniques and mixed practice as moderate, because
  the evidence was thinner ([Dunlosky et al. 2013][dun13]).

Reading for the trainer: a block on one spot tells the user the spot before
each question, so only the hand has to be judged. In a mixed sitting the spot
must be read first, as at the table. Telling similar spots apart is the kind
of skill mixing trains. None of the studies used material like preflop
decisions.

### 3.4 Workload at scale

What the sources give:

- **Per item per year.** For SuperMemo's later algorithm at 10% forgetting,
  the daily minutes one item costs in its n-th year are about
  1/500 × n^(−1.5) + 1/30000, and one minute a day buys 200 to 300 new items
  a year in the long run. The worked example is 3,000 items costing 6.1
  minutes a day in the first year ([Wozniak 1990-2000][woz-theory]). In the
  first year of SM-2 its author memorised 10,255 items at 41 minutes a day
  ([Wozniak 1990][sm2]).
- **Per new item per day.** Anki's 20 new a day to about 200 reviews a day
  ([Anki manual][anki-opt]).
- **Shape, not numbers, for FSRS.** Workload rises steeply above 90% wanted
  recall and is "overwhelming" above 97%. Anki ships a simulator that
  predicts reviews per day from the cards' own states; the project gives no
  general figure ([Anki manual][anki-opt], [FSRS, optimal retention][fsrs-ret]).
  The project now warns that its older claim of 20 to 30% fewer reviews than
  SM-2 rests on "very old simulation results" ([FSRS, ABC][fsrs-abc]).

Arithmetic at the trainer's scale (10 seconds per answer is an assumption
made here, not a measurement):

| What | 10,000 items | 100,000 items |
| --- | --- | --- |
| One cold answer per item (the floor for per-item proof) | 10,000 answers, 28 hours | 100,000 answers, 278 hours |
| 5 right answers per item with gaps | 50,000 answers, 139 hours | 500,000 answers, 1,389 hours |
| Wozniak's formula, daily minutes if all items were in their first year | 20 | 203 |
| Wozniak's formula, daily minutes in year 3 | 4 | 42 |
| Wozniak's rate of 200 to 300 new items a year per daily minute, at 30 minutes a day | 1 to 2 years to take them all in | 11 to 17 years |
| Anki's rule at 20 new items a day | 500 days to take them all in | 5,000 days |
| Steady state: reviews a day when every item returns once in 180 days | 56 | 556 |

Three things follow from the sources' own figures. Keeping old items alive is
cheap; getting each item through its first months is the cost. The cost is
per item, so it scales with the item count whatever the method. And nothing
read here was built or tested for 100,000 or more separately tracked items
for one learner.

What the sources offer to cut the count of answers:

- Items already known show it at once: a third of ASSISTments student-skill
  pairs met the rule at the first three questions ([Gong 2014][gong14]). FSRS
  gives a first answer graded "Easy" a first gap of about 8 days against 2
  for "Good" with its default parameters ([FSRS algorithm][fsrs-algo]).
- Items that never settle can be set aside (leeches, wheel-spinning).
- Items at the top box can leave ([Reddy et al. 2016][reddy16]).

## 4. The candidates

Each entry gives the source, what must be stored per item, what the method
decides, what answers it accepts, and its known weaknesses.

### 4.1 N right in a row

- **Source.** [Kelly et al. 2015][kelly15]; [Pelánek and Řihák 2018][pr18].
- **Stores.** The current streak. For an audit trail, the dates.
- **Decides.** Stop or go on, for one skill.
- **Accepts.** Right or wrong.
- **Needs.** One constant, N.
- **Weaknesses.** One miss erases the record; weak against guessing unless N
  is raised; no forgetting; right N differs by learner and question type.

### 4.2 Moving-average score

- **Source.** [Pelánek and Řihák 2018][pr18]; [Pelánek 2018][p18].
- **Stores.** One number.
- **Decides.** Stop or go on; also drives a progress bar.
- **Accepts.** Fractions between 0 and 1, and a weight per answer.
- **Needs.** Two constants (α and the line T), plus weights if answers are
  graded.
- **Weaknesses.** The constants are hard to interpret and to set; no
  forgetting; the published weights are admitted to be ad hoc.

### 4.3 Knowledge tracing with a 0.95 line

- **Source.** [Corbett and Anderson 1992][ca92]; [Corbett et al. 1994][ca94].
- **Stores.** One probability per skill, and four parameters per skill.
- **Decides.** Stop or go on.
- **Accepts.** Right or wrong. A variant takes a continuous score by replacing
  the guess and slip chances with two bell curves; it predicted slightly
  better in ASSISTments data ([Wang 2015][wang15], the thesis version of Wang
  and Heffernan 2013; see also [Ostrow et al. 2015][ost15]).
- **Needs.** Parameters fitted from many learners for each skill.
- **Weaknesses.** Assumes two states and no forgetting; the 0.95 reading fails
  when knowledge comes in degrees; early mastery; overestimated later tests
  ([Pelánek 2018][p18], [Corbett et al. 1994][ca94]).

### 4.4 Leitner boxes

- **Source.** Leitner 1972 as described by [Settles and Meeder 2016][sm16] and
  modelled by [Reddy et al. 2016][reddy16].
- **Stores.** A box number and a due date (or a place in the box's queue).
- **Decides.** When the item returns; in some versions, when it leaves.
- **Accepts.** Right or wrong.
- **Needs.** The number of boxes and their gaps.
- **Weaknesses.** The gaps are rules of thumb "not founded on any formal
  reasoning" ([Reddy et al. 2016][reddy16]). Duolingo dropped its Leitner
  variant after learners complained that it "did not adequately reflect what
  they had learned" ([Settles and Meeder 2016][sm16]). On Mnemosyne data,
  though, the box number predicted recall better than the count of past
  reviews ([Reddy et al. 2016][reddy16]).

### 4.5 SM-2

- **Source.** [Wozniak 1990][sm2].
- **Stores.** Repetition number, ease factor, current gap or due date.
- **Decides.** The next gap; a restart after a miss.
- **Accepts.** Six grades, 0 to 5; under 3 is a miss.
- **Needs.** Nothing fitted; the constants are fixed. A grade for every
  answer. Daily use is assumed.
- **Weaknesses.** Never calls an item known. Its author found that items
  whose ease fell below 1.3 were "repeated annoyingly often" and were usually
  badly made, and set 1.3 as the floor. Anki changed it because repeated
  failures drove cards into "low interval hell" and because late answers were
  not credited ([Anki FAQ][anki-faq]).

### 4.6 Anki's queue rules

- **Source.** [Anki manual][anki-opt]; [studying][anki-study]; [leeches][anki-leech].
- **Stores.** Per card: state (new, learning, review, relearning), step, gap,
  ease, due date, lapse count.
- **Decides.** The order of a day: learning cards when due, then reviews and
  new cards, mixed or one before the other; daily caps on each; leech
  handling.
- **Accepts.** Four buttons; using only "Again" and "Good" is allowed. On
  half-right answers: "if it counts as a fail in a real-life context outside
  of Anki, then it counts as a fail in Anki as well" ([Anki manual][anki-study]).
- **Needs.** Many settings, the daily number of new cards above all.
- **Weaknesses.** The settings are the user's burden, and the manual itself
  describes users who overload themselves. It assumes daily use, though late
  answers are handled and the longest-waiting cards come first.

### 4.7 FSRS

- **Source.** [FSRS, ABC][fsrs-abc]; [algorithm][fsrs-algo];
  [optimisation][fsrs-opt]; [Anki manual][anki-opt]. The papers behind it:
  [Ye, Su and Cao 2022][ye22], [Su et al. 2023][su23].
- **Stores.** Per item: difficulty (1 to 10), stability (in the newest
  version, a long-term and a short-term value), date of the last answer. For
  fitting: the full answer log. Shared by all items: 21 parameters in FSRS-6,
  34 in FSRS-7, and the wanted recall level.
- **Decides.** The next gap; the change after a miss; an ordering of due items
  by recall probability; through a simulator, the expected workload.
- **Accepts.** Four grades. Only "Again" is a miss; "Hard", "Good" and "Easy"
  are passes that differ in how much the gap grows. The manual warns that if
  a forgotten item is graded "Hard", "all intervals will be unreasonably
  high".
- **Needs.** Nothing to start: default parameters come from "several hundred
  million reviews from about 10,000 users". To fit one user it needs that
  user's log; fewer than "a few hundred" reviews is named as a reason for poor
  fit. One constant: wanted recall, "between 70% and 97%".
- **Weaknesses.** The defaults describe flashcard users. Parameters are shared
  by all items of a group, and the manual says to separate material that
  differs a lot in difficulty. It models recall of an answer, not degrees of
  rightness. Its own efficiency claim against SM-2 is now flagged as old.

### 4.8 Successive relearning

- **Source.** [Rawson and Dunlosky 2011][rd11]; [2022][rd22];
  [Vaughn, Dunlosky and Rawson 2016][vdr16]; [Rawson et al. 2018][rvwd18].
- **Stores.** Per item: right answers in this sitting, sittings completed,
  next sitting.
- **Decides.** When an item may leave the sitting, and how many later sittings
  it needs.
- **Accepts.** Right or wrong.
- **Needs.** A criterion per sitting (3 at first, 1 later, in the authors'
  advice), a number of later sittings (3) and their spacing ("widely spaced").
- **Weaknesses.** The schedule of sittings is fixed, not adapted to the item.
  The studies ran over weeks to months, and none read here is about thousands
  of items. It gives no rule for choosing among items or for what happens
  after the last sitting. Its strength is the evidence: relearning beat
  single-session learning by d = 1.52 to 4.19 ([Rawson et al. 2018][rvwd18]).

### 4.9 A fixed re-check ladder after mastery

- **Source.** The ASSISTments reassessment system: [Li 2013][li13].
- **Stores.** Per skill: mastered or not, how many questions mastery took,
  rung on the ladder, next test date.
- **Decides.** A re-check 7 days after mastery, then after 14, 28 and 56
  more; a miss sends the skill back to practice and the same rung is tried
  again.
- **Accepts.** Right or wrong.
- **Needs.** The ladder.
- **Weaknesses.** Not adapted to the item. Built for the skills of a school
  course, not for item counts like the trainer's. The gaps given are the
  setting most of its users chose.

### 4.10 Half-life regression

- **Source.** [Settles and Meeder 2016][sm16].
- **Stores.** Per learner and item: times seen, times right, times wrong, time
  of the last sitting.
- **Decides.** Predicted recall now, used to rank words for practice and to
  draw strength meters.
- **Accepts.** The share answered right within a sitting, any value from 0
  to 1.
- **Needs.** Weights trained on a very large log (12.9 million sitting records
  in the paper).
- **Weaknesses.** One user cannot train it; with hand-set weights it reduces
  to Leitner or to Pimsleur's fixed ladder, as the paper shows. Predictions
  were only a little better than chance at ranking. Against Leitner in a
  six-week test with about a million learners, overall activity barely moved
  and practice sittings fell 7.3%. Features shared between words overfitted
  ("particular words or skills would decay rapidly, regardless of how often
  they practiced") and were removed. Success was measured as people coming
  back, not as learning.

### 4.11 MEMORIZE and SELECT

- **Source.** [Tabibian et al. 2019][tab19]; [Upadhyay et al. 2021][upa21].
- **Stores.** Per item: a forgetting rate and the time of the last answer.
- **Decides.** MEMORIZE: when to review each item. SELECT: which items go into
  a sitting the learner starts.
- **Accepts.** Right or wrong.
- **Needs.** A starting forgetting rate per item and two update factors,
  estimated from many learners' data with a variant of half-life regression;
  a cost weight q per item that "may favor the learning of one item over
  another".
- **Weaknesses.** MEMORIZE was judged on two weeks of logged data, not an
  experiment, and it sets the review times itself. SELECT fixed both (a
  randomised trial; the learner picks the time), but its pool was 1,900
  questions. Both choose by chance, so there is no fixed date by which a
  given item is asked again. Both treat items as independent, which suits the
  trainer's rule.

### 4.12 Elo-based adaptive practice

- **Source.** [Pelánek 2016][pel16]; [Pelánek et al. 2017][pel17];
  [Papoušek, Pelánek and Stanislav 2014][pap14].
- **Stores.** One skill number per learner, one difficulty per item, and per
  learner and item a knowledge estimate, the time of the last answer and a
  count.
- **Decides.** The next item, by a weighted sum of three scores (closeness to
  the target success rate, time since last asked, how rarely asked).
- **Accepts.** Not only right or wrong: the author notes Elo was made for
  summed scores and takes partial credit or response time.
- **Needs.** Many learners: "at least 100 students to get good estimates of
  item difficulty".
- **Weaknesses.** It "does not provide statistical guarantees on estimated
  skills" and is meant for practice, not for certifying. The learner's single
  skill number carries evidence from one item to all others.

### 4.13 Bandit tutors

- **Source.** [Clement et al. 2015][clem15].
- **Stores.** Per activity type: a weight that tracks recent learning progress
  and the last few answers.
- **Decides.** Which activity type comes next, mostly the one with the fastest
  recent progress, with some exploration, inside a zone an expert has drawn.
- **Accepts.** Right or wrong.
- **Needs.** An expert's graph of what follows what, and several constants.
- **Weaknesses.** Built for tens of activity types taught to children who are
  learning them for the first time; tested with 400 pupils against a teacher's
  sequence. It does not track items and proves nothing about any of them.

### 4.14 Two more, read in abstract only

- **Personalised review from a memory model.** Fits a model to all learners'
  answers and fills each review session with the items it predicts will gain
  most ([Lindsey et al. 2014][lind14], [Pavlik and Anderson 2008][pa08]).
  Needs many learners' data.
- **Response-time sequencing.** Uses how fast as well as how right to set each
  item's gap ([Mettler, Massey and Kellman 2016][mmk16]). The mastery study
  found the same thing from another side: whether response time is used
  changed the verdicts more than which model was used
  ([Pelánek and Řihák 2018][pr18]).

## 5. Fit against the trainer facts

| Candidate | 100,000+ items | Sized answers | Prior evidence | One area until X | No generalising | Sittings, no settings | Proof |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N in a row | One number per item; N answers each | No: needs one pass line | No slot | Yes, built for this | Yes, if kept per item | One constant | Dated passes; no forgetting |
| Moving average | One number per item | Yes: fractions and weights | A start value | Yes | Yes, if kept per item | Two constants, hard to set | A score; no forgetting |
| Knowledge tracing | Four parameters per item, no data to fit them | Variant only | Yes: a prior per skill | Yes, built for this | Only with one skill per item | Needs many learners | A probability that holds only under its assumptions |
| Leitner boxes | A box per item; about 5 spaced passes each | No | A starting box (not in the sources) | No: a return rule | Yes | A few constants | Box reached |
| SM-2 | Three numbers per item; about 7 answers in 13 months | Six grades | No slot | No | Yes | Fixed constants; expects daily use | None |
| Anki queue rules | State per card | Four buttons | No slot | Partly: learning steps, decks | Yes | Many settings | None; leech flag |
| FSRS | Two or three numbers per item, plus the log | Four grades, one of them a miss | First-answer state; can replay a dated log | No | State per item; parameters shared | One constant; copes with late answers | Recall probability on a date |
| Successive relearning | Counters per item; 6 right answers each | No | No slot | Yes: criterion in the sitting | Yes | Two or three constants | Sittings passed |
| Re-check ladder | A rung per unit; 4 re-checks each | No | Speed of mastery | Yes: follows the streak rule | Yes | Fixed ladder | Passes at 7, 14, 28, 56 days |
| Half-life regression | Counts per item | Yes: share right | Counts from any exposure | No | Shared features had to go | Needs many learners | A noisy prediction |
| MEMORIZE / SELECT | A rate per item | No | A starting rate from data | No | Yes | SELECT suits sittings; parameters need many learners | None: random choice |
| Elo practice | Difficulty per item needs 100 learners | Yes | A prior-knowledge model | No | No: one skill number | Needs many learners | None, by its author's statement |
| Bandit tutor | Tens of arms, not items | No | The expert's graph | Replaces X by a stall in progress | Area-level statistics only | Several constants | None |

Notes on each fact.

**Scale.** See 3.4. The per-item ledgers are cheap to store. The cost is the
user's answers.

**Answers with a size, and mixed right answers.**

- The graded scales in SM-2, Anki and FSRS grade *how well the item was
  recalled* (hesitation, effort), not how costly the error was. Reading for
  the trainer: mapping big blinds given up onto Again, Hard, Good and Easy
  changes what the grade means. The FSRS warning about "Hard" applies: a
  wrong answer graded as a weak pass lengthens the gap.
- The sources give two other places for size to go. One is the weight of the
  item: MEMORIZE's per-item cost weight, or a higher wanted recall for some
  groups of cards, which Anki allows ([Tabibian et al. 2019][tab19],
  [Anki manual][anki-opt]). The other is the size of the step in a score: the
  moving average's "near miss" weight ([Pelánek and Řihák 2018][pr18]).
- No source treats a question whose right answer is a mix. The app's grader
  already counts any action in the mix as right. Reading for the trainer: an
  item with two acceptable actions is easier to get right by chance, and the
  sources' answer to guessable items is a stricter rule (1.1, 1.3).

**Evidence before the first question.**

- Knowledge tracing has a named place for it: the chance the rule is already
  learned before the first try ([Corbett et al. 1994][ca94]). Later work gave
  each student an own prior ([Wang 2015][wang15], describing Pardos and
  Heffernan 2010).
- FSRS computes an item's state from its dated answer history, sets the first
  state from the first grade, and when history is missing assumes 90% past
  recall ([FSRS, optimisation][fsrs-opt], [Anki manual][anki-opt]).
- The Elo system keeps "prior knowledge" and "current knowledge" as separate
  estimates ([Papoušek, Pelánek and Stanislav 2014][pap14]).
- The moving-average authors name the score's start value as the place to
  bring in outside information; their examples are forgetting and related
  skills ([Pelánek and Řihák 2018][pr18]).
- Reading for the trainer: a played hand is one dated, graded observation of
  one item, without feedback at the time. The sources would let it set a
  prior or a first state. One caution from the sources: performance in one
  setting did not fully carry to another ([Corbett et al. 1994][ca94]), so
  an answer at the table and an answer in the trainer may not be the same
  kind of evidence. Played hands also cover the common spots far better than
  the rare ones.

**One area until X are right, then the next, then the unseen, then proof.**

- This is mastery learning as ASSISTments and the Cognitive Tutor run it, and
  the streak research applies directly to the area-level rule (1.1).
- The sources add four cautions. Keep X small, since more of the same in one
  sitting buys little (1.4). Expect performance inside the block to overstate
  learning (1.6, 3.3). Give a way out when the rule is not met after about 10
  questions (1.6). Return to the area later, mixed with others, because that
  is where the lasting gain was measured (1.4, 3.3).
- The area rule and the item proof are two different things. X right in the
  area is evidence about the area. Under the no-generalising rule it is not
  evidence about a hand in that area that was not asked.
- Checking unseen spots cold is supported: failed first attempts did not harm
  later learning, and a first answer sorts known from unknown quickly (2.4,
  3.4).

**Nothing generalised from one spot to another.** The rule is about the
evidence kept, not about the order of practice. Methods that keep state per
item satisfy it. FSRS shares its parameters between items, which is a claim
about how memory behaves and not about what the user knows; whether that is
acceptable is the owner's call. Sampling a few items to vouch for the rest is
excluded by the rule.

**Months, sittings, no settings.**

- Successive relearning and SELECT are built around sittings the learner
  starts. FSRS and Anki handle late answers. SM-2 and MEMORIZE set the dates
  themselves.
- Every method has constants. "No settings" means the app must fix them: N,
  box gaps, wanted recall, and above all how many new items a sitting may
  take. The sources' guidance for that last one is to hold new items back
  while reviews are waiting (3.1).
- FSRS can fit its parameters to one user once that user's log holds more
  than a few hundred answers; before that only the flashcard defaults exist.

**Proof.** Each method offers a different kind of statement: a count of dated
passes (streak, boxes, ladder), a score over a line (moving average), a
probability of recall on a date (FSRS), a probability of "learned" under
assumptions (knowledge tracing). Two things hold across them. A verdict
without a date goes stale ([Pelánek and Řihák 2018][pr18]). And a test should
lean against false "known" verdicts, where practice leans the other way
([Pelánek and Řihák 2018][pr18]); "proof" puts the trainer on the test side.

## 6. Combinations that would work

All three use the same outer flow, which the sources support with the cautions
in section 5: start from the measured leaks, work one area in a short block,
come back to it later mixed with other areas, test unseen items cold, keep a
dated record per item. They differ in what the record is.

Arithmetic used below: answers per item for an item that is never missed, and
hours at 10 seconds per answer (an assumption).

### A. Streak gate and box ladder

- **Parts.** N right in a row decides when to leave an area (1.1). Each item
  has a Leitner-style box (4.4) or a rung on a fixed ladder such as 7, 14, 28,
  56 days (4.9). A pass moves it up, a miss moves it back and puts it into the
  area's next block. An item counts as proven when it passes the last rung.
  Reviews come before new items; new items wait while reviews are due (3.1).
- **Stored per item.** Box or rung, due date, lapse count.
- **Cost.** Gaps are the same for every item. Answers are right or wrong, so
  the size of a loss is used only to draw the pass line. Five to six right
  answers per item: about 140 to 170 hours for 10,000 items and 1,400 to
  1,700 for 100,000. The proof takes at least 31 days (boxes of 1, 2, 4, 8,
  16) or 105 days (the ladder) per item. Constants to fix: N, the gaps, the
  intake rule, a give-up rule.
- **What it buys.** The simplest record to keep and to show: the dates on
  which the item was passed. No model, no fitting, nothing shared between
  items.

### B. Criterion in the sitting, memory model between sittings

- **Parts.** In a sitting, a new or missed item is asked again, with other
  items in between, until it has been right a small number of times (4.8).
  Between sittings each item carries an FSRS-style state, and its next date is
  where predicted recall meets the wanted level (4.7). A sitting takes the
  items with the lowest predicted recall first (3.2) and adds new items from
  the current area within a budget the app sets from the backlog.
- **Stored per item.** Difficulty, stability, date of last answer, and the
  answer log.
- **Cost.** The starting parameters were fitted to flashcard reviews, and
  nothing read here tests them on decisions like these. The three grades of
  the app's check must be mapped onto FSRS's four, with the risk named in
  section 5. Wanted recall is one hidden constant that moves the workload
  steeply above 90%. With the defaults at 90%: about 5 answers per item in
  the first 7 months and 6 in two years, in the same range as A; at 80%,
  about 4 in 20 months; the repeats inside a sitting come on top. The proof
  is a probability on a date, not a yes or no, and is harder to show. The app
  needs a simulator, or a simple rule, to set the intake without asking the
  user.
- **What it buys.** Gaps that adapt to each item and to late sittings, a miss
  that costs less than a full restart, a ranking of what to ask next, a place
  for played hands as first observations, and a place for loss size as a
  per-area wanted recall.

### C. Graded score with fixed re-checks

- **Parts.** Each item, and each area, carries a moving-average score fed with
  graded answers: full credit, part credit for a small loss, none for a big
  one (1.3). The area is left when its score passes the line, or when the
  score has stopped rising after about 10 questions (1.6, 3.2). Items over the
  line are re-checked on a fixed ladder (4.9); a miss at a re-check lowers the
  score and brings the item back. Areas are taken in order of measured loss,
  first from played hands, then from the cold pass over unseen items.
- **Stored per item.** Score, count of answers, date of last answer, rung.
- **Cost.** Two constants (α and the line) and the credit for each grade must
  be chosen with no data to tune them, and their authors call such constants
  hard to interpret. Arithmetic: with α = 0.5 and a line of 0.95, five right
  answers in a row pass; with the four re-checks that is nine answers per
  item, about 250 hours for 10,000 items and 2,500 for 100,000, unless the
  first answers are allowed to count for more. Gaps are not adapted. Two
  numbers per item to explain (score and rung).
- **What it buys.** The only one of the three in which the size of a mistake
  moves the record directly, and in which one slip does not erase earlier
  right answers. The score doubles as a progress bar, which its authors
  designed it for.

### What none of them settles

- Which items are in scope. The per-item cost makes this the largest lever,
  and it is outside the learning literature.
- What "right" means for a hand the solver mixes.
- Whether proof expires, and after how long.
- How much evidence a played hand is worth beside a trainer answer.
- What the user sees as proof.

## Sources

"Read" means the text was read in full or nearly so. "In part" means the full
text was open and the passages cited here were read. "Abstract" means only
the abstract, taken from PubMed, Crossref, ERIC or Semantic Scholar. Software
documentation was read on 2026-12-25.

| Source | Read as |
| --- | --- |
| [Wozniak 1990][sm2], Algorithm SM-2, from his thesis "Optimization of learning" | Read (author's site) |
| [Wozniak 1990-2000][woz-theory], Theoretical aspects of spaced repetition in learning | Read (SuperMemo's site) |
| Anki manual: [deck options][anki-opt], [studying][anki-study], [leeches][anki-leech]; [FAQ on the algorithm][anki-faq] | Read, the sections cited |
| FSRS wiki: [ABC][fsrs-abc], [algorithm][fsrs-algo], [optimisation][fsrs-opt], [optimal retention][fsrs-ret] | Read |
| [Ye, Su and Cao 2022][ye22], KDD; [Su et al. 2023][su23], IEEE TKDE | Abstract |
| [Corbett and Anderson 1992][ca92]; [Corbett, Anderson, Carver and Brancolini 1994][ca94], Cognitive Science Society | In part |
| [Corbett and Anderson 1995][ca95], User Modeling and User-Adapted Interaction 4, 253-278 | Not read |
| [Kelly, Wang, Thompson and Heffernan 2015][kelly15], EDM | Read |
| [Pelánek and Řihák 2018][pr18], New Review of Hypermedia and Multimedia 24(3), 133-159; extends their [UMAP 2017 paper][pr17] | Read (author's preprint) |
| [Pelánek 2018][p18], AIED | Read (author's copy) |
| [Fancsali, Nixon and Ritter 2013][fnr13], EDM | In part |
| [Zhang et al. 2025][zhang25], EDM | Abstract |
| [Gong 2014][gong14], WPI dissertation (contains Beck and Gong 2013, "Wheel-spinning") | In part |
| [Li 2013][li13], WPI thesis on the ASSISTments reassessment system | In part |
| [Wang 2015][wang15], WPI dissertation (contains Wang and Heffernan 2013) | In part |
| [Ostrow, Donnelly, Adjei and Heffernan 2015][ost15], Learning at Scale | In part (a hosted copy, not the publisher's) |
| [Rawson and Dunlosky 2011][rd11], J Exp Psychol Gen 140(3), 283-302 | Abstract |
| [Rawson and Dunlosky 2022][rd22], Current Directions in Psychological Science 31(4), 362-368 | Abstract |
| [Rawson, Vaughn, Walsh and Dunlosky 2018][rvwd18], J Exp Psychol Appl | Abstract |
| [Vaughn, Dunlosky and Rawson 2016][vdr16], Memory and Cognition | Abstract |
| [Pyc and Rawson 2007][pr07], Memory and Cognition; [2011][pyc11], Applied Cognitive Psychology | Abstract |
| [Karpicke and Roediger 2008][kr08], Science; [2007][kr07], JEP:LMC | Abstract |
| [Roediger and Karpicke 2006][rk06], Psychological Science | Abstract |
| [Karpicke and Bauernschmidt 2011][kb11], JEP:LMC | Abstract |
| [Rohrer, Taylor, Pashler, Wixted and Cepeda 2005][roh05], Applied Cognitive Psychology 19, 361-374 | In part (ERIC copy) |
| [Rohrer and Taylor 2006][rt06], Applied Cognitive Psychology 20, 1209-1224 | In part (ERIC copy) |
| [Cepeda, Pashler, Vul, Wixted and Rohrer 2006][cep06], Psychological Bulletin 132(3), 354-380 | In part (authors' manuscript) |
| [Cepeda, Vul, Rohrer, Wixted and Pashler 2008][cep08], Psychological Science | Abstract |
| [Bahrick, Bahrick, Bahrick and Bahrick 1993][bah93], Psychological Science | Abstract |
| [Kang, Lindsey, Mozer and Pashler 2014][kang14], Psychonomic Bulletin and Review | Abstract |
| [Mettler, Massey and Kellman 2016][mmk16], J Exp Psychol Gen | Abstract |
| [Pavlik and Anderson 2008][pa08], J Exp Psychol Appl | Abstract |
| [Lindsey, Shroyer, Pashler and Mozer 2014][lind14], Psychological Science | Abstract |
| [Rohrer and Taylor 2007][rt07], Instructional Science 35, 481-498 | Abstract |
| [Taylor and Rohrer 2010][tr10], Applied Cognitive Psychology 24, 837-848 | Abstract |
| [Rohrer, Dedrick and Stershic 2015][rds15], J Educ Psychol 107(3), 900-908 | In part (ERIC copy) |
| [Rohrer, Dedrick, Hartwig and Cheung 2020][roh20], J Educ Psychol 112(1), 40-52 | In part (ERIC copy) |
| [Kornell and Bjork 2008][kb08], Psychological Science; [Kornell 2009][kor09], Applied Cognitive Psychology | Abstract |
| [Brunmair and Richter 2019][br19], Psychological Bulletin | Abstract |
| [Carvalho and Goldstone 2014][cg14], Memory and Cognition | Abstract |
| [Yan, Soderstrom, Seneviratna, Bjork and Bjork 2017][yan17], J Exp Psychol Appl | Abstract |
| [Dunlosky, Rawson, Marsh, Nathan and Willingham 2013][dun13], Psychological Science in the Public Interest | Abstract |
| [Soderstrom and Bjork 2015][sb15], Perspectives on Psychological Science | Abstract |
| [Richland, Kornell and Kao 2009][rkk09]; [Kornell, Hays and Bjork 2009][khb09] | Abstract |
| [Settles and Meeder 2016][sm16], ACL | Read |
| [Tabibian et al. 2019][tab19], PNAS 116(10), 3988-3993 | In part |
| [Upadhyay, Lancashire, Moser and Gomez-Rodriguez 2021][upa21], npj Science of Learning | In part |
| [Reddy, Labutov, Banerjee and Joachims 2016][reddy16], KDD | Read |
| [Clement, Roy, Oudeyer and Lopes 2015][clem15], Journal of Educational Data Mining 7(2) | In part |
| [Pelánek 2016][pel16], Computers and Education 98, 169-179 | In part (author's copy) |
| [Pelánek, Papoušek, Řihák, Stanislav and Nižnan 2017][pel17], User Modeling and User-Adapted Interaction 27, 89-118 | In part (author's copy) |
| [Papoušek, Pelánek and Stanislav 2014][pap14], EDM | Abstract |

[sm2]: https://super-memory.com/english/ol/sm2.htm
[woz-theory]: https://www.supermemo.com/en/blog/theoretical-aspects-of-spaced-repetition-in-learning
[anki-opt]: https://docs.ankiweb.net/manual/deck-options
[anki-study]: https://docs.ankiweb.net/manual/studying
[anki-leech]: https://docs.ankiweb.net/manual/leeches
[anki-faq]: https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm
[fsrs-abc]: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS
[fsrs-algo]: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
[fsrs-opt]: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-mechanism-of-optimization
[fsrs-ret]: https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-Optimal-Retention
[ye22]: https://doi.org/10.1145/3534678.3539081
[su23]: https://doi.org/10.1109/TKDE.2023.3251721
[ca92]: https://escholarship.org/uc/item/0873k1nz
[ca94]: https://escholarship.org/uc/item/5bs755pr
[ca95]: https://doi.org/10.1007/BF01099821
[kelly15]: https://www.educationaldatamining.org/EDM2015/proceedings/poster630-631.pdf
[pr18]: https://www.fi.muni.cz/~xpelanek/publications/nrhm-mastery.pdf
[pr17]: https://doi.org/10.1145/3079628.3079667
[p18]: https://www.fi.muni.cz/~xpelanek/publications/mastery-modeling.pdf
[fnr13]: https://www.educationaldatamining.org/EDM2013/papers/rn_paper_08.pdf
[zhang25]: https://educationaldatamining.org/edm2025/proceedings/2025.EDM.short-papers.4/2025.EDM.short-papers.4.pdf
[gong14]: https://digital.wpi.edu/downloads/9306sz45f
[li13]: https://digital.wpi.edu/downloads/8336h2093
[wang15]: https://digital.wpi.edu/downloads/2r36tx66j
[ost15]: https://doi.org/10.1145/2724660.2724667
[rd11]: https://pubmed.ncbi.nlm.nih.gov/21707204/
[rd22]: https://doi.org/10.1177/09637214221100484
[rvwd18]: https://pubmed.ncbi.nlm.nih.gov/29431462/
[vdr16]: https://pubmed.ncbi.nlm.nih.gov/27027887/
[pr07]: https://pubmed.ncbi.nlm.nih.gov/18265608/
[pyc11]: https://doi.org/10.1002/acp.1646
[kr08]: https://pubmed.ncbi.nlm.nih.gov/18276894/
[kr07]: https://pubmed.ncbi.nlm.nih.gov/17576148/
[rk06]: https://pubmed.ncbi.nlm.nih.gov/16507066/
[kb11]: https://pubmed.ncbi.nlm.nih.gov/21574747/
[roh05]: https://files.eric.ed.gov/fulltext/ED505637.pdf
[rt06]: https://files.eric.ed.gov/fulltext/ED505642.pdf
[cep06]: https://escholarship.org/uc/item/3rr6q10c
[cep08]: https://pubmed.ncbi.nlm.nih.gov/19076480/
[bah93]: https://doi.org/10.1111/j.1467-9280.1993.tb00571.x
[kang14]: https://pubmed.ncbi.nlm.nih.gov/24744260/
[mmk16]: https://pubmed.ncbi.nlm.nih.gov/27123574/
[pa08]: https://pubmed.ncbi.nlm.nih.gov/18590367/
[lind14]: https://pubmed.ncbi.nlm.nih.gov/24444515/
[rt07]: https://eric.ed.gov/?id=EJ786797
[tr10]: https://doi.org/10.1002/acp.1598
[rds15]: https://files.eric.ed.gov/fulltext/ED557355.pdf
[roh20]: https://files.eric.ed.gov/fulltext/ED595322.pdf
[kb08]: https://pubmed.ncbi.nlm.nih.gov/18578849/
[kor09]: https://doi.org/10.1002/acp.1537
[br19]: https://pubmed.ncbi.nlm.nih.gov/31556629/
[cg14]: https://pubmed.ncbi.nlm.nih.gov/24092426/
[yan17]: https://pubmed.ncbi.nlm.nih.gov/28816472/
[dun13]: https://pubmed.ncbi.nlm.nih.gov/26173288/
[sb15]: https://pubmed.ncbi.nlm.nih.gov/25910388/
[rkk09]: https://pubmed.ncbi.nlm.nih.gov/19751074/
[khb09]: https://pubmed.ncbi.nlm.nih.gov/19586265/
[sm16]: https://aclanthology.org/P16-1174/
[tab19]: https://doi.org/10.1073/pnas.1815156116
[upa21]: https://doi.org/10.1038/s41539-021-00105-8
[reddy16]: https://arxiv.org/abs/1602.07032
[clem15]: https://arxiv.org/abs/1310.3174
[pel16]: https://www.fi.muni.cz/~xpelanek/publications/CAE-elo.pdf
[pel17]: https://www.fi.muni.cz/~xpelanek/publications/umuai-adaptive-practice.pdf
[pap14]: https://www.fi.muni.cz/~xpelanek/publications/EDM14-adaptive-facts.pdf

## Not verified

- **Leitner's own text.** The book (S. Leitner, "So lernt man lernen", Herder,
  1972) was not found online and was not read. The boxes are described here
  from two research papers that cite it, and those differ: one gives the year
  as 1970, one as 1972; one moves a missed card to "a shorter interval box",
  the other one deck down, while the rule often repeated elsewhere sends it
  back to the first box. Which is Leitner's own rule, how many boxes he used
  and whether a card ever leaves were not confirmed.
- **Corbett and Anderson 1995.** The journal article could not be opened
  (publisher blocked, author's site did not answer, the archived copy is cut
  off). The description of knowledge tracing comes from the same authors' 1992
  and 1994 conference papers and from Pelánek's restatement.
- **Read in abstract only** (see the Sources table). Numbers and wording
  beyond the abstracts were not checked. This covers most of the memory and
  interleaving experiments, among them Rawson and Dunlosky 2011, on which the
  advice of 3 right and then 3 relearning sittings rests, and both Pyc and
  Rawson papers. For sources marked "In part", only the passages cited were
  read.
- **Not obtained at all.** Rawson, Dunlosky and Sciartelli 2013 (successive
  relearning in a real course); Pyc and Rawson 2009 (criterion levels);
  Xiong, Li and Beck 2013 and Beck and Gong 2013 in their published form (the
  theses by their co-authors were read instead); Wang and Heffernan 2013 in
  its published form (the first author's thesis was read instead); Pardos and
  Heffernan 2010 on a prior per student (known here only through that
  thesis); Pimsleur 1967 (known only through Settles and Meeder); Khan
  Academy's account of its mastery model (the page cited by others returned
  "not found"). Four older works were looked for as possible additions, not
  obtained, and are not used: Atkinson 1972 on choosing vocabulary items,
  Metcalfe and Kornell 2005 on study-time allocation, Pashler and colleagues
  2005 on feedback, and Ericsson and colleagues 1993 on deliberate practice.
- **The FSRS papers.** Only the abstracts as indexed were read. The model is
  described from the project's documentation, which on the reading date had
  moved on to FSRS-7; the gap sequences in 2.3 use the FSRS-6 formulas and
  defaults with simplifications, and are an illustration, not the behaviour of
  any released scheduler.
- **One unsourced sentence in the Anki manual.** "Evidence shows that
  repeating a card multiple times in a single day does not significantly
  contribute to long-term memory" carries no reference. The studies in 1.4
  give a more mixed picture and it is not relied on here.
- **All arithmetic.** The hours, answers per item, gap sequences, guessing
  chances and the 8 to 25% bracket were computed for this note. The 10 seconds
  per answer is an assumption.
- **No source was found for these.** A learner carrying 100,000 or more
  separately tracked items. Questions whose right answer is a mix of actions.
  Using logged real-world decisions as an item's first observations. Whether
  schedulers fitted to flashcard recall hold for decisions of this kind.
  Whether staying on one area until X are right was ever compared directly
  with a mixed schedule under the same mastery rule.

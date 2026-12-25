# Count the spots of a real solved game

Findings for the map of the preflop trainer, ticket "Count the spots of a real solved game". Counted on 2026-12-25 at GTOpen 1.70.1 (commit `ff467362b`). Nothing is decided here: these are the numbers the tickets "What a spot is, and which spots count" and "What proves you know a hand in a spot, and what un-proves it" asked for.

This file, the code and the tables are on a throwaway branch that is never merged.

## Words

A **spot** is one decision point of the game's tree: a seat and everything done before it acts. A **pair** is one hand (one of the 169) in one spot. **Trusted**, **rough** and **not solved** are the app's own three levels for a spot (`lineStatus` in `web/js/preflop_reach.js`): not solved behind a step the arriving range takes under 1 time in 1,000 or on a line that comes up under 1 hand in 1,000,000, rough under 1 hand in 10,000, trusted otherwise.

## The answer in short

The 6-seat game (CoinPoker NL50, 100 bb, the Lab's built-in scenario):

- The tree has **103,126 spots**. The solve can be trusted at **738** of them, is rough at **2,250** and is not solved at **100,138** (97%).
- Those 738 trusted spots are **99.4% of all the decisions that come up**. The rough ones are 0.54%, the unsolved ones 0.015%: one decision in 6,600.
- A few spots carry nearly everything: 11 spots are half of all decisions, 107 are 90%, 550 are 99%.
- Hands in them: **82,226 pairs** at the trusted spots (a hand counts when more than 1 in 1,000 of its combos gets there), 73,890 with a floor of 5%, 216,823 with the rough spots added, 2.9 million in the whole tree.
- At the 50 seconds a pair of the ticket on learning methods that is **1,142 hours** for the trusted spots, 3,011 with the rough ones and about 40,000 for the whole tree. Without the hands the solve only folds, the trusted spots are 32,438 pairs: 451 hours.
- Of the 82,226 trusted pairs the solve only folds 49,788 (61%), takes one other action with 22,273 (27%) and mixes two or more with 10,165 (12%). PRACTICE would accept more than one answer for 14,296 of them (17%).
- How obvious the rest are: for 33,714 of the trusted pairs (41%) there is one right answer and every wrong one gives up 1 bb or more, which the app calls a big mistake. For 8,060 there is one right answer and the cheapest wrong one gives up less than 0.15 bb.
- The app's test for CLOSE ONES passes 37,489 of them (46%). Its margin (0.15 bb, or 5% of the pot) is wide for decisions before the flop, where two ways of playing a hand are often worth nearly the same (aces first to act: 10.605 bb for a limp, 10.613 for a raise). It does not pick out a small set of hard hands.
- Seat and kind of situation together make **38** groups that have a trusted spot, 122 with the seat of the last raise as well. Ignoring who called or folded in between and which raise size was used, the 738 trusted spots are 248 different lines.

The 9-seat game (35 bb, a big blind ante of 1 bb, no rake, no limps, the same raise sizes):

- The tree has **144,350 spots**: **1,051** trusted, **2,608** rough, 140,691 not solved (97.5%).
- The trusted spots are 99.6% of all decisions; 13 spots are half of them, 134 are 90%, 718 are 99%.
- **119,268 pairs** at the trusted spots (112,146 with a floor of 5%), 309,955 with the rough spots, 3.4 million in the whole tree: 1,657 hours for the trusted spots, 4,305 with the rough ones.
- The solve only folds 93,867 of the trusted pairs (79%), so 25,401 are left without them: 353 hours. It mixes 7,434 (6%); PRACTICE would accept more than one answer for 8,878 (7%); the CLOSE ONES test passes 27,536 (23%). For 78,918 pairs (66%) every wrong answer gives up 1 bb or more.
- 40 groups of seat and kind have a trusted spot, 194 with the seat of the last raise. Ignoring callers in between and raise sizes, the 1,051 trusted spots are 564 different lines.

The same 6-seat tree without the ante (the built-in GGPoker NL50 scenario) has only **369 trusted spots** and 39,448 pairs at them; 342 spots are trusted in both games. What counts depends on the game, not only on its tree: see "The same tree without the ante" below.

How big other games are (decision points with the same raise sizes, counted without solving):

| Game | Spots |
| --- | ---: |
| 6 seats, 100 bb, limps | 103,126 |
| 9 seats, 35 bb, no limps | 144,350 |
| 9 seats, 35 bb, limps | 3,344,208 |
| 8 seats, 100 bb, limps | 3,058,062 |
| 9 seats, 100 bb, limps | 15,537,190 |

The last three do not fit here: the tables of the 9-seat 35 bb game with limps alone need 9.3 GB, and both the graphics card (an RTX 3050) and the Linux side of this computer (WSL, as it is set up) have 8 GB. The Lab's own built-in 8-seat scenario turns limps off for the same reason.

## The game and the solve

**The game** is the Lab's built-in scenario "CoinPoker NL50 6-max 100bb: 5%, 8 cap rake", built exactly as the page builds it (`make_config.mjs` puts the page's own modules together; the result is `coinpoker-nl50-6max-100bb.json`):

- 6 seats, 100 bb, blinds 0.5 and 1, an ante of 0.24 bb from every seat;
- limps allowed; opens to 2 bb; a re-raise is 3 times the raise it faces, 3.5 times out of position, and adds the callers' money; up to four raises; a raise that would put in over 33% of the stack is all-in instead; all-in is always offered;
- rake 5% capped at 8 bb, taken from pots that see a flop and from 3-bet pots that end before it (the rule the form calls GG Network);
- learned flop values (leaf net v4, three-player net v1) and blockers, as every new game of the Lab has.

**The solve** is the app's own. A GTOpen server of this checkout was started on a spare port, and the Lab's requests were sent to it: BUILD GAME, then SOLVE with up to 3,000 rounds and a target of 0.005 bb. The server chose the graphics card (the Windows host's RTX 3050 with 8 GB, used from WSL). It stopped by itself at **round 2,650 with a gap of 0.0048 bb** (target reached) after **20 minutes** (1,213 seconds). The solve's own log is `out/coinpoker-nl50-6max-100bb/solve.json`. On the processor alone a round took about 6 seconds here, so the same solve would take hours.

The saved game is 302 MB on disk (the 9-seat game below 399 MB). The solver's own load of either takes under a second once the file is in the disk cache.

This game limps a lot, which shapes every number below: first to act the solve folds 68.6% of hands, limps 19.0% and raises 12.4%. The ante puts 1.44 bb of dead money in every pot and a pot that ends before the flop is only raked after a 3-bet.

## How it was counted

`crates/solver/examples/spot_count.rs` loads the saved game and walks every decision point of the tree. For each one it works out:

- **How far it can be trusted**, by the page's rule. The numbers the rule reads (how often the line comes up, how often each step on it is taken) are the server's own `node_view`.
- **The kind of situation**, as My Hands names it (`contexts` in `web/js/hand_leaks.js`): folded to you, behind limpers, against an open, you limped and were raised, your open was 3-bet, against an open and a 3-bet, facing a 4-bet or more.
- **How often it comes up**: the chance that a hand reaches the spot when every seat plays as the solve does. Summed over a group this is the number of decisions of that group in 1,000 hands.
- **The hands in it**: the hands of which more than 1 in 1,000 combos arrive ("a trace"), and with floors of 1%, 5%, 25% and half.
- **What the solve does with each hand**: one action 5% of the time or more, or two or more such actions.
- **What PRACTICE would accept**, by its own grading (`graded` and `gradeOf` in `web/js/practice_deck.js`): an answer is right when the solve takes it with those cards 5% of the time or more, or when it gives up under 0.05 bb against the best action. The values are the ones the app grades with (`action_values`, the server's `/api/preflop/action-evs`).
- **Close decisions**, by the test PRACTICE uses for CLOSE ONES (`close_call`): the two best actions are within 0.15 bb or 5% of the pot.

Trust, kind, the grading and the close test are private to the page or the crate, so the program writes them out again. Three checks say the copies are true:

- on 6,022 sampled spots the program's numbers equal the server's `node_view` exactly (largest relative difference in a line's chance: 0);
- `check_against_page.mjs` ran the page's real `lineStatus` and `contexts` over the server's node view of 4,460 spots (all 738 trusted, all 2,250 rough and 1,472 unsolved ones): every level, kind and raiser's seat agrees;
- the same script ran the page's real `graded` and `gradeOf` over 31,907 hands at 427 sampled trusted and rough spots, each as the decision the server hands to PRACTICE: the number of right answers agrees for every hand.

The gap of the loaded save, measured again by the program, is the 0.0048 bb the server reported.

## Tables, 6 seats

<!-- tables: out/coinpoker-nl50-6max-100bb/tables.md -->
### 1 and 2. Decision points by seat and by how far they can be trusted

| Seat | In the tree | Trusted | Rough | Not solved | Never visited |
| --- | ---: | ---: | ---: | ---: | ---: |
| UTG | 15,145 | 88 | 291 | 14,766 | 0 |
| HJ | 15,826 | 90 | 340 | 15,396 | 315 |
| CO | 16,675 | 105 | 371 | 16,199 | 397 |
| BTN | 17,779 | 124 | 425 | 17,230 | 423 |
| SB | 18,452 | 150 | 372 | 17,930 | 320 |
| BB | 19,249 | 181 | 451 | 18,617 | 222 |
| All seats | 103,126 | 738 | 2,250 | 100,138 | 1,677 |

Decisions a hand brings, by trust (the sum over spots of how often each comes up):

| | Decisions per 1,000 hands | Share |
| --- | ---: | ---: |
| trusted | 6,572 | 99.4% |
| rough | 35.8 | 0.542% |
| not solved | 1.00 | 0.015% |
| All | 6,609 | 100% |

### 3 and 4. By kind of situation (My Hands' kinds)

| Kind | In the tree | Trusted | Rough | Not solved | Decisions per 1,000 hands | of them at trusted spots |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 5 | 0 | 0 | 2,320 | 100.0% |
| behind limpers | 57 | 46 | 1 | 10 | 1,939 | 100.0% |
| against an open | 258 | 116 | 25 | 117 | 1,526 | 100.0% |
| you limped and were raised | 946 | 144 | 184 | 618 | 340 | 98.6% |
| your open was 3-bet | 2,532 | 113 | 178 | 2,241 | 140 | 97.7% |
| against an open and a 3-bet | 7,072 | 175 | 394 | 6,503 | 279 | 97.4% |
| facing a 4-bet or more | 92,256 | 139 | 1,468 | 90,649 | 63.6 | 67.4% |

Trusted spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | 37 (81.5) | 23 (39.8) | 12 (12.8) | 15 (4.51) | 88 (1,139) |
| HJ | 1 (686) | 1 (190) | 1 (125) | 31 (85.1) | 25 (31.5) | 10 (10.8) | 21 (7.21) | 90 (1,135) |
| CO | 1 (412) | 3 (354) | 4 (222) | 30 (79.7) | 26 (27.5) | 15 (20.3) | 26 (9.50) | 105 (1,125) |
| BTN | 1 (183) | 7 (473) | 11 (310) | 22 (35.8) | 32 (34.3) | 24 (38.6) | 27 (10.6) | 124 (1,085) |
| SB | 1 (40.1) | 15 (455) | 32 (436) | 24 (53.2) | 3 (1.05) | 53 (81.0) | 22 (4.82) | 150 (1,072) |
| BB | - | 20 (468) | 68 (433) | - | 4 (2.25) | 61 (108) | 28 (6.16) | 181 (1,018) |
| All seats | 5 (2,320) | 46 (1,939) | 116 (1,526) | 144 (335) | 113 (136) | 175 (272) | 139 (42.8) | 738 (6,572) |

Trusted and rough spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | 79 (82.6) | 53 (40.2) | 45 (13.4) | 201 (6.92) | 379 (1,143) |
| HJ | 1 (686) | 1 (190) | 1 (125) | 82 (86.4) | 55 (31.9) | 73 (12.0) | 217 (9.96) | 430 (1,140) |
| CO | 1 (412) | 3 (354) | 4 (222) | 71 (80.8) | 70 (28.3) | 74 (21.3) | 253 (12.5) | 476 (1,131) |
| BTN | 1 (183) | 7 (473) | 12 (310) | 49 (36.5) | 93 (35.4) | 89 (39.2) | 298 (14.3) | 549 (1,091) |
| SB | 1 (40.1) | 15 (455) | 35 (436) | 47 (53.8) | 12 (1.36) | 137 (83.2) | 275 (8.38) | 522 (1,078) |
| BB | - | 21 (468) | 89 (433) | - | 8 (2.33) | 151 (110) | 363 (10.9) | 632 (1,025) |
| All seats | 5 (2,320) | 47 (1,939) | 141 (1,526) | 328 (340) | 291 (140) | 569 (279) | 1,607 (63.0) | 2,988 (6,608) |

How many spots differ only by who called in between, or by the size of a raise:

| Kind | Spots | Counting every raise size as one | Leaving out who called or folded in between | Both: seat, who raised, own earlier actions |
| --- | ---: | ---: | ---: | ---: |
| **trusted** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 46 | 46 | 5 | 5 |
| against an open | 116 | 102 | 21 | 15 |
| you limped and were raised | 144 | 138 | 25 | 15 |
| your open was 3-bet | 113 | 108 | 32 | 26 |
| against an open and a 3-bet | 175 | 175 | 75 | 75 |
| facing a 4-bet or more | 139 | 139 | 111 | 111 |
| all kinds | 738 | 713 | 270 | 248 |
| **trusted and rough** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 47 | 47 | 5 | 5 |
| against an open | 141 | 119 | 21 | 15 |
| you limped and were raised | 328 | 296 | 27 | 15 |
| your open was 3-bet | 291 | 262 | 41 | 27 |
| against an open and a 3-bet | 569 | 528 | 118 | 91 |
| facing a 4-bet or more | 1,607 | 1,410 | 802 | 653 |
| all kinds | 2,988 | 2,667 | 1,015 | 807 |
| **whole tree** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 57 | 57 | 5 | 5 |
| against an open | 258 | 129 | 30 | 15 |
| you limped and were raised | 946 | 473 | 30 | 15 |
| your open was 3-bet | 2,532 | 1,266 | 60 | 30 |
| against an open and a 3-bet | 7,072 | 3,536 | 240 | 120 |
| facing a 4-bet or more | 92,256 | 83,253 | 3,438 | 2,898 |
| all kinds | 103,126 | 88,719 | 3,804 | 3,084 |

Seat and kind together (an area, as the map uses the word) with at least one trusted spot: 38; with the seat of the last raise as well: 122.
Seat and kind together (an area, as the map uses the word) with at least one trusted or rough spot: 38; with the seat of the last raise as well: 127.

### 5 and 6. Hands in a spot, and hand-in-spot pairs

A hand counts for a spot when the solve brings more than 1 in 1,000 of its combos there ("a trace"). The columns after it raise that floor: 1%, 5%, 25% and half of the hand's combos.

| Trust | Spots | Pairs: more than a trace | 1% or more | 5% or more | 25% or more | half or more | Hands per spot (trace) | Hours to prove them (trace) | Hours (5% or more) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 738 | 82,226 | 76,082 | 73,890 | 70,638 | 66,968 | 111.4 | 1,142 | 1,026 |
| rough | 2,250 | 134,597 | 112,122 | 101,637 | 87,186 | 75,675 | 59.8 | 1,869 | 1,412 |
| not solved | 100,138 | 2,659,479 | 2,024,630 | 1,625,957 | 1,142,204 | 883,784 | 26.6 | 36,937 | 22,583 |
| All | 103,126 | 2,876,302 | 2,212,834 | 1,801,484 | 1,300,028 | 1,026,427 | 27.9 | 39,949 | 25,021 |

Hours are at 50 seconds a pair: about five spaced right answers of 10 seconds each, the figure of the ticket on learning methods (139 hours for 10,000 pairs).

What the pairs (more than a trace) ask of a player. "The solve does": one action 5% of the time or more with that hand (a fold, or something else), or two or more. "PRACTICE accepts": how many answers it would grade as right, by its own rule (the solve takes the action with those cards 5% of the time or more, or it gives up under 0.05 bb). "Close" is the app's test for CLOSE ONES: the two best actions within 0.15 bb, or 5% of the pot.

| Trust | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 738 | 82,226 | 111.4 | 49,788 | 22,273 | 10,165 | 67,930 | 14,296 | 276 | 37,489 | 34,186 |
| rough | 2,250 | 134,597 | 59.8 | 109,171 | 13,989 | 11,437 | 123,422 | 11,175 | 1,824 | 33,537 | 26,418 |
| not solved | 100,138 | 2,659,479 | 26.6 | 1,598,435 | 442,358 | 618,686 | - | - | - | - | - |
| All | 103,126 | 2,876,302 | 27.9 | 1,757,394 | 478,620 | 640,288 | - | - | - | - | - |

Trusted spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 845 | 169.0 | 254 | 371 | 220 | 267 | 578 | 0 | 707 | 707 |
| behind limpers | 46 | 7,774 | 169.0 | 1,034 | 6,245 | 495 | 6,544 | 1,230 | 3 | 3,126 | 3,126 |
| against an open | 116 | 19,604 | 169.0 | 9,952 | 7,359 | 2,293 | 15,493 | 4,111 | 28 | 11,601 | 11,601 |
| you limped and were raised | 144 | 13,915 | 96.6 | 8,725 | 4,142 | 1,048 | 12,013 | 1,902 | 58 | 4,330 | 3,734 |
| your open was 3-bet | 113 | 8,363 | 74.0 | 3,391 | 2,302 | 2,670 | 5,566 | 2,797 | 12 | 6,664 | 5,241 |
| against an open and a 3-bet | 175 | 20,601 | 117.7 | 17,048 | 1,263 | 2,290 | 18,031 | 2,570 | 13 | 8,135 | 7,516 |
| facing a 4-bet or more | 139 | 11,124 | 80.0 | 9,384 | 591 | 1,149 | 10,016 | 1,108 | 162 | 2,926 | 2,261 |
| all kinds | 738 | 82,226 | 111.4 | 49,788 | 22,273 | 10,165 | 67,930 | 14,296 | 276 | 37,489 | 34,186 |

Trusted and rough spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 845 | 169.0 | 254 | 371 | 220 | 267 | 578 | 0 | 707 | 707 |
| behind limpers | 47 | 7,943 | 169.0 | 1,034 | 6,408 | 501 | 6,699 | 1,244 | 5 | 3,187 | 3,187 |
| against an open | 141 | 23,829 | 169.0 | 11,822 | 9,338 | 2,669 | 19,230 | 4,599 | 33 | 13,906 | 13,906 |
| you limped and were raised | 328 | 29,056 | 88.6 | 19,951 | 7,376 | 1,729 | 26,354 | 2,702 | 123 | 6,618 | 5,654 |
| your open was 3-bet | 291 | 17,681 | 60.8 | 8,125 | 4,387 | 5,169 | 12,441 | 5,240 | 107 | 12,788 | 10,197 |
| against an open and a 3-bet | 569 | 53,370 | 93.8 | 45,475 | 3,266 | 4,629 | 48,473 | 4,897 | 85 | 16,614 | 14,591 |
| facing a 4-bet or more | 1,607 | 84,099 | 52.3 | 72,298 | 5,116 | 6,685 | 77,888 | 6,211 | 1,747 | 17,206 | 12,362 |
| all kinds | 2,988 | 216,823 | 72.6 | 158,959 | 36,262 | 21,602 | 191,352 | 25,471 | 2,100 | 71,026 | 60,604 |

How obvious the pairs with one right answer are: what the cheapest wrong answer gives up (the app calls a loss under 1 bb a small mistake and one of 1 bb or more a big one; "no price" means every other action is one the range hardly takes, which the app does not price).

Trusted spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 267 | 129 | 136 | 2 | 0 | 0 |
| behind limpers | 6,544 | 1,203 | 3,049 | 1,448 | 844 | 0 |
| against an open | 15,493 | 3,309 | 5,924 | 1,656 | 4,604 | 0 |
| you limped and were raised | 12,013 | 1,167 | 1,045 | 578 | 8,799 | 424 |
| your open was 3-bet | 5,566 | 1,090 | 2,029 | 1,176 | 1,271 | 0 |
| against an open and a 3-bet | 18,031 | 1,045 | 3,067 | 3,245 | 10,392 | 282 |
| facing a 4-bet or more | 10,016 | 117 | 520 | 588 | 7,804 | 987 |
| all kinds | 67,930 | 8,060 | 15,770 | 8,693 | 33,714 | 1,693 |

Trusted and rough spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 267 | 129 | 136 | 2 | 0 | 0 |
| behind limpers | 6,699 | 1,215 | 3,126 | 1,514 | 844 | 0 |
| against an open | 19,230 | 3,742 | 7,350 | 2,082 | 6,056 | 0 |
| you limped and were raised | 26,354 | 1,514 | 2,170 | 1,760 | 17,249 | 3,661 |
| your open was 3-bet | 12,441 | 1,554 | 3,606 | 2,816 | 4,465 | 0 |
| against an open and a 3-bet | 48,473 | 1,708 | 5,489 | 6,071 | 30,615 | 4,590 |
| facing a 4-bet or more | 77,888 | 351 | 1,884 | 2,800 | 61,737 | 11,116 |
| all kinds | 191,352 | 10,213 | 23,761 | 17,045 | 120,966 | 19,367 |

Trusted spots, by seat:

| Seat | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 88 | 6,726 | 76.4 | 3,726 | 1,803 | 1,197 | 5,239 | 1,487 | 19 | 3,620 | 2,947 |
| HJ | 90 | 6,950 | 77.2 | 3,952 | 1,740 | 1,258 | 5,371 | 1,579 | 29 | 3,630 | 2,971 |
| CO | 105 | 8,598 | 81.9 | 4,974 | 2,084 | 1,540 | 6,656 | 1,942 | 48 | 4,565 | 3,797 |
| BTN | 124 | 11,581 | 93.4 | 7,277 | 2,409 | 1,895 | 9,051 | 2,530 | 60 | 6,177 | 5,579 |
| SB | 150 | 19,747 | 131.6 | 13,389 | 4,683 | 1,675 | 17,087 | 2,660 | 64 | 7,460 | 7,090 |
| BB | 181 | 28,624 | 158.1 | 16,470 | 9,554 | 2,600 | 24,526 | 4,098 | 56 | 12,037 | 11,802 |

### How few spots carry the decisions

Spots in order of how often they come up; how many it takes to hold a share of all the decisions a hand brings, how many hand-in-spot pairs (trace) those spots have, and how many of the pairs are left without the hands the solve only folds.

| Share of all decisions | Spots | Pairs (trace) | Hours to prove them | Pairs without the only-fold hands | Hours | The rarest of the spots comes up once in |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 50% | 11 | 1,859 | 26 | 929 | 13 | 9 hands |
| 80% | 53 | 8,957 | 124 | 5,311 | 74 | 47 hands |
| 90% | 107 | 16,830 | 234 | 10,609 | 147 | 137 hands |
| 95% | 190 | 28,644 | 398 | 16,776 | 233 | 424 hands |
| 99% | 550 | 65,184 | 905 | 27,687 | 385 | 4,138 hands |
| 99.9% | 1,544 | 137,711 | 1,913 | 44,767 | 622 | 93,053 hands |
| 99.99% | 3,259 | 233,495 | 3,243 | 61,904 | 860 | 1,322,089 hands |
<!-- /tables -->

## Example spots

The twelve most common spots are all a seat's first decision: UTG first to act (every hand), HJ after a UTG fold (once in 1.5 hands), CO after two folds (once in 2.4), then CO, BTN and HJ behind one limper (about once in 5 hands each), BTN after three folds, HJ against a UTG open (once in 8) and so on.

The rarest trusted spots come up about once in 10,000 hands and are long lines, for example: HJ limps, CO raises to 2, SB and BB call, HJ re-raises to 11, CO folds, SB goes all-in, and BB has to act with 158 hands still arriving.

The rough spots begin just below that, for example: UTG limps, HJ limps, BTN raises to 2, both blinds call, and UTG acts with 81 hands (once in 10,013 hands).

## The 9-seat game

The ticket asked for a 9-seat game at 30 to 40 bb if time allowed. With limps such a game has 3.3 million spots and needs more memory than the card or WSL has here, so limps are off, as in the Lab's built-in 8-seat scenario. The rest is a choice of this count, not one of the Lab's scenarios: 9 seats, 35 bb, blinds 0.5 and 1, a big blind ante of 1 bb, no rake, and the raise sizes of the site scenarios (`nine-seats-35bb-no-limps.json`).

Solved the same way: the server chose the graphics card and stopped by itself at **round 950 with a gap of 0.0049 bb** after **13.6 minutes** (814 seconds). `check_against_page.mjs` agrees on 5,121 spots (all 1,051 trusted, all 2,608 rough and 1,462 unsolved ones) and on the right answers of 35,001 hands at 407 spots, and 6,008 sampled spots equal the server's `node_view` exactly.

<!-- tables: out/nine-seats-35bb-no-limps/tables.md -->
### 9 seats: 1 and 2. Decision points by seat and by how far they can be trusted

| Seat | In the tree | Trusted | Rough | Not solved | Never visited |
| --- | ---: | ---: | ---: | ---: | ---: |
| UTG | 13,044 | 67 | 190 | 12,787 | 0 |
| UTG1 | 11,558 | 65 | 216 | 11,277 | 2,121 |
| MP | 10,652 | 65 | 240 | 10,347 | 1,354 |
| LJ | 11,727 | 76 | 249 | 11,402 | 1,255 |
| HJ | 14,203 | 86 | 290 | 13,827 | 2,524 |
| CO | 17,398 | 110 | 303 | 16,985 | 4,889 |
| BTN | 20,606 | 145 | 326 | 20,135 | 7,488 |
| SB | 22,817 | 197 | 385 | 22,235 | 9,800 |
| BB | 22,345 | 240 | 409 | 21,696 | 10,252 |
| All seats | 144,350 | 1,051 | 2,608 | 140,691 | 39,683 |

Decisions a hand brings, by trust (the sum over spots of how often each comes up):

| | Decisions per 1,000 hands | Share |
| --- | ---: | ---: |
| trusted | 9,463 | 99.6% |
| rough | 39.4 | 0.415% |
| not solved | 1.45 | 0.015% |
| All | 9,504 | 100% |

### 9 seats: 3 and 4. By kind of situation (My Hands' kinds)

| Kind | In the tree | Trusted | Rough | Not solved | Decisions per 1,000 hands | of them at trusted spots |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 8 | 8 | 0 | 0 | 3,911 | 100.0% |
| against an open | 1,004 | 151 | 130 | 723 | 4,151 | 99.9% |
| your open was 3-bet | 3,143 | 172 | 237 | 2,734 | 348 | 98.6% |
| against an open and a 3-bet | 20,693 | 364 | 814 | 19,515 | 907 | 98.4% |
| facing a 4-bet or more | 119,502 | 356 | 1,427 | 117,719 | 187 | 90.5% |

Trusted spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | - | 38 (62.7) | - | 28 (7.96) | 67 (1,071) |
| UTG1 | 1 (830) | - | 1 (170) | - | 34 (57.9) | - | 29 (10.8) | 65 (1,069) |
| MP | 1 (672) | - | 3 (317) | - | 29 (54.2) | 3 (11.0) | 29 (13.9) | 65 (1,068) |
| LJ | 1 (522) | - | 6 (446) | - | 26 (49.0) | 14 (33.2) | 29 (16.8) | 76 (1,067) |
| HJ | 1 (385) | - | 10 (550) | - | 22 (42.8) | 23 (65.5) | 30 (19.6) | 86 (1,063) |
| CO | 1 (265) | - | 15 (627) | - | 14 (36.9) | 45 (109) | 35 (22.9) | 110 (1,060) |
| BTN | 1 (160) | - | 21 (677) | - | 7 (28.5) | 71 (163) | 45 (26.7) | 145 (1,055) |
| SB | 1 (77.2) | - | 35 (693) | - | 2 (11.1) | 99 (226) | 60 (24.1) | 197 (1,032) |
| BB | - | - | 60 (668) | - | - | 109 (284) | 71 (26.8) | 240 (979) |
| All seats | 8 (3,911) | - | 151 (4,148) | - | 172 (343) | 364 (892) | 356 (170) | 1,051 (9,463) |

Trusted and rough spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | - | 114 (64.0) | - | 142 (8.49) | 257 (1,072) |
| UTG1 | 1 (830) | - | 1 (170) | - | 96 (59.0) | 27 (0.608) | 156 (11.7) | 281 (1,071) |
| MP | 1 (672) | - | 3 (317) | - | 79 (55.3) | 59 (12.1) | 163 (15.2) | 305 (1,072) |
| LJ | 1 (522) | - | 7 (446) | - | 53 (49.7) | 95 (34.2) | 169 (18.8) | 325 (1,071) |
| HJ | 1 (385) | - | 14 (550) | - | 37 (43.1) | 137 (67.6) | 187 (22.1) | 376 (1,068) |
| CO | 1 (265) | - | 25 (627) | - | 20 (37.1) | 171 (111) | 196 (25.8) | 413 (1,066) |
| BTN | 1 (160) | - | 41 (677) | - | 8 (28.5) | 218 (166) | 203 (29.6) | 471 (1,061) |
| SB | 1 (77.2) | - | 63 (694) | - | 2 (11.1) | 260 (229) | 256 (26.3) | 582 (1,038) |
| BB | - | - | 127 (670) | - | - | 211 (285) | 311 (29.0) | 649 (984) |
| All seats | 8 (3,911) | - | 281 (4,151) | - | 409 (348) | 1,178 (906) | 1,783 (187) | 3,659 (9,503) |

How many spots differ only by who called in between, or by the size of a raise:

| Kind | Spots | Counting every raise size as one | Leaving out who called or folded in between | Both: seat, who raised, own earlier actions |
| --- | ---: | ---: | ---: | ---: |
| **trusted** | | | | |
| folded to you | 8 | 8 | 8 | 8 |
| against an open | 151 | 150 | 37 | 36 |
| your open was 3-bet | 172 | 125 | 56 | 36 |
| against an open and a 3-bet | 364 | 298 | 187 | 142 |
| facing a 4-bet or more | 356 | 356 | 342 | 342 |
| all kinds | 1,051 | 937 | 630 | 564 |
| **trusted and rough** | | | | |
| folded to you | 8 | 8 | 8 | 8 |
| against an open | 281 | 280 | 37 | 36 |
| your open was 3-bet | 409 | 263 | 66 | 36 |
| against an open and a 3-bet | 1,178 | 772 | 303 | 168 |
| facing a 4-bet or more | 1,783 | 1,783 | 650 | 650 |
| all kinds | 3,659 | 3,106 | 1,064 | 898 |
| **whole tree** | | | | |
| folded to you | 8 | 8 | 8 | 8 |
| against an open | 1,004 | 502 | 72 | 36 |
| your open was 3-bet | 3,143 | 1,793 | 72 | 36 |
| against an open and a 3-bet | 20,693 | 16,365 | 336 | 168 |
| facing a 4-bet or more | 119,502 | 119,502 | 1,296 | 1,296 |
| all kinds | 144,350 | 138,170 | 1,784 | 1,544 |

Seat and kind together (an area, as the map uses the word) with at least one trusted spot: 40; with the seat of the last raise as well: 194.
Seat and kind together (an area, as the map uses the word) with at least one trusted or rough spot: 41; with the seat of the last raise as well: 207.

### 9 seats: 5 and 6. Hands in a spot, and hand-in-spot pairs

A hand counts for a spot when the solve brings more than 1 in 1,000 of its combos there ("a trace"). The columns after it raise that floor: 1%, 5%, 25% and half of the hand's combos.

| Trust | Spots | Pairs: more than a trace | 1% or more | 5% or more | 25% or more | half or more | Hands per spot (trace) | Hours to prove them (trace) | Hours (5% or more) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 1,051 | 119,268 | 114,801 | 112,146 | 109,951 | 108,230 | 113.5 | 1,657 | 1,558 |
| rough | 2,608 | 190,687 | 170,329 | 158,761 | 148,647 | 142,163 | 73.1 | 2,648 | 2,205 |
| not solved | 140,691 | 3,114,182 | 2,440,344 | 2,083,329 | 1,568,508 | 1,132,551 | 22.1 | 43,253 | 28,935 |
| All | 144,350 | 3,424,137 | 2,725,474 | 2,354,236 | 1,827,106 | 1,382,944 | 23.7 | 47,557 | 32,698 |

Hours are at 50 seconds a pair: about five spaced right answers of 10 seconds each, the figure of the ticket on learning methods (139 hours for 10,000 pairs).

What the pairs (more than a trace) ask of a player. "The solve does": one action 5% of the time or more with that hand (a fold, or something else), or two or more. "PRACTICE accepts": how many answers it would grade as right, by its own rule (the solve takes the action with those cards 5% of the time or more, or it gives up under 0.05 bb). "Close" is the app's test for CLOSE ONES: the two best actions within 0.15 bb, or 5% of the pot.

| Trust | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 1,051 | 119,268 | 113.5 | 93,867 | 17,967 | 7,434 | 110,390 | 8,878 | 942 | 27,536 | 26,024 |
| rough | 2,608 | 190,687 | 73.1 | 157,426 | 24,940 | 8,321 | 182,992 | 7,695 | 3,134 | 28,553 | 23,616 |
| not solved | 140,691 | 3,114,182 | 22.1 | 1,001,890 | 1,083,372 | 1,028,920 | - | - | - | - | - |
| All | 144,350 | 3,424,137 | 23.7 | 1,253,183 | 1,126,279 | 1,044,675 | - | - | - | - | - |

Trusted spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 8 | 1,352 | 169.0 | 741 | 557 | 54 | 1,149 | 203 | 1 | 486 | 486 |
| against an open | 151 | 25,519 | 169.0 | 11,752 | 10,334 | 3,433 | 20,729 | 4,790 | 15 | 14,585 | 14,585 |
| your open was 3-bet | 172 | 11,660 | 67.8 | 7,231 | 2,384 | 2,045 | 9,584 | 2,076 | 362 | 5,378 | 4,979 |
| against an open and a 3-bet | 364 | 47,582 | 130.7 | 43,570 | 2,527 | 1,485 | 46,132 | 1,450 | 205 | 5,243 | 4,610 |
| facing a 4-bet or more | 356 | 33,155 | 93.1 | 30,573 | 2,165 | 417 | 32,796 | 359 | 359 | 1,844 | 1,364 |
| all kinds | 1,051 | 119,268 | 113.5 | 93,867 | 17,967 | 7,434 | 110,390 | 8,878 | 942 | 27,536 | 26,024 |

Trusted and rough spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 8 | 1,352 | 169.0 | 741 | 557 | 54 | 1,149 | 203 | 1 | 486 | 486 |
| against an open | 281 | 47,489 | 169.0 | 19,601 | 22,321 | 5,567 | 40,133 | 7,356 | 57 | 25,869 | 25,869 |
| your open was 3-bet | 409 | 25,769 | 63.0 | 18,668 | 4,254 | 2,847 | 22,890 | 2,879 | 655 | 8,254 | 7,764 |
| against an open and a 3-bet | 1,178 | 108,111 | 91.8 | 98,398 | 5,545 | 4,168 | 104,389 | 3,722 | 950 | 12,066 | 9,845 |
| facing a 4-bet or more | 1,783 | 127,234 | 71.4 | 113,885 | 10,230 | 3,119 | 124,821 | 2,413 | 2,413 | 9,414 | 5,676 |
| all kinds | 3,659 | 309,955 | 84.7 | 251,293 | 42,907 | 15,755 | 293,382 | 16,573 | 4,076 | 56,089 | 49,640 |

How obvious the pairs with one right answer are: what the cheapest wrong answer gives up (the app calls a loss under 1 bb a small mistake and one of 1 bb or more a big one; "no price" means every other action is one the range hardly takes, which the app does not price).

Trusted spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 1,149 | 283 | 679 | 91 | 96 | 0 |
| against an open | 20,729 | 4,374 | 10,329 | 5,602 | 424 | 0 |
| your open was 3-bet | 9,584 | 625 | 1,714 | 1,636 | 5,609 | 0 |
| against an open and a 3-bet | 46,132 | 367 | 1,912 | 2,627 | 40,839 | 387 |
| facing a 4-bet or more | 32,796 | 29 | 186 | 315 | 31,950 | 316 |
| all kinds | 110,390 | 5,678 | 14,820 | 10,271 | 78,918 | 703 |

Trusted and rough spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 1,149 | 283 | 679 | 91 | 96 | 0 |
| against an open | 40,133 | 6,283 | 18,627 | 13,302 | 1,921 | 0 |
| your open was 3-bet | 22,890 | 689 | 2,241 | 2,575 | 17,385 | 0 |
| against an open and a 3-bet | 104,389 | 523 | 2,885 | 4,190 | 90,116 | 6,675 |
| facing a 4-bet or more | 124,821 | 95 | 610 | 1,314 | 114,681 | 8,121 |
| all kinds | 293,382 | 7,873 | 25,042 | 21,472 | 224,199 | 14,796 |

Trusted spots, by seat:

| Seat | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 67 | 3,535 | 52.8 | 2,608 | 450 | 477 | 3,045 | 490 | 95 | 1,144 | 996 |
| UTG1 | 65 | 3,524 | 54.2 | 2,558 | 503 | 463 | 3,033 | 491 | 105 | 1,091 | 1,034 |
| MP | 65 | 3,993 | 61.4 | 2,966 | 571 | 456 | 3,511 | 482 | 85 | 1,242 | 1,156 |
| LJ | 76 | 5,364 | 70.6 | 4,104 | 721 | 539 | 4,803 | 561 | 75 | 1,534 | 1,389 |
| HJ | 86 | 7,632 | 88.7 | 6,195 | 841 | 596 | 6,997 | 635 | 82 | 1,822 | 1,688 |
| CO | 110 | 11,457 | 104.2 | 9,712 | 1,005 | 740 | 10,638 | 819 | 123 | 2,304 | 2,059 |
| BTN | 145 | 17,018 | 117.4 | 14,853 | 1,273 | 892 | 16,025 | 993 | 138 | 3,033 | 2,795 |
| SB | 197 | 27,621 | 140.2 | 22,680 | 3,442 | 1,499 | 25,634 | 1,987 | 158 | 6,705 | 6,416 |
| BB | 240 | 39,124 | 163.0 | 28,191 | 9,161 | 1,772 | 36,704 | 2,420 | 81 | 8,661 | 8,491 |

### 9 seats: How few spots carry the decisions

Spots in order of how often they come up; how many it takes to hold a share of all the decisions a hand brings, how many hand-in-spot pairs (trace) those spots have, and how many of the pairs are left without the hands the solve only folds.

| Share of all decisions | Spots | Pairs (trace) | Hours to prove them | Pairs without the only-fold hands | Hours | The rarest of the spots comes up once in |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 50% | 13 | 2,197 | 31 | 627 | 9 | 7 hands |
| 80% | 44 | 7,436 | 103 | 3,016 | 42 | 21 hands |
| 90% | 134 | 21,409 | 297 | 5,921 | 82 | 116 hands |
| 95% | 211 | 32,020 | 445 | 9,991 | 139 | 278 hands |
| 99% | 718 | 86,922 | 1,207 | 20,574 | 286 | 3,944 hands |
| 99.9% | 1,907 | 179,270 | 2,490 | 41,442 | 576 | 86,388 hands |
| 99.99% | 3,940 | 337,748 | 4,691 | 61,664 | 856 | 1,189,579 hands |
<!-- /tables -->

## The same tree without the ante

A third game was solved and counted as a check on how far the numbers above belong to one game: the built-in scenario "GGPoker NL50 6-max 100bb", which has every setting of the CoinPoker game except that no seat pays an ante (`ggpoker-nl50-6max-100bb.json`). The tree is the same; `check_against_page.mjs` agrees on 2,964 of its spots and on the right answers of 33,948 hands at 489 spots. Its tables are in `spot-count/out/ggpoker-nl50-6max-100bb/tables.md`.

| | With the 0.24 bb ante | Without an ante |
| --- | ---: | ---: |
| Spots in the tree | 103,126 | 103,126 |
| Trusted | 738 | 369 |
| Rough | 2,250 | 1,097 |
| Share of all decisions at trusted spots | 99.4% | 99.7% |
| Spots that are 90% of all decisions | 107 | 43 |
| Spots that are 99% of all decisions | 550 | 192 |
| Pairs at trusted spots (more than a trace) | 82,226 | 39,448 |
| Hours for them at 50 seconds a pair | 1,142 | 548 |
| of them: the solve only folds | 49,788 (61%) | 24,581 (62%) |
| of them: the solve mixes two or more actions | 10,165 (12%) | 6,285 (16%) |
| of them: PRACTICE accepts more than one answer | 14,296 (17%) | 9,170 (23%) |
| of them: pass the CLOSE ONES test | 37,489 (46%) | 19,305 (49%) |
| Different lines, ignoring callers and raise sizes | 248 | 193 |
| First to act, the solve folds / limps / raises | 69% / 19% / 12% | 79% / 3% / 18% |
| The solve stopped at | round 2,650, gap 0.0048 bb, 20 minutes | round 2,250, gap 0.0049 bb, 22 minutes |

342 spots are trusted in both games, 396 only with the ante and 27 only without it. Of those 396, 333 are on a line with a limp: 473 of the ante game's 738 trusted spots are, and 147 of the other game's 369. So a small change to a game's settings halves or doubles the spots that count, although the tree is the same.

## What the numbers do not say

- **One solve of each game.** A longer solve of the same game would move spots that sit near a threshold from trusted to rough or back, and change some hands' answers. That was not measured; with the tools on this branch it takes about half an hour on the card. (Two different games were compared: see the section above.)
- **The frequencies are the solve's.** "Once in N hands" is how often a spot comes up when every seat plays as the solve does. Real opponents limp, call and raise differently, so a player's real hands also land on spots this count calls rough or not solved. How many do is not known from here: it would take the player's own checked hands.
- **The sizes are the scenario's.** One open size and one re-raise size, plus all-in. A game with more sizes has more spots.
- **"Close" is the app's test, not a measure of difficulty.** It also passes hands where two actions are simply worth the same, and it passes a quarter to a half of all pairs in these three games.
- **A hand "arrives" by the solve's play.** A player who gets to a spot with a hand the solve never brings there is not counted.
- **The chance of a line leaves out card removal**, as the server's own note on `branch_probability` says.

## How to run the count again

From the repository root, on this branch. Rust and (for the first and last step only) Node are needed.

```sh
# 1. The game, as the page builds it (already in the branch as JSON)
node research/preflop-trainer/spot-count/make_config.mjs "CoinPoker NL50 6-max" \
    > research/preflop-trainer/spot-count/coinpoker-nl50-6max-100bb.json

# 2. Solve it on a server of your own, on a spare port. A server holds ONE
#    preflop game: never point this at the app somebody is using.
cargo build --release -p server --features gpu      # the README says how to get NVRTC for the card
PORT=3747 ./target/release/gto-server &
python3 research/preflop-trainer/spot-count/solve_on_server.py --server http://127.0.0.1:3747 \
    --config research/preflop-trainer/spot-count/coinpoker-nl50-6max-100bb.json \
    --name spot-count-coinpoker-nl50

# 3. Count the saved game
cargo run --release -p solver --example spot_count -- \
    --load saves/preflop/spot-count-coinpoker-nl50.gtop \
    --out research/preflop-trainer/spot-count/out/coinpoker-nl50-6max-100bb \
    --dump-views /tmp/views.jsonl --dump-grades /tmp/grades.jsonl

# 4. The page's own rules agree with the count
node research/preflop-trainer/spot-count/check_against_page.mjs /tmp/views.jsonl /tmp/grades.jsonl
```

Without a graphics card, step 2 and 3 are one command, which solves on the processor (hours):

```sh
cargo run --release -p solver --example spot_count -- \
    --config research/preflop-trainer/spot-count/coinpoker-nl50-6max-100bb.json \
    --save game.gtop --out research/preflop-trainer/spot-count/out/coinpoker-nl50-6max-100bb
```

Other switches: `--estimate` prints the size of a game's tree and stops, `--show root` (or `--show 0,2,1`, action numbers along a line) prints one spot hand by hand, `--all-spots` writes the unsolved spots to `spots.csv` too.

What is in `out/<game>/`: `tables.md` (the tables above), `spots.csv` (one line per trusted or rough spot: seat, kind, trust, how often, the hands and the line in words), `summary.json` (the game's settings and its accuracy) and `solve.json` (the server's progress while it solved).

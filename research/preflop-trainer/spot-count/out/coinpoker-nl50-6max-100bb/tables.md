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


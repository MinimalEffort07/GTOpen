### 1 and 2. Decision points by seat and by how far they can be trusted

| Seat | In the tree | Trusted | Rough | Not solved | Never visited |
| --- | ---: | ---: | ---: | ---: | ---: |
| UTG | 15,145 | 45 | 123 | 14,977 | 0 |
| HJ | 15,826 | 46 | 156 | 15,624 | 887 |
| CO | 16,675 | 53 | 177 | 16,445 | 1,264 |
| BTN | 17,779 | 56 | 185 | 17,538 | 1,712 |
| SB | 18,452 | 71 | 209 | 18,172 | 1,940 |
| BB | 19,249 | 98 | 247 | 18,904 | 1,603 |
| All seats | 103,126 | 369 | 1,097 | 101,660 | 7,406 |

Decisions a hand brings, by trust (the sum over spots of how often each comes up):

| | Decisions per 1,000 hands | Share |
| --- | ---: | ---: |
| trusted | 6,213 | 99.7% |
| rough | 15.1 | 0.243% |
| not solved | 0.590 | 0.009% |
| All | 6,229 | 100% |

### 3 and 4. By kind of situation (My Hands' kinds)

| Kind | In the tree | Trusted | Rough | Not solved | Decisions per 1,000 hands | of them at trusted spots |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 5 | 0 | 0 | 2,992 | 100.0% |
| behind limpers | 57 | 34 | 20 | 3 | 281 | 99.9% |
| against an open | 258 | 66 | 61 | 131 | 2,316 | 99.9% |
| you limped and were raised | 946 | 39 | 123 | 784 | 41.9 | 96.2% |
| your open was 3-bet | 2,532 | 53 | 107 | 2,372 | 203 | 99.1% |
| against an open and a 3-bet | 7,072 | 82 | 177 | 6,813 | 325 | 99.2% |
| facing a 4-bet or more | 92,256 | 90 | 609 | 91,557 | 71.1 | 88.6% |

Trusted spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | 10 (11.3) | 11 (49.6) | 9 (1.86) | 14 (4.90) | 45 (1,068) |
| HJ | 1 (791) | 1 (33.2) | 1 (176) | 8 (5.19) | 16 (52.5) | 5 (0.828) | 14 (8.82) | 46 (1,067) |
| CO | 1 (590) | 3 (45.2) | 4 (350) | 8 (4.55) | 14 (46.5) | 9 (16.3) | 14 (12.4) | 53 (1,065) |
| BTN | 1 (397) | 6 (55.2) | 9 (501) | 6 (2.62) | 10 (39.7) | 10 (48.4) | 14 (15.7) | 56 (1,060) |
| SB | 1 (214) | 10 (59.1) | 16 (627) | 7 (16.6) | 1 (13.0) | 21 (100) | 15 (10.8) | 71 (1,041) |
| BB | - | 14 (87.5) | 36 (660) | - | 1 (0.228) | 28 (155) | 19 (10.4) | 98 (913) |
| All seats | 5 (2,992) | 34 (280) | 66 (2,314) | 39 (40.3) | 53 (201) | 82 (322) | 90 (63.0) | 369 (6,213) |

Trusted and rough spots by seat and kind (spots, and decisions per 1,000 hands in brackets):

| Seat | folded to you | behind limpers | against an open | you limped and were raised | your open was 3-bet | against an open and a 3-bet | facing a 4-bet or more | All |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 1 (1,000) | - | - | 51 (12.0) | 28 (50.0) | 20 (1.93) | 68 (5.21) | 168 (1,069) |
| HJ | 1 (791) | 1 (33.2) | 1 (176) | 40 (5.54) | 40 (52.8) | 20 (1.08) | 99 (9.44) | 202 (1,069) |
| CO | 1 (590) | 3 (45.2) | 4 (350) | 31 (4.80) | 37 (46.7) | 35 (16.6) | 119 (13.5) | 230 (1,067) |
| BTN | 1 (397) | 7 (55.2) | 13 (501) | 21 (2.71) | 33 (40.1) | 38 (49.3) | 128 (17.5) | 241 (1,063) |
| SB | 1 (214) | 14 (59.1) | 33 (628) | 19 (16.8) | 17 (13.3) | 74 (101) | 122 (12.5) | 280 (1,044) |
| BB | - | 29 (87.8) | 76 (661) | - | 5 (0.265) | 72 (155) | 163 (12.7) | 345 (917) |
| All seats | 5 (2,992) | 54 (281) | 127 (2,316) | 162 (41.9) | 160 (203) | 259 (325) | 699 (70.8) | 1,466 (6,228) |

How many spots differ only by who called in between, or by the size of a raise:

| Kind | Spots | Counting every raise size as one | Leaving out who called or folded in between | Both: seat, who raised, own earlier actions |
| --- | ---: | ---: | ---: | ---: |
| **trusted** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 34 | 34 | 5 | 5 |
| against an open | 66 | 62 | 16 | 15 |
| you limped and were raised | 39 | 33 | 21 | 15 |
| your open was 3-bet | 53 | 53 | 16 | 16 |
| against an open and a 3-bet | 82 | 82 | 52 | 52 |
| facing a 4-bet or more | 90 | 90 | 89 | 89 |
| all kinds | 369 | 359 | 200 | 193 |
| **trusted and rough** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 54 | 54 | 5 | 5 |
| against an open | 127 | 106 | 21 | 15 |
| you limped and were raised | 162 | 138 | 27 | 15 |
| your open was 3-bet | 160 | 160 | 28 | 28 |
| against an open and a 3-bet | 259 | 259 | 80 | 80 |
| facing a 4-bet or more | 699 | 623 | 410 | 353 |
| all kinds | 1,466 | 1,345 | 572 | 497 |
| **whole tree** | | | | |
| folded to you | 5 | 5 | 5 | 5 |
| behind limpers | 57 | 57 | 5 | 5 |
| against an open | 258 | 129 | 30 | 15 |
| you limped and were raised | 946 | 473 | 30 | 15 |
| your open was 3-bet | 2,532 | 1,266 | 60 | 30 |
| against an open and a 3-bet | 7,072 | 3,536 | 240 | 120 |
| facing a 4-bet or more | 92,256 | 83,253 | 3,438 | 2,898 |
| all kinds | 103,126 | 88,719 | 3,804 | 3,084 |

Seat and kind together (an area, as the map uses the word) with at least one trusted spot: 38; with the seat of the last raise as well: 109.
Seat and kind together (an area, as the map uses the word) with at least one trusted or rough spot: 38; with the seat of the last raise as well: 124.

### 5 and 6. Hands in a spot, and hand-in-spot pairs

A hand counts for a spot when the solve brings more than 1 in 1,000 of its combos there ("a trace"). The columns after it raise that floor: 1%, 5%, 25% and half of the hand's combos.

| Trust | Spots | Pairs: more than a trace | 1% or more | 5% or more | 25% or more | half or more | Hands per spot (trace) | Hours to prove them (trace) | Hours (5% or more) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 369 | 39,448 | 38,074 | 36,946 | 35,235 | 33,722 | 106.9 | 548 | 513 |
| rough | 1,097 | 64,387 | 57,130 | 51,484 | 43,860 | 38,864 | 58.7 | 894 | 715 |
| not solved | 101,660 | 1,959,916 | 1,449,352 | 1,090,078 | 631,695 | 370,397 | 19.3 | 27,221 | 15,140 |
| All | 103,126 | 2,063,751 | 1,544,556 | 1,178,508 | 710,790 | 442,983 | 20.0 | 28,663 | 16,368 |

Hours are at 50 seconds a pair: about five spaced right answers of 10 seconds each, the figure of the ticket on learning methods (139 hours for 10,000 pairs).

What the pairs (more than a trace) ask of a player. "The solve does": one action 5% of the time or more with that hand (a fold, or something else), or two or more. "PRACTICE accepts": how many answers it would grade as right, by its own rule (the solve takes the action with those cards 5% of the time or more, or it gives up under 0.05 bb). "Close" is the app's test for CLOSE ONES: the two best actions within 0.15 bb, or 5% of the pot.

| Trust | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| trusted | 369 | 39,448 | 106.9 | 24,581 | 8,582 | 6,285 | 30,278 | 9,170 | 172 | 19,305 | 17,974 |
| rough | 1,097 | 64,387 | 58.7 | 43,464 | 8,986 | 11,937 | 52,095 | 12,292 | 1,368 | 24,061 | 19,680 |
| not solved | 101,660 | 1,959,916 | 19.3 | 1,130,995 | 362,743 | 466,178 | - | - | - | - | - |
| All | 103,126 | 2,063,751 | 20.0 | 1,199,040 | 380,311 | 484,400 | - | - | - | - | - |

Trusted spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 845 | 169.0 | 432 | 216 | 197 | 348 | 497 | 0 | 723 | 723 |
| behind limpers | 34 | 5,746 | 169.0 | 1,544 | 3,378 | 824 | 4,219 | 1,527 | 43 | 2,781 | 2,781 |
| against an open | 66 | 11,154 | 169.0 | 6,876 | 2,395 | 1,883 | 8,100 | 3,054 | 7 | 6,091 | 6,091 |
| you limped and were raised | 39 | 2,473 | 63.4 | 1,153 | 1,005 | 315 | 1,796 | 677 | 28 | 1,231 | 748 |
| your open was 3-bet | 53 | 3,621 | 68.3 | 1,408 | 875 | 1,338 | 2,124 | 1,497 | 0 | 2,934 | 2,723 |
| against an open and a 3-bet | 82 | 9,210 | 112.3 | 7,862 | 344 | 1,004 | 7,997 | 1,213 | 2 | 3,725 | 3,401 |
| facing a 4-bet or more | 90 | 6,399 | 71.1 | 5,306 | 369 | 724 | 5,694 | 705 | 92 | 1,820 | 1,507 |
| all kinds | 369 | 39,448 | 106.9 | 24,581 | 8,582 | 6,285 | 30,278 | 9,170 | 172 | 19,305 | 17,974 |

Trusted and rough spots, by kind:

| Kind | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 5 | 845 | 169.0 | 432 | 216 | 197 | 348 | 497 | 0 | 723 | 723 |
| behind limpers | 54 | 9,126 | 169.0 | 1,703 | 5,870 | 1,553 | 6,686 | 2,440 | 110 | 4,301 | 4,301 |
| against an open | 127 | 21,463 | 169.0 | 12,716 | 4,194 | 4,553 | 15,409 | 6,054 | 33 | 11,753 | 11,753 |
| you limped and were raised | 162 | 8,054 | 49.7 | 4,080 | 2,834 | 1,140 | 6,329 | 1,725 | 86 | 3,240 | 2,041 |
| your open was 3-bet | 160 | 9,733 | 60.8 | 3,977 | 1,539 | 4,217 | 5,469 | 4,264 | 40 | 7,451 | 6,510 |
| against an open and a 3-bet | 259 | 20,289 | 78.3 | 16,796 | 1,067 | 2,426 | 17,671 | 2,618 | 34 | 7,353 | 6,241 |
| facing a 4-bet or more | 699 | 34,325 | 49.1 | 28,341 | 1,848 | 4,136 | 30,461 | 3,864 | 1,237 | 8,545 | 6,085 |
| all kinds | 1,466 | 103,835 | 70.8 | 68,045 | 17,568 | 18,222 | 82,373 | 21,462 | 1,540 | 43,366 | 37,654 |

How obvious the pairs with one right answer are: what the cheapest wrong answer gives up (the app calls a loss under 1 bb a small mistake and one of 1 bb or more a big one; "no price" means every other action is one the range hardly takes, which the app does not price).

Trusted spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 348 | 226 | 122 | 0 | 0 | 0 |
| behind limpers | 4,219 | 1,121 | 2,288 | 688 | 122 | 0 |
| against an open | 8,100 | 1,761 | 4,122 | 1,371 | 846 | 0 |
| you limped and were raised | 1,796 | 356 | 152 | 61 | 1,227 | 0 |
| your open was 3-bet | 2,124 | 469 | 857 | 498 | 300 | 0 |
| against an open and a 3-bet | 7,997 | 641 | 1,755 | 1,721 | 3,880 | 0 |
| facing a 4-bet or more | 5,694 | 80 | 350 | 394 | 4,870 | 0 |
| all kinds | 30,278 | 4,654 | 9,646 | 4,733 | 11,245 | 0 |

Trusted and rough spots:

| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| folded to you | 348 | 226 | 122 | 0 | 0 | 0 |
| behind limpers | 6,686 | 1,531 | 3,727 | 1,186 | 242 | 0 |
| against an open | 15,409 | 2,714 | 6,564 | 2,270 | 3,861 | 0 |
| you limped and were raised | 6,329 | 766 | 801 | 281 | 4,171 | 310 |
| your open was 3-bet | 5,469 | 822 | 1,919 | 1,431 | 1,297 | 0 |
| against an open and a 3-bet | 17,671 | 962 | 2,895 | 3,099 | 10,461 | 254 |
| facing a 4-bet or more | 30,461 | 224 | 1,068 | 1,565 | 25,448 | 2,156 |
| all kinds | 82,373 | 7,245 | 17,096 | 9,832 | 45,480 | 2,720 |

Trusted spots, by seat:

| Seat | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| UTG | 45 | 2,367 | 52.6 | 1,453 | 457 | 457 | 1,678 | 689 | 22 | 1,485 | 1,260 |
| HJ | 46 | 2,792 | 60.7 | 1,595 | 501 | 696 | 1,893 | 899 | 13 | 1,714 | 1,432 |
| CO | 53 | 3,880 | 73.2 | 2,298 | 688 | 894 | 2,719 | 1,161 | 18 | 2,229 | 1,896 |
| BTN | 56 | 5,588 | 99.8 | 3,708 | 885 | 995 | 4,287 | 1,301 | 25 | 2,731 | 2,472 |
| SB | 71 | 9,224 | 129.9 | 6,280 | 1,638 | 1,306 | 7,218 | 2,006 | 42 | 4,020 | 3,891 |
| BB | 98 | 15,597 | 159.2 | 9,247 | 4,413 | 1,937 | 12,483 | 3,114 | 52 | 7,126 | 7,023 |

### How few spots carry the decisions

Spots in order of how often they come up; how many it takes to hold a share of all the decisions a hand brings, how many hand-in-spot pairs (trace) those spots have, and how many of the pairs are left without the hands the solve only folds.

| Share of all decisions | Spots | Pairs (trace) | Hours to prove them | Pairs without the only-fold hands | Hours | The rarest of the spots comes up once in |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 50% | 6 | 1,014 | 14 | 452 | 6 | 5 hands |
| 80% | 19 | 3,211 | 45 | 1,257 | 17 | 9 hands |
| 90% | 43 | 6,783 | 94 | 2,495 | 35 | 69 hands |
| 95% | 70 | 10,576 | 147 | 4,078 | 57 | 134 hands |
| 99% | 192 | 23,663 | 329 | 9,404 | 131 | 2,274 hands |
| 99.9% | 552 | 51,610 | 717 | 19,721 | 274 | 37,768 hands |
| 99.99% | 1,401 | 101,546 | 1,410 | 34,987 | 486 | 715,512 hands |


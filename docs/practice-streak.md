# Practice streaks

## Why this design

- [Duolingo’s experiment](https://blog.duolingo.com/improving-the-streak/) reported a 3.3% increase in day-14 retention after separating streaks from daily goals. Fewer people met their bigger goals. RecallCode keeps planned minutes and independent solves visible alongside consistency.
- [Seven studies on logged streaks](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions) found lower subsequent engagement when a break was highlighted. Opportunities for repair narrowed the gap. RecallCode protects an occasional absence and preserves the personal best after longer gaps.
- [Research on retrieval and spacing](https://www.nature.com/articles/s44159-022-00089-1) supports revisiting learned material. The first suggested activity is a due flashcard. If none are due, a rotating five-minute coding round provides a quick alternative.

The three-day defaults and milestone intervals are product choices to test. These studies do not establish an expected retention increase for RecallCode.

## Rules

The first saved rating on a card or timed interview, completed design exercise, or behavioral rehearsal confirmed with Done earns a day. A missed solution counts. Signing in, answering a homepage demo, saving a draft and discarding a round do not. Rounds use the date the timer finished. Other activities use their local completion date.

Three days of practice earn one automatic rest day. A single missed day uses that protection. It adds zero to both the streak count and weekly total. After use, three more practice days recharge it. A longer absence resets the current streak. The best remains visible. The weekly goal defaults to three days and can be changed from one to seven. The week starts on Monday.

The private practice record holds the optional fields `practiceDays` (unique sorted local dates) and `weeklyGoal`. Existing backup and account snapshots carry both fields. Legacy ratings and interviews supply dates until the first new activity saves the date list. Historical designs and stories have no dates and cannot be backfilled. No new notification subscription, analytics service or public leaderboard entry is created.

## Pilot

Recruit volunteers who are preparing for interviews. Track the fraction of first-time practicers who complete another session on days 7 and 14. Ask those who miss a day whether they came back. Compare planned minutes completed and later independent solves as well. A longer streak with less actual preparation would be a reason to revise the design.

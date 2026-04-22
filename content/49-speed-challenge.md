---
id: 49
rank: A
week: 10
day: JUN 19
title: Speed Challenge — Beens Tickets
desc: Full day. Max tickets. AI fully engaged. Quality holds.
reward: 1920
---

## LESSON

### The Rules

- 8 hours. As many tickets as possible. All must pass review.
- Pick from the architecture review's Medium and Low findings — real work, not busywork.
- AI usage unlimited. But every commit is YOURS to understand.
- Track time per ticket.

### The Goal

Prove you can sustain velocity without dropping quality. Speed without quality is rework tomorrow.

### Tactical Tips

**Batch similar tickets.** If two tickets touch auth, do them back-to-back — you stay in context.

**Set a time budget.** 90 minutes per ticket max. If you're still stuck, move on and come back.

**Use AI for the first 30% — reading.** Paste the file, ask "what does this do, what's the bug in this context?". Faster than reading cold.

**Use YOUR brain for the last 30% — polish.** AI's commit message is usually meh. Your description, your tests, your verification.

**Commit often.** If you break something, `git reset HEAD~1` is cheap. If you had 2 hours of uncommitted work, it isn't.

### Picking Tickets

A good list to pull from — ranked by ship-ability:

1. Add missing tests for untested endpoints
2. Add input validation where Elysia schemas are missing
3. Improve error messages (frontend + backend)
4. Replace `console.log` with structured logger in existing files
5. Remove unused dependencies
6. Add JSDoc / TSDoc to public utility functions
7. Fix N+1 query patterns (use populate or projection)
8. Add missing indexes flagged in slow query logs

### End-of-Day Retrospective

- Time per ticket?
- Which tickets slowed you down and why?
- Which patterns did you reuse across tickets?
- What would you skip next time?

> **VELOCITY IS A HABIT.** Measure it, improve it, but never sacrifice correctness to it.

## TRIAL

```question
Q: You're stuck on a ticket at the 2-hour mark. Best move?
A) Keep pushing
B) Commit what you have, note the blocker, move to another ticket. Come back with fresh eyes.
C) Ask for a new ticket
D) Quit
Answer: B
Why: Stuck time compounds. A break + different context often reveals the fix. Finishing 4 other tickets > bleeding out on one.
```

```question
Q: AI generated a fix in 5 seconds. Do you ship it?
A) Yes
B) Read it, understand it, verify it solves the ticket without breaking neighbors, add tests, then ship
C) Never ship AI code
D) Rewrite it
Answer: B
Why: Speed with understanding. The AI's 5-second fix might be wrong, over-engineered, or miss the real bug. Read before commit.
```

```question
Q: Which ticket type is BEST for velocity days?
A) Architectural refactors
B) Small, well-scoped, independent fixes — each fits in a morning. Saved-up big fixes belong on their own days.
C) Large features
D) Skip tests
Answer: B
Why: Velocity days thrive on small wins with clear boundaries. Big refactors need sustained focus days, not a rotation.
```

```question
Q: You finished 3 tickets but realize one might have a subtle bug. What do you do?
A) Ship and hope
B) Hold that PR, test more carefully, fix if needed. Never ship suspicions.
C) Revert everything
D) Ask someone else
Answer: B
Why: Velocity is meaningless if it produces broken PRs. Gut feelings are signals — investigate them.
```

```question
Q: After the day, your retro reveals tickets touching auth took 3x longer than data-model tickets. What's the takeaway?
A) Avoid auth
B) Schedule auth work for deep-focus time, not velocity rotation. Different work, different modes.
C) Ignore
D) Auth tickets are always slow
Answer: B
Why: Match work to energy/context. Complex-reasoning work ≠ volume work. Knowing the difference is senior-level time management.
```

## MISSION

### FIELD MISSION — Go

- [ ] Pick a starting list of 5-8 Medium/Low tickets
- [ ] Before starting each: set a 90-min timer, scope the ticket in 5 min
- [ ] Use AI aggressively for reading and scaffolding
- [ ] Finish → PR → next one
- [ ] Track time per ticket in a doc
- [ ] End of day: how many shipped? Which surprised you? Retrospective doc.

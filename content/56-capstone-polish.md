---
id: 56
rank: S
week: 12
day: JUN 30
title: Capstone — Final Polish
desc: Address review feedback. Prepare the demo. Everything tight.
reward: 2600
---

## LESSON

### Review Feedback Mode

The mentor left comments. Some are nits, some are substantive. Your process:

1. Read ALL comments before responding — get the full picture
2. Group by severity: must-fix, should-fix, nit
3. Address must-fixes first
4. Reply to every comment — either "done" with a commit reference or a considered pushback
5. Push fixes as new commits (don't force-push until ready to merge)

### When to Push Back

Not every comment should be accepted. Push back if:

- The suggestion misunderstands the code
- The change adds complexity without clear benefit
- You have better context (load test results, production constraint, etc.)

But push back with reasoning, not stubbornness.

### Demo Preparation

You present tomorrow. Today: rehearse.

**The demo script:**
1. **Context** — what problem does this solve? (30 sec)
2. **Live flow** — show the feature end-to-end (3-4 min)
3. **Code tour** — walk the architecture: models, routes, components (4-5 min)
4. **Key decisions** — 2-3 choices you made and why (2-3 min)
5. **AI usage** — what AI helped with, what you caught (1 min)
6. **Before/after** — architecture review findings addressed (1-2 min)
7. **Q&A** — anticipate 5 questions

Total: 12-15 min. Practice once out loud. Time yourself.

### Slides or Demo-First?

Demo-first is usually better for technical audiences. See the thing working, then understand how.

Slides are okay for:
- Architecture diagrams (hard to show in live code)
- Before/after metrics
- Future work section

Keep slides minimal. 5-8 slides, not 30.

### Final Cleanup

- Every `console.log` removed
- Every TODO has an issue filed OR is deleted
- Tests all pass locally AND on CI
- Commit history is clean (rebase if needed, ONE final force-push is acceptable)

> **POLISH IS RESPECT.** For reviewers, for your future self, for whoever inherits the code.

## TRIAL

```question
Q: You read PR feedback. One comment seems wrong. What's the move?
A) Ignore it
B) Reply with your reasoning — cite the line, explain what you intended, ask if you're missing context
C) Always accept
D) Push back loudly
Answer: B
Why: Pushback is fine when grounded in facts. Polite, specific, open to being wrong. Reviewers respect thoughtful disagreement.
```

```question
Q: A demo-first approach works best because...
A) Slides are boring
B) Technical audiences want to see the thing work before they want to understand it — the demo creates context for the explanation
C) It's faster
D) Convention
Answer: B
Why: "Show, then tell" builds buy-in. A live, working demo proves the feature exists. Explanation then answers HOW.
```

```question
Q: Before force-pushing to clean up your commit history...
A) Warn nobody
B) Confirm no one else has pulled your branch; force-push only your own branch; never force-push shared branches
C) Do it anyway
D) Always safe
Answer: B
Why: Force-push rewrites history. If a teammate has commits on your branch locally, their work gets orphaned. Communicate before force-pushing.
```

```question
Q: A demo rehearsal reveals you take 25 minutes for a 15-minute slot. What do you cut first?
A) The code tour
B) Detailed history of debugging specific bugs — keep focus on what works and key decisions
C) The architecture
D) Q&A
Answer: B
Why: Demo time is for results and decisions, not debugging war stories. Save those for the Q&A if asked.
```

```question
Q: On mentor's "why did you choose X over Y?" — worst answer?
A) "Here are the trade-offs I considered"
B) "Claude said so"
C) "Prior experience"
D) "Looked at the existing codebase"
Answer: B
Why: "AI told me" shows you outsourced the decision. Show YOUR reasoning — even if AI helped you think — in your own words.
```

## MISSION

### FIELD MISSION — Final Polish

- [ ] Address every PR review comment — each one gets a reply (done OR pushback)
- [ ] Final self-review of the diff
- [ ] Clean commit history (rebase if needed)
- [ ] Prepare demo outline using the structure above
- [ ] Rehearse once out loud, time yourself
- [ ] Adjust until under 15 min
- [ ] Prepare 5 anticipated Q&A questions with answers

---
id: 60
rank: S
week: 12
day: JUL 4
title: Final Assessment
desc: Three hours. Complete feature. Prove what you've become.
reward: 2800
---

## LESSON

### The Challenge

Specification handed to you this morning. Three hours to build it end-to-end. AI fully available.

Examples:
- "Add review replies — users can reply to reviews, nested one level deep"
- "Build activity search with geospatial filter — sort by distance"
- "Add 'mentions' in chat — @username highlights and notifies"

Scope is tuned to be achievable in the time — tight but fair.

### Grading Criteria

| Criterion | Weight | What It Means |
|---|---|---|
| Functionality | 25% | Does it actually work |
| Code Quality | 20% | Clean, readable, matches Beens conventions |
| Testing | 15% | Adequate coverage, edge cases |
| AI Usage | 15% | Effective prompts, critical review, no blind copy-paste |
| Understanding | 15% | Can explain every decision in context of Beens |
| Speed | 10% | Shipped within time |

### Strategy

**First 15 min: read + plan.**
- Read the spec 2x
- Sketch the data model, endpoints, UI
- Ask clarifying questions NOW, not mid-build

**Build in layers:**
- Schema + validation
- Route handlers + tests
- UI wiring + states
- Polish

**Last 30 min: verify.**
- End-to-end flow works
- Tests pass
- Self-review the diff
- Prepare the walkthrough

### Explain, Don't Defend

When you present, narrate:
- Why this schema
- Why this query pattern
- Why this UI structure
- Where AI helped; where you caught AI
- What you'd do differently with more time

Confident without being defensive. Honest about gaps.

### The Wrap

After the assessment: feedback session, certificate, discussion of continued work on Beens.

This is where the internship crystallizes. You started unable to read a `.js` file. You're finishing with production contributions and a full-stack feature shipped under time pressure.

> **YOU ARE THE HUNTER NOW.** The tools don't build for you. You build with them.

## TRIAL

```question
Q: First thing to do when you receive the spec?
A) Start coding
B) Read twice, plan for 15 min, clarify any ambiguity with the mentor before building
C) Ask AI to build it
D) Refuse
Answer: B
Why: Wrong direction at minute 1 = 2 hours wasted. Read, plan, clarify. Then execute.
```

```question
Q: AI generated a solution that works. Do you commit immediately?
A) Yes
B) Read it, understand every line, match against the spec, verify with tests, then commit
C) Rewrite everything
D) Ask AI to review
Answer: B
Why: "Works" isn't enough. Ownership requires understanding. Commit what you can explain.
```

```question
Q: Time is tight. You have UI built but only 1 test. Ship or delay?
A) Delay until full coverage
B) Ship with the 1 test + clear note of what else needs coverage. Partial tests beat no tests.
C) Delete the 1 test
D) Delete the UI
Answer: B
Why: Pragmatism. Full coverage in 3 hours isn't always possible. Some coverage + honesty about gaps > pretending everything's tested.
```

```question
Q: Evaluator asks "why not use Redis for this?" — you hadn't considered it. Best answer?
A) "I didn't know about Redis"
B) "I chose MongoDB because X. I hadn't evaluated Redis specifically — the trade-off would be Y vs Z. Given more time, I'd benchmark."
C) "Bad question"
D) "I'll add Redis now"
Answer: B
Why: Honest about what you evaluated, reasoned about the alternative after the fact. Shows thinking-in-motion, not pretending you considered everything.
```

```question
Q: The FINAL feedback session should reveal...
A) A perfect score
B) Honest strengths AND gaps. Both matter. A growth path from here.
C) Only compliments
D) Only criticism
Answer: B
Why: Assessment's purpose is growth. Honest feedback (strengths + gaps) gives you a map for what to work on next. Empty praise wastes the moment.
```

## MISSION

### FIELD MISSION — Final Assessment

- [ ] Receive spec, read twice, plan for 15 min, ask questions
- [ ] Build in layers: schema → route → tests → UI → polish
- [ ] Commit often; self-review before final submit
- [ ] Present the work: every decision, every trade-off, every AI moment
- [ ] Receive feedback — capture it all
- [ ] Participate in program wrap-up discussion
- [ ] Write final reflection journal

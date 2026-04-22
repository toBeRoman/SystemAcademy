---
id: 40
rank: A
week: 8
day: JUN 6
title: Phase 2 Assessment
desc: Given a spec, ship a full feature in 3 hours. Prove you can.
reward: 1520
---

## LESSON

### Today's Challenge

> Build a "Bookmark Plans" feature end-to-end in 3 hours.
> - Users can bookmark/unbookmark a plan
> - Users can list their bookmarks
> - Must include: Elysia route, MongoDB query, Ionic React screen, basic tests

AI tools are allowed — but you must explain every decision.

### Strategy Under Time Pressure

**Minutes 0-15: Plan.** Don't code yet.
- Sketch the data model (Bookmark collection: userId + planId + createdAt)
- List endpoints: POST /bookmark/:planId, DELETE /bookmark/:planId, GET /bookmark (mine)
- Sketch the UI (bookmark icon toggle on plan cards, bookmarks list page)

**Minutes 15-105: Build.**
- Backend first — models, routes, tests
- Then frontend — screens, state, mutations
- Commit often; if you break something, `git reset`

**Minutes 105-150: Polish.**
- Test every flow manually
- Handle empty states
- Fix one bug

**Minutes 150-180: Present.**
- Walk through every decision
- Point to the trade-offs you made
- Acknowledge what you'd do differently with more time

### Common Time-Sinks to Avoid

- Perfecting CSS before everything works
- Building features not in the spec
- Over-engineering (no need for a service layer for 3 endpoints)
- Fighting TypeScript errors instead of fixing the underlying issue

### After the Assessment

Retrospective with the mentor:
- Which parts felt fast? Why?
- Which slowed you down?
- Where did AI help most? Where did it hurt?
- What skill gaps revealed themselves?

> **PHASE 2 ENDS HERE.** You've done real work on a real codebase. Next phase: more velocity, harder problems, actual ownership.

## TRIAL

```question
Q: Best first step on a 3-hour assessment?
A) Start coding immediately
B) Spend 10-15 minutes planning — data model, endpoints, UI flow — before typing any code
C) Research the latest trends
D) Write all the tests first
Answer: B
Why: Every minute of planning saves 3 minutes of rework. Know what you're building before you build it.
```

```question
Q: Given time pressure, which is the RIGHT corner to cut?
A) Skip tests entirely
B) Write 2-3 key tests (happy path + 1 edge case), skip full coverage. Ship with known gaps, not with no tests at all.
C) Skip the API
D) Skip the UI
Answer: B
Why: Pragmatism under time pressure. Full coverage is ideal; some coverage beats none. Document what you'd add with more time.
```

```question
Q: Your feature works end-to-end but the CSS looks rough. Ship?
A) No — polish first
B) Yes — functionality is the assessment. Note "UI polish" as a follow-up.
C) Hide the UI
D) Use default browser styles only
Answer: B
Why: Working code with rough edges is shippable. Perfect CSS on broken logic is not. Get the core right, note polish as a next step.
```

```question
Q: You're explaining a choice to the mentor. They disagree. Best response?
A) Defend your choice to the end
B) Explain your reasoning, listen to theirs, acknowledge any gaps in your thinking — disagreement is a learning moment, not a performance
C) Change your mind immediately
D) Get defensive
Answer: B
Why: Assessment = learning. Show how you think. Updating your view based on better info is strength, not weakness.
```

```question
Q: AI helps you fix a bug in 3 minutes vs the 45 min it would have taken you. Is that cheating?
A) Yes
B) No — the skill being measured is shipping production features. Using tools effectively IS the skill. But you must understand what the AI did.
C) Only if you credit the AI
D) Only under time pressure
Answer: B
Why: The program teaches AI-augmented development. Speed with understanding is the goal. Using AI blindly without understanding is the failure mode.
```

## MISSION

### FIELD MISSION — The Assessment

- [ ] Spend 15 min planning: data model, endpoints, UI sketch
- [ ] Build: Bookmark Mongoose model with proper indexes
- [ ] Build: POST /bookmark/:planId, DELETE /bookmark/:planId, GET /bookmark routes
- [ ] Add auth via the verifyJWT hook
- [ ] Write 2-3 tests covering the happy path and one edge case
- [ ] Build: Bookmark toggle on plan cards (optimistic update)
- [ ] Build: Bookmarks list page showing user's bookmarks
- [ ] Present: walk through every file, every decision, what you'd do differently
- [ ] Write Phase 2 reflection + Phase 3 goals

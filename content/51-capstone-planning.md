---
id: 51
rank: S
week: 11
day: JUN 23
title: Capstone — Planning & Design
desc: The biggest feature you'll ship. Start with clarity, not code.
reward: 2100
---

## LESSON

### Three Capstone Options

The mentor selects one based on strategic value:

1. **Admin Panel Authentication & Dashboard** — C11 resolved. Real auth, real data, user management, KYC verification queue.
2. **Notification Center Overhaul** — Push via Firebase, in-app notification feed, per-user delivery preferences.
3. **Advanced Plan Discovery** — Geospatial `$near` queries, distance filtering, map view.

Each is a full-stack project spanning 5 days.

### Today Is Paper Work

Before touching code:

1. **User stories.**
   - "As an admin, I can log in with Google Workspace so only team members get access."
   - "As a user, I can see plans within 5km of me sorted by distance."

2. **Data model changes.**
   - New collections? New fields? Indexes?
   - Draw the schema on paper.

3. **API endpoints.**
   - List them. Verb + path + request shape + response shape.

4. **UI wireframes.**
   - Key screens sketched. Where does each data field appear?

5. **Break into tasks.**
   - A good task = 2-4 hours. List them in order.

### Branch Setup

```
git checkout -b feat/capstone-<topic>
```

Commit ALL planning docs to the branch (a `docs/` folder). Provenance matters.

### Daily Standup Starts Now

Every morning for the rest of this week:

- What I finished yesterday
- What I'm doing today
- Anything blocking me

Keep it to 5 min. It's for YOU, not the mentor.

> **BAD PLANNING IS WHY PROJECTS BLOW UP.** Every hour on paper saves three hours of rework. You're building production-grade, not a tutorial.

## TRIAL

```question
Q: First move on a capstone: write code OR plan on paper?
A) Code
B) Plan — user stories, data model, endpoints, wireframes — BEFORE writing any code
C) Ask AI
D) Install a framework
Answer: B
Why: Code follows a plan. A plan makes coding fast and targeted. Coding first produces wandering work.
```

```question
Q: Good task granularity for a capstone?
A) One task for the whole thing
B) Each task is 2-4 hours, independently shippable if possible
C) 20 tasks of 10 minutes each
D) Doesn't matter
Answer: B
Why: Too big = stalls. Too small = overhead. 2-4 hour chunks give you clear progress and daily ship-ability.
```

```question
Q: Your wireframe shows a field the API doesn't return yet. What do you do?
A) Panic
B) Add that field to the endpoint spec in your plan, before you start coding
C) Fake it in the UI
D) Drop the field
Answer: B
Why: Planning catches these gaps. If the UI needs X, the API must provide X. Align specs before code.
```

```question
Q: Daily standup in 5 min contains...
A) Status report to manager
B) Yesterday's done / today's plan / blockers — for you to stay oriented
C) Demo
D) Code review
Answer: B
Why: The standup is a focus tool. It forces you to articulate what you're doing, which often surfaces what's NOT working.
```

```question
Q: Between three capstone options, the mentor picks one you didn't prefer. Best move?
A) Argue
B) Commit. The mentor is picking based on strategic value (what Beens needs most). Your job is to make it great.
C) Sabotage
D) Pick another
Answer: B
Why: Disagree-and-commit. Once a decision is made, you bring energy to making it succeed, not reluctance. Feedback channels stay open separately.
```

## MISSION

### FIELD MISSION — Plan the Capstone

- [ ] Receive the capstone brief from mentor — confirm understanding
- [ ] Write 3-5 user stories covering the feature
- [ ] Draw or document the data model changes (new schemas, new fields, new indexes)
- [ ] Sketch wireframes for every major screen
- [ ] List every API endpoint with request/response shape
- [ ] Break the work into 2-4 hour tasks, ordered
- [ ] Create branch `feat/capstone-<topic>`, commit docs/ to it
- [ ] Share plan with mentor for review BEFORE coding

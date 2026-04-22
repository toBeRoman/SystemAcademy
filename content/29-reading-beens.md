---
id: 29
rank: B
week: 6
day: MAY 22
title: Reading the Beens Codebase
desc: Open the real thing. Learn how production code actually looks.
reward: 1040
---

## LESSON

### Tutorial Code vs Production Code

Tutorial code is linear, small, fits on one screen, and has no edge cases. Production code is:

- Big (Beens has 50+ endpoints, 12 models, ~20k lines)
- Layered (routes call utils call models)
- Defensive (error handling, validation, logging everywhere)
- Historically shaped (some files reflect decisions from years ago)

Your first instinct will be to ask "why is this so complicated?" Answer: every line probably fixed a real production bug once.

### Top-Down Exploration

Start at the edges and work inward:

1. **Entry point** — `index.js` or `index.ts`. What starts the app?
2. **Routes** — what endpoints exist? What does each do?
3. **Middleware** — what wraps every request?
4. **Models** — what data shapes?
5. **External integrations** — what third parties?

### Use AI to Map a Codebase

Paste a file into Claude and ask:
- "What does this file do?"
- "What's the main responsibility?"
- "What patterns do you see?"
- "What surprises you about this code?"

Combine AI summaries with your own reading — don't outsource understanding.

### The Beens Tour — What to Find

- `index.js` — CORS (the wildcard problem), route mounting, startup
- `models/user.js` — the 556-line User model with everything embedded
- `hooks/verifyJWT.js` — how every authenticated route checks the token
- `routes/plan/` — how CRUD endpoints are structured
- `utils/sms.js` — the OTP generator (currently 4 digits, test-user bypass)

> **DON'T BE INTIMIDATED.** Professional developers regularly open codebases of 100k+ lines. The skill is not memorizing it — it's knowing how to navigate and ask the right questions fast.

## TRIAL

```question
Q: Best strategy for understanding an unfamiliar codebase?
A) Read every file top to bottom
B) Start at the entry point and trace one request path all the way through
C) Open random files
D) Only read tests
Answer: B
Why: Follow the happy path of one feature end-to-end. You see how the pieces connect. Depth on one path beats shallow breadth.
```

```question
Q: You open a file and you don't understand a pattern. What do you do?
A) Rewrite it
B) Ask Claude to explain it, read the explanation, then verify against the code — don't accept explanations that don't match what you read
C) Ignore it
D) Open a PR to delete it
Answer: B
Why: AI can accelerate comprehension, but always verify. Reading the code yourself is how you catch when the AI is wrong.
```

```question
Q: `models/user.js` is 556 lines with 60+ fields. That's probably...
A) Normal
B) A symptom of technical debt — worth extracting bookmarks, KYC, OAuth to separate collections
C) Good design
D) Irrelevant
Answer: B
Why: Big models that embed unrelated concerns become performance and maintenance problems. The Beens architecture review flags this as C9.
```

```question
Q: Why does `hooks/verifyJWT.js` matter for every authenticated route?
A) It doesn't
B) It runs as middleware before each protected route — verifying the token and attaching the user to context — so route handlers don't each re-implement auth
C) It logs errors
D) It renders HTML
Answer: B
Why: Centralizing auth in one hook means every route gets identical treatment. One place to fix bugs. One place to upgrade (e.g., add token revocation).
```

```question
Q: How should you react when you find "weird" code in production?
A) Rewrite it
B) Assume it's there for a reason (often fixing a past bug) — ask before changing
C) Ignore it
D) Delete and hope
Answer: B
Why: Chesterton's Fence. Before removing a fence, understand why it was built. Git blame + the PR description usually reveal the reason.
```

## MISSION

### FIELD MISSION — Map the Beens API

- [ ] Clone the Beens API repo locally
- [ ] Open `index.js` — diagram (on paper or in a doc) how a request flows: CORS → route → middleware → handler → response
- [ ] Read `models/user.js` fully. Group the fields into categories (identity, contacts, OAuth, KYC, preferences, stats)
- [ ] Read `hooks/verifyJWT.js` — explain in one paragraph how it rejects bad tokens
- [ ] Read any 2-3 files in `routes/plan/` — understand the CRUD pattern
- [ ] Write a codebase-analysis doc: folder map, "user creates a plan" data flow diagram, 5 observations (good and bad)

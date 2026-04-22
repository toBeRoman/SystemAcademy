---
id: 31
rank: A
week: 7
day: MAY 26
title: Beens Project Onboarding
desc: Your hands touch the real codebase. Environment, first ticket, real stakes.
reward: 1120
---

## LESSON

### Three Repos, One Product

- **Beens API** — Elysia.js + MongoDB. The brain. All business logic.
- **Beens Mobile** — Ionic React + Capacitor. What users see on their phones.
- **Beens Admin** — React + Ant Design. For internal ops (currently mock data, no auth).

You clone all three. You run all three locally. You connect them to a dev MongoDB.

### Local Environment Setup

```
git clone <api-repo> && cd beens-api && bun install
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, etc.
bun run dev

# ... same for mobile and admin
```

Verify:
- API responds on `localhost:3000`
- Mobile runs on `localhost:5173`
- Admin runs on `localhost:5174`
- You can log in end-to-end

### The Request Lifecycle

When a user opens the Explore feed:
1. Mobile app calls `GET /plan` with JWT in Authorization header
2. API's CORS middleware checks origin
3. `verifyJWT` hook validates the token, attaches `user` to context
4. Route handler queries MongoDB
5. Response serialized to JSON
6. Back to mobile, rendered as React components

### First Ticket: C10 (Missing Indexes)

Your first real PR. The User model has ZERO indexes on fields that are queried on every login (email, phone, OAuth IDs). Add them. Test. PR.

> **THE SHIFT:** you're not learning theory anymore. Every line you commit runs against real (dev) data. Every PR gets reviewed. This is the job.

## TRIAL

```question
Q: Why run the mobile app against a local API instead of production?
A) It's slower
B) So you can break things safely — your changes can't affect real users
C) Production is read-only
D) It's required
Answer: B
Why: Dev environments are sandboxes. Break the API locally, crash it, nuke the DB — no consequences. That safety is the point.
```

```question
Q: The request flow `CORS → JWT → handler → DB → response` — why is JWT validation a separate middleware step?
A) Performance
B) Centralization — every protected route shares one auth check, so upgrading auth (e.g., adding revocation) happens in ONE place
C) It's faster
D) Convention
Answer: B
Why: Cross-cutting concerns (auth, logging, rate limiting) belong in middleware. DRY for the critical stuff.
```

```question
Q: You clone Beens and `bun install` fails. First step?
A) Panic
B) Read the error — probably a missing peer dependency, Node version mismatch, or missing auth for a private package — then fix the specific cause
C) Delete node_modules
D) Ask for a new laptop
Answer: B
Why: Install failures have specific causes in their error messages. Slow down and read. Random rm -rf loops waste time.
```

```question
Q: The C10 finding: why is adding indexes to User a "critical" priority?
A) It's trivial work
B) Login does a full collection scan on email, which scales to O(n) — every login slows linearly with user count. At 1M users it breaks.
C) For SEO
D) It's not critical
Answer: B
Why: Missing indexes on hot-path queries are silent killers. Performance degrades gradually until suddenly logins time out. Fix now, not later.
```

```question
Q: Before touching anything in Beens, you should...
A) Immediately start coding
B) Run the existing app end-to-end, log in, poke around — understand what works before you change anything
C) Rewrite index.js
D) Open many PRs at once
Answer: B
Why: Get a feel for current behavior. When you later change something, you can spot regressions because you know what "normal" looks like.
```

## MISSION

### FIELD MISSION — Environment + First Ticket

- [ ] Clone all 3 Beens repos (API, Mobile, Admin)
- [ ] Set up .env files for each, install dependencies
- [ ] Verify all three run locally and you can log in end-to-end
- [ ] Spend 30 min exploring as a user — create a plan, apply, chat, top up wallet
- [ ] Pick up the C10 ticket (missing indexes)
- [ ] Read `models/user.js` thoroughly. Identify every query that touches email, phone, OAuth IDs. These are your index candidates.
- [ ] Document the environment setup for future interns

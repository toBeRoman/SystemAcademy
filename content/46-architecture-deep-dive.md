---
id: 46
rank: A
week: 10
day: JUN 16
title: Beens Architecture Deep Dive
desc: Zoom out. See the whole system. Propose better ones.
reward: 1800
---

## LESSON

### Monolith vs Microservices — the Short Version

**Monolith:** one codebase, one deploy, shared memory/processes. Easier to develop, easier to debug locally, simpler to operate at small-to-medium scale. Beens is here.

**Microservices:** separate services, separate deploys, communicate via network. More operational complexity; enables independent scaling and team autonomy.

Most startups start monolithic and stay that way longer than they think. Microservices after you understand your domain well — not before.

### Beens' Current Architecture

```
          ┌────────────────┐
          │  Mobile / Web  │
          └────────┬───────┘
                   │ HTTPS / WS
                   ▼
          ┌────────────────┐
          │  Elysia API    │
          │  (monolith)    │
          └────────────────┘
             │      │      │
    ┌────────┘      │      └────────┐
    ▼               ▼               ▼
 MongoDB         KeyDB         Stripe/Twilio/Firebase/Sumsub
 (data)        (cache/PubSub)    (external integrations)
```

Clean separation:
- `routes/` — controllers (HTTP entry points)
- `utils/` — service layer (business logic helpers)
- `models/` — data layer (Mongoose)
- `hooks/` — middleware (auth, logging)
- `connections/` — external client initialization

### Patterns in Use

- **Middleware chain** — CORS → JWT → handler → response
- **Repository-like** — models encapsulate DB queries
- **Event emission** — `emitEvent()` for decoupled notifications
- **Aggregation pipelines** — for complex queries (rankings, reports)

### ADR Format — Architecture Decision Record

Document decisions for future devs:

```
# ADR-001: Extract Bookmarks into Own Collection

## Context
User model embeds a growing bookmarks array. Causes large documents
and prevents proper indexing.

## Decision
Extract to a Bookmark collection with userId + planId indexes.

## Consequences
- Migration required (dual-write + backfill + switch)
- Additional query for bookmark list (but cheaper than full user load)
- Pattern for future extractions (KYC, OAuth, notifications)

## Alternatives Considered
- Keep embedded, add projection (doesn't scale past ~500 bookmarks)
- Move to cache (doesn't fix source of truth)
```

### At 1M Users, What Breaks First?

Predict:
- WebSocket scale (C8) — in-memory store can't go horizontal
- User model reads — even with extraction, indexes matter everywhere
- Media storage — Cloudinary bills scale with traffic
- Cost of SMS (Twilio) — OTP volume is linear with signups

> **ARCHITECTURE IS ABOUT TRADE-OFFS.** Every choice has a cost somewhere. Your job: make them explicit, documented, and reversible.

## TRIAL

```question
Q: Why is a monolithic architecture often the right choice for a startup?
A) It's modern
B) Simpler to develop, debug, and operate — microservices add distributed-systems complexity you don't need until scale demands it
C) Required
D) Cheaper hardware
Answer: B
Why: Microservices make sense when scale or team size demands them. Before that, the operational cost outweighs benefits. Start monolithic, split as needed.
```

```question
Q: What's the purpose of an ADR (Architecture Decision Record)?
A) Marketing
B) Document WHY a decision was made — context, alternatives, trade-offs — so future devs understand the reasoning
C) Regulatory
D) Style
Answer: B
Why: Code shows WHAT. Git blame shows WHEN. ADRs show WHY. Essential for onboarding and for deciding when to revisit decisions.
```

```question
Q: At 1M users, Beens WebSockets become a bottleneck because...
A) Too many messages
B) In-memory connection store can't be shared across API instances, blocking horizontal scaling of the WS layer
C) MongoDB overload
D) Browser limits
Answer: B
Why: The C8 finding. Vertical scale of WS has limits. Horizontal scale requires cross-instance coordination, which in-memory state breaks.
```

```question
Q: Best time to extract a microservice from a monolith?
A) Day one
B) After the domain is well understood AND you have a clear reason (scale, team independence, compliance isolation)
C) Never
D) Arbitrary
Answer: B
Why: Premature extraction = integration hell without benefit. Extract when a concrete driver (not fashion) justifies the cost.
```

```question
Q: "Repository-like pattern" in Beens means...
A) Git-related
B) Models encapsulate database queries — routes call methods like `Plan.findNearby(lat, lng)` rather than writing raw Mongoose in every controller
C) Data caching
D) Backup strategy
Answer: B
Why: The repository pattern puts data access in one place. Routes stay thin. Query logic is reusable and testable.
```

## MISSION

### FIELD MISSION — Architecture Analysis

- [ ] Draw the Beens architecture diagram in a tool (Excalidraw, draw.io, pen & paper)
- [ ] Write 3 ADRs for decisions you've made during the internship (e.g., Bookmark extraction, CORS whitelist, rate-limit tiering)
- [ ] Write a "At 1M users" document — what breaks, in what order, with rough mitigation plans
- [ ] Present findings to the mentor — 15 min walkthrough

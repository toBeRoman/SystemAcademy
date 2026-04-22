---
id: 48
rank: A
week: 10
day: JUN 18
title: Technical Decision Making
desc: Multiple solutions. Pick one. Defend it.
reward: 1880
---

## LESSON

### An Evaluation Framework

When faced with multiple solutions, score each on:

1. **Correctness** — does it solve the problem?
2. **Complexity** — how much code, how many moving parts?
3. **Maintainability** — can a new dev understand it in a week?
4. **Performance** — latency, memory, cost at scale
5. **Time to implement** — how fast can it ship?
6. **Reversibility** — if we're wrong, how painful to undo?

No single dimension wins. It's always trade-offs.

### Three Real Beens Decisions

**1. WebSocket scaling (C8).**

- Redis Pub/Sub — simple, stateless, great for ephemeral broadcasts
- LavinMQ (already in codebase) — more robust queuing, supports dead-letter
- Sticky sessions — cheapest to add, doesn't fix the server-restart problem

Recommendation: **Redis Pub/Sub**. Simple matches the problem (ephemeral broadcasts). LavinMQ's queuing is overkill for typing indicators.

**2. Token revocation (C6).**

- Redis blacklist — write on logout, check on every request; fast, stateless-ish
- Database-stored refresh tokens — each session is a row; revoke by deleting
- Short-lived access tokens + rotation — minimize the window of exposure

Recommendation: **Hybrid — short access (15min) + DB-stored refresh**. Tokens expire fast, refresh tokens are revokable, no blacklist to maintain.

**3. Admin auth (C11).**

- Share user JWT system (add "admin" flag) — simplest; risk: user-system bugs affect admins
- Separate admin auth module — more code; full isolation
- Google Workspace OAuth — uses the team's existing SSO; leverages Google's security

Recommendation: **Google Workspace OAuth** for a small internal team. Leverages MFA, central revocation, and avoids another auth system to maintain.

### Writing Up the Decision

```
# Decision: Redis Pub/Sub for WebSocket scaling

## Options evaluated
1. Redis Pub/Sub
2. LavinMQ
3. Sticky sessions

## Chosen
Redis Pub/Sub

## Reasoning
Ephemeral message fan-out is exactly what Pub/Sub does well.
LavinMQ's guarantees (persistence, dead-letter) aren't needed
for typing indicators; they add ops overhead.
Sticky sessions don't fix restart loss.

## Reversibility
Medium. Swapping Pub/Sub out later requires migrating the
message routing layer, but most code stays the same.
```

> **DECIDING WELL IS A SKILL.** Making the right call with the info you have, documenting why, and being willing to change when new info arrives.

## TRIAL

```question
Q: Most important evaluation criterion?
A) Performance
B) Correctness — then the rest. A fast wrong answer isn't an answer.
C) Aesthetics
D) Speed to ship
Answer: B
Why: Correctness is non-negotiable. Everything else is a trade-off among the correct options.
```

```question
Q: Reversibility matters because...
A) You'll always be wrong
B) Uncertain decisions are less scary when easy to undo; one-way doors deserve more scrutiny
C) Irrelevant
D) Legal reasons
Answer: B
Why: Jeff Bezos's two-way-doors framing. Reversible decisions can be fast. Irreversible ones (schema migrations, API changes) need caution.
```

```question
Q: Why might Google Workspace OAuth beat a custom admin auth system?
A) Fewer features
B) Leverages existing MFA, password rules, central revocation — and eliminates another auth system to maintain
C) Cheaper
D) Faster UI
Answer: B
Why: Every auth system is a liability. Piggybacking on an existing one (if appropriate) eliminates that liability without reducing security.
```

```question
Q: Short-lived access tokens + stored refresh tokens provide revocation because...
A) Cryptography
B) You revoke by deleting the refresh token — worst case, the existing access token works for its remaining ~15 min
C) Blacklist
D) Not true
Answer: B
Why: Statelessness is preserved for access tokens (fast), revocation happens via the refresh path (stateful). Small window of post-revocation access is acceptable.
```

```question
Q: You wrote up a decision. A senior engineer disagrees. What now?
A) Capitulate
B) Present your reasoning, listen to theirs, update based on any new info you learn — the goal is the best decision, not winning
C) Ignore
D) Escalate
Answer: B
Why: Ego kills good decisions. The document exists to capture reasoning, not to defend a fixed position. Update it when you learn more.
```

## MISSION

### FIELD MISSION — Decision + Implementation

- [ ] Pick one of the three scenarios: WebSocket scaling (C8), token revocation (C6), or admin auth (C11)
- [ ] Write an evaluation doc: options, trade-offs, recommendation, reasoning
- [ ] Review with mentor before implementing
- [ ] Implement the chosen solution (even partially) on a feature branch
- [ ] PR with the decision doc linked

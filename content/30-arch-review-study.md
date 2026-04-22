---
id: 30
rank: B
week: 6
day: MAY 23
title: Architecture Review Study
desc: Study the map of known flaws. Next week you start fixing them.
reward: 1080
---

## LESSON

### Why an Architecture Review Exists

A third party (or senior engineer) audits the codebase for vulnerabilities, scaling issues, and design debt. The output is a prioritized list of findings — Critical, High, Medium, Low — each with a description, impact, and recommended fix.

### The Beens Critical Findings (Full List)

| ID | Finding | Fix Week |
|----|---------|----------|
| C1 | CORS allows `*` with credentials | 7 |
| C2 | No rate limiting anywhere | 7 |
| C3 | OTP is 4 digits, no attempt tracking | 8 |
| C4 | Hardcoded test user `+669999999999` works in prod | 8 |
| C5 | Sumsub webhook has no signature verification | 8 |
| C6 | No JWT revocation — logout can't invalidate tokens | 10 |
| C7 | Mobile app stores JWTs in localStorage | 8 |
| C8 | WebSocket connections stored in-memory only | 8 |
| C9 | User model bloat (60+ fields, 556 lines) | 9 |
| C10 | Missing database indexes on email, phone, OAuth | 7 |
| C11 | Admin panel has NO authentication and NO real data | 11 |

### What's Working Well

Not everything is broken. Study these too:

- **Escrow system** — atomic transactions with `withTransaction()`
- **Stripe webhook verification** — properly signs and validates
- **Aggregation pipelines** in `getMatchingRankings.js` — correctly ordered, efficient
- **Event system** — `utils/emitEvent.js` for decoupled domain events

### Reading Like a Hunter

For each finding, ask:
- What's the vulnerability? (in one sentence)
- What's the real impact? (who gets hurt, how)
- What's the fix? (the actual code change)
- What's the priority? (severity × likelihood × blast radius)

> **NEXT WEEK:** you start shipping actual PRs against the Beens codebase. Every finding on this list that Laurence personally fixes = a real, measurable contribution to a real product.

## TRIAL

```question
Q: What's the point of severity ratings (Critical, High, Medium, Low)?
A) Bureaucracy
B) To prioritize — fix critical issues first, defer low ones, match effort to risk
C) For scheduling
D) To look professional
Answer: B
Why: You can't fix everything at once. Severity ranking forces honest triage. Critical = security or data integrity risk. Low = cosmetic.
```

```question
Q: Why is "hardcoded test user works in production" a CRITICAL finding?
A) It's unprofessional
B) Anyone who knows the test number can bypass OTP entirely and log in as that user — instant auth bypass
C) It slows down the database
D) It confuses new developers
Answer: B
Why: Test bypasses that ship to prod are trivial auth bypasses. Anyone who saw the phone number once can log in forever until it's removed.
```

```question
Q: What does "no JWT revocation" mean for security?
A) Tokens expire too fast
B) When a user logs out or their token leaks, there's no way to invalidate it before expiration — it keeps working
C) Tokens can't be generated
D) Nothing
Answer: B
Why: Stateless JWTs are great for scale but bad for revocation. Solutions: short expiry + rotation, or a blocklist in Redis/KeyDB.
```

```question
Q: The Sumsub webhook is unverified. What's the worst-case exploit?
A) Slow performance
B) Anyone can POST a fake "KYC approved" payload to that endpoint and approve arbitrary users
C) The webhook never fires
D) Sumsub blocks you
Answer: B
Why: Unverified webhooks accept ANY payload claiming to be from Sumsub. Attackers can forge approvals. HMAC-SHA1 verification is the fix.
```

```question
Q: A good "Working Well" section in an architecture review matters because...
A) It softens the bad news
B) It identifies patterns worth replicating elsewhere — understand what's good to preserve during refactors
C) It's required
D) To credit the original devs
Answer: B
Why: Finding good patterns is as important as finding bad ones. Good patterns are the foundation for fixes — don't accidentally break them.
```

## MISSION

### FIELD MISSION — Fix Report

- [ ] Read the full Beens Architecture Review
- [ ] Pick 3 critical findings
- [ ] For each: describe the problem in your own words, identify the exact file(s) in the Beens repo where it lives, and write the FIX code (actual diff)
- [ ] Study the "Working Well" section — pick one pattern you want to apply in your own work
- [ ] Set up linting + formatting for your practice project (eslint + prettier)
- [ ] Write your Week 6 reflection — ready for Week 7 ticket work

---
id: 34
rank: A
week: 7
day: MAY 29
title: Rate Limiting
desc: Stop abuse before it starts. Every endpoint needs limits.
reward: 1240
---

## LESSON

### Why Rate Limiting

Without limits, attackers can:

- Brute-force OTP codes (try 10,000 codes a second)
- DoS your API by flooding it
- Scrape all plan data at once
- Burn your Twilio/Firebase budget

### Two Common Algorithms

**Fixed window** — "100 requests per minute" counted in 60-second blocks. Simple. Can spike at window boundaries.

**Sliding window** — "100 requests in the last 60 seconds". More accurate. Slightly more complex.

For most APIs, fixed window is fine.

### Tiered Limits in Beens

Not every endpoint needs the same limit. Design tiers:

| Scope | Limit |
|---|---|
| `/auth/send-otp` | 3 per 5 minutes per phone number |
| `/auth/verify-otp` | 5 per session per OTP |
| Authenticated routes | 100 per minute per user |
| Public routes | 60 per minute per IP |

### Implementation

Use `@elysiajs/rate-limit`:

```
import { rateLimit } from '@elysiajs/rate-limit';

app.use(rateLimit({ max: 100, duration: 60000 }));
```

Or KeyDB-based (what Beens has available):

```
const key = `rl:${userId}:${route}`;
const count = await keydb.incr(key);
if (count === 1) await keydb.expire(key, 60);
if (count > 100) return new Response('Rate limited', { status: 429 });
```

### Status Code 429

Always respond with `HTTP 429 Too Many Requests` + `Retry-After: <seconds>` header. Clients know to back off.

> **THE OTP LIMIT IS CRITICAL.** Without it, attackers try 10,000 OTP codes in seconds. With 4-digit codes (only 10,000 possibilities), they're guaranteed to hit the right one. This plus C3 is why OTP is the #1 finding.

## TRIAL

```question
Q: What's the main purpose of rate limiting `/auth/send-otp` to 3/5min?
A) Reduce server load
B) Prevent an attacker from spamming OTP generation (costs money on Twilio AND enables enumeration attacks on phone numbers)
C) UX
D) Cosmetic
Answer: B
Why: Unlimited OTP generation wastes SMS budget and lets attackers probe which phone numbers exist. Tight limits shut both down.
```

```question
Q: Fixed window vs sliding window — what's a common issue with fixed window?
A) Too complex
B) Bursts can exceed the logical limit at window boundaries (99 requests in second 59 + 100 more in second 61 = 199 in 2 seconds)
C) It doesn't work
D) Requires Redis
Answer: B
Why: Edge-of-window spikes. Usually fine in practice. Sliding window smooths this out but costs more to compute.
```

```question
Q: What HTTP status means "you're rate limited"?
A) 403
B) 429
C) 503
D) 418
Answer: B
Why: 429 Too Many Requests. Pair with Retry-After header so clients know when to try again.
```

```question
Q: Why tier rate limits per route instead of one global limit?
A) Easier
B) Different routes have different risks and costs — auth routes are high risk, public listings are low. One global limit is too loose for auth and too tight for browsing.
C) Performance
D) Not worth it
Answer: B
Why: Auth and sensitive operations need tight limits. Browsing and idempotent reads can tolerate more. Tiered limits match risk to policy.
```

```question
Q: Your rate limiter keys on `userId`. A user complains they're being blocked sharing WiFi with roommates also using Beens. What's wrong?
A) Nothing
B) It's keyed per-user, which is correct. The real issue is probably tier sizing — increase the limit or tier by route.
C) Key on IP instead
D) Remove rate limits
Answer: B
Why: Per-user is the correct key (shared IPs are common in dorms, offices). The fix is right-sizing the limit, not changing the key.
```

## MISSION

### FIELD MISSION — C2 Rate Limiting

- [ ] Branch: `feat/c2-rate-limiting`
- [ ] Install `@elysiajs/rate-limit` OR implement with KeyDB
- [ ] Add tiered limits: OTP send, OTP verify, authenticated general, public general
- [ ] Return 429 with a Retry-After header when limits hit
- [ ] Write tests: rapid-fire request, verify 429 triggers at the expected count
- [ ] Measure impact locally — run a loop calling /auth/send-otp and confirm the 4th call fails
- [ ] PR with description of tier design rationale

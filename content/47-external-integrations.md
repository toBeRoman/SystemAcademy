---
id: 47
rank: A
week: 10
day: JUN 17
title: External Integrations
desc: Twilio, Firebase, Sumsub, Cloudinary. Your code depends on theirs.
reward: 1840
---

## LESSON

### The Real World Has Failures

Every external service occasionally:
- Times out
- Returns 500s
- Rate-limits you
- Changes their API contract
- Has outages

Your code must handle this gracefully — never crash the whole app because Twilio is slow.

### The Integrations Beens Depends On

| Service | Used For | Failure Mode |
|---|---|---|
| Twilio | Send OTP SMS | User can't log in |
| Firebase | Push notifications | User misses chat messages |
| Sumsub | KYC verification | Users can't be verified |
| Cloudinary | Image uploads/CDN | Uploads fail |
| Stripe | Payments | Can't top up wallet |
| Brevo/SendGrid | Transactional email | User can't receive email |

### Resilience Patterns

**Retry with backoff** — for transient errors:

```
async function retry(fn, maxAttempts = 3) {
  for (let i = 0; i < maxAttempts; i++) {
    try { return await fn(); }
    catch (err) {
      if (i === maxAttempts - 1) throw err;
      await sleep(1000 * 2 ** i);   // 1s, 2s, 4s
    }
  }
}
```

**Graceful fallback** — if Twilio fails, try email:

```
try {
  await twilio.sendSms(phone, otp);
} catch (err) {
  logger.error('Twilio failed, falling back to email', err);
  await sendgrid.sendEmail(user.email, `Your OTP: ${otp}`);
}
```

**Circuit breaker** — stop hammering a down service:

```
if (twilioFailures > 5 && Date.now() - lastFailure < 60000) {
  return { error: 'SMS temporarily unavailable' };
}
```

### Testing with Mocks

You don't want tests hitting real Twilio (costs money, slow, flaky). Mock it:

```
const mockTwilio = {
  sendSms: mock(() => Promise.resolve({ sid: 'test-123' }))
};
```

But ALSO have a small suite that hits the sandbox environment (real API, test credentials). Mocks can lie about behavior.

> **EXTERNAL CODE IS LIABILITY YOU DIDN'T WRITE.** Every integration needs timeouts, retries, fallbacks, and circuit breakers. Plan for failure.

## TRIAL

```question
Q: Why exponential backoff on retries?
A) Looks sophisticated
B) A thundering herd of instant retries can overwhelm the failing service — spaced retries let it recover
C) Required
D) Saves memory
Answer: B
Why: If 1,000 clients retry instantly on failure, you DoS the recovering service. Backoff spreads attempts across time.
```

```question
Q: Main advantage of a circuit breaker over blind retries?
A) Faster
B) Stops sending requests to a known-down service — avoids wasting resources and making the outage worse
C) Convention
D) UX
Answer: B
Why: Blind retries amplify outages. Circuit breakers recognize "the service is down" and short-circuit locally, returning errors fast.
```

```question
Q: Best practice for testing external API integrations?
A) All mocks
B) Mostly mocks for speed + a smaller suite against sandbox APIs to catch contract drift
C) All real APIs
D) No tests
Answer: B
Why: Mocks are fast but can diverge from reality. Sandbox suites catch breaking changes. Combination gives both speed and confidence.
```

```question
Q: Twilio fails to send OTP. Best UX?
A) Crash
B) Fall back to email (if available), OR show a clear error with a retry button, OR both. Never leave the user stuck.
C) Pretend it worked
D) Log the user out
Answer: B
Why: Users can't fix what they can't see. A clear error + an alternate path keeps them moving. Silent failure is the worst option.
```

```question
Q: Rate limit from Twilio means you're sending too many requests. Response?
A) Panic
B) Respect their 429. Log, backoff, and if persistent, reach out to Twilio to increase the account limit
C) Switch providers immediately
D) Ignore
Answer: B
Why: 429 is normal operational feedback. Fix usage patterns first. If legitimate traffic exceeds the limit, upgrade the account or distribute load.
```

## MISSION

### FIELD MISSION — Integration Improvement

- [ ] Pick one external integration in Beens (e.g., Twilio OTP, Firebase push)
- [ ] Identify a gap: missing timeout, no retry, no fallback, no logging
- [ ] Implement the improvement — retry logic with backoff, fallback path, or structured error logging
- [ ] Write tests with a mocked external client
- [ ] Add ONE integration test against the service's sandbox (optional but valuable)
- [ ] PR with before/after behavior description

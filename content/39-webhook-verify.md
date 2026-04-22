---
id: 39
rank: A
week: 8
day: JUN 5
title: Independent Feature — Webhook Verification
desc: No spec. Read docs. Design. Implement. Ship.
reward: 1440
---

## LESSON

### Today Is Different

Previous tickets came with detailed specifications. Today you get a one-line story:

> "Implement Sumsub webhook signature verification (C5)."

No code sample. No step-by-step. Read the Sumsub docs. Understand HMAC. Design the verification logic. Implement. Test. PR.

### The Problem (C5)

Sumsub sends KYC status webhooks to `/sumsub/webhook`. Currently: any POST to this endpoint with a valid-looking body gets processed. An attacker can POST `{ applicantId: X, reviewStatus: 'approved' }` and approve any user's KYC.

### HMAC-SHA1 Signature Verification

Sumsub signs each webhook with a secret:

```
X-Payload-Digest: <hmac-sha1(payload, secret)>
```

Your job: compute the same HMAC on receipt and verify it matches.

```
import crypto from 'node:crypto';

function verifySumsubWebhook(rawBody, signature, secret) {
  const expected = crypto
    .createHmac('sha1', secret)
    .update(rawBody)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(expected, 'hex'),
    Buffer.from(signature, 'hex')
  );
}
```

Note: **`timingSafeEqual`**, not `===`. Prevents timing attacks.

### Where It Goes

Probably `utils/sumsub.js`, called as the first step of the webhook handler. Reject with 401 before any processing if verification fails.

### The Self-Review

Before hitting "submit" on the PR, reread your diff:

- Is the secret in env variables (not hardcoded)?
- Are you reading the RAW body (not parsed JSON)? HMAC is computed on the exact bytes.
- Does every failure path return 401 (not 200)?
- Are tests covering: valid signature, invalid signature, missing header, wrong secret?

> **INDEPENDENCE IS THE JOB.** Senior engineers get one-line stories and produce production-quality fixes. Practice this now.

## TRIAL

```question
Q: What's the main purpose of webhook signature verification?
A) Performance
B) Ensure the request genuinely came from the external service — prevent attackers from forging webhook calls
C) Logging
D) Cosmetic
Answer: B
Why: Without verification, your webhook endpoint accepts ANY payload. With HMAC, only the service that knows the secret can produce valid signatures.
```

```question
Q: Why use `crypto.timingSafeEqual` instead of `===` when comparing signatures?
A) Cleaner
B) Prevents timing attacks — constant-time comparison so attackers can't learn the signature byte-by-byte via response timing
C) Faster
D) Required by Node
Answer: B
Why: Regular === returns early on first mismatch. Timing-safe compare takes the same time for any mismatch position — denies the side-channel.
```

```question
Q: Your verification requires the RAW request body. Why not the parsed JSON?
A) Parsing is slow
B) HMAC is computed over EXACT bytes — including whitespace, field order. Parsing and re-stringifying changes those bytes, breaking the hash
C) It doesn't matter
D) For TypeScript
Answer: B
Why: Any body transformation changes the hash. Webhook handlers must preserve the raw payload for verification. Parse only AFTER verifying.
```

```question
Q: Failed signature verification should return...
A) 200 OK
B) 401 Unauthorized — the request failed authentication
C) 500 Internal Server Error
D) 400 Bad Request
Answer: B
Why: 401 is the correct code for "failed auth". Do NOT log verbose error details — that helps attackers calibrate their forgery attempts.
```

```question
Q: Where does the HMAC secret live?
A) Hardcoded in the code
B) Environment variable (SUMSUB_WEBHOOK_SECRET), never committed
C) localStorage
D) The database
Answer: B
Why: Secrets always live in env vars. Committing them to git (even briefly) means they're compromised forever. Rotate them occasionally.
```

## MISSION

### FIELD MISSION — Sumsub Webhook (C5)

- [ ] Read Sumsub's webhook documentation
- [ ] Locate `utils/sumsub.js` and the webhook route handler
- [ ] Design the verification approach (write a 1-paragraph plan first, share with mentor)
- [ ] Implement `verifySumsubWebhook(rawBody, signature, secret)`
- [ ] Wire it into the webhook handler as the FIRST step — reject with 401 before processing if invalid
- [ ] Add tests: valid signature, tampered body, missing header, wrong secret
- [ ] Self-review your diff before PR
- [ ] Submit PR and address mentor feedback

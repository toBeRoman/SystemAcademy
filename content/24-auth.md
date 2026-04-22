---
id: 24
rank: B
week: 5
day: MAY 15
title: Authentication & Security
desc: Prove who the user is. Protect what's theirs.
reward: 840
---

## LESSON

### AuthN vs AuthZ

- **Authentication** — WHO are you? (login)
- **Authorization** — WHAT are you allowed to do? (permissions)

### Passwords — Never Plain Text

Always hash with `bcrypt`, `argon2`, or similar. The database NEVER sees the raw password. On login, hash the input and compare to the stored hash.

```
import bcrypt from 'bcrypt';
const hash = await bcrypt.hash(password, 12);
const ok = await bcrypt.compare(input, hash);
```

### JWT — The Token

A JSON Web Token is a signed, tamper-evident bundle of claims:

```
header.payload.signature
```

The payload has `{ userId, iat, exp }`. The server signs it with a secret. On future requests the client sends it back in `Authorization: Bearer <token>`. The server verifies the signature — valid token means verified user.

### Access vs Refresh

- **Access token** — short-lived (e.g., 15 min). Used for API calls.
- **Refresh token** — long-lived (e.g., 30 days). Used once to get a new access token.

Short access tokens limit the damage if one leaks.

### The Beens Auth Flow

1. User enters phone number
2. Server generates OTP, sends via Twilio
3. User enters OTP, server verifies
4. Server issues { access, refresh }
5. Mobile app stores both, sends access token on every API call
6. When access expires, app trades refresh for a new access

### Security Findings in Beens (from the architecture review)

- **C1** — CORS allows `*` with credentials (fix: whitelist)
- **C2** — No rate limiting (fix: add @elysiajs/rate-limit or KeyDB-based)
- **C3** — 4-digit OTP, no attempt tracking (fix: 6 digits + attempt counter)
- **C4** — hardcoded test user `+669999999999` works in prod (fix: gate behind NODE_ENV)
- **H1** — `getProfile.js` returns full OAuth object including tokens (fix: filter before response)

> **HUNTER'S CREED:** you are about to ship fixes for these to the real Beens codebase. This isn't academic.

## TRIAL

```question
Q: Why should passwords NEVER be stored in plain text?
A) Regulation
B) If the database leaks, every user's password is exposed — and they probably reuse passwords on other sites
C) It's slow
D) Databases don't allow it
Answer: B
Why: Password reuse is universal. A breach of plain-text passwords cascades. Hashing with bcrypt means attackers get useless scrambled strings.
```

```question
Q: What does a JWT's signature prove?
A) The token is encrypted
B) The payload has not been tampered with and was issued by someone with the secret
C) The user is authenticated
D) The token has not expired
Answer: B
Why: Signature = HMAC of header+payload using a secret. If anyone modifies the payload, the signature no longer matches.
```

```question
Q: Why use short-lived access tokens + long-lived refresh tokens instead of one long token?
A) It's fashionable
B) Limits blast radius if an access token leaks — attackers lose access in minutes
C) JWTs require it
D) It makes login faster
Answer: B
Why: Long-lived tokens are great for attackers. Short-lived access + refresh rotation means a stolen access token expires quickly.
```

```question
Q: In Beens, the endpoint `getProfile.js` returns `user.oAuth` with Google/Apple/LINE tokens. Why is that a critical finding?
A) It's wasteful
B) The user doesn't need their OAuth tokens in the response, and leaking them lets an attacker impersonate the user against those third-party services
C) JSON is slow
D) It's fine
Answer: B
Why: OAuth provider tokens grant access to external services. They should never leave the server. Always strip sensitive fields before responding.
```

```question
Q: Which of these makes `CORS: *` with `credentials: true` dangerous?
A) It's slow
B) Any site can make authenticated requests to your API on behalf of a logged-in user (CSRF)
C) Browsers block it anyway
D) It only affects Safari
Answer: B
Why: Wildcard CORS with credentials is specifically what the spec warns against. Any origin can trigger authenticated requests — the auth cookie comes along for the ride.
```

## MISSION

### FIELD MISSION — Auth in Your API

- [ ] Add `register` and `login` endpoints to your Elysia API — use bcrypt for passwords
- [ ] Issue a JWT pair (access + refresh) on login
- [ ] Write a `verifyJWT` hook — attach the user to the context when a valid token arrives
- [ ] Apply the hook to a protected route (e.g., POST /plan requires auth)
- [ ] Test with a tool that sends Authorization headers (Postman / httpie / curl)
- [ ] Read the Beens Architecture Review sections on C1-C4, H1 — write a 1-paragraph summary of each and how you'd fix it

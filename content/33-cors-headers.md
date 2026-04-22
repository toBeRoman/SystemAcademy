---
id: 33
rank: A
week: 7
day: MAY 28
title: Security Fix — CORS & Headers
desc: Shut the open door. Whitelist origins, add security headers.
reward: 1200
---

## LESSON

### The C1 Finding — CORS Wildcard

Current Beens code in `index.js` (lines 160-186) allows ANY origin with credentials:

```
app.use(cors({ origin: '*', credentials: true }));   // ❌
```

This is **exactly** what the CORS spec warns against. With `credentials: true`, any website can make authenticated API calls on behalf of a logged-in Beens user.

### The Fix

Whitelist specific origins:

```
const allowedOrigins = [
  'https://app.beens.com',
  'https://admin.beens.com',
  'capacitor://localhost',        // iOS native app
  'http://localhost',             // Android native app
  'http://localhost:5173',        // dev mobile
  'http://localhost:5174'         // dev admin
];

app.use(cors({
  origin: (origin) => allowedOrigins.includes(origin),
  credentials: true
}));
```

### M2 — Security Headers

Beens responses are missing several recommended security headers:

- **`Strict-Transport-Security`** — force HTTPS for a year
- **`X-Content-Type-Options: nosniff`** — stop MIME-sniffing attacks
- **`X-Frame-Options: DENY`** — no embedding in iframes (clickjacking)
- **`Content-Security-Policy`** — restrict where scripts/images can come from
- **`Referrer-Policy: strict-origin-when-cross-origin`** — don't leak URLs

```
app.onAfterHandle(({ response }) => {
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
});
```

### Verify in DevTools

Open Network tab → click any request → Response Headers. You should see all of the above.

> **THESE ARE ONE-LINE FIXES THAT PREVENT REAL ATTACKS.** Two small PRs — big security wins.

## TRIAL

```question
Q: Why is `CORS: '*'` with `credentials: true` explicitly forbidden by the spec?
A) It's slower
B) It would let ANY site make authenticated cross-origin requests, defeating the whole point of origin restrictions
C) Browsers don't support it
D) Not a real rule
Answer: B
Why: Credentials means auth cookies/tokens are sent. Wildcard origins means any site can trigger them. That's a full CSRF primitive. Browsers block this combination.
```

```question
Q: What does `X-Frame-Options: DENY` prevent?
A) Image hotlinking
B) Clickjacking — your site being embedded in a hidden iframe on a malicious page to trick users into clicking buttons
C) CORS
D) XSS
Answer: B
Why: Clickjacking wraps your site in an invisible iframe over a decoy. DENY tells browsers to refuse embedding.
```

```question
Q: What does `Strict-Transport-Security` do?
A) Blocks slow requests
B) Tells browsers to ONLY connect to this domain over HTTPS for the specified duration — prevents HTTP downgrade attacks
C) Disables caching
D) Requires TLS 1.3
Answer: B
Why: HSTS upgrades any future request to HTTPS automatically. Even if a user types http://, the browser forces https://. Kills downgrade attacks.
```

```question
Q: In the CORS fix, why use a callback `origin: (origin) => allowedOrigins.includes(origin)` instead of an array?
A) Faster
B) Gives flexibility — can add wildcard subdomain matching, environment-specific rules, or logging
C) Required syntax
D) It's the same
Answer: B
Why: Callback form is more flexible. Some setups use array form fine. Callback lets you handle subdomain patterns, staging vs prod logic, or rejection logging.
```

```question
Q: After deploying the CORS fix, a legitimate browser extension breaks. What's the first question?
A) Revert the fix
B) Is this extension actually authorized to call the API? If yes, add its origin to the whitelist. If no, the fix is working as intended.
C) Disable CORS
D) Whitelist everything
Answer: B
Why: Security fixes sometimes reveal integrations that depended on the vulnerability. Validate each break — some deserve whitelisting, some don't.
```

## MISSION

### FIELD MISSION — C1 + M2 Tickets

- [ ] Branch: `fix/c1-cors-whitelist`
- [ ] Replace the wildcard CORS in `index.js` with an origin whitelist
- [ ] Include dev, mobile (Capacitor), and prod origins
- [ ] Test from the Beens mobile app (local + Capacitor) — confirm requests still work
- [ ] Test from an unauthorized origin (curl with a different Origin header) — confirm it's blocked
- [ ] Separate branch: `feat/m2-security-headers`
- [ ] Add the 5 security headers listed above
- [ ] Verify in DevTools Network → Response Headers
- [ ] Submit both PRs with clear descriptions

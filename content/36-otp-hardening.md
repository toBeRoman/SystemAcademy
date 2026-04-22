---
id: 36
rank: A
week: 8
day: JUN 2
title: OTP Hardening
desc: 4 digits to 6. Add attempt tracking. Close the test-user backdoor.
reward: 1320
---

## LESSON

### The Problem (C3, C4)

Beens sends 4-digit OTPs via SMS. 10,000 possible codes. Without attempt tracking, an attacker can brute-force in seconds.

Plus: the hardcoded test user `+669999999999` with OTP `1111` works in **production**. Anyone knowing this number logs in as that user instantly.

### The Fix — 6 Digits

In `utils/sms.js`:

```
// Before
const otp = Math.floor(1000 + Math.random() * 9000);  // 4 digits

// After
const otp = Math.floor(100000 + Math.random() * 900000);  // 6 digits
```

100x more possibilities. Big difference paired with attempt tracking.

### Attempt Tracking via KeyDB

```
const attemptsKey = `otp:attempts:${phone}`;
const attempts = await keydb.incr(attemptsKey);
if (attempts === 1) await keydb.expire(attemptsKey, 600);   // 10 min window

if (attempts > 5) {
  return new Response('Too many attempts', { status: 429 });
}
```

5 attempts per 10 minutes per phone. Brute force is now impossible.

### Gate the Test User

```
const isTestBypass = phone === '+669999999999' && otp === '1111';
if (isTestBypass && process.env.NODE_ENV !== 'production') {
  // OK — only works in dev/staging
} else if (isTestBypass) {
  return new Response('Invalid OTP', { status: 400 });
}
```

Test user works in dev/staging. Dies in prod.

### Account Lockout

After 10 consecutive failed OTPs on the same phone, lock for 1 hour. Prevents persistent attacks.

### Bonus: H1 — OAuth Token Leak

`routes/user/getProfile.js` returns `user.oAuth` — the FULL object with Google/Apple/LINE refresh tokens. Fix: project them out.

```
return user.toObject({
  transform: (doc, ret) => {
    delete ret.oAuth;
    delete ret.password;
    return ret;
  }
});
```

> **THREE CRITICAL FIXES IN ONE DAY.** OTP strength, attempt tracking, test-user gating. Plus the OAuth token filter. Huge security wins.

## TRIAL

```question
Q: Going from 4-digit OTP to 6-digit OTP — how much harder is brute force?
A) 2x
B) 10x
C) 100x (10,000 → 1,000,000 possibilities)
D) 1,000x
Answer: C
Why: 4 digits = 10^4 = 10,000 codes. 6 digits = 10^6 = 1,000,000. 100x. That plus attempt limiting = game over for brute force.
```

```question
Q: Why is `NODE_ENV !== 'production'` the gate for the test user?
A) Convention
B) Dev/staging environments run with NODE_ENV=development or staging. Production runs with NODE_ENV=production. This one flag cleanly gates behavior.
C) It doesn't work
D) For SEO
Answer: B
Why: NODE_ENV is the universal environment discriminator in Node/Bun. Check it before enabling ANY test-mode shortcut.
```

```question
Q: The H1 finding (OAuth tokens in profile response) lets an attacker who steals a JWT...
A) Do nothing extra
B) Also impersonate the user against Google, Apple, LINE — expanding breach beyond Beens
C) Just log in
D) Sign up
Answer: B
Why: OAuth refresh tokens are persistent credentials for the external service. Leaking them means the attacker owns the user's Google/Apple/LINE identity too.
```

```question
Q: Why use KeyDB (or Redis) for OTP attempt tracking instead of MongoDB?
A) MongoDB is slower
B) KeyDB has built-in TTL (auto-expire) and atomic INCR — perfect fit for ephemeral counters. MongoDB would require manual cleanup.
C) Required
D) Cheaper
Answer: B
Why: Ephemeral counters with TTL are KeyDB's sweet spot. Atomic incrementing, automatic expiry, no persistence cost.
```

```question
Q: You implement attempt tracking. A user loses their phone and tries 6 codes rapidly. What should happen?
A) Let them through
B) Lock for the configured window (e.g., 10 min) — this is working correctly, not a bug
C) Crash
D) Send SMS to admin
Answer: B
Why: Lockouts are the feature, not a bug. Provide a "request new OTP" path and good UX messaging so users aren't mystified.
```

## MISSION

### FIELD MISSION — OTP Lockdown

- [ ] Branch: `fix/c3-c4-otp-hardening`
- [ ] Upgrade OTP from 4 to 6 digits in `utils/sms.js`
- [ ] Implement KeyDB-based attempt tracking (5 attempts / 10 min per phone)
- [ ] Add account lockout after 10 failed (1 hour)
- [ ] Gate the test-user bypass behind `NODE_ENV !== 'production'`
- [ ] Separate branch `fix/h1-oauth-leak` — filter OAuth + password from `getProfile` response
- [ ] Test all paths: valid OTP, wrong OTP, 5th wrong (lock), test user in dev, test user attempt in "production" (set NODE_ENV temporarily)
- [ ] Submit both PRs

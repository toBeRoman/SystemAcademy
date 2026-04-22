---
id: 45
rank: A
week: 9
day: JUN 13
title: Admin Panel Study & JWT Consolidation
desc: Two JWT libraries. Pick one. Delete the other. And analyze the admin panel.
reward: 1760
---

## LESSON

### H2 — Dual JWT Libraries

Beens has BOTH `jose` and `jsonwebtoken` in `package.json`. Different files use different libraries. Why?

- Historical accident (different devs, different eras)
- Both do the same thing
- Bundle size doubled, inconsistent behavior risk, confusing for new devs

### The Fix

Pick one: `jose`. It's modern, more features (JWK, JWE, stronger types), faster on Bun. Delete `jsonwebtoken`.

Process:
1. Grep every `require('jsonwebtoken')` or `import ... from 'jsonwebtoken'`
2. Replace call sites with `jose` equivalents
3. Run tests
4. Remove from `package.json`
5. Run `bun install` to clean up lockfile

```
// Before: jsonwebtoken
import jwt from 'jsonwebtoken';
const token = jwt.sign({ userId }, secret, { expiresIn: '15m' });
const payload = jwt.verify(token, secret);

// After: jose
import * as jose from 'jose';
const secretKey = new TextEncoder().encode(secret);
const token = await new jose.SignJWT({ userId })
  .setProtectedHeader({ alg: 'HS256' })
  .setExpirationTime('15m')
  .sign(secretKey);
const { payload } = await jose.jwtVerify(token, secretKey);
```

### C11 — The Admin Panel Problem

Beens Admin Panel is 100% mock data. No authentication. No real backend connection. It's a pretty UI with fake buttons.

To make it functional (this is potentially your capstone):
- Add real authentication (separate admin login with stronger requirements)
- Connect each screen to real API endpoints
- Permissions system (who can see what)
- Audit log (every admin action tracked)

Today's job: analyze, not rebuild. Identify every screen, what data it needs, what endpoints don't exist yet.

### Critical Evaluation of AI Refactors

AI loves to "clean up" code. Watch for:
- "Simplification" that removes needed guards
- Renaming everything (creates noisy diffs)
- Reordering imports (pointless churn)
- Replacing small custom helpers with over-abstracted libraries

When AI suggests a refactor, ask: "does this make the code easier to read AND easier to change?" If not, reject.

> **CODEBASE HYGIENE MATTERS.** Every dependency is a security risk + maintenance burden. Two libraries doing the same thing is one too many.

## TRIAL

```question
Q: Why consolidate to one JWT library?
A) Smaller bundle
B) Reduced attack surface, consistent behavior, less confusion for new devs, simpler maintenance
C) Performance
D) Style
Answer: B
Why: Duplicated dependencies are real debt. Each library is a supply-chain target. Maintaining two for the same job is doubly expensive.
```

```question
Q: `jose` vs `jsonwebtoken` — main functional differences?
A) Same
B) jose has async APIs, modern algorithm support, works natively in browser/Edge/Bun. jsonwebtoken is older and CommonJS-first.
C) jsonwebtoken is deprecated
D) jose is slower
Answer: B
Why: jose targets modern runtimes (async crypto, ESM, web-standard). jsonwebtoken works everywhere but is older-style callback/sync-first.
```

```question
Q: An AI-suggested refactor claims to "simplify" a function. What's your first check?
A) Accept immediately
B) Does the refactor preserve ALL edge cases and error handling? AI often drops subtle guards.
C) Ignore
D) Always reject
Answer: B
Why: "Simpler" code that drops error handling or validation isn't simpler — it's fragile. Verify behavior preservation before accepting.
```

```question
Q: Why is the admin panel being 100% mock data a critical finding?
A) UX issue
B) An admin panel without real auth/data means either nobody uses it (wasted effort) OR it gets rushed into production insecurely. Either way, C11.
C) It's not
D) For testing
Answer: B
Why: Half-finished tools in repos invite bad choices. Either commit to making it real (auth + backend) or delete it.
```

```question
Q: When removing an unused dependency, what else do you check?
A) Nothing
B) Lock file (remove entries), transitive deps (any hidden usage), CI (does the build still pass), tests
C) README only
D) Just delete
Answer: B
Why: Dependency removal isn't just deleting from package.json. Lock file + build + tests + indirect usages all need to be validated.
```

## MISSION

### FIELD MISSION — JWT Consolidation + Admin Panel Analysis

- [ ] Branch: `refactor/h2-consolidate-jwt`
- [ ] Grep for every usage of `jsonwebtoken` in the Beens codebase
- [ ] Replace each with the equivalent `jose` call
- [ ] Remove `jsonwebtoken` from package.json, re-run `bun install`, ensure all tests pass
- [ ] Submit PR
- [ ] Separate: clone and study the Beens Admin Panel. Write a document listing:
  - Every screen/page
  - What data it shows (currently mock)
  - What API endpoints would be needed to make it real
  - Proposed auth strategy
  - Estimated effort to make it functional
- [ ] Write Week 9 reflection

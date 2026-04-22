---
id: 32
rank: A
week: 7
day: MAY 27
title: First Real Ticket — Database Indexes
desc: Ship the C10 fix. Learn sparse, unique, compound. First real PR.
reward: 1160
---

## LESSON

### The Fix

Add Mongoose indexes on User for fields queried on every request. Fields to index:

```
userSchema.index({ email: 1 }, { unique: true, sparse: true });
userSchema.index({ phone: 1 }, { sparse: true });
userSchema.index({ 'oAuth.google.googleId': 1 }, { sparse: true });
userSchema.index({ 'oAuth.apple.appleId': 1 }, { sparse: true });
userSchema.index({ 'oAuth.line.lineId': 1 }, { sparse: true });
userSchema.index({ 'kyc.status': 1 });
userSchema.index({ status: 1, createdAt: -1 });   // compound
```

### Decoding the Flags

- **`unique: true`** — prevents duplicate values. Critical for email: no two users can register with the same email.
- **`sparse: true`** — skip documents where the field is null/missing. Without sparse, a unique index would conflict on multiple nulls.
- **Compound** — `{ status: 1, createdAt: -1 }` speeds up queries that filter by status and sort by date, common in admin listings.

### Geospatial Indexes on Plan / Activity

Currently commented out with a note: "Temporarily disabled for population." Investigate why. Likely a `.populate()` conflict — re-enable and confirm.

```
planSchema.index({ location: '2dsphere' });
```

Needed for `$near` queries — "find plans within 5km of me". Without this index, `$near` fails entirely.

### Creating the PR

Commit message: `fix(indexes): add missing User model indexes for email, phone, OAuth, status+createdAt`

PR description should include:
- What findings this addresses (C10, H3)
- What each index supports (which queries become fast)
- Migration concern: indexes build on first deploy and can be slow on large collections — build in background
- How you verified: `db.users.getIndexes()` output before and after

> **ONE-SHOT SHIP:** small focused PR, clear description, tests green. The mentor merges. You just improved Beens.

## TRIAL

```question
Q: Why does `unique: true` on email need `sparse: true` as well?
A) Performance
B) Without sparse, multiple users with no email (null) would collide on the unique constraint
C) Required syntax
D) It doesn't
Answer: B
Why: Sparse skips nulls. Without it, the first null is stored, the second causes a duplicate-key error. Sparse + unique = unique among present values only.
```

```question
Q: A compound index `{ status: 1, createdAt: -1 }` supports which queries fastest?
A) { createdAt: X }
B) { status: 'active' } and { status: 'active', createdAt: { $gte: X } } — leftmost-prefix rule
C) All queries
D) Only inserts
Answer: B
Why: Compound indexes are used leftmost-first. A query on createdAt alone does NOT hit this index. Always lead with the most-filtered field.
```

```question
Q: Why might geospatial indexes have been "disabled for population"?
A) Bugs in Mongoose
B) A `.populate()` call on a field combined with a geospatial filter can trigger Mongoose bugs in certain versions — the fix may be refactoring the query rather than removing the index
C) MongoDB doesn't support them
D) Performance
Answer: B
Why: Features don't get disabled for no reason. Read the git blame + PR description to find the actual incident, then fix the root cause.
```

```question
Q: On a collection with 10M users, adding a new index...
A) Is instant
B) Takes time to build. Use `background: true` (default in recent Mongo) so it doesn't block writes.
C) Always blocks
D) Is impossible
Answer: B
Why: Large indexes take minutes to build. Modern Mongo builds in background by default, but know this before you "just add an index" in a deploy window.
```

```question
Q: Your PR description should include...
A) Just the title
B) The finding(s) addressed, what each change does, how you tested, any migration concerns
C) Just the code
D) Screenshots only
Answer: B
Why: Reviewers need context. Future devs reading git blame need context. A good PR description saves hours later.
```

## MISSION

### FIELD MISSION — C10 Ticket

- [ ] Create branch: `fix/c10-user-indexes`
- [ ] Add all indexes above to `models/user.js`
- [ ] Investigate and re-enable geospatial indexes on Plan + Activity — document the original disable reason
- [ ] Test locally: connect to dev MongoDB, run the app, verify indexes via `db.users.getIndexes()`
- [ ] Write the PR with a thorough description (findings addressed, migration notes)
- [ ] Address any mentor review comments
- [ ] Merge to main

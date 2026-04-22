---
id: 44
rank: A
week: 9
day: JUN 12
title: User Model Refactoring
desc: The big one. Extract bookmarks into their own collection. C9 solved.
reward: 1720
---

## LESSON

### The C9 Finding, Again

User model: 60+ fields, 556 lines. Bookmarks, KYC, OAuth, preferences, notifications — ALL embedded. Every query pulls the whole thing.

### The Extraction Plan

Today: extract Bookmarks into its own collection. One change, big payoff.

**Current:**
```
user.bookmarks = [ 'planId1', 'planId2', ... ];
```

**After:**
```
// Bookmark collection
{ _id, userId, planId, createdAt }
```

Advantages:
- User documents become smaller (faster to read)
- Bookmarks get their own indexes (on userId + createdAt)
- Deleting a plan can cascade to bookmarks cleanly
- No document-size limit concerns (users with 1000 bookmarks)

### Migration Strategy — No Downtime

The tricky part: existing users have bookmarks embedded. You can't just break them.

1. **Create Bookmark collection.** Model + indexes ready.
2. **Dual-write.** Every bookmark action writes to BOTH the user's embedded array AND the Bookmark collection. Reads still use the embedded array.
3. **Backfill.** Script: for each user, copy their embedded bookmarks into Bookmark documents. Idempotent.
4. **Switch reads.** Change `/bookmarks` endpoint to read from Bookmark collection.
5. **Remove the field.** After monitoring for a few days, delete the embedded array.

Never do all at once. Stage.

### Update Affected Routes

Probably: `routes/user/getProfile.js`, `routes/user/getBookmarks.js`, `routes/plan/getDetail.js` (if it checks `user.bookmarks.includes(planId)`). Search the codebase — `bookmarks` as a field name — and audit every hit.

### Indexes on the New Collection

```
bookmarkSchema.index({ userId: 1, createdAt: -1 });   // list a user's bookmarks chronologically
bookmarkSchema.index({ userId: 1, planId: 1 }, { unique: true });   // a user can't double-bookmark
```

> **THIS IS REAL REFACTORING WORK.** Production data migrations are not one-line fixes. Staged rollouts are the difference between graceful upgrades and incidents.

## TRIAL

```question
Q: Why extract bookmarks into their own collection instead of keeping them embedded?
A) Style
B) Smaller User documents (faster reads); own indexes; no doc-size limit; cleaner relationships
C) MongoDB requires it
D) For ACID
Answer: B
Why: Embedding is for data that's always read together and rarely grows. Bookmarks can grow large and are usually queried on their own. Separate collection wins.
```

```question
Q: Dual-writing during migration means...
A) Write twice as much data forever
B) Temporarily write bookmarks to BOTH the old embedded array AND the new collection, so a rollback is possible and both sources stay consistent
C) Duplicate the database
D) Double the load
Answer: B
Why: Dual-write is the safety net during migration. If the new path breaks, you can fall back to the old. Remove dual-write after confidence.
```

```question
Q: Why unique index on `{ userId: 1, planId: 1 }`?
A) Performance only
B) Enforces "a user can't double-bookmark the same plan" — integrity constraint at the database level
C) Arbitrary
D) Saves disk
Answer: B
Why: Duplicate bookmarks serve no purpose and bloat storage. Enforcing uniqueness at the DB layer prevents bugs in the app layer from creating them.
```

```question
Q: When do you remove the old embedded `user.bookmarks` field?
A) Immediately after writing the new schema
B) After dual-writing, backfilling, switching reads, and monitoring a few days with no issues
C) Never
D) Next release
Answer: B
Why: Staging migrations is a discipline. The old field is the rollback. Only delete when you're confident the new path is solid.
```

```question
Q: A backfill script should be...
A) Run once as fast as possible
B) Idempotent — running it twice doesn't duplicate or corrupt — so you can re-run if it fails halfway
C) Silent
D) Interactive
Answer: B
Why: Scripts fail. Idempotent scripts resume safely. Use upsert, check-then-write, or a "migrated" flag on the source doc.
```

## MISSION

### FIELD MISSION — Bookmark Extraction

- [ ] Create `models/bookmark.js` with proper schema and indexes
- [ ] Implement dual-write: bookmark/unbookmark endpoints update both the embedded array AND the Bookmark collection
- [ ] Write a backfill script: iterate all users, create Bookmark documents for each embedded entry. Idempotent.
- [ ] Change `GET /bookmarks` to read from Bookmark collection
- [ ] Leave the embedded `user.bookmarks` in place (for rollback) — note in PR when it should be removed
- [ ] Add tests covering: bookmark, unbookmark, list, unique constraint
- [ ] Submit PR with migration plan in the description

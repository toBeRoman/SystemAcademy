---
id: 23
rank: B
week: 5
day: MAY 14
title: Data Modeling & Indexes
desc: Embed or reference. Index or scan. These decisions define performance.
reward: 800
---

## LESSON

### Embed vs Reference

Two ways to model relationships:

**Embed** — nest one document inside another.
```
{ _id: '...', name: 'Toby', address: { city: 'Tokyo', zip: '100-0001' } }
```
- Fast reads (one query)
- Bad when embedded data is large or changes independently

**Reference** — store an id, populate separately.
```
{ _id: '...', name: 'Toby', addressId: ObjectId('...') }
```
- Flexible, normalized
- More queries (or `.populate()`) to assemble the full picture

### The Beens User Model Problem

Beens embeds EVERYTHING on User: OAuth tokens, KYC verification data, bookmarks, preferences, notifications. 60+ fields, 556 lines. Every login pulls all of it even if you only need the email.

That's the **C9 architecture-review finding**. The fix — extract bookmarks into a `Bookmark` collection, KYC into `UserKYC`, OAuth into `UserOAuth`, reference them by id.

### Indexes — Why They Matter

A query like `User.findOne({ email })` without an index on `email` scans EVERY user to find the match. With 10 million users, that's ~200ms per login.

With an index: O(log n) lookup. Instant.

```
userSchema.index({ email: 1 }, { unique: true, sparse: true });
userSchema.index({ status: 1, createdAt: -1 });   // compound index
```

- `unique` — enforce no duplicates
- `sparse` — skip documents missing the field
- Compound indexes support queries that filter AND sort on the listed fields

> **BEENS CONTEXT:** the `email` field on User has NO index. Every login does a full collection scan. This is the C10 finding — and your first real ticket next month.

## TRIAL

```question
Q: When should you embed a document instead of referencing it?
A) Always
B) When the embedded data is small, read together, and rarely updated independently
C) Only for arrays
D) Never
Answer: B
Why: Embed for one-to-few relationships where data is always read together. Reference for large, independent, or shared data.
```

```question
Q: What's wrong with having no index on User.email when you query by email on every login?
A) Nothing — Mongo is fast enough
B) Every login triggers a full collection scan — O(n) — which is catastrophic at scale
C) The field becomes read-only
D) It breaks Mongoose
Answer: B
Why: Without an index, Mongo checks every document. At 10M users, each login is a few hundred ms. Add an index → sub-millisecond lookup.
```

```question
Q: What does `sparse: true` do on an index?
A) Makes the index smaller
B) Skips documents where the field is missing (null/undefined), so a unique index doesn't conflict on duplicate nulls
C) Only indexes prefix characters
D) Disables the index
Answer: B
Why: Without sparse, a unique index errors on multiple null values. With sparse, it only includes docs that HAVE the field.
```

```question
Q: A compound index `{ status: 1, createdAt: -1 }` speeds up which queries?
A) Any query on createdAt alone
B) Queries that filter on status AND sort/filter on createdAt
C) Only queries on status
D) All queries on this collection
Answer: B
Why: Compound indexes support the leftmost prefix. So { status }, { status, createdAt }, and their combined sorts work fast. `createdAt` alone does not.
```

```question
Q: The Beens User model embeds bookmarks, KYC, OAuth, preferences — 60+ fields. What's the main problem?
A) It's hard to read
B) Every query pulls all fields even when you need 3 — wasted bandwidth, slow queries, tangled updates
C) MongoDB can't handle it
D) It violates SOLID
Answer: B
Why: Large documents bloat every read. Project with .select() helps but the real fix is extracting independent concerns into their own collections.
```

## MISSION

### FIELD MISSION — Model a Full Domain

- [ ] Design a User schema and a Connection schema
- [ ] Decide: embed vs reference for fields like bookmarks, contacts, preferences. Write a short paragraph justifying each choice
- [ ] Add indexes: email (unique+sparse), phone (sparse), status+createdAt (compound)
- [ ] Test .populate() — create a Connection that references two Users, retrieve with .populate('userA userB')
- [ ] Verify indexes: run `db.users.getIndexes()` in the Mongo shell
- [ ] Ask Claude to explain one query's execution plan (`db.users.find(...).explain('executionStats')`)

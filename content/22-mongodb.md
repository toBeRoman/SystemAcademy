---
id: 22
rank: B
week: 5
day: MAY 13
title: MongoDB & Mongoose
desc: Your server gets memory. Real data, real queries, real persistence.
reward: 760
---

## LESSON

### SQL vs Document Databases

- **SQL (Postgres, MySQL)** — tables, rows, fixed schemas, joins. Strong for tabular data.
- **Document (MongoDB)** — collections, JSON-like documents, flexible schemas. Great for varied shapes.

MongoDB stores BSON (binary JSON). Each document has an `_id` (an ObjectId). Collections don't require all documents to have the same fields.

### Mongoose — ODM

Mongoose adds structure on top of MongoDB: schemas, validation, typed models, middleware.

```
const PlanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  budget: { type: Number, min: 0 },
  type: { type: String, enum: ['Pay to Join', 'Join to Earn', 'Bid to Join'] },
  createdAt: { type: Date, default: Date.now }
});

const Plan = mongoose.model('Plan', PlanSchema);
```

### CRUD with Mongoose

- `Plan.create(data)` — insert
- `Plan.find({ type: 'Pay to Join' })` — query
- `Plan.findById(id)`
- `Plan.findByIdAndUpdate(id, { $set: { title: 'New' } }, { new: true })`
- `Plan.findByIdAndDelete(id)`

### Query Operators

- `$gt`, `$lt`, `$gte`, `$lte` — comparison
- `$in: [a, b]` — match any in list
- `$regex` — substring / regex match (⚠ slow without index)

> **BEENS CONTEXT:** Beens has 12 Mongoose models — User, Plan, Activity, Application, Chat, Message, Wallet, Transaction, Connection, Review, Notification, and more. You'll touch all of them.

## TRIAL

```question
Q: What's a MongoDB "document"?
A) A row in a table
B) A JSON-like record inside a collection
C) A file on disk
D) A schema definition
Answer: B
Why: Documents are the basic unit — rich, nested JSON structures. A collection is a bag of documents.
```

```question
Q: Why use Mongoose on top of MongoDB?
A) Required to connect
B) Adds schemas, validation, middleware, typed models — guardrails MongoDB alone doesn't enforce
C) Faster than the driver
D) Only for TypeScript
Answer: B
Why: MongoDB is schemaless by default. Mongoose gives you structure and validation while preserving flexibility.
```

```question
Q: In `Plan.find({ budget: { $gt: 500 } })`, what does $gt mean?
A) Greater than equal
B) Greater than
C) Generated token
D) Group tag
Answer: B
Why: $gt = greater than. $gte = >=. $lt = <. $lte = <=. Always strings starting with $.
```

```question
Q: What's the difference between `findByIdAndUpdate(id, data)` and adding `{ new: true }`?
A) Nothing
B) Without new: true, Mongoose returns the OLD document; with it, returns the updated one
C) new: true enables fast updates
D) new: true saves to disk
Answer: B
Why: Default returns the pre-update doc. Pass { new: true } to get the updated document back.
```

```question
Q: The Beens app wants to find all plans where `type` is either 'Pay to Join' OR 'Join to Earn'. What query?
A) { type: 'Pay to Join' OR 'Join to Earn' }
B) { type: { $in: ['Pay to Join', 'Join to Earn'] } }
C) { type: ['Pay to Join', 'Join to Earn'] }
D) { type: /Pay|Join/ }
Answer: B
Why: $in matches any value in the array. Cleaner than $or for simple field-in-set queries.
```

## MISSION

### FIELD MISSION — MongoDB-Backed API

- [ ] Install MongoDB locally (or use Atlas cloud free tier)
- [ ] Add Mongoose to your Elysia project: `bun add mongoose`
- [ ] Define a Plan schema mirroring the Beens shape
- [ ] Swap your in-memory array for real Mongoose queries
- [ ] Verify each endpoint works — create, list, update, delete
- [ ] Open MongoDB Compass or Atlas and inspect the real documents

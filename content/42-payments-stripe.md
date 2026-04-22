---
id: 42
rank: A
week: 9
day: JUN 10
title: Payments & Stripe
desc: Money moves. Escrow. Atomicity. The highest-stakes code in the app.
reward: 1600
---

## LESSON

### How Beens Handles Money

1. User tops up wallet → Stripe charges card → webhook confirms → wallet balance increments
2. User joins a paid plan → money moves from user wallet → **escrow** (held by Beens)
3. Plan completes → money moves from escrow → host wallet
4. If plan cancels → escrow returns to user

This is a classic escrow pattern. The escrow prevents "paid-but-didn't-get-it" disputes.

### Stripe Webhooks Done Right

Stripe sends a webhook when a charge succeeds or fails. Beens properly:

- Verifies the webhook signature using `stripe.webhooks.constructEvent(body, signature, secret)`
- Uses idempotency keys to prevent duplicate processing
- Updates wallet atomically inside a MongoDB transaction

This is a "What's Working Well" from the architecture review — **study it**, don't change it.

### The M4 Finding — Promise.all Atomicity

`purchasePoints.js` does something like:

```
await Promise.all([
  Wallet.updateOne({ user }, { $inc: { balance: amount } }),
  Transaction.create({ user, amount, type: 'topup' }),
  Notification.create({ user, message: 'Top up succeeded' })
]);
```

Looks atomic. Isn't. If the 2nd call fails, the wallet IS already updated. You get a ghost balance with no transaction log.

### The Fix — MongoDB Transactions

```
const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    await Wallet.updateOne({ user }, { $inc: { balance: amount } }, { session });
    await Transaction.create([{ user, amount, type: 'topup' }], { session });
    await Notification.create([{ user, message: '...' }], { session });
  });
} finally {
  await session.endSession();
}
```

All succeed, or all roll back. Requires a MongoDB replica set (which Beens runs).

> **FINANCIAL DATA IS SACRED.** The bar for correctness is 100%. Never ship a payment fix without transactions, tests, and at least two reviewers.

## TRIAL

```question
Q: What's escrow, in one sentence?
A) A bank account
B) A neutral hold where money sits until both sides fulfill their obligation, then it releases
C) A type of loan
D) A fee
Answer: B
Why: Escrow protects both buyer and seller. Money held, not sent. Releases on completion, refunds on cancellation.
```

```question
Q: Why is `Promise.all` NOT atomic for multi-step database changes?
A) It's async
B) Promises run in parallel; a failure in one does NOT undo changes already made by the others. No rollback.
C) It is atomic
D) Speed
Answer: B
Why: Promise.all is concurrency, not a transaction. Each call commits independently. Partial success = inconsistent data.
```

```question
Q: MongoDB transactions via `session.withTransaction(...)` require what infrastructure?
A) Nothing extra
B) A replica set (even if single-node) — transactions don't work on standalone mongod
C) A special license
D) Extra RAM
Answer: B
Why: Transactions are a replica-set feature. Beens runs on Atlas/replica sets, so this works. Single-node dev mongod needs --replSet to simulate.
```

```question
Q: Why verify Stripe webhook signatures?
A) Performance
B) Confirm the call actually came from Stripe. Without verification, anyone can POST fake "payment succeeded" events.
C) Convention
D) Regulatory
Answer: B
Why: Same reason as Sumsub webhook. Unverified = forgeable. Stripe provides the tooling; use it.
```

```question
Q: Why use idempotency keys on payment operations?
A) Cleaner logs
B) Network retries can cause duplicate requests. Idempotency keys let the server recognize "this is a retry of something already processed" and not double-charge.
C) Faster
D) Not needed
Answer: B
Why: Payments MUST be idempotent. A timeout doesn't mean failure; it might mean "succeeded but response got lost". Idempotency keys prevent double-spending on retries.
```

## MISSION

### FIELD MISSION — M4 Fix + Study

- [ ] Study `routes/transactions/`, `utils/stripe.js`, `utils/transaction.js`
- [ ] Read the full Stripe webhook handler — take notes on WHY it's a good pattern
- [ ] Locate the `Promise.all` atomicity issue in `purchasePoints.js` (M4 finding)
- [ ] Write an analysis: explain the bug, the user-visible symptom, and the fix
- [ ] Implement the fix using `session.withTransaction()`
- [ ] Add tests that simulate a mid-transaction failure and verify rollback
- [ ] PR with the analysis + fix + tests

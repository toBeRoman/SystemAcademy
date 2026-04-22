---
id: 27
rank: B
week: 6
day: MAY 20
title: Testing Fundamentals
desc: Catch bugs before users do. Write tests that prove the code works.
reward: 960
---

## LESSON

### The Test Pyramid

- **Unit tests** — one function, isolated. Fast, cheap, many.
- **Integration tests** — multiple units together (route + database). Slower, but realistic.
- **E2E tests** — the whole app via a simulated browser. Slowest, few, high value.

Aim for many units, some integration, a few E2E.

### Bun's Built-in Test Runner

```
import { test, expect } from 'bun:test';

test('adds two numbers', () => {
  expect(add(2, 3)).toBe(5);
});
```

Run: `bun test`. Watch mode: `bun test --watch`.

### Testing API Endpoints

```
import { app } from '../src/index';

test('GET /plan returns array', async () => {
  const res = await app.handle(new Request('http://localhost/plan'));
  const body = await res.json();
  expect(res.status).toBe(200);
  expect(Array.isArray(body)).toBe(true);
});
```

### Testing Mongoose Models

```
test('Plan rejects negative budget', async () => {
  const plan = new Plan({ title: 'X', budget: -10, type: 'Pay to Join' });
  await expect(plan.save()).rejects.toThrow();
});
```

### Edge Cases Are The Point

A test of the happy path proves little. Tests that shine:

- Missing required fields
- Invalid enum values
- Boundary values (0, negative, max int)
- Concurrent updates
- Malformed input

Ask Claude: "what edge cases might break this?" then verify each.

> **BEENS CONTEXT:** Beens currently lacks test coverage. The architecture review flags it. Your PRs should include tests — that alone puts you ahead.

## TRIAL

```question
Q: Which type of test is SLOWEST but tests the most behavior at once?
A) Unit
B) Integration
C) End-to-end (E2E)
D) Type check
Answer: C
Why: E2E spins up the whole app (browser, server, DB) and scripts a real user flow. Slow, but catches things units can't.
```

```question
Q: Why test edge cases instead of just the happy path?
A) Extra coverage looks good
B) The happy path is usually fine; bugs hide in nulls, negatives, empty strings, concurrent writes
C) Required by the linter
D) Faster to write
Answer: B
Why: Users hit edge cases daily — bad data, empty states, race conditions. Edge-case tests catch the bugs that haunt production.
```

```question
Q: What does `expect(fn()).toThrow()` verify?
A) That fn returns a value
B) That calling fn throws an error
C) That fn is async
D) That fn is fast
Answer: B
Why: toThrow asserts the tested function raises an exception. Pair with expect().rejects.toThrow() for async functions returning rejected promises.
```

```question
Q: You test an API route by calling the real database. What category of test is that?
A) Unit
B) Integration
C) Load
D) Static
Answer: B
Why: Multiple pieces tested together — route logic + DB. That's integration. Unit would mock the DB.
```

```question
Q: Why should tests be independent (one test shouldn't depend on another's state)?
A) Makes them easier to write
B) Tests should be able to run in any order, in parallel, and fail individually without cascade — dependencies break this
C) Bun requires it
D) It's faster
Answer: B
Why: Dependent tests create flakiness and confusing failures. Each test sets up and tears down its own fixtures.
```

## MISSION

### FIELD MISSION — Write Real Tests

- [ ] In your Plans API, add a `tests/` folder
- [ ] Write 10+ tests — mix of unit (validation logic), integration (hit the API routes), and model tests (Mongoose constraints)
- [ ] Include at least 3 edge cases: missing required field, invalid enum, negative number
- [ ] Run `bun test` — all passing
- [ ] Ask Claude to generate 3 additional edge cases you haven't considered — add those too
- [ ] Commit with a message like `test: add coverage for plan validation`

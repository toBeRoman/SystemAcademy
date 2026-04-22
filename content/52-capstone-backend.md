---
id: 52
rank: S
week: 11
day: JUN 24
title: Capstone — Backend
desc: Build the API. Types, validation, tests, patterns.
reward: 2200
---

## LESSON

### Build Order

1. **Schema** — Mongoose models with proper indexes
2. **Routes** — Elysia endpoints with `t.Object()` validation
3. **Middleware** — attach to verifyJWT where needed
4. **Tests** — happy path + 2-3 edge cases per route

Each route: write it, write its test, move on.

### Validation at the Edge

Trust nothing from outside. Use Elysia schemas:

```
app.post('/admin/login', ({ body }) => adminLogin(body), {
  body: t.Object({
    email: t.String({ format: 'email' }),
    password: t.String({ minLength: 8 })
  })
});
```

If the request doesn't match, Elysia returns 422 before your handler runs.

### Follow Beens Patterns

Read 2-3 existing routes. Match their:
- File structure (`routes/<domain>/<action>.js`)
- Response format (JSON, status codes)
- Error handling (same logger, same error response shape)
- Middleware stack order

Divergence creates review friction. Matching existing patterns is usually the right call — improvements go in separate refactor PRs.

### Test Patterns

```
test('POST /admin/login returns 401 on bad password', async () => {
  await User.create({ email: 'admin@x.com', password: await bcrypt.hash('real', 12), isAdmin: true });
  const res = await app.handle(
    new Request('http://localhost/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@x.com', password: 'wrong' })
    })
  );
  expect(res.status).toBe(401);
});
```

Always clean up test data (beforeEach + afterEach). Test isolation matters.

### Commit Frequency

Every logical chunk: commit. "feat(admin-auth): add admin user schema". "feat(admin-auth): add /admin/login route". One scope per commit.

> **STANDUP UPDATE:** share progress, blockers, and today's plan. Keep it tight.

## TRIAL

```question
Q: Why validate with Elysia's `t.Object()` schemas instead of manual if-checks?
A) Simpler
B) Automatic 422 on bad requests + TypeScript types derived automatically — single source of truth
C) Faster
D) Required
Answer: B
Why: Schema + type + validation in one. Elysia's type inference means your handler body is typed correctly without redundant interfaces.
```

```question
Q: Best approach for a capstone diverging from existing Beens patterns?
A) Do what you prefer
B) Match existing patterns unless they're clearly wrong — divergence creates cognitive load for reviewers and future maintainers
C) Rewrite older code
D) Use a new framework
Answer: B
Why: Consistency is a feature. Improvements to patterns belong in dedicated refactor PRs, not mixed into feature work.
```

```question
Q: Your new endpoint needs an index. Where does it go?
A) The route file
B) The Mongoose schema file (`models/<name>.js`) via schema.index()
C) A migration file
D) Production config
Answer: B
Why: Indexes are part of the data model. Define them with the schema so they're created automatically when the model loads.
```

```question
Q: Admin auth requires stronger guarantees than user auth. Which is a sensible ADDITION?
A) Nothing different
B) Require MFA, shorter session timeout, IP allowlist, audit log of every action
C) Same as user
D) No password
Answer: B
Why: Admin actions affect many users. Tighter controls — MFA especially — are a baseline. Audit logging proves who did what.
```

```question
Q: Tests in a test file accidentally share state. What's the symptom?
A) Slow tests
B) Tests pass alone but fail when run in sequence — order-dependent failures
C) Compile errors
D) Memory leaks
Answer: B
Why: Shared state = hidden dependencies between tests. beforeEach/afterEach to reset. Each test should be runnable in isolation.
```

## MISSION

### FIELD MISSION — Build the Backend

- [ ] Implement all database schemas with indexes
- [ ] Implement every API endpoint from your plan — with Elysia schema validation
- [ ] Apply verifyJWT (or admin-JWT) hook to protected routes
- [ ] Write a test per endpoint: happy path + 1-2 edge cases
- [ ] Run `bun test` — all green
- [ ] Commit in logical chunks with clear messages
- [ ] Daily standup

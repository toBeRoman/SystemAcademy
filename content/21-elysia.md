---
id: 21
rank: B
week: 5
day: MAY 12
title: Backend & Elysia.js
desc: Build a server. Handle HTTP methods. Become the API.
reward: 720
---

## LESSON

### What a Server Does

A web server listens on a port, receives HTTP requests, runs your code, and returns responses. Your job is to define the routes — URL + method combinations — and what each one does.

### HTTP Methods, Revisited

- `GET` — read. Never modify data.
- `POST` — create.
- `PUT` — replace entirely.
- `PATCH` — update fields.
- `DELETE` — remove.

### Elysia in 5 Lines

```
import { Elysia } from 'elysia';

new Elysia()
  .get('/', () => ({ hello: 'world' }))
  .post('/plan', ({ body }) => createPlan(body))
  .listen(3000);
```

- Type-safe by design (Elysia infers request/response shapes)
- Bun-native (Beens runs it on Bun)
- Plugin-based (auth, CORS, rate-limit are all plugins)

### Hooks — Middleware in Elysia

```
.beforeHandle(({ request }) => {
  if (!request.headers.get('authorization')) {
    return new Response('Unauthorized', { status: 401 });
  }
})
```

Runs BEFORE the route handler. Use for auth, logging, validation.

> **BEENS CONTEXT:** the Beens API is Elysia. `routes/` holds controllers, `hooks/` holds middleware like `verifyJWT.js`, `plugins/` adds CORS/rate-limiting. Your first PRs will live here.

## TRIAL

```question
Q: Which HTTP method is idempotent AND should not modify data?
A) POST
B) GET
C) DELETE
D) PATCH
Answer: B
Why: GET is for reading. The same GET should return the same thing and never cause side effects. That's how caches, retries, and CDNs rely on it.
```

```question
Q: What's the difference between PUT and PATCH?
A) They're identical
B) PUT replaces the whole resource; PATCH updates specific fields
C) PUT is faster
D) PATCH is older
Answer: B
Why: PUT { title: "New" } replaces the resource with just that (others get wiped). PATCH { title: "New" } only updates the title.
```

```question
Q: What does Elysia's `beforeHandle` hook do?
A) Runs after the response is sent
B) Runs before the route handler — great for auth, validation, logging
C) Formats errors
D) Generates TypeScript types
Answer: B
Why: beforeHandle intercepts requests before they hit the route. Return a Response to short-circuit (e.g., 401).
```

```question
Q: Why is Elysia well-suited for Bun?
A) It only runs on Bun
B) It's designed for Bun's performance characteristics and leverages Bun-native APIs (fast HTTP, native TS support)
C) Bun is the only runtime with HTTP
D) They share a logo
Answer: B
Why: Elysia is built to maximize Bun's speed. On Node it also works, but Bun is where it shines.
```

```question
Q: Your route returns `{ hello: 'world' }`. How does the client receive it?
A) As HTML
B) As a JSON response (Elysia auto-serializes)
C) As a string
D) As binary
Answer: B
Why: Returning a plain object tells Elysia to send JSON with the appropriate Content-Type header. No manual stringify needed.
```

## MISSION

### FIELD MISSION — First API

- [ ] Scaffold an Elysia project: `bun create elysia plans-api`
- [ ] Build routes: GET /plan (list), GET /plan/:id (one), POST /plan (create), PATCH /plan/:id (update), DELETE /plan/:id
- [ ] Use an in-memory array as "storage" for now
- [ ] Add a `beforeHandle` hook that logs the method and URL
- [ ] Test every endpoint with curl or Postman (or `http` from httpie)
- [ ] Add a README explaining each endpoint's purpose

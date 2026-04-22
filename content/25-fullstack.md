---
id: 25
rank: B
week: 5
day: MAY 16
title: Full-Stack Connection
desc: React talks to Elysia talks to Mongo. The complete loop.
reward: 880
---

## LESSON

### Wiring Frontend to Backend

- React/Ionic frontend runs on `localhost:5173` (Vite)
- Elysia API runs on `localhost:3000`
- Different ports → different origins → CORS matters

### CORS — Cross-Origin Resource Sharing

Browsers block requests from one origin to another unless the server sends CORS headers:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

The Elysia CORS plugin handles this. **NEVER** use `*` with `credentials: true` — whitelist specific origins.

### Environment Variables

```
// .env
API_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/plans
JWT_SECRET=change-me-in-production
```

- `.env` is local-only. Add it to `.gitignore`.
- Use `process.env.VAR` (Node/Bun) or `import.meta.env.VITE_VAR` (Vite front-end).
- NEVER ship real secrets to a public repo.

### Optimistic Updates

Don't wait for the server to respond before showing a change. Update the UI immediately, then reconcile with the server response:

```
// User clicks "Apply"
setPlans(plans.map(p => p.id === id ? { ...p, applied: true } : p));
// Fire-and-verify
try {
  await fetch(`/api/plan/${id}/apply`, { method: 'POST' });
} catch {
  // Roll back on failure
  setPlans(prev);
}
```

> **BEENS CONTEXT:** React Query handles optimistic updates + cache invalidation + retry logic out of the box. When you touch the Beens mobile app, you'll see useMutation + onMutate patterns everywhere.

## TRIAL

```question
Q: What does CORS prevent?
A) SQL injection
B) Scripts on siteA.com from making arbitrary requests to siteB.com API on behalf of users
C) Slow network requests
D) Invalid JSON
Answer: B
Why: CORS is a browser-enforced restriction against cross-origin requests. Without it, any site could make authenticated API calls for your logged-in users.
```

```question
Q: What's the correct CORS config for a production Beens API serving app.beens.com + admin.beens.com?
A) origin: '*'
B) origin: ['https://app.beens.com', 'https://admin.beens.com']
C) origin: true
D) No CORS needed
Answer: B
Why: Whitelist specific allowed origins. Wildcard + credentials is a vulnerability. Trust is a list, not a star.
```

```question
Q: Where should `JWT_SECRET` live?
A) In a .env file, never committed
B) Hardcoded in the source
C) In package.json
D) In localStorage
Answer: A
Why: Secrets belong in environment variables. The .env file is local; production uses the hosting platform's secret store (Vercel, Fly, Render all provide one).
```

```question
Q: What is an optimistic update?
A) Assuming the server always succeeds
B) Updating the UI immediately on action, then reconciling with the server response and rolling back if it fails
C) Skipping error handling
D) Caching forever
Answer: B
Why: Optimistic = show success immediately (great UX), prepare to roll back on failure. Great for things that rarely fail like toggling a favorite.
```

```question
Q: Your React app fails to fetch from the Elysia API with "CORS error". Where do you fix it?
A) In the React app's fetch options
B) On the Elysia server — install and configure the CORS plugin
C) In Chrome settings
D) You can't
Answer: B
Why: CORS headers must be set by the SERVER. The browser blocks the response if the server doesn't say "this origin is allowed".
```

## MISSION

### FIELD MISSION — Full-Stack Plan Manager

- [ ] Wire your React/Ionic Plan Manager to the Elysia API from Day 22
- [ ] Install and configure the Elysia CORS plugin with specific origin whitelist
- [ ] Handle loading, error, and empty states on the frontend
- [ ] Implement one optimistic update (e.g., delete a plan → remove from UI instantly, roll back on API error)
- [ ] Move your API URL into `import.meta.env.VITE_API_URL` and confirm `.env` is in .gitignore
- [ ] Write your Week 5 reflection — what clicked, what's still fuzzy

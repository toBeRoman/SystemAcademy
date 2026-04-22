---
id: 13
rank: C
week: 3
day: APR 30
title: APIs & Fetch
desc: Speak to servers. Request data, wait for responses, handle failure.
reward: 360
---

## LESSON

### REST in One Page

Most APIs follow REST conventions. Each endpoint is a URL + an HTTP method:

- `GET /plan/:id` — read one plan
- `GET /plan` — list plans
- `POST /plan` — create a new plan
- `PATCH /plan/:id` — update fields
- `DELETE /plan/:id` — delete

### JSON

Data travels as JSON — text that looks like JavaScript objects. `JSON.stringify(obj)` to send. `JSON.parse(text)` to read. The Fetch API handles parsing with `response.json()`.

### Fetch + Async/Await

```
async function loadPlans() {
  try {
    const res = await fetch('/api/plan');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const plans = await res.json();
    return plans;
  } catch (err) {
    console.error('Load failed:', err);
  }
}
```

### What `await` Does

`await` pauses the function until the promise resolves. The rest of the page stays interactive. Only works inside `async` functions.

> **BEENS CONTEXT:** the mobile app calls `GET /plan/:id`, `POST /application/apply`, `POST /chat/send-message`. Every response is JSON. Every call uses fetch (wrapped in React Query).

## TRIAL

```question
Q: What does `await fetch('/api/plan')` return?
A) The JSON data directly
B) A Response object — you still need to call .json() on it
C) A string
D) An error
Answer: B
Why: fetch resolves to a Response. Call `.json()`, `.text()`, or `.blob()` on it to get the actual body.
```

```question
Q: When does `response.ok` return false?
A) On any HTTP status
B) When the status code is NOT 2xx
C) Only when the server is offline
D) Only for 404
Answer: B
Why: response.ok is true only for 200-299. 404, 500, etc all return ok=false. fetch only REJECTS on network errors.
```

```question
Q: What's the purpose of `async` before a function?
A) Makes the function faster
B) Allows `await` inside it; the function now returns a Promise
C) Runs the function in a separate thread
D) Schedules it for later
Answer: B
Why: async is the opt-in. You need it to use await. The function's return value is wrapped in a Promise.
```

```question
Q: Which HTTP method is used to create a new resource?
A) GET
B) POST
C) DELETE
D) OPTIONS
Answer: B
Why: POST creates. PUT/PATCH update. GET reads. DELETE deletes. This is REST convention.
```

```question
Q: If the fetch throws, what caught it?
A) The response object
B) The try/catch wrapping the await
C) JSON.parse
D) The browser's default handler
Answer: B
Why: await turns promise rejection into a thrown error. try/catch catches it like a normal synchronous throw.
```

## MISSION

### FIELD MISSION — Fetch & Display

- [ ] Pick a public API — JSONPlaceholder (`https://jsonplaceholder.typicode.com/users`), PokéAPI, or OpenWeatherMap
- [ ] Create `index.html` with a "Load" button and an empty `<div id="result">`
- [ ] On click, fetch the endpoint and render the data as a list of cards
- [ ] Show a loading state while fetching
- [ ] Show an error message if the request fails
- [ ] Parse and inspect the JSON in DevTools Network tab

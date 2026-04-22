---
id: 14
rank: C
week: 3
day: MAY 1
title: Build an Interactive Web App
desc: Combine fetch, DOM, state, and UX. Ship a real tool.
reward: 400
---

## LESSON

### From Tutorial Code to a Real App

A real web app handles more than the happy path:

- **Loading state** — show a spinner or skeleton while data fetches
- **Error state** — when the API fails, tell the user something useful
- **Empty state** — what do you render when there are zero results?
- **Responsive UI** — works on desktop AND phones
- **Keyboard accessible** — enter submits, tab moves focus

### Search & Filter Pattern

```
let allUsers = [];
async function load() {
  allUsers = await fetch(...).then(r => r.json());
  render(allUsers);
}
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  render(allUsers.filter(u => u.name.toLowerCase().includes(q)));
});
```

Fetch once, filter client-side. For small datasets this is faster than re-fetching.

### AI as Pair

Ask Claude: "Here's my code and the bug I'm seeing. What's the most likely cause?" Include the error message. Let it propose 2-3 theories. Then YOU decide which to test first.

> **BEENS CONTEXT:** the Explore feed works this way — fetch plans once, filter/search locally, re-fetch when scrolling past the cache boundary (pagination).

## TRIAL

```question
Q: Why show a loading state while data fetches?
A) It's required by the browser
B) So users know the app is working and haven't frozen it
C) It makes fetches faster
D) For SEO
Answer: B
Why: A blank screen during a 2-second fetch feels broken. A spinner or skeleton tells the user "I'm working on it".
```

```question
Q: For a 200-user list, is it better to refetch on every search keystroke, or fetch once and filter client-side?
A) Refetch every keystroke
B) Fetch once, filter client-side
C) Same either way
D) Use a WebSocket
Answer: B
Why: Small datasets — filter locally. Refetching hammers the API. Client-side filter is instant.
```

```question
Q: What's a common cause of a blank white page after a fetch?
A) CSS not loaded
B) Forgot to `await` the response.json() call — rendered a Promise instead of data
C) Wrong font
D) Missing viewport meta
Answer: B
Why: Forgetting await leaves you holding a Promise, which has no useful properties. Always await the .json() call.
```

```question
Q: Which is the cleanest way to handle "no results" after a search?
A) Crash
B) Show an empty div
C) Show "No plans match your search" with a helpful next action
D) Redirect to home
Answer: C
Why: Empty state is a design opportunity. Tell the user what happened and what to do — "clear filters", "try a broader search".
```

```question
Q: When should you prompt the AI for help?
A) The first moment you get stuck
B) After spending some time trying yourself AND forming a specific question (with context)
C) Never — it's cheating
D) Only for bugs you can't google
Answer: B
Why: The best AI results come from specific questions with context. "This doesn't work" is weak. "Given this code and error X, why might Y happen?" is strong.
```

## MISSION

### FIELD MISSION — User Directory

- [ ] Fetch users from `https://jsonplaceholder.typicode.com/users`
- [ ] Display each as a card with name, email, city
- [ ] Add a search bar that filters by name (case-insensitive)
- [ ] Show a loading indicator while fetching
- [ ] Show an error if the fetch fails
- [ ] Show "No results" when search has no matches
- [ ] Deploy to GitHub Pages

---
id: 15
rank: C
week: 3
day: MAY 2
title: Local Storage & Week 3 Review
desc: Persist data across reloads. Then prove it without AI.
reward: 440
---

## LESSON

### localStorage in Three Methods

- `localStorage.setItem(key, value)` — saves a string
- `localStorage.getItem(key)` — returns a string or null
- `localStorage.removeItem(key)` / `localStorage.clear()`

Values are always strings. To store objects, serialize:

```
localStorage.setItem('plans', JSON.stringify(plans));
const plans = JSON.parse(localStorage.getItem('plans') || '[]');
```

### Scope & Limits

- Stored per origin (e.g., `example.com`) — each site has its own storage
- Persists until manually cleared — survives browser restarts
- ~5-10 MB limit (varies by browser)
- Synchronous API — don't store huge blobs

### Debugging Tools

- DevTools → Application tab → Local Storage — inspect every key/value
- `console.log()` is your friend, but also try:
  - `console.table(arr)` — renders arrays of objects as a table
  - Breakpoints — pause execution and inspect state
  - Sources tab — step through code line by line

> **DANGER:** never store tokens or secrets in localStorage in production. It's readable by any script on the page. This is actually a real finding in the Beens architecture review (C7 — mobile app's JWT storage).

## TRIAL

```question
Q: What does `localStorage.getItem('nonexistent')` return?
A) undefined
B) null
C) ''
D) throws an error
Answer: B
Why: It returns null when the key doesn't exist. Check with `|| defaultValue` for fallbacks.
```

```question
Q: Why do you need JSON.stringify before saving an object?
A) For compression
B) localStorage only stores strings
C) For encryption
D) To speed it up
Answer: B
Why: localStorage is string-only. Objects must be serialized in, parsed out.
```

```question
Q: Your app saves user preferences to localStorage. The user clears their browser data. What happens?
A) Preferences restore from a server
B) Preferences are permanently lost
C) Preferences sync from other tabs
D) localStorage rebuilds itself
Answer: B
Why: localStorage lives in the browser. Clearing it is permanent — there's no backup unless YOU synced to a server.
```

```question
Q: Two tabs on the same site modify localStorage at the same time. What protects the data?
A) A database lock
B) Browser queues writes sequentially, but YOU still must watch for stale reads
C) One tab wins, the other crashes
D) Nothing — always use IndexedDB instead
Answer: B
Why: localStorage writes are atomic per call, but if tab A reads and tab B writes before tab A saves back, tab A overwrites B's change. Use the 'storage' event to watch for cross-tab updates.
```

```question
Q: In DevTools, where can you inspect localStorage?
A) Console tab
B) Application tab → Local Storage
C) Network tab
D) Sources tab
Answer: B
Why: Application tab shows all web storage (Local, Session, Cookies, IndexedDB) per origin.
```

## MISSION

### FIELD MISSION — Assessment Prep

- [ ] Add localStorage persistence to your Plan Builder from Day 12 — save plans on every change, restore on load
- [ ] Add a "Clear all plans" button that calls `localStorage.removeItem`
- [ ] Practice one debugging session: set a breakpoint, inspect variables, step through
- [ ] Complete the Week 3 assessment: build a small app from a written spec in 2 hours — NO AI
- [ ] Write your Week 3 reflection — what felt solid vs shaky

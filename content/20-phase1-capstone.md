---
id: 20
rank: C
week: 4
day: MAY 9
title: Phase 1 Capstone
desc: Build the Mini Beens Explorer. Prove what you've learned.
reward: 700
---

## LESSON

### The Challenge

Build a "Mini Beens Explorer" — a React app that mirrors the real app at a basic level:

- List of plans with filtering (type, status, location)
- Detail view for each plan
- "Apply" button that updates local state
- No backend — all data is local mock

### What You're Demonstrating

Every skill from Phase 1 shows up here:

- HTML structure, semantic tags, accessibility
- CSS: Tailwind or plain, responsive layout
- JavaScript: arrays, objects, filtering, state
- DOM / React: component composition, hooks, conditional rendering
- Git discipline: meaningful commits as you build

### AI Discipline

You'll use Claude freely — but every component must be **your** understanding. The mentor will ask you to:

- Explain the data flow for a specific interaction
- Describe why you chose `useState` in one place and lifted it in another
- Walk through what happens when a user clicks "Apply"

If you can't explain it, the AI built it — not you.

### The Reflection

At day's end: compare yourself on Day 1 vs Day 20. What did you not even know existed three weeks ago? That's the progress bar.

> **PHASE 1 IS ENDING:** next week you meet real backends — Elysia, MongoDB, auth, security. Everything you've built up to now is about to plug into a server.

## TRIAL

```question
Q: Your Plan Card renders wrong data for the wrong plan. What's the MOST likely cause?
A) Wrong CSS
B) Missing or non-unique `key` prop in the .map that renders the list
C) The state is read-only
D) useEffect didn't run
Answer: B
Why: Duplicate or missing keys cause React to mis-match items during updates. Always use a stable unique id as the key.
```

```question
Q: Why NOT store your plans array in a top-level const outside App?
A) It won't render
B) React won't detect changes — mutations don't trigger re-renders
C) It's too slow
D) TypeScript forbids it
Answer: B
Why: React re-renders when state changes. A plain module-level variable isn't tracked. Use useState (or a state library) for anything the UI depends on.
```

```question
Q: The user clicks "Apply". What's the cleanest way to update the plan in state?
A) Mutate the plan object directly (plan.applied = true)
B) Replace the plans array with a new array where the clicked plan is a new object with applied=true
C) Reload the page
D) Use localStorage only
Answer: B
Why: React needs new references to detect changes. Use map to return a new array, spread the old object into a new one with the updated field.
```

```question
Q: When the mentor asks "why did you put the filter state in App?", the BEST answer is...
A) "Claude told me to"
B) "Because SearchBar and PlanList both need it, and App is their common parent"
C) "Because App is first"
D) "It doesn't matter"
Answer: B
Why: The principle is lifting state up to the common ancestor. That's the reasoning — not "because AI said so".
```

```question
Q: What's the BIGGEST sign you've learned something in Phase 1?
A) You can copy Stack Overflow answers
B) You can read unfamiliar React code and predict what it renders
C) You type fast
D) You memorized all hook names
Answer: B
Why: The real test isn't writing — it's reading. If you can read someone else's code and understand the data flow, you've leveled up.
```

## MISSION

### FIELD MISSION — Mini Beens Explorer

- [ ] Scaffold a React project (Vite + Tailwind OR Ionic React)
- [ ] Seed 15+ mock plan objects (title, description, type, status, location, budget, participants, image URL)
- [ ] Build: list view with filters (type dropdown, status checkbox, location search)
- [ ] Build: detail view that opens when a card is clicked
- [ ] Build: "Apply" button that sets applied=true on that plan (state only)
- [ ] Show "Applied" indicator on cards that have been applied to
- [ ] Present the project: walk through code, explain every major decision
- [ ] Write your Phase 1 reflection — Day 1 vs Day 20

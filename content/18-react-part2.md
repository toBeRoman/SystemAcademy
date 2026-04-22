---
id: 18
rank: C
week: 4
day: MAY 7
title: React Fundamentals — Part 2
desc: Effects, forms, lifting state. Wire components together.
reward: 560
---

## LESSON

### useEffect — Side Effects

Most rendering is pure: take props + state, return JSX. Anything that TALKS to the outside world (network, timers, subscriptions) is a side effect — and goes in `useEffect`.

```
useEffect(() => {
  fetch('/api/plans').then(r => r.json()).then(setPlans);
}, []);  // empty deps = run once on mount
```

The dependency array controls WHEN the effect re-runs:
- `[]` — once on mount
- `[userId]` — whenever userId changes
- *omitted* — every render (almost never what you want)

### Controlled Forms

```
const [title, setTitle] = useState('');

<input value={title} onChange={e => setTitle(e.target.value)} />
```

The input's value is the state. React is the source of truth — you always know what's typed.

### Lifting State Up

When two components need the same data, move the state to their common parent.

```
function App() {
  const [filter, setFilter] = useState('');
  return (
    <>
      <SearchBar value={filter} onChange={setFilter} />
      <PlanList filter={filter} />
    </>
  );
}
```

### Conditional Rendering

```
{loading ? <Spinner /> : <PlanList />}
{plans.length === 0 && <p>No plans yet.</p>}
```

> **BEENS CONTEXT:** filter state lives in the parent screen. The search bar and the plan list both read the same filter value. When the user types, everyone updates.

## TRIAL

```question
Q: What does an empty dependency array `useEffect(() => {...}, [])` mean?
A) The effect never runs
B) The effect runs on every render
C) The effect runs once, after the first render
D) The effect runs twice
Answer: C
Why: Empty deps = run after mount, never again. Perfect for initial data fetching.
```

```question
Q: What makes an input "controlled" in React?
A) It has a name attribute
B) Its value is driven by state and its onChange updates that state
C) It's inside a form
D) It uses TypeScript
Answer: B
Why: Controlled = React owns the value. Uncontrolled = the DOM owns it. Controlled is preferred for validation and predictable state.
```

```question
Q: Two sibling components need to share a counter. Where should the counter state live?
A) In one of the siblings
B) In their common parent, passed down via props
C) In localStorage
D) In a global variable
Answer: B
Why: Lift state to the nearest common ancestor. Pass value down, pass a setter (or handler) down too.
```

```question
Q: What should you typically NOT do inside a component body (outside useEffect)?
A) Call hooks
B) Return JSX
C) Call `fetch` directly (side effect) — it'll run on every render
D) Use ternary expressions
Answer: C
Why: Side effects belong in useEffect. Calling fetch in the component body makes it re-run on every render — hammering the API.
```

```question
Q: What's the difference between `onChange` in HTML and in React?
A) No difference
B) In React, onChange fires on every keystroke (not just on blur like native HTML)
C) React's onChange doesn't work
D) HTML's onChange is faster
Answer: B
Why: React normalized onChange to fire on every input event. Native HTML only fires onchange when the element loses focus.
```

## MISSION

### FIELD MISSION — Plan Search & Filter

- [ ] Create a mock `plans.json` with 10+ plans (title, type, status, location, budget)
- [ ] In React, fetch this JSON on mount with useEffect
- [ ] Build a search bar (by title) and a type filter (dropdown)
- [ ] Lift search + filter state to the parent component
- [ ] Render filtered Plan Cards
- [ ] Handle loading and empty states
- [ ] Ask Claude to suggest a refactor, then explain why you accepted or rejected it

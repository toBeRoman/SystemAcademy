---
id: 17
rank: C
week: 4
day: MAY 6
title: React Fundamentals — Part 1
desc: Components, props, state. Build UI from small, reusable pieces.
reward: 520
---

## LESSON

### Components Are Functions

A React component is a function that returns JSX — HTML-looking syntax that actually compiles to JavaScript.

```
function PlanCard({ title, budget }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>Budget: ${budget}</p>
    </div>
  );
}
```

Note: `className`, not `class`. JSX uses camelCase because `class` is a reserved word in JS.

### Props

Props are inputs to a component, passed like HTML attributes:

```
<PlanCard title="Mountain Hike" budget={500} />
```

Strings use quotes. Numbers, booleans, arrays, objects, functions use `{}`.

### State — Memory Inside a Component

```
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

`useState` returns `[value, setter]`. Calling the setter triggers a re-render with the new value.

### Rendering Lists

```
{plans.map(p => <PlanCard key={p.id} title={p.title} />)}
```

Always provide `key` — React uses it to identify items efficiently.

> **BEENS CONTEXT:** the mobile app is React (Ionic React). Every screen is components composed from smaller components. Props go down, state lives where it's needed, handlers are passed in.

## TRIAL

```question
Q: In JSX, why is it `className` instead of `class`?
A) React designers preferred it
B) `class` is a reserved word in JavaScript (for ES6 classes)
C) className renders faster
D) class doesn't work in JSX files
Answer: B
Why: JSX compiles to JavaScript. Using `class` would conflict with the keyword, so React uses className.
```

```question
Q: What does calling `setCount(5)` do?
A) Immediately changes count in the current function call
B) Schedules a re-render where count will be 5 in the next render
C) Saves to localStorage
D) Throws an error
Answer: B
Why: State updates are asynchronous. The current function's `count` variable doesn't change — React re-runs the component with the new value.
```

```question
Q: Why does React require a `key` prop on list items?
A) For styling
B) To uniquely identify each item so React can efficiently update the DOM
C) For accessibility
D) It's optional
Answer: B
Why: Without keys, React has to guess which items changed. With keys, it tracks each item individually and only updates what's different.
```

```question
Q: Which is a valid way to pass a number prop?
A) <Card budget="500" />
B) <Card budget={500} />
C) <Card budget:500 />
D) <Card {500} />
Answer: B
Why: Quotes make it a string. Curly braces evaluate any JS expression — numbers, arrays, objects, functions.
```

```question
Q: Components start with...
A) A lowercase letter
B) An UPPERCASE letter
C) An underscore
D) A dollar sign
Answer: B
Why: JSX treats lowercase tags as HTML elements (<div>) and uppercase as components (<PlanCard>). Always uppercase your components.
```

## MISSION

### FIELD MISSION — First Components

- [ ] In your Vite+React project, build a `<Counter />` component using useState
- [ ] Build a `<PlanCard />` component that accepts props: title, type, budget, participants, image
- [ ] Render 3 `<PlanCard />`s in App.jsx with different props
- [ ] Map over an array of plan objects to render them
- [ ] Ask Claude to review one of your components and explain one improvement
- [ ] Commit and push

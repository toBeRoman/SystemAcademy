---
id: 11
rank: C
week: 3
day: APR 28
title: JavaScript Core Concepts
desc: Arrays, objects, loops — the building blocks of every real program.
reward: 320
---

## LESSON

### Arrays — Ordered Lists

Arrays hold a sequence of values. JavaScript arrays can mix types and grow dynamically.

- `push(x)` — append. `pop()` — remove last.
- `shift()` — remove first. `unshift(x)` — prepend.
- `length` — how many items.
- `forEach(fn)` — run a function for each item (side effects).
- `map(fn)` — transform each item, returns a new array.
- `filter(fn)` — keep items where fn returns true.
- `find(fn)` — first matching item.
- `includes(x)` — boolean: does the array contain x?

### Objects — Named Properties

Objects hold key/value pairs. Keys are strings (usually), values are anything.

```
const plan = { title: 'Hike', budget: 500, type: 'Pay to Join' };
plan.title       // 'Hike'
plan['budget']   // 500
```

### Loops

- `for (let i = 0; i < arr.length; i++)` — old-school, full control.
- `for (const item of arr)` — the clean way when you just want items.
- `while (condition)` — until something becomes false.

Template literals use backticks: `` `Welcome, ${name}!` ``

> **BEENS CONTEXT:** a plan is just an object. The "Explore" feed is an array of plan objects filtered by type and location, mapped to card components.

## TRIAL

```question
Q: Which method returns a NEW array with every item transformed?
A) forEach
B) map
C) filter
D) find
Answer: B
Why: map takes a function, applies it to each item, and returns a new array of results. forEach doesn't return anything.
```

```question
Q: What does `arr.filter(p => p.budget > 100)` return?
A) A boolean
B) A new array of plans whose budget is greater than 100
C) The first matching plan
D) The original array modified
Answer: B
Why: filter returns a new array containing items where the callback returns true. The original array is unchanged.
```

```question
Q: What's the difference between `.push(x)` and `.unshift(x)`?
A) push adds to the start, unshift to the end
B) push adds to the end, unshift to the start
C) They're the same
D) push mutates, unshift returns a new array
Answer: B
Why: push appends at the end. unshift inserts at the beginning (and shifts the rest over).
```

```question
Q: Given `const user = { name: 'Toby' }`, can you do `user.name = 'Laurence'`?
A) No — const makes the object frozen
B) Yes — const prevents reassigning the variable, but object properties can still change
C) Only in strict mode
D) Only if the key was declared
Answer: B
Why: const locks the binding (you can't do `user = {}`), but the object itself is mutable unless you call Object.freeze.
```

```question
Q: Which loop is BEST when you just want each item and don't need the index?
A) for (let i = 0; i < arr.length; i++)
B) for (const item of arr)
C) while (arr.length)
D) arr.forEach((_, i) => ...)
Answer: B
Why: for...of is the cleanest way to iterate values. for...in iterates keys. Use the classic for when you need the index.
```

## MISSION

### FIELD MISSION — Plan Manager

- [ ] Create an array of at least 5 plan objects (title, description, type, budget, maxParticipants)
- [ ] Write `addPlan(plan)` that pushes a new plan
- [ ] Write `filterByType(type)` using `.filter`
- [ ] Write `searchByTitle(query)` using `.filter` and `.toLowerCase`
- [ ] Write `totalBudget()` using `.reduce` or a loop
- [ ] Test each function with console.log

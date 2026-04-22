---
id: 10
rank: D
week: 2
day: APR 25
title: JavaScript Awakens
desc: Breathe life into static pages. Variables, logic, functions — the beginning of real programming.
reward: 300
---

## LESSON

### What JavaScript Does

HTML = structure. CSS = appearance. JavaScript = behavior. Clicking a button, showing/hiding content, validating a form, fetching data from an API — all JavaScript.

### Variables

- `const name = "Toby";` — cannot be reassigned
- `let age = 22;` — can change
- Never use `var`. It's from an older era.

### Data Types

`string` (text), `number`, `boolean` (true/false), `null` (intentional empty), `undefined` (not assigned).

### Conditionals

```
if (budget > 100) {
  show('premium plan');
} else if (budget > 50) {
  show('standard plan');
} else {
  show('basic plan');
}
```

### Functions

```
function greet(name) {
  return "Welcome, " + name;
}
greet("Hunter"); // "Welcome, Hunter"
```

> **CONSOLE.LOG IS YOUR FRIEND:** print values to understand what your code is actually doing. 80% of debugging is "is this variable what I think it is?"

## TRIAL

```question
Q: Which should you prefer when declaring a variable that should never be reassigned?
A) var
B) let
C) const
D) static
Answer: C
Why: const signals intent — this reference will not change. let is for values that will change. var is obsolete.
```

```question
Q: What is the difference between null and undefined?
A) They are the same
B) null is intentional empty; undefined means never assigned
C) null is a number; undefined is a string
D) undefined is faster
Answer: B
Why: null = "I deliberately have no value". undefined = "no one has given me a value yet".
```

```question
Q: What does `add(3, "2")` return if add does `return a + b`?
A) 5
B) "32"
C) NaN
D) Error
Answer: B
Why: JavaScript's + operator concatenates when one operand is a string. Result — "3" + "2" = "32".
```

```question
Q: What is console.log used for?
A) Logging users in
B) Printing values to the browser console for debugging
C) Saving logs to a file
D) Sending data to the server
Answer: B
Why: console.log prints to the DevTools console — your main debugging tool.
```

```question
Q: Which is a BOOLEAN?
A) "true"
B) 1
C) true
D) yes
Answer: C
Why: Booleans are the literal keywords true and false. "true" with quotes is a string.
```

## MISSION

### FIELD MISSION — First Code

- [ ] Complete 10 JavaScript exercises (freeCodeCamp or your own)
- [ ] Build a calculator that takes two numbers and an operator, returns the result
- [ ] Build an age-checker: takes a year, says if user is over 18
- [ ] Build a greeting generator: takes a name and time of day, returns "Good morning, Toby!"
- [ ] Write your Week 2 reflection — the full site is shipped, JS is awakening

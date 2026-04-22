---
id: 12
rank: C
week: 3
day: APR 29
title: DOM Manipulation
desc: Make pages move. Read, change, and react to the living document.
reward: 340
---

## LESSON

### The DOM Is a Tree

When the browser loads HTML, it builds a tree of nodes in memory — the DOM. JavaScript reads and writes this tree; whatever you change, the user sees.

### Selecting Elements

- `document.getElementById('main')` — one element by id
- `document.querySelector('.card')` — first match of a CSS selector
- `document.querySelectorAll('.card')` — NodeList of all matches

### Modifying Elements

- `el.textContent = 'Hello'` — safe text replacement
- `el.innerHTML = '<b>...</b>'` — parsed as HTML (⚠ XSS risk with user input)
- `el.classList.add/remove/toggle('active')` — class manipulation
- `el.style.color = 'red'` — inline style (prefer classes)

### Creating Elements

```
const li = document.createElement('li');
li.textContent = 'New item';
document.querySelector('ul').appendChild(li);
```

### Event Listeners

```
button.addEventListener('click', (e) => {
  e.preventDefault();
  console.log('clicked');
});
```

> **SECURITY:** `innerHTML` with user-supplied strings is how XSS happens. Use `textContent` for plain text. Escape or sanitize before using `innerHTML`.

## TRIAL

```question
Q: What's the safe way to display user-supplied text in the DOM?
A) innerHTML
B) textContent
C) document.write
D) eval
Answer: B
Why: textContent treats input as plain text — no HTML parsing, no XSS. innerHTML parses tags and runs scripts on insertion of old-style handlers.
```

```question
Q: What does `document.querySelector('.card:first-child')` return?
A) An array of all cards
B) The first matching element (or null)
C) A NodeList
D) The HTML string
Answer: B
Why: querySelector returns the first match, or null. Use querySelectorAll for multiple.
```

```question
Q: Why call `e.preventDefault()` in a form submit handler?
A) To disable the whole form
B) To stop the browser's default behavior (reload on submit)
C) To clear the input
D) To block XSS
Answer: B
Why: Without it, submitting the form reloads the page. preventDefault lets you handle submission in JS.
```

```question
Q: How do you add a click listener that runs once and removes itself?
A) el.onclick = fn; fn() removes itself
B) addEventListener('click', fn, { once: true })
C) use a for loop
D) it's impossible
Answer: B
Why: The options object { once: true } tells the browser to remove the listener after the first invocation.
```

```question
Q: Which is most efficient when you need to make many DOM changes?
A) Call innerHTML repeatedly
B) Build a string and set innerHTML once, OR use a DocumentFragment
C) Use setTimeout between changes
D) Use jQuery
Answer: B
Why: Each DOM write can trigger reflow. Batch changes — build the structure off-DOM, then attach once.
```

## MISSION

### FIELD MISSION — Plan Builder

- [ ] Build `index.html` with a form (title, type dropdown, budget input) and an empty `<div id="plans">`
- [ ] On submit, read form values, create a card element with the plan data, append to #plans
- [ ] Add a "delete" button on each card
- [ ] Add a filter dropdown (All / Pay to Join / Join to Earn / Bid to Join)
- [ ] Prevent form reload with preventDefault
- [ ] Clear the form inputs after adding

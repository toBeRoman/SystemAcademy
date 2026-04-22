---
id: 8
rank: D
week: 2
day: APR 23
title: Flexbox & Grid
desc: Control space. Arrange armies of elements with a single rule.
reward: 240
---

## LESSON

### Flexbox — One Dimension

Use flexbox for rows or columns — navbars, card rows, button groups.

- `display: flex` on the parent
- `justify-content` — horizontal alignment (flex-start, center, space-between)
- `align-items` — vertical alignment (flex-start, center, stretch)
- `flex-direction: column` to stack vertically

### Grid — Two Dimensions

Use grid for page layouts, photo galleries, dashboards.

- `display: grid` on the parent
- `grid-template-columns: repeat(3, 1fr)` — 3 equal columns
- `gap: 20px` — spacing between cells

### Responsive Design

Use **media queries** to change layout at different screen sizes:

```
@media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }
```

> **BEENS CONTEXT:** the Explore feed is a responsive grid of plan cards — 3 columns on desktop, 2 on tablet, 1 on phone.

## TRIAL

```question
Q: When should you prefer Flexbox over Grid?
A) For complex 2D page layouts
B) For simple 1-dimensional rows or columns
C) For animations
D) For forms only
Answer: B
Why: Flexbox = 1D (a row OR a column). Grid = 2D (rows AND columns together).
```

```question
Q: What does `justify-content: space-between` do in flexbox?
A) Centers all items
B) Pushes items to the ends with equal space between them
C) Wraps items to new lines
D) Reverses the order
Answer: B
Why: space-between — first and last touch the edges; remaining space is distributed evenly between items.
```

```question
Q: What does `grid-template-columns: repeat(3, 1fr)` create?
A) 3 rows of equal height
B) 3 equal-width columns
C) 1 column with 3 items
D) 3 flexible boxes
Answer: B
Why: 1fr = one fraction of available space. repeat(3, 1fr) = three equal columns.
```

```question
Q: What is the purpose of a media query?
A) To play videos
B) To apply CSS conditionally based on screen size or device
C) To load images faster
D) To cache stylesheets
Answer: B
Why: Media queries let CSS adapt — e.g., switch from 3 columns to 1 on small screens.
```

```question
Q: Mobile-first design means you...
A) Only design for mobile
B) Write base styles for mobile, then scale up with media queries
C) Ignore desktop
D) Build a separate mobile site
Answer: B
Why: Mobile-first — assume the smallest screen by default, progressively enhance for larger screens.
```

## MISSION

### FIELD MISSION — Explore Feed

- [ ] Create `explore.html` — a Beens-style gallery of plan cards
- [ ] Each card: image, title, location, budget, participant count
- [ ] Use CSS Grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- [ ] Use Flexbox inside each card to arrange its internal elements
- [ ] Test by resizing the browser window

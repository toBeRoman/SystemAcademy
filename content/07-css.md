---
id: 7
rank: D
week: 2
day: APR 22
title: CSS — The Armor
desc: Dress the skeleton. Colors, spacing, typography, shape.
reward: 220
---

## LESSON

### CSS Targets HTML with Selectors

- `p` — all paragraphs
- `.card` — all elements with class "card"
- `#main` — the single element with id "main"
- `.card h2` — h2 inside a card

### The Box Model

Every element is a box: **content** (inner area) + **padding** (inside) + **border** + **margin** (outside).

### Display Types

- `block` — takes the full width, starts on a new line (div, h1, p)
- `inline` — flows with text, no new line (span, a)
- `inline-block` — inline, but can have width/height
- `none` — invisible AND removed from layout

> **ORDER MATTERS:** later CSS rules override earlier ones. More specific selectors win (`#id` beats `.class` beats `tag`).

## TRIAL

```question
Q: Which selector targets elements with class "card"?
A) #card
B) .card
C) card
D) @card
Answer: B
Why: . targets class. # targets id. A bare word targets tags.
```

```question
Q: In the box model, what is OUTSIDE the border?
A) padding
B) content
C) margin
D) width
Answer: C
Why: From inside out — content, padding, border, margin.
```

```question
Q: What does `display: none` do?
A) Makes invisible but keeps the space
B) Removes from layout entirely
C) Hides only on mobile
D) Greys out the element
Answer: B
Why: display: none removes from layout. visibility: hidden hides but keeps the space.
```

```question
Q: If both `.box` and `#main` target the same element, which wins?
A) .box
B) #main
C) The first one in the CSS file
D) The last one in the HTML
Answer: B
Why: IDs beat classes. Specificity — inline beats id beats class beats tag.
```

```question
Q: Which is typical of INLINE elements?
A) They force a new line
B) They ignore width and height
C) They always have background
D) They cannot have children
Answer: B
Why: Inline elements flow with text. width/height have no effect. Use inline-block if you need sizing.
```

## MISSION

### FIELD MISSION — Style the Skeleton

- [ ] Add CSS to both Day 6 pages (profile and plan)
- [ ] Apply consistent typography (one font), a color palette of 3-4 colors
- [ ] Use the box model intentionally (padding around cards, margin between sections)
- [ ] Try one element with `position: absolute` and one with `position: relative`
- [ ] Commit: "feat: style profile and plan pages"

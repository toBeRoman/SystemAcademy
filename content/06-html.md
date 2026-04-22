---
id: 6
rank: D
week: 2
day: APR 21
title: HTML — The Skeleton
desc: Shape the content of the web. Every page you see is built from these bones.
reward: 200
---

## LESSON

### HTML Is Structure, Nothing More

HTML doesn't control color, size, or animation. It describes *what* the content is — a heading, a paragraph, a link, a form.

### Core Tags

- `<h1>...<h6>` — headings, largest to smallest
- `<p>` — paragraph
- `<a href="...">` — link
- `<img src="..." alt="...">` — image
- `<ul><li>` — unordered list
- `<div>` — generic container

### Semantic HTML

Instead of `<div>` everywhere, use meaningful tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`. Screen readers and search engines rely on them.

> **BEENS CONTEXT:** a plan details page has a `<header>` (plan title), `<main>` (description, date, location), and `<section>`s for participants and budget.

## TRIAL

```question
Q: What does HTML actually describe?
A) How a page looks (colors, fonts)
B) What the content is (structure and meaning)
C) How the backend stores data
D) The server response time
Answer: B
Why: HTML = structure. CSS = appearance. JavaScript = behavior. Three separate concerns.
```

```question
Q: Which attribute on an img tag is required for accessibility?
A) src
B) width
C) alt
D) title
Answer: C
Why: alt text describes the image to screen readers and shows when the image fails to load.
```

```question
Q: What is the difference between section and div?
A) No difference
B) section carries semantic meaning; div is generic
C) div is faster
D) section is only for headers
Answer: B
Why: Semantic tags give meaning. A section is a distinct part of the content; a div is just a box.
```

```question
Q: Which tag creates a link to another page?
A) link
B) a
C) url
D) href
Answer: B
Why: a with href creates a hyperlink. link is used in head for things like stylesheets.
```

```question
Q: Which is the MOST important heading on a page?
A) h3
B) They are all equal
C) h1
D) h2
Answer: C
Why: h1 is the top-level heading. Each page should have exactly one.
```

## MISSION

### FIELD MISSION — Build Two Pages

- [ ] Create `profile.html` — a personal profile page with your name, photo, bio, links
- [ ] Create `plan.html` — a Beens plan details mockup (title, description, date, location, participants, budget)
- [ ] Use semantic tags: header, main, section, footer
- [ ] Push both to a new GitHub repo

---
id: 9
rank: D
week: 2
day: APR 24
title: Full Static Site
desc: Combine everything. Ship a real site to the real internet.
reward: 260
---

## LESSON

### Planning Beats Coding

Before you write a line of HTML, sketch on paper:

- What pages does the site need? (Home, How It Works, Plans, About)
- What goes on each page? (sections, components)
- What's the navigation structure?

### Reusable Components

If the navbar appears on every page, write the HTML ONCE and copy it carefully. The same for the footer. Name your CSS classes consistently.

### GitHub Pages — Free Hosting

- Push your site to a GitHub repo
- Settings → Pages → Source — main branch
- Your site lives at `username.github.io/repo-name`

> **AI DISCIPLINE:** when Claude generates CSS you don't fully understand, STOP. Read each declaration. Explain it out loud or to the mentor. Only then commit.

## TRIAL

```question
Q: What SHOULD come before writing any HTML on a multi-page site?
A) Buy a domain
B) Sketch the pages and navigation on paper
C) Install a framework
D) Write tests
Answer: B
Why: Planning prevents rework. Ten minutes of sketch saves two hours of re-structuring.
```

```question
Q: Why should shared components (like a navbar) have consistent class names across pages?
A) SEO
B) One CSS file can style all of them at once
C) Git requires it
D) Browsers load faster
Answer: B
Why: Reusable class names = one source of truth for styles. Change it once, it updates everywhere.
```

```question
Q: What does GitHub Pages do?
A) Compiles JavaScript
B) Hosts static HTML/CSS/JS files for free
C) Runs a database
D) Provides SSL certificates only
Answer: B
Why: GitHub Pages serves static files from your repo at username.github.io/repo-name.
```

```question
Q: When AI generates CSS you don't understand, what should you do FIRST?
A) Commit it anyway
B) Delete it
C) Read each line and ask AI to explain until you understand
D) Replace it with inline styles
Answer: C
Why: You are responsible for code you commit. Understanding beats speed.
```

```question
Q: Which is the BEST commit message for this mission?
A) "stuff"
B) "update"
C) "feat: add home, how-it-works, plans, and about pages"
D) "changes to website"
Answer: C
Why: Clear, specific, explains what was added. Future-you will thank you.
```

## MISSION

### FIELD MISSION — Ship to Production

- [ ] Sketch the 4 pages on paper first
- [ ] Build Home, How It Works, Plans, About as static HTML + CSS
- [ ] Shared navbar and footer across all pages
- [ ] Make it responsive
- [ ] Deploy to GitHub Pages
- [ ] Share the live URL in your reflection

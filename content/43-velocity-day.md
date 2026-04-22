---
id: 43
rank: A
week: 9
day: JUN 11
title: Multi-Ticket Velocity Day
desc: Three PRs in one day. Speed without sacrificing quality.
reward: 1640
---

## LESSON

### Today's Assignment

Three tickets. All must ship by end of day.

1. **M1 — Input sanitization for XSS.** User-submitted plan descriptions and chat messages are not sanitized. Use `dompurify` (client) and strip HTML server-side before storing.
2. **M3 — File upload validation.** Cloudinary URLs aren't validated — any URL could be submitted. Whitelist `cloudinary.com` hostnames.
3. **Lower priority — Tighten `.select()` projections.** Some endpoints return entire documents when callers only need 3 fields. Use `.select('title budget status')` to reduce payload.

### Pattern Recognition

Each ticket has a template:

1. Read the existing code
2. Identify the gap (missing validation, wrong default, etc.)
3. Write the fix
4. Add 1-2 tests
5. Open PR with description

By ticket 3, you should be FAST — same muscle, different location.

### AI Velocity Multiplier

Use Claude to:
- Quickly summarize an unfamiliar file
- Generate test skeletons
- Suggest edge cases
- Review your diff before the mentor does

But NEVER: paste a whole fix without reading it, commit without understanding, let it do architecture.

### Time Traps

Avoid:
- Starting all three at once (context switching kills speed)
- Over-documenting small PRs
- Fixing adjacent problems ("while I'm here...")
- Chasing perfect tests when 2 solid tests would ship

Start → ship → start → ship. Don't branch a branch.

> **THE POINT:** you can produce more than one careful PR per day with the right process. That's what "at velocity" means.

## TRIAL

```question
Q: What's the main purpose of input sanitization?
A) Performance
B) Prevent XSS — user-supplied content rendering as HTML/JS in someone else's browser
C) Data compression
D) Cosmetic
Answer: B
Why: XSS is when user input becomes executable code in another user's browser. Sanitization strips or escapes dangerous content.
```

```question
Q: Why also sanitize server-side (not just client)?
A) Extra work
B) Client validation is UX only — an attacker can bypass the client entirely. Server-side is the security boundary.
C) Required by Elysia
D) Faster
Answer: B
Why: Clients lie. Anyone can POST directly to your API with any payload. The server is the only place you can trust to enforce rules.
```

```question
Q: Working on 3 tickets in a day — best order?
A) Start all three in parallel
B) Finish one, PR it, move to the next — sequential focus reduces context-switching cost
C) Hardest first
D) Easiest first
Answer: B
Why: Finishing is a skill. Sequential = momentum. Parallel = half-finished tickets that all stall.
```

```question
Q: A small PR has obvious scope creep. You're under time pressure. Do you include it?
A) Yes — while I'm in the file
B) No — note it as a follow-up ticket. Scope creep makes PRs harder to review and revert.
C) Depends on mood
D) Only if AI suggests it
Answer: B
Why: Focus saves velocity. One ticket = one concern = one reviewable PR. "While I'm here" is how bugs sneak in.
```

```question
Q: AI generated a fix. Do you commit immediately?
A) Yes — AI is usually right
B) No — read each line, understand what it does, match against the ticket intent, then commit
C) Always rewrite
D) Delete and restart
Answer: B
Why: You own every line you commit. Understanding is non-negotiable. Speed with understanding is the combo — AI alone is a liability.
```

## MISSION

### FIELD MISSION — Three PRs in One Day

- [ ] Ticket 1 (M1): add sanitization for plan descriptions and chat messages. Server-side strip + client DOMPurify. 1-2 tests.
- [ ] Ticket 2 (M3): validate Cloudinary URLs server-side. Reject non-cloudinary hosts. 1-2 tests.
- [ ] Ticket 3: tighten `.select()` on at least 3 list endpoints. Don't return full documents when 3 fields suffice.
- [ ] Each as its own branch and PR
- [ ] Retrospective: track time per ticket. What slowed you down? What patterns can you reuse tomorrow?

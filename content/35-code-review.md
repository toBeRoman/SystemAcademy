---
id: 35
rank: A
week: 7
day: MAY 30
title: Code Review Practice
desc: Give feedback. Take feedback. Both skills level up together.
reward: 1280
---

## LESSON

### Reading a PR

Start with the description. What problem does this solve? What's the approach?

Then read the diff:
- Does the code match the description? (no scope creep)
- Does it do what the commit message says?
- Does it break anything? (think about call sites, side effects)
- Any obvious bugs, typos, or unused code?
- Any security concerns? (SQL injection, XSS, auth gaps)

### Good Review Comments

**Weak:** "This is wrong."

**Strong:** "This might throw if `user.email` is undefined. Consider `user.email?.toLowerCase()` or an explicit guard."

- Be specific (point to the line, describe the failure mode)
- Suggest a fix (show the code, not just the problem)
- Explain the why (so it teaches, not just corrects)
- Assume good faith (the author probably had a reason)

### Prioritize by Severity

- **🔴 Must fix** — bugs, security issues, broken logic
- **🟡 Should fix** — style inconsistencies, minor performance
- **🟢 Nit** — naming preferences, comment wording

Label your comments so the author can triage. `nit:` prefix is a common convention.

### Reviewing Your Own PRs

Before hitting "request review", read your own diff like a stranger. You'll catch:

- Leftover console.logs
- Commented-out code
- Unused imports
- Unclear naming
- Missing tests

One self-review saves two round-trips with a reviewer.

> **REVIEWING IS LEARNING.** Every PR you read teaches a pattern — good or bad. The best engineers are voracious readers of other people's code.

## TRIAL

```question
Q: Best structure for a PR review comment?
A) "This is bad"
B) Point to the line + describe the problem + suggest a fix + explain why
C) Just approve
D) Request changes without explanation
Answer: B
Why: Specific + actionable + teaches. "This might leak memory because the listener is never removed. Move it to useEffect's cleanup." vs "Memory leak."
```

```question
Q: You see commented-out code in a PR. Should you comment on it?
A) No — the author will remove it
B) Yes — comment "can we delete this or is it intentional?" — commented code rots and confuses future readers
C) Always approve
D) Only if it's long
Answer: B
Why: Dead code pollutes. If it's truly needed later, it's in git history. Prefer deletion. Ask the author; maybe it's a WIP they forgot.
```

```question
Q: A PR has a clear scope — "add email index." But it also refactors an unrelated function. How do you comment?
A) Approve anyway
B) "Can you split the refactor into a separate PR? Easier to review and easier to revert if something breaks."
C) Reject harshly
D) Ignore the refactor
Answer: B
Why: Keep PRs focused. Scope creep makes review harder and revert riskier. Politely ask for a split.
```

```question
Q: `nit:` prefix on a comment signals...
A) Critical bug
B) Low-priority suggestion — author can ignore without offense
C) Nickname
D) Required change
Answer: B
Why: "nit" = nitpick. Signals "this is preference/minor; not blocking". Lets reviewers flag style without seeming gatekeepy.
```

```question
Q: You're assigned to review a 2,000-line PR. What's the best response?
A) Merge quickly — too big to review carefully
B) Ask the author to split it into smaller, logically-coherent PRs. 2000 lines gets skimmed, not reviewed.
C) Reject
D) Skip the review
Answer: B
Why: Big PRs get shallow reviews. Push back and split them. 100-200 line PRs get actual scrutiny.
```

## MISSION

### FIELD MISSION — Review Practice

- [ ] Review 2 of your own past PRs — leave self-comments on anything you'd improve now
- [ ] Review the mentor's sample PRs (or 2 recent merged Beens PRs) — leave at least 3 constructive comments per PR
- [ ] Address any pending review feedback on your own PRs from this week
- [ ] Retrospective: which of your PRs got the most comments? Why? Adjust your self-review checklist
- [ ] Study next week's preview: OTP hardening (C3/C4), OAuth token filtering (H1) — skim the files ahead of time
- [ ] Write Week 7 reflection

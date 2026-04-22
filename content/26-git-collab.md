---
id: 26
rank: B
week: 6
day: MAY 19
title: Git Collaboration & Branching
desc: Branches, merges, conflicts, pull requests. How teams actually ship.
reward: 920
---

## LESSON

### Branches — Parallel Realities

Branches isolate work. `main` stays stable; you do your work on a feature branch and merge back when ready.

```
git checkout -b feat/add-bookmarks       # create and switch
git push -u origin feat/add-bookmarks    # push the branch
```

### Branch Naming Conventions

- `feat/` — new feature
- `fix/` — bug fix
- `chore/` — tooling, docs
- `refactor/` — no behavior change
- Descriptive slug: `fix/otp-attempt-counter`

### Merge Conflicts

Two branches modified the same lines. Git pauses the merge, you edit the file to pick the right content, remove `<<<<<<<` markers, stage, commit.

Tools help — VS Code's merge editor or `git mergetool`. Read the whole file after resolving — conflicts often affect context.

### Pull Requests

- Open a PR from your branch to `main`
- Write a clear description: what changed, why, how to test
- Reviewers leave comments
- Address feedback (push more commits)
- Once approved + tests pass, merge

### Conventional Commits

```
feat(auth): add OTP attempt limiter
fix(plan): prevent negative budget on create
chore(deps): bump mongoose to 8.0
docs(readme): document local setup
```

Structure: `type(scope): message`. Makes history skimmable and enables automated changelogs.

> **BEENS CONTEXT:** you'll make small feature branches, open PRs, receive review comments, address them, and merge. This is the daily workflow — starting Week 7.

## TRIAL

```question
Q: Why create a feature branch instead of committing directly to main?
A) Faster commits
B) Isolates in-progress work, lets main stay stable and deployable, enables review before merge
C) Required by Git
D) To hide changes
Answer: B
Why: Main should always be in a working state. Branches let you break things while you work, then review and merge clean.
```

```question
Q: What does a merge conflict actually mean?
A) One branch is broken
B) Two branches modified the same lines differently, and Git can't decide which to keep
C) The branches are incompatible
D) You used the wrong name
Answer: B
Why: Git auto-merges non-overlapping changes. When edits overlap, it asks YOU to pick — that's a conflict.
```

```question
Q: Which commit message is strongest?
A) "updates"
B) "fix: misc stuff"
C) "fix(otp): limit verification attempts to 5 per code"
D) "WIP"
Answer: C
Why: Type, scope, and WHY. Conventional commits are readable in years of history. Vague messages rot fast.
```

```question
Q: After your PR gets 3 comments, what should you do?
A) Close the PR and start over
B) Push more commits addressing each comment; reply to explain or push back with reasoning
C) Ignore them if you disagree
D) Ask someone else to merge
Answer: B
Why: PR feedback is conversation. Address it (code changes or explanations). Disagreement is fine — explain your reasoning.
```

```question
Q: What's `git rebase` used for?
A) Deleting branches
B) Replaying your commits on top of another branch — useful for keeping a feature branch current with main
C) Pushing to production
D) Renaming commits
Answer: B
Why: Rebase replays your commits on top of updated main. Cleaner than merge commits for linear history. Don't rebase shared branches.
```

## MISSION

### FIELD MISSION — Three PRs

- [ ] Create 3 feature branches on a practice repo (or any project)
- [ ] Make distinct, small changes on each branch (one feature, one fix, one docs)
- [ ] Push each and open a PR with a clear description and conventional commit message
- [ ] The mentor reviews each — address every comment
- [ ] Resolve at least one intentionally-created merge conflict
- [ ] Merge all three PRs

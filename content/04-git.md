---
id: 4
rank: E
week: 1
day: APR 17
title: Git & Version Control
desc: Master the time machine. Never lose code again.
reward: 160
---

## LESSON

### Why Git Exists

Git records every change you make to your code. You can travel back in time, branch off alternate realities, and merge them back together.

### Core Concepts

- **Repository** — a project tracked by Git.
- **Commit** — a snapshot with a message.
- **Branch** — a parallel line of development.
- **Merge** — combining branches back together.
- **Remote** — a copy of the repo on another server (e.g., GitHub).
- **Push / Pull** — send or receive commits to/from the remote.

### The Daily Loop

- `git status` — what changed?
- `git add file` — stage a change
- `git commit -m "message"` — snapshot it
- `git push` — send it to the remote
- `git pull` — get the latest from the remote

> **COMMIT MESSAGE RULE:** explain the *why*, not the *what*. "fix typo" is weak. "fix wallet balance showing negative on refund" is strong.

## TRIAL

```question
Q: What does a git commit represent?
A) A backup of the entire computer
B) A snapshot of your project at a moment in time
C) An upload to the cloud
D) A deleted version of your code
Answer: B
Why: A commit is a named, timestamped snapshot. You can always return to it.
```

```question
Q: What is the difference between a local repo and a remote (e.g., GitHub)?
A) Local is on your machine, remote is a copy on another server
B) Remote is smaller than local
C) Local has no history
D) Remote has no commits
Answer: A
Why: Local = your working copy. Remote = the shared truth, usually on GitHub/GitLab.
```

```question
Q: Which command uploads your commits to GitHub?
A) git save
B) git sync
C) git push
D) git upload
Answer: C
Why: git push sends your local commits to the remote branch.
```

```question
Q: Why use branches?
A) They save disk space
B) They let you work on features without breaking main
C) They make Git faster
D) They encrypt code
Answer: B
Why: Branches isolate work. Main stays stable; you experiment safely on a branch, then merge when ready.
```

```question
Q: Which commit message is the BEST?
A) "fix"
B) "update stuff"
C) "fix wallet balance showing negative on refund"
D) "changes"
Answer: C
Why: Good messages explain WHY. They survive the code and help future debuggers.
```

## MISSION

### FIELD MISSION — Awaken the Repo

- [ ] Create a new folder and run `git init`
- [ ] Create a `README.md` and write what the project is
- [ ] Stage with `git add README.md` and commit with a meaningful message
- [ ] Create a GitHub account (if needed) and a new empty repo
- [ ] Connect the remote and `git push`
- [ ] Make 10 more commits with clear messages over the rest of the day

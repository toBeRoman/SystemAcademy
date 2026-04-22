---
id: 55
rank: S
week: 11
day: JUN 27
title: Capstone — Tests & Documentation
desc: Prove it works. Explain how to use it. Ready for review.
reward: 2500
---

## LESSON

### Test Coverage That Actually Helps

Target the risky parts — not coverage for coverage's sake.

**Must have:**
- Auth paths (login, permission denied, token expired)
- Data integrity (enum enforcement, unique constraints, required fields)
- State transitions (pending → approved → paid)
- Error paths (external service down, bad input, auth missing)

**Nice to have:**
- UI component tests (sanity-check rendering)
- Integration tests for the happy path

**Overkill:**
- 100% line coverage
- Tests for every getter/setter
- Testing framework/library code

### Documenting the Feature

Create a `docs/capstone-<topic>.md`:

```
# <Feature Name>

## What It Does
<One paragraph>

## User Stories
- As an admin, I can...
- As a user, I can...

## Architecture
<Diagram or text: where data flows>

## API Endpoints
| Method | Path | Body | Returns |
|---|---|---|---|
| POST | /admin/login | { email, password } | { accessToken } |
| ...  | ...  | ... | ... |

## Data Model
<Schemas with key indexes>

## Setup / Configuration
<Env vars, dependencies>

## Known Limitations
- <Honest list>

## Future Work
- <What's next>
```

### Self-Review the PR

Before "ready for review":

- Scroll through the entire diff — does every change belong?
- Remove every `console.log`, commented-out code, TODO you're not filing
- Ensure test file exists next to each production file
- Lint + format passes
- Commits are logical (not "wip" or "more")

### PR Description — The Template

```
## What
Brief summary of the feature.

## Why
Links to the ticket / user need / finding ID.

## How
Technical approach in 2-3 sentences. Key decisions.

## Testing
- Manual: steps to verify
- Automated: tests included

## Screenshots
<If UI changes>

## Migration Notes
<If DB changes>

## Known Limitations
<Honest list>
```

A great PR description saves reviewers 30 min and prevents misunderstandings.

> **DOCUMENTATION IS A LOVE LETTER TO FUTURE MAINTAINERS.** Including future-you.

## TRIAL

```question
Q: What's the MOST important thing to test?
A) Every function
B) Risky paths — auth, data integrity, state transitions, error handling
C) 100% line coverage
D) Just the UI
Answer: B
Why: Cover the places where bugs hurt. Auth bugs are catastrophic. Getter-setter bugs are nothing. Test the stuff that matters.
```

```question
Q: A good PR description contains...
A) The title only
B) What, why, how, testing, migration notes, limitations
C) Code copy-pasted
D) Links only
Answer: B
Why: Reviewers need context. Future devs reading git blame need context. A few minutes writing a good description saves hours later.
```

```question
Q: Before marking a PR ready for review, you...
A) Submit immediately
B) Self-review the diff — every change, every commit — like a reviewer would
C) Ask AI to review
D) Run tests only
Answer: B
Why: Self-review catches obvious issues fast. Saves a round trip. Shows respect for the reviewer's time.
```

```question
Q: Including "Known Limitations" in docs is...
A) Admitting weakness
B) Honest engineering — future maintainers know what to expect, what to avoid, what to improve
C) Bad marketing
D) Optional
Answer: B
Why: Hiding limitations just creates surprise bugs later. Naming them explicitly lets the team plan improvements or work around them.
```

```question
Q: Commits like "wip", "more changes", "fix stuff" are...
A) Fine
B) A problem — rebase/squash into logical chunks with clear messages before PR. Bad commit messages rot the git history.
C) Required during WIP
D) Preferred
Answer: B
Why: Commit messages are future documentation. Before opening the PR, clean up with rebase or squash so each commit stands on its own.
```

## MISSION

### FIELD MISSION — Ready for Review

- [ ] All tests passing — API + UI (what you have)
- [ ] Write `docs/capstone-<topic>.md` covering what/why/how/API/data/setup/limitations
- [ ] Self-review the entire diff — clean up wip commits
- [ ] Write a comprehensive PR description using the template
- [ ] Submit PR → mentor review
- [ ] Write Week 11 reflection

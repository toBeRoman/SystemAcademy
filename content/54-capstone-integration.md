---
id: 54
rank: S
week: 11
day: JUN 26
title: Capstone — Feature Completion
desc: Polish edges. Stress-test. Fix real bugs. Ship-quality state.
reward: 2400
---

## LESSON

### Integration Day

Backend works. Frontend works. Together? Find out.

**Test the happy path first.** Can you do the full user flow end-to-end? (Login → navigate → action → see result)

**Then attack the edges:**

- Empty database (no users, no plans)
- Huge dataset (1000 users — does the list paginate?)
- Slow network (DevTools → Network → "Slow 3G" throttle)
- Offline mid-action
- Invalid input (empty strings, special characters, 100-char emails)
- Concurrent updates (two tabs, same record)

### Performance Check

Open Chrome DevTools → Performance tab. Record a key flow. Look for:

- Long tasks (>50ms block the main thread)
- Excessive re-renders (React DevTools → Profiler)
- N+1 queries (Network tab — does opening one user fire 20 requests?)
- Large payloads (is the response 2MB when 20KB would do?)

### Security Pass

Apply architecture-review learnings to your own code:

- ✅ CORS limited to expected origins?
- ✅ Auth required on every protected route?
- ✅ Input validated (server-side, not just client)?
- ✅ Sensitive fields not returned in responses?
- ✅ Rate limits where appropriate?
- ✅ No console.log leaking data?

### Bug-Fix Discipline

For every bug found:
- Reproduce reliably (steps in a note)
- Write a failing test
- Fix
- Verify test passes
- Commit with `fix(capstone): <what>`

Don't just patch — prove.

> **SHIP-QUALITY IS A PROCESS, NOT A STATE.** Systematic edge-case coverage is what separates real features from demos.

## TRIAL

```question
Q: First thing to test after backend+frontend are both built?
A) Edge cases
B) Happy path end-to-end — does the primary user flow work at all?
C) Performance
D) Security
Answer: B
Why: If the happy path is broken, nothing else matters. Confirm the basic flow works, THEN go after edges.
```

```question
Q: You see the user list re-render 50 times when scrolling. Diagnostic tool?
A) Network tab
B) React DevTools → Profiler → record the interaction → see which components re-render and why
C) Console logs
D) Lighthouse
Answer: B
Why: React Profiler shows exactly which components render and what triggered it. Most re-render issues trace to unstable props or missing memo.
```

```question
Q: N+1 query symptom?
A) One slow query
B) Opening one resource triggers many follow-up queries (load user → then 20 separate queries for their 20 bookmarks)
C) Network error
D) Slow connection
Answer: B
Why: N+1 is the classic — one query per item in a list instead of one batched query. Fix with populate, aggregation, or a JOIN.
```

```question
Q: A bug appears intermittently. Next step?
A) Ignore
B) Find reproduction steps first, THEN fix. A fix without reproduction might fix the wrong thing.
C) Fix quickly
D) Rewrite the feature
Answer: B
Why: Flaky bugs often trace to race conditions, network timing, or state order. Reproducing reliably is 80% of the work.
```

```question
Q: Best way to prove a bug won't regress?
A) Test manually after fix
B) Write a failing test that reproduces it, then the fix makes the test pass. The test now guards against regression.
C) Add logging
D) Code review
Answer: B
Why: Tests are the regression shield. If you fix without a test, the bug can sneak back during later refactors.
```

## MISSION

### FIELD MISSION — Ship-Quality

- [ ] Full end-to-end flow works reliably
- [ ] Stress test: empty state, big data, slow network, offline
- [ ] Performance check: React Profiler, Network tab
- [ ] Security pass against the architecture review criteria
- [ ] Every bug reproduced → test written → fixed → test passes
- [ ] Daily standup

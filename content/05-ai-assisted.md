---
id: 5
rank: E
week: 1
day: APR 18
title: AI-Assisted Development
desc: The final boss of Week 1 — learn to wield the new weapon.
reward: 180
---

## LESSON

### The Shift

Developers used to type every character themselves. Now AI tools (Claude Code, Copilot, ChatGPT) generate huge amounts of code on demand. The job has shifted from *writing* code to *directing and verifying* it.

### Three Modes

- **Explain** — ask AI to explain code you don't understand.
- **Generate** — ask AI to write code for a clear, bounded task.
- **Debug** — paste an error and ask for possible causes.

### The Trust-But-Verify Rule

AI will produce *confidently wrong* code. It may invent functions that don't exist, reference APIs from the wrong library, or fix the symptom instead of the bug. ALWAYS:

- Read the code before running it.
- Ask the AI to explain what it wrote — line by line.
- Run tests or manually verify.

> **HUNTER'S CREED:** You are responsible for every line of code you ship. The AI is a tool. You are the hunter.

## TRIAL

```question
Q: What has MOST changed in the developer job with AI tools?
A) Coding is now done without any humans
B) Focus has shifted from typing to directing and verifying code
C) Developers no longer write commit messages
D) Debugging is obsolete
Answer: B
Why: Humans still own correctness. AI accelerates the writing; review and judgment stay with you.
```

```question
Q: Why should you verify AI-generated code?
A) The AI cannot spell
B) AI can produce confidently wrong code
C) AI makes code too perfect
D) AI generates code in the wrong language
Answer: B
Why: AI hallucinates — it invents functions, misremembers APIs. Always verify.
```

```question
Q: What is the BEST use of AI when you do not understand a piece of code?
A) Copy it and hope it works
B) Delete it
C) Ask AI to explain it line by line
D) Rewrite it blindly
Answer: C
Why: Use AI to build your understanding, not replace it.
```

```question
Q: Which is a red flag when AI helps you debug?
A) It asks clarifying questions
B) It points to a specific line
C) It rewrites unrelated working code to "clean up"
D) It cites documentation
Answer: C
Why: Scope creep is dangerous. Fix the bug, don't refactor the codebase to "make it nicer".
```

```question
Q: Who is responsible for bugs in AI-generated code you commit?
A) The AI vendor
B) The tool's parent company
C) You — the developer who committed it
D) Nobody
Answer: C
Why: You committed it. You own it. Trust but verify.
```

## MISSION

### FIELD MISSION — First AI Pair

- [ ] Install Claude Code or open ChatGPT
- [ ] Ask it to write a simple script (e.g., "print the current date in YYYY-MM-DD format in Python")
- [ ] Run the script. Did it work? If not, debug with AI's help
- [ ] Ask AI to explain every line back to you
- [ ] Write your Week 1 reflection: what clicked, what confused you, what excited you

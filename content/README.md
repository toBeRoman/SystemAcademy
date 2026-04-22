# Content format

Each gate (one per curriculum day) is a single Markdown file in this folder. The build script compiles them into `content.js` which the app loads at runtime.

## Workflow

```bash
# Edit a gate
$EDITOR content/01-how-computers-work.md

# Rebuild content.js
node build.mjs
```

That's it. Reload the browser and your changes are live.

## File naming

`NN-slug.md` where `NN` is the gate order (zero-padded). The `id` in frontmatter is what the app uses; the filename just sorts.

## Frontmatter (required)

```yaml
---
id: 1                              # unique integer; order of gates in the dungeon
rank: E                            # E, D, C, B, A, or S
week: 1                            # curriculum week
day: "APR 14"                      # short label shown on the gate card
title: "How Computers Work"        # gate title
desc: "Awaken inside the machine." # one-line tease shown on the gate card
reward: 100                        # base EXP reward (trial ratio + mission bonus scale off this)
---
```

## Body sections

Exactly three H2 sections, in this order:

```markdown
## LESSON
[lesson content here]

## TRIAL
[static fallback questions — only used when no API key is set]

## MISSION
[field work checklist]
```

## Supported Markdown

- **Paragraphs** — normal text
- **Headings** — `### Header` becomes `<h3>▸ Header</h3>` (the arrow is auto-added)
- **Lists** — `- item` for bullets
- **Bold** — `**text**`
- **Inline code** — `` `text` ``
- **Code blocks** — fenced with triple backticks
- **Callouts** — lines starting with `>` become highlighted boxes:
  ```markdown
  > **BEENS CONTEXT:** this is how the Beens app handles auth.
  ```
- **Links** — `[text](url)`

## Mission checklist

In the `## MISSION` section, bullets prefixed with `[ ]` become an interactive checklist:

```markdown
- [ ] Open your terminal
- [ ] Run `pwd` to confirm your location
- [ ] Create a folder: `mkdir trial`
```

Checkboxes persist per-hunter in their save data.

## Trial questions (static fallback)

Static questions are ONLY used when the student has no Claude API key. With a key, the app generates fresh, varied questions (mix of MCQ, scenario, spot-the-flaw, causal, free-response with rubric grading) from the lesson content.

Static question format — one `question` fenced block per question, at least 3:

````markdown
## TRIAL

```question
Q: Which component loses all its data the moment the power goes out?
A) SSD storage
B) RAM
C) CPU
D) Operating system
Answer: B
Why: RAM is volatile — it requires constant power. SSDs and HDDs retain data without power.
```

```question
Q: What does the CPU actually do?
A) Stores user files permanently
B) Executes instructions one at a time, very fast
C) Talks to the internet directly
D) Manages the display
Answer: B
Why: The CPU is the executor. Everything else just feeds it or receives from it.
```
````

## Validation

`node build.mjs` will fail loudly if:
- Required frontmatter is missing
- A section is missing
- Fewer than 3 valid questions parsed
- Question block missing answer or exactly 4 options

## Metadata file (optional)

If you want to customize achievements, ranks, or titles, create `content/_metadata.js` with the three arrays (`ACHIEVEMENTS`, `RANKS`, `TITLES`). The build picks it up automatically. Otherwise the build uses sensible defaults.

---
id: 1
rank: E
week: 1
day: APR 14
title: How Computers Work
desc: Awaken inside the machine. Understand CPU, memory, files — the basement of all software.
reward: 100
---

## LESSON

### The Machine Beneath the Code

Every app you will ever build — including **Beens** — lives on top of the same primitive components. Know them.

- **CPU** — executes instructions. One thing at a time, billions of times per second.
- **RAM** — fast but temporary memory. Loses everything on shutdown.
- **Storage (SSD/HDD)** — slow but permanent. Your files live here.
- **OS** — the referee. Schedules the CPU, guards the RAM, talks to hardware.

### File System

Files live inside folders (directories), which live inside other folders, forming a tree. Every file has a **path** — its address on disk.

- `/Users/you/Desktop/file.txt` — absolute path (starts from the root).
- `./notes/file.txt` — relative path (from where you are now).
- Extensions (`.txt`, `.js`, `.png`) are hints to humans & programs about what's inside.

> **BEENS CONTEXT:** when users upload plan photos, those files live in cloud storage (Firebase), and the database stores only the *path* to them.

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

```question
Q: What is the role of an Operating System?
A) To run websites
B) To coordinate hardware, memory, and processes
C) To replace the CPU
D) To store files in the cloud
Answer: B
Why: The OS is the referee of the entire machine — nothing runs without its permission.
```

```question
Q: Which of these is an ABSOLUTE path?
A) ./notes/today.md
B) ../shared/config
C) /Users/toby/Desktop/plan.txt
D) plan.txt
Answer: C
Why: Absolute paths start at the root (/) and tell you exactly where the file is from anywhere.
```

```question
Q: What does the file extension .js usually indicate?
A) A JPEG image
B) A JavaScript source file
C) A Java bytecode file
D) A JSON configuration
Answer: B
Why: Extensions are conventions. .js = JavaScript. .json = JSON. .java = Java source.
```

## MISSION

### FIELD MISSION — Map Your Dungeon

Open Finder or your file explorer. Complete these tasks:

- [ ] Create a folder called `SystemAcademy/Day1` on your Desktop
- [ ] Inside it, create three subfolders: `notes`, `experiments`, `reference`
- [ ] Create a `summary.txt` in `notes/` and write one paragraph explaining what a computer does and how files are organized
- [ ] Take note of the absolute path to your `summary.txt`

When done, click below to claim your EXP.

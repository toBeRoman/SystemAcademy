---
id: 3
rank: E
week: 1
day: APR 16
title: The Terminal
desc: Stop clicking. Learn to command the machine with words.
reward: 140
---

## LESSON

### Why the Terminal Exists

Before windows and icons, there was only a prompt. The terminal is faster, scriptable, and the only way to talk to most servers.

### Core Commands

- `pwd` — where am I?
- `ls` — what's here?
- `cd folder` — go into a folder
- `cd ..` — go up one level
- `mkdir name` — make a folder
- `touch file.txt` — create an empty file
- `cp a b` — copy a to b
- `mv a b` — move (or rename)
- `rm file` — delete a file (⚠ permanent)
- `cat file` — print file contents

> **DANGER:** `rm -rf /` deletes everything. Without confirmation. There is no recycle bin in the terminal.

## TRIAL

```question
Q: Which command shows what folder you are currently in?
A) ls
B) pwd
C) cd
D) whoami
Answer: B
Why: pwd = Print Working Directory.
```

```question
Q: How do you go up one folder level?
A) cd ..
B) cd up
C) mv ..
D) back
Answer: A
Why: .. is a special reference meaning "the parent directory". cd .. moves up one level.
```

```question
Q: What does `touch notes.md` do?
A) Reads the file
B) Renames the file
C) Creates an empty file if it doesn't exist
D) Deletes the file
Answer: C
Why: touch creates a new empty file, or updates the timestamp on an existing one.
```

```question
Q: What is the difference between `/home/user/docs` and `./docs`?
A) No difference
B) First is absolute from root, second is relative to where you are
C) First is a file, second is a folder
D) Second is faster
Answer: B
Why: Paths starting with / are absolute. Paths starting with . or a name are relative.
```

```question
Q: Which command would MOST dangerously wipe data?
A) ls -la
B) cd /
C) rm -rf ~/Documents
D) cat README.md
Answer: C
Why: rm -rf recursively deletes a directory with no confirmation. Always read rm commands twice.
```

## MISSION

### FIELD MISSION — Terminal Trial

- [ ] Open your terminal (iTerm / Terminal.app)
- [ ] Run `cd ~/Desktop` then `pwd` to confirm your location
- [ ] Create a folder: `mkdir terminal-trial`
- [ ] Inside it, create 3 files: `touch a.txt b.txt c.txt`
- [ ] Rename `b.txt` to `beens.txt` using `mv`
- [ ] Delete `a.txt` using `rm`
- [ ] List contents with `ls -la` and verify

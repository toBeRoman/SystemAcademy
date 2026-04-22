---
id: 16
rank: C
week: 4
day: MAY 5
title: Node.js, Bun & npm
desc: JavaScript escapes the browser. Run scripts, install packages, build tools.
reward: 480
---

## LESSON

### Two Runtimes

- **Node.js** — the original JS-outside-the-browser runtime. Everywhere. Battle-tested.
- **Bun** — a newer, faster runtime. Drops in as a replacement. **Beens uses Bun.**

Both run the same JavaScript. Bun is faster at starting up, installing packages, and running tests.

### npm & Packages

- `package.json` — your project's manifest (dependencies, scripts, version)
- `npm install <pkg>` or `bun install <pkg>` — add a dependency
- `node_modules/` — where dependencies live (never commit)
- `npm run <script>` — run a command defined in `package.json`

### ES Modules vs CommonJS

Two module systems. **Beens uses ESM** — the modern one.

- ESM: `import x from './y.js'` / `export default x`
- CommonJS: `const x = require('./y')` / `module.exports = x`

Your `package.json` needs `"type": "module"` for ESM.

### Hello, CLI

```
// greet.js
const name = process.argv[2] || 'Hunter';
console.log(`System online. Welcome, ${name}.`);
```

Run: `bun greet.js Laurence`

> **BEENS CONTEXT:** the API, scripts, and tests all run on Bun. Package installs are 20x faster than npm. Same ecosystem, same `package.json` — just a faster engine.

## TRIAL

```question
Q: What does `node_modules/` contain?
A) Your source code
B) Downloaded third-party packages
C) Build output
D) Test fixtures
Answer: B
Why: node_modules is where npm/bun install dependencies. It's huge, generated, and should always be in .gitignore.
```

```question
Q: What is `package.json`?
A) The compiled output
B) A manifest describing dependencies, scripts, and metadata
C) A lock file
D) The backup of your code
Answer: B
Why: package.json is your project's definition. Dependencies, scripts, version, author all live here. Committed to git.
```

```question
Q: Which module system does Beens use?
A) CommonJS (require/module.exports)
B) ES Modules (import/export)
C) AMD
D) UMD
Answer: B
Why: Beens uses ESM. package.json has "type": "module". All imports use the `import` syntax.
```

```question
Q: Why might you prefer Bun over Node for a new project?
A) Bun has more packages
B) Bun starts up faster, installs faster, and has built-in features (test runner, bundler)
C) Bun is easier to learn
D) Bun is more compatible with old code
Answer: B
Why: Bun is a drop-in faster alternative. Startup, installs, and tests are noticeably quicker. Packages work from the same npm registry.
```

```question
Q: What does `bun install` do when package.json has dependencies?
A) Uploads your code
B) Downloads and installs listed packages into node_modules
C) Runs your app
D) Compiles to JavaScript
Answer: B
Why: install reads package.json and pulls every dependency into node_modules. Needed before running any code that imports a package.
```

## MISSION

### FIELD MISSION — First Bun Tool

- [ ] Install Node.js (nodejs.org) AND Bun (`curl -fsSL https://bun.sh/install | bash`)
- [ ] Create `cli-tool/` folder, `cd` in, run `bun init`
- [ ] Write `greet.js` that takes a name argument and prints a greeting
- [ ] Install one package (e.g., `bun add chalk`) and use it for colored output
- [ ] In a separate folder, scaffold a React project: `bun create vite my-react-app --template react`
- [ ] Run `bun dev` and see the React starter page

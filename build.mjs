#!/usr/bin/env node
/* =============================================================
   build.mjs — compile content/*.md into content.js
   Run: node build.mjs
   Zero dependencies. Uses Node's built-in fs + path only.
   ============================================================= */

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(new URL('.', import.meta.url).pathname);
const CONTENT_DIR = join(ROOT, 'content');
const OUT = join(ROOT, 'content.js');
const METADATA_FILE = join(CONTENT_DIR, '_metadata.js');

if (!existsSync(CONTENT_DIR)) {
  console.error(`✗ Missing ${CONTENT_DIR}/ directory. Create it and add gate .md files.`);
  process.exit(1);
}

const DEFAULT_METADATA = `const ACHIEVEMENTS = [
  { id: 'first_blood',     name: 'FIRST BLOOD',       desc: 'Complete your first quest', icon: '⚔' },
  { id: 'perfect_trial',   name: 'PERFECT TRIAL',     desc: 'Score 100% on a trial', icon: '✦' },
  { id: 'week1_cleared',   name: 'GATE E-RANK',       desc: 'Clear all Week 1 quests', icon: '◈' },
  { id: 'week2_cleared',   name: 'GATE D-RANK',       desc: 'Clear all Week 2 quests', icon: '◆' },
  { id: 'flawless_hunter', name: 'FLAWLESS HUNTER',   desc: 'Score 100% on 5 different trials', icon: '★' },
  { id: 'awakened',        name: 'AWAKENED',          desc: 'Reach Level 5', icon: '◉' },
  { id: 'monarch',         name: 'SHADOW MONARCH',    desc: 'Clear all 10 quests', icon: '♛' }
];

const RANKS = [
  { name: 'E', minLevel: 1 },
  { name: 'D', minLevel: 4 },
  { name: 'C', minLevel: 7 },
  { name: 'B', minLevel: 10 },
  { name: 'A', minLevel: 13 },
  { name: 'S', minLevel: 16 }
];

const TITLES = [
  { level: 1, title: 'The Awakened' },
  { level: 3, title: 'Novice Hunter' },
  { level: 5, title: 'Rising Hunter' },
  { level: 7, title: 'Seasoned Hunter' },
  { level: 10, title: 'Elite Hunter' },
  { level: 15, title: 'Shadow Monarch' }
];
`;

/* ============== FRONTMATTER PARSER ============== */
function parseFrontmatter(text) {
  if (!text.startsWith('---')) return { meta: {}, body: text };
  const end = text.indexOf('\n---', 3);
  if (end === -1) return { meta: {}, body: text };
  const raw = text.slice(3, end).trim();
  const body = text.slice(end + 4).replace(/^\n/, '');
  const meta = {};
  raw.split('\n').forEach(line => {
    const m = line.match(/^(\w+):\s*(.+)$/);
    if (!m) return;
    let v = m[2].trim();
    if (/^-?\d+$/.test(v)) v = parseInt(v, 10);
    else if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    meta[m[1]] = v;
  });
  return { meta, body };
}

/* ============== SECTION SPLITTER ============== */
// Splits body by H2 headings (## NAME)
function splitSections(body) {
  const sections = {};
  const lines = body.split('\n');
  let current = null;
  let buffer = [];
  const flush = () => {
    if (current) sections[current] = buffer.join('\n').trim();
    buffer = [];
  };
  for (const line of lines) {
    const m = line.match(/^##\s+(.+)$/);
    if (m) {
      flush();
      current = m[1].trim().toUpperCase();
    } else if (current) {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

/* ============== INLINE MARKDOWN ============== */
function inline(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

/* ============== BLOCK MARKDOWN ============== */
// Minimal block parser supporting: paragraphs, ###, lists, fenced code, blockquote callouts, pre code
function toHtml(md, { missionChecklist = false } = {}) {
  const out = [];
  const lines = md.split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (!line.trim()) { i++; continue; }

    // Fenced code block ``` ... ```
    if (line.startsWith('```')) {
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      out.push(`<pre><code>${buf.join('\n')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`);
      continue;
    }

    // H3 (subsection inside lesson/mission)
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const raw = h3[1].trim();
      // Auto-prefix with ▸ if not already present
      const title = raw.startsWith('▸') ? raw : `▸ ${raw}`;
      out.push(`<h3>${inline(title)}</h3>`);
      i++;
      continue;
    }

    // Blockquote callout (supports multi-line)
    if (line.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        buf.push(lines[i].slice(1).trim());
        i++;
      }
      const body = buf.join(' ').trim();
      out.push(`<div class="callout">${inline(body)}</div>`);
      continue;
    }

    // List
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      let isChecklist = missionChecklist && /^[-*]\s+\[[ xX]\]/.test(line);
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^[-*]\s+/, '');
        // Strip checklist marker if present — always unchecked at build time
        itemText = itemText.replace(/^\[[ xX]\]\s*/, '');
        items.push(`<li>${inline(itemText)}</li>`);
        i++;
      }
      const cls = isChecklist ? ' class="mission-checklist"' : '';
      out.push(`<ul${cls}>${items.join('')}</ul>`);
      continue;
    }

    // Paragraph (gather until blank/special)
    const buf = [line];
    i++;
    while (i < lines.length && lines[i].trim() &&
      !/^(###\s|>|```|[-*]\s)/.test(lines[i])) {
      buf.push(lines[i]);
      i++;
    }
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n      ');
}

/* ============== QUESTION BLOCK PARSER ============== */
// Parses a ```question fenced block OR plain Q:/A)/Answer:/Why: format
function parseQuestions(trialMd) {
  const questions = [];
  // match ```question ... ```
  const fenceRe = /```question\n([\s\S]*?)\n```/g;
  let m;
  while ((m = fenceRe.exec(trialMd)) !== null) {
    const block = m[1];
    const q = parseSingleQuestion(block);
    if (q) questions.push(q);
  }
  return questions;
}

function parseSingleQuestion(block) {
  const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
  let qText = '';
  const opts = [];
  let answer = -1;
  let why = '';

  for (const line of lines) {
    const qMatch = line.match(/^Q:\s*(.+)$/i);
    const optMatch = line.match(/^([A-D])\)\s*(.+)$/);
    const ansMatch = line.match(/^Answer:\s*([A-D])$/i);
    const whyMatch = line.match(/^Why:\s*(.+)$/i);

    if (qMatch) qText = qMatch[1];
    else if (optMatch) opts.push(optMatch[2]);
    else if (ansMatch) answer = 'ABCD'.indexOf(ansMatch[1].toUpperCase());
    else if (whyMatch) why = whyMatch[1];
    else if (qText && opts.length === 0) qText += ' ' + line; // multi-line question
    else if (why) why += ' ' + line; // multi-line why
  }

  if (!qText || opts.length !== 4 || answer < 0) return null;
  return { q: qText, opts, ans: answer, why };
}

/* ============== MAIN ============== */
const files = readdirSync(CONTENT_DIR)
  .filter(f => f.endsWith('.md') && !f.startsWith('_') && f.toLowerCase() !== 'readme.md')
  .sort();

if (files.length === 0) {
  console.error('✗ No .md gates found in content/. Add files like 01-topic.md.');
  process.exit(1);
}

const gates = [];
const errors = [];

for (const file of files) {
  const path = join(CONTENT_DIR, file);
  const raw = readFileSync(path, 'utf8');
  const { meta, body } = parseFrontmatter(raw);

  const required = ['id', 'rank', 'week', 'day', 'title', 'desc', 'reward'];
  const missing = required.filter(k => meta[k] === undefined);
  if (missing.length) {
    errors.push(`${file}: missing frontmatter: ${missing.join(', ')}`);
    continue;
  }

  const sections = splitSections(body);
  if (!sections.LESSON)  errors.push(`${file}: missing ## LESSON section`);
  if (!sections.TRIAL)   errors.push(`${file}: missing ## TRIAL section`);
  if (!sections.MISSION) errors.push(`${file}: missing ## MISSION section`);
  if (errors.length && errors[errors.length - 1]?.startsWith(file)) continue;

  const lesson  = toHtml(sections.LESSON);
  const mission = toHtml(sections.MISSION, { missionChecklist: true });
  const trial   = parseQuestions(sections.TRIAL);

  if (trial.length < 3) {
    errors.push(`${file}: only ${trial.length} valid question(s) parsed — need at least 3`);
    continue;
  }

  gates.push({
    id: meta.id,
    rank: meta.rank,
    week: meta.week,
    day: meta.day,
    title: meta.title,
    desc: meta.desc,
    reward: meta.reward,
    lesson, trial, mission
  });
}

if (errors.length) {
  console.error('BUILD FAILED:\n' + errors.map(e => '  ✗ ' + e).join('\n'));
  process.exit(1);
}

gates.sort((a, b) => a.id - b.id);

// Load metadata (ACHIEVEMENTS, RANKS, TITLES) — either from _metadata.js or fall back
let metaBlock = '';
if (existsSync(METADATA_FILE)) {
  metaBlock = readFileSync(METADATA_FILE, 'utf8').trim() + '\n';
} else {
  metaBlock = DEFAULT_METADATA;
}

const header = `/* =============================================================
   content.js — GENERATED from content/*.md by build.mjs
   DO NOT EDIT BY HAND. Edit the Markdown files and run \`node build.mjs\`.
   ============================================================= */\n\n`;

// Keep JSON.stringify output as-is — it emits valid JS double-quoted strings
// with proper \n / \" / \\ escaping. Converting to template literals is error-prone
// (code snippets in lessons can contain ${...} which gets interpolated).
const gatesJs = 'const GATES = ' + JSON.stringify(gates, null, 2) + ';\n\n';

writeFileSync(OUT, header + gatesJs + metaBlock);

console.log(`✓ Built ${gates.length} gates from ${files.length} file(s) → content.js`);
gates.forEach(g => console.log(`  ${g.rank}-rank  Week ${g.week}  #${g.id}  ${g.title}  (${g.trial.length} Qs)`));

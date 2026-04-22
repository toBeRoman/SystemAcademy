/* =============================================================
   core.js — shared state, constants, utilities
   Loaded early. All other modules assume these globals exist.
   ============================================================= */

const ROSTER_KEY = 'system_academy_roster';
const CURRENT_KEY = 'system_academy_current';
const SAVE_PREFIX = 'system_academy_save_';
const LEGACY_KEY = 'system_academy_save_v1';

// Debug bypass — hunter name that unlocks all gates (Solo Leveling deep-cut reference)
const CHEAT_NAME = "X-X!V''Q";
function isCheatHunter() {
  return currentPlayer && currentPlayer.name === CHEAT_NAME;
}

const defaultState = {
  name: '',
  level: 1,
  xp: 0,
  xpToNext: 100,
  stats: { STR: 10, INT: 10, PER: 10, AGI: 10, VIT: 10 },
  cleared: [],
  bestScores: {},
  achievements: [],
  perfectCount: 0,
  frPassCount: 0,
  frAttempts: [],
  trialHistory: [],
  missionProgress: {},
  reportedQuestions: []
};

/* Shared mutable state — read/written across modules */
let state = { ...defaultState };
let currentGate = null;
let currentPlayer = null;
let trialQuestions = null;
let trialAnswers = {};
let trialLocked = {};

const trialCache = new Map();   // gateId -> questions[] | 'loading' | 'error'

let chatHistory = [];
let chatBusy = false;

let notifQueue = [];
let notifShowing = false;

/* ============== PARTICLES ============== */
function initParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = (8 + Math.random() * 12) + 's';
    s.style.animationDelay = (-Math.random() * 20) + 's';
    s.style.opacity = 0.3 + Math.random() * 0.6;
    s.style.width = s.style.height = (1 + Math.random() * 2) + 'px';
    container.appendChild(s);
  }
}

/* ============== SCREEN NAV ============== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.Music) Music.setScreen(id);
}

/* ============== RANKS / TITLES ============== */
function getRank(level) {
  let r = RANKS[0];
  for (const x of RANKS) if (level >= x.minLevel) r = x;
  return r.name;
}
function getTitle(level) {
  let t = TITLES[0].title;
  for (const x of TITLES) if (level >= x.level) t = x.title;
  return t;
}

/* ============== XP / LEVEL ============== */
function grantXP(amount) {
  state.xp += amount;
  let leveledUp = false;
  while (state.xp >= state.xpToNext) {
    state.xp -= state.xpToNext;
    state.level += 1;
    state.xpToNext = Math.round(100 * Math.pow(1.18, state.level - 1));
    leveledUp = true;
    const stat = ['STR','INT','PER','AGI','VIT'][(state.level) % 5];
    state.stats[stat] = (state.stats[stat] || 10) + 2;
    state.stats.INT = (state.stats.INT || 10) + 1;
  }
  saveState();
  return leveledUp;
}

/* ============== UTIL ============== */
function escapeHtml(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c])
  );
}
function formatDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  const now = new Date();
  const diff = (now - d) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' });
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

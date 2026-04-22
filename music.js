/* =============================================================
   music.js — Solo Leveling soundtrack manager
   Background music per screen + one-shot moment music with duck.
   Uses HTML5 <audio> elements. Lazy-created. Autoplay-safe.
   ============================================================= */

const MUSIC_KEY = 'system_academy_music';
const DEFAULT_MUSIC = { muted: false, volume: 0.35 };

const TRACKS = {
  opening:       'solo-leveling-opening-made-with-Voicemod.mp3',
  season2:       'solo-leveling-season-2-opening-part-1.-made-with-Voicemod.mp3',
  darkAria:      'solo-leveling-dark-aria-made-with-Voicemod.mp3',
  darkAriaPart1: 'solo-leveling-dark-aria-part1-made-with-Voicemod.mp3'
};

// Which track plays on which screen
const SCREEN_MUSIC = {
  roster: 'opening',
  intro:  'opening',
  hub:    'season2',
  quest:  'season2'
};

// Cached audio elements keyed by track name
const audioEls = {};

let bgEl = null;
let bgKey = null;
let oneShotEl = null;
let preDuckBgVol = null;

function getSettings() {
  try {
    const raw = localStorage.getItem(MUSIC_KEY);
    return { ...DEFAULT_MUSIC, ...(raw ? JSON.parse(raw) : {}) };
  } catch { return { ...DEFAULT_MUSIC }; }
}
function setSettings(patch) {
  const s = { ...getSettings(), ...patch };
  localStorage.setItem(MUSIC_KEY, JSON.stringify(s));
  if (bgEl && !s.muted) bgEl.volume = s.volume;
  if (s.muted) stopAll();
  return s;
}

function getOrCreate(key) {
  if (audioEls[key]) return audioEls[key];
  const a = new Audio(TRACKS[key]);
  a.preload = 'auto';
  a.loop = false;
  audioEls[key] = a;
  return a;
}

/* ============== FADE HELPERS ============== */
function fadeTo(audio, target, ms) {
  if (!audio) return Promise.resolve();
  return new Promise(resolve => {
    const start = audio.volume;
    const steps = 24;
    const dt = Math.max(8, ms / steps);
    let i = 0;
    const iv = setInterval(() => {
      i++;
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * (i / steps)));
      if (i >= steps) { clearInterval(iv); resolve(); }
    }, dt);
  });
}

async function fadeOutAndStop(audio, ms = 800) {
  if (!audio) return;
  await fadeTo(audio, 0, ms);
  audio.pause();
  audio.currentTime = 0;
}

/* ============== BACKGROUND ============== */
function setScreen(id) {
  const { muted, volume } = getSettings();
  if (muted) return;

  const key = SCREEN_MUSIC[id];
  if (!key) return;

  // Already playing the right track — noop
  if (bgKey === key && bgEl && !bgEl.paused) return;

  const oldBg = bgEl;
  const next = getOrCreate(key);
  next.loop = true;
  next.volume = 0;

  const playPromise = next.play();
  bgEl = next;
  bgKey = key;

  if (playPromise?.catch) {
    // Autoplay blocked — silently. Will retry on next screen change after user gesture.
    playPromise.catch(() => {});
  }

  fadeTo(next, volume, 1200);
  if (oldBg && oldBg !== next) fadeOutAndStop(oldBg, 800);
}

function stopAll() {
  if (bgEl) fadeOutAndStop(bgEl, 400);
  if (oneShotEl) fadeOutAndStop(oneShotEl, 400);
  bgEl = null; bgKey = null; oneShotEl = null;
}

/* ============== ONE-SHOT MOMENT MUSIC ============== */
// Plays a moment track at full volume, ducks the background for its duration,
// then restores. Used for quest clear (Dark Aria), level up (Dark Aria Part 1).
async function playOneShot(key, { durationMs = 10000, volumeBoost = 1.0 } = {}) {
  const { muted, volume } = getSettings();
  if (muted) return;

  // If a one-shot is already playing, stop it first
  if (oneShotEl) {
    await fadeOutAndStop(oneShotEl, 300);
    oneShotEl = null;
  }

  const a = getOrCreate(key);
  a.loop = false;
  a.currentTime = 0;
  a.volume = 0;

  const playPromise = a.play();
  if (playPromise?.catch) playPromise.catch(() => {});
  oneShotEl = a;

  // Duck the background
  if (bgEl) {
    preDuckBgVol = bgEl.volume;
    fadeTo(bgEl, Math.max(0.05, preDuckBgVol * 0.15), 400);
  }

  // One-shot at boosted volume
  const target = Math.min(1, volume * 1.6 * volumeBoost);
  await fadeTo(a, target, 300);

  // Let it play for durationMs, then fade out
  setTimeout(async () => {
    if (oneShotEl !== a) return;  // got overridden
    await fadeOutAndStop(a, 1200);
    oneShotEl = null;
    // Restore background
    if (bgEl && preDuckBgVol != null) {
      fadeTo(bgEl, preDuckBgVol, 1500);
      preDuckBgVol = null;
    }
  }, durationMs);
}

/* ============== AUTOPLAY ARM ============== */
// On first user gesture, try to start background music for current screen.
function armAutoInit() {
  const arm = () => {
    // Re-trigger setScreen for whichever screen is active
    const active = document.querySelector('.screen.active');
    if (active) setScreen(active.id);
    document.removeEventListener('pointerdown', arm);
    document.removeEventListener('keydown', arm);
  };
  document.addEventListener('pointerdown', arm, { once: true });
  document.addEventListener('keydown', arm, { once: true });
}

/* ============== EXPORT ============== */
window.Music = {
  setScreen,
  playOneShot,
  stopAll,
  getSettings,
  setSettings,
  armAutoInit,
  TRACKS
};

armAutoInit();

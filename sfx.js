/* =============================================================
   sfx.js — Procedural Solo-Leveling-style audio
   All sounds synthesized via Web Audio API (no files).
   Lazy-init on first user interaction (autoplay compliance).
   ============================================================= */

const SFX_SETTINGS_KEY = 'system_academy_audio';
const DEFAULT_AUDIO = { muted: false, volume: 0.5, ambient: false };

let ctx = null;
let master = null;
let ambientNodes = null;

function getAudioSettings() {
  try {
    const raw = localStorage.getItem(SFX_SETTINGS_KEY);
    return { ...DEFAULT_AUDIO, ...(raw ? JSON.parse(raw) : {}) };
  } catch { return { ...DEFAULT_AUDIO }; }
}
function setAudioSettings(patch) {
  const s = { ...getAudioSettings(), ...patch };
  localStorage.setItem(SFX_SETTINGS_KEY, JSON.stringify(s));
  if (master) master.gain.value = s.muted ? 0 : s.volume;
  if (s.ambient && ctx) startAmbient(); else stopAmbient();
  return s;
}

function initCtx() {
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    const s = getAudioSettings();
    master.gain.value = s.muted ? 0 : s.volume;
    master.connect(ctx.destination);
    if (s.ambient) startAmbient();
  } catch {}
  return ctx;
}

// Auto-init on first user interaction (satisfies browser autoplay policy)
function armAutoInit() {
  const arm = () => {
    initCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    document.removeEventListener('pointerdown', arm);
    document.removeEventListener('keydown', arm);
  };
  document.addEventListener('pointerdown', arm, { once: false });
  document.addEventListener('keydown', arm, { once: false });
}

/* ============== BUILDING BLOCKS ============== */
function env(node, { attack = 0.005, decay = 0.15, sustain = 0.0, release = 0.1, peak = 1.0 }) {
  const now = ctx.currentTime;
  const g = node.gain;
  g.cancelScheduledValues(now);
  g.setValueAtTime(0.0001, now);
  g.exponentialRampToValueAtTime(peak, now + attack);
  g.exponentialRampToValueAtTime(Math.max(sustain, 0.0001), now + attack + decay);
  g.exponentialRampToValueAtTime(0.0001, now + attack + decay + release);
  return now + attack + decay + release;
}

function tone({ freq, type = 'sine', dur = 0.18, peak = 0.5, attack = 0.005, decay, release, delay = 0, glide, filter }) {
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (glide) osc.frequency.exponentialRampToValueAtTime(glide, start + dur);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, start);
  const a = attack;
  const d = decay ?? dur * 0.35;
  const r = release ?? dur * 0.5;
  g.gain.exponentialRampToValueAtTime(peak, start + a);
  g.gain.exponentialRampToValueAtTime(peak * 0.5, start + a + d);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur + r);

  let last = g;
  if (filter) {
    const f = ctx.createBiquadFilter();
    f.type = filter.type || 'lowpass';
    f.frequency.setValueAtTime(filter.freq || 4000, start);
    if (filter.sweepTo) f.frequency.exponentialRampToValueAtTime(filter.sweepTo, start + dur);
    f.Q.value = filter.q ?? 1;
    g.connect(f);
    last = f;
  }

  osc.connect(g);
  last.connect(master);
  osc.start(start);
  osc.stop(start + dur + r + 0.05);
}

function noise({ dur = 0.2, peak = 0.3, filter, delay = 0 }) {
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const bufferSize = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(peak, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  let last = g;
  if (filter) {
    const f = ctx.createBiquadFilter();
    f.type = filter.type || 'bandpass';
    f.frequency.setValueAtTime(filter.freq || 2000, start);
    if (filter.sweepTo) f.frequency.exponentialRampToValueAtTime(filter.sweepTo, start + dur);
    f.Q.value = filter.q ?? 1;
    g.connect(f);
    last = f;
  }

  src.connect(g);
  last.connect(master);
  src.start(start);
  src.stop(start + dur + 0.05);
}

/* ============== SOUND LIBRARY ============== */

// The iconic System notification "ding" — bright high sine with slight rise
function sfxNotify() {
  if (!ensure()) return;
  tone({ freq: 1318.51, type: 'sine',     dur: 0.22, peak: 0.35, glide: 1760.00 });
  tone({ freq: 2637.02, type: 'sine',     dur: 0.5,  peak: 0.18, delay: 0.04 });
  tone({ freq: 880.00,  type: 'triangle', dur: 0.4,  peak: 0.12, delay: 0.08 });
}

// Shorter variant used for smaller pops
function sfxPing() {
  if (!ensure()) return;
  tone({ freq: 1760, type: 'sine', dur: 0.12, peak: 0.28, glide: 2200 });
}

// Button click — crisp, soft
function sfxClick() {
  if (!ensure()) return;
  tone({ freq: 1200, type: 'square', dur: 0.04, peak: 0.08, attack: 0.001, filter: { type:'lowpass', freq: 3000 } });
  tone({ freq: 2000, type: 'sine',   dur: 0.05, peak: 0.08, delay: 0.005 });
}

// Hover (subtle)
function sfxHover() {
  if (!ensure()) return;
  tone({ freq: 2400, type: 'sine', dur: 0.03, peak: 0.04 });
}

// Correct answer — positive chime
function sfxCorrect() {
  if (!ensure()) return;
  tone({ freq: 783.99, type: 'sine', dur: 0.15, peak: 0.3 });              // G5
  tone({ freq: 1046.50, type: 'sine', dur: 0.3, peak: 0.28, delay: 0.08 }); // C6
}

// Wrong answer — dissonant descending
function sfxWrong() {
  if (!ensure()) return;
  tone({ freq: 277.18, type: 'sawtooth', dur: 0.22, peak: 0.2, filter: { type:'lowpass', freq: 1500 } });
  tone({ freq: 220.00, type: 'sawtooth', dur: 0.35, peak: 0.18, delay: 0.08, filter: { type:'lowpass', freq: 1200 } });
  noise({ dur: 0.2, peak: 0.08, filter: { type: 'highpass', freq: 1800 } });
}

// Gate open — portal whoosh, filter sweep + noise
function sfxOpenGate() {
  if (!ensure()) return;
  noise({ dur: 0.7, peak: 0.18, filter: { type:'bandpass', freq: 200, sweepTo: 4000, q: 4 } });
  tone({ freq: 110, type: 'sawtooth', dur: 0.6, peak: 0.2, glide: 330, filter: { type:'lowpass', freq: 800, sweepTo: 3000 } });
  tone({ freq: 523.25, type: 'sine', dur: 0.4, peak: 0.12, delay: 0.3 });
}

// Quest cleared — triumphant ascending arpeggio
function sfxQuestCleared() {
  if (!ensure()) return;
  const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5 E5 G5 C6 E6
  notes.forEach((n, i) => tone({ freq: n, type: 'sine', dur: 0.25, peak: 0.28, delay: i * 0.09 }));
  tone({ freq: 130.81, type: 'triangle', dur: 0.8, peak: 0.18 }); // low root
}

// Level up — huge, two-layer
function sfxLevelUp() {
  if (!ensure()) return;
  // bass swell
  tone({ freq: 65.41, type: 'sawtooth', dur: 1.2, peak: 0.22, glide: 130.81, filter: { type:'lowpass', freq: 600, sweepTo: 2000 } });
  // rising arpeggio on top
  const notes = [392, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
  notes.forEach((n, i) => tone({ freq: n, type: 'sine', dur: 0.22, peak: 0.26, delay: i * 0.07 }));
  // sparkle on top
  setTimeout(() => {
    if (!ctx) return;
    tone({ freq: 2093, type: 'sine', dur: 0.6, peak: 0.22 });
    tone({ freq: 2637, type: 'sine', dur: 0.7, peak: 0.18, delay: 0.05 });
  }, 500);
}

// Achievement unlock — mystical chord
function sfxAchievement() {
  if (!ensure()) return;
  // Open fifth + octave shimmer
  tone({ freq: 261.63, type: 'sine', dur: 0.9, peak: 0.18 }); // C4
  tone({ freq: 392.00, type: 'sine', dur: 0.9, peak: 0.16 }); // G4
  tone({ freq: 523.25, type: 'sine', dur: 0.9, peak: 0.16 }); // C5
  tone({ freq: 1046.5, type: 'sine', dur: 0.9, peak: 0.12, delay: 0.15 });
  tone({ freq: 1567.98, type: 'sine', dur: 0.7, peak: 0.1, delay: 0.3 });
}

// Glitch / System error
function sfxGlitch() {
  if (!ensure()) return;
  noise({ dur: 0.08, peak: 0.22, filter: { type:'bandpass', freq: 800, q: 5 } });
  tone({ freq: 150, type: 'square', dur: 0.07, peak: 0.2, delay: 0.02 });
  tone({ freq: 90, type: 'square', dur: 0.1, peak: 0.18, delay: 0.09 });
  noise({ dur: 0.06, peak: 0.15, filter: { type:'bandpass', freq: 2400, q: 3 }, delay: 0.14 });
}

// Typewriter tick
function sfxType() {
  if (!ensure()) return;
  const f = 1800 + Math.random() * 600;
  tone({ freq: f, type: 'square', dur: 0.012, peak: 0.04 });
}

// Tab change / switch
function sfxSwitch() {
  if (!ensure()) return;
  tone({ freq: 600, type: 'sine', dur: 0.08, peak: 0.14, glide: 900 });
  tone({ freq: 1200, type: 'sine', dur: 0.06, peak: 0.1, delay: 0.03 });
}

// Free-response "Understanding confirmed" chord
function sfxPass() {
  if (!ensure()) return;
  const notes = [440, 554.37, 659.25, 880];  // A-C#-E-A major
  notes.forEach((n, i) => tone({ freq: n, type: 'sine', dur: 0.8, peak: 0.22, delay: i * 0.05 }));
}

// Free-response "Understanding incomplete"
function sfxFail() {
  if (!ensure()) return;
  tone({ freq: 329.63, type: 'sawtooth', dur: 0.4, peak: 0.18, glide: 220, filter: { type:'lowpass', freq: 1200 } });
  noise({ dur: 0.25, peak: 0.08, filter: { type:'highpass', freq: 1400 } });
}

/* ============== AMBIENT DRONE ============== */
function startAmbient() {
  if (!ctx || ambientNodes) return;
  const now = ctx.currentTime;

  const baseFreq = 55; // A1
  const voices = [];

  // Slow pad — detuned triangle chord
  [baseFreq, baseFreq * 1.5, baseFreq * 2.0].forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = f + (i - 1) * 0.3;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.03, now + 2);

    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 900;

    // slow LFO on filter
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05 + i * 0.02;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 300;
    lfo.connect(lfoGain);
    lfoGain.connect(filt.frequency);

    osc.connect(g);
    g.connect(filt);
    filt.connect(master);

    osc.start();
    lfo.start();
    voices.push({ osc, lfo, g });
  });

  ambientNodes = { voices };
}
function stopAmbient() {
  if (!ambientNodes || !ctx) return;
  const now = ctx.currentTime;
  ambientNodes.voices.forEach(v => {
    v.g.gain.cancelScheduledValues(now);
    v.g.gain.setValueAtTime(v.g.gain.value, now);
    v.g.gain.linearRampToValueAtTime(0, now + 1);
    v.osc.stop(now + 1.1);
    v.lfo.stop(now + 1.1);
  });
  ambientNodes = null;
}

/* ============== MISC ============== */
function ensure() {
  if (!ctx) return false;
  if (ctx.state === 'suspended') ctx.resume();
  return true;
}

// Auto-wire sound to buttons after DOM ready
function wireButtonSounds() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.sys-btn');
    if (btn) sfxClick();
    const tab = e.target.closest('.tab');
    if (tab) sfxSwitch();
    const opt = e.target.closest('.trial-opt:not(.disabled)');
    if (opt) sfxClick();
    const gate = e.target.closest('.gate:not(.locked)');
    if (gate) sfxOpenGate();
    const rosterCard = e.target.closest('.roster-card');
    if (rosterCard && !e.target.classList.contains('rc-delete')) sfxSwitch();
  }, true);
}

/* ============== EXPORT ============== */
window.SFX = {
  initCtx, armAutoInit, wireButtonSounds,
  getAudioSettings, setAudioSettings,
  notify: sfxNotify,
  ping: sfxPing,
  click: sfxClick,
  hover: sfxHover,
  correct: sfxCorrect,
  wrong: sfxWrong,
  openGate: sfxOpenGate,
  questCleared: sfxQuestCleared,
  levelUp: sfxLevelUp,
  achievement: sfxAchievement,
  glitch: sfxGlitch,
  type: sfxType,
  switch: sfxSwitch,
  pass: sfxPass,
  fail: sfxFail,
  startAmbient, stopAmbient
};

armAutoInit();

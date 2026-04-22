/* =============================================================
   trial.js — gate/quest flow: open, lesson, trial, mission, report
   ============================================================= */

/* ============== OPEN GATE ============== */
function openGate(gate) {
  currentGate = gate;
  trialQuestions = null;
  trialAnswers = {};
  trialLocked = {};
  chatHistory = [];
  chatBusy = false;

  document.getElementById('questId').textContent = `QUEST #${String(gate.id).padStart(2,'0')}`;
  document.getElementById('questReward').textContent = `+${gate.reward} EXP`;
  document.getElementById('questTitle').textContent = gate.title.toUpperCase();
  document.getElementById('questSubtitle').textContent = gate.desc;
  document.getElementById('lessonBody').innerHTML = gate.lesson;
  document.getElementById('missionBody').innerHTML = gate.mission;

  // Restore mission checklist progress
  const saved = (state.missionProgress || {})[gate.id] || [];
  document.querySelectorAll('#missionBody .mission-checklist li').forEach((li, i) => {
    li.classList.toggle('done', !!saved[i]);
  });

  document.getElementById('trialBody').innerHTML = '';
  document.getElementById('trialLoading').style.display = 'none';
  document.getElementById('trialError').style.display = 'none';
  document.getElementById('trialControls').style.display = 'none';

  resetTutorChat();

  activateTab('lesson');
  showScreen('quest');

  // Preload THIS gate's trial in the background while they read.
  preloadTrial(gate.id);
}

function activateTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === 'tab-' + tab));
  if (tab === 'trial' && !trialQuestions) {
    loadTrial();
  }
}

/* ============== TRIAL LOADING ============== */
async function loadTrial({ regenerate = false } = {}) {
  const useDynamic = SystemAPI.hasKey() && SystemAPI.getSettings().useDynamic;
  const body = document.getElementById('trialBody');
  const loading = document.getElementById('trialLoading');
  const err = document.getElementById('trialError');
  const controls = document.getElementById('trialControls');

  body.innerHTML = '';
  err.style.display = 'none';
  controls.style.display = 'none';

  if (!useDynamic) {
    trialQuestions = staticToCommon(currentGate.trial);
    renderTrialQuestions();
    controls.style.display = 'flex';
    return;
  }

  trialAnswers = {};
  trialLocked = {};

  if (regenerate) trialCache.delete(currentGate.id);

  const cached = trialCache.get(currentGate.id);

  if (Array.isArray(cached)) {
    trialQuestions = cached;
    renderTrialQuestions();
    controls.style.display = 'flex';
    if (window.SFX) SFX.ping();
    return;
  }

  if (cached === 'loading') {
    if (window.SFX) SFX.ping();
    loading.style.display = 'block';
    document.getElementById('loadingSub').textContent = 'Trial is already being prepared. Stand by, Hunter.';
    const poll = setInterval(() => {
      const v = trialCache.get(currentGate.id);
      if (Array.isArray(v)) {
        clearInterval(poll);
        loading.style.display = 'none';
        trialQuestions = v;
        renderTrialQuestions();
        controls.style.display = 'flex';
      } else if (v === 'error') {
        clearInterval(poll);
        loading.style.display = 'none';
        trialQuestions = staticToCommon(currentGate.trial);
        renderTrialQuestions();
        controls.style.display = 'flex';
      }
    }, 200);
    return;
  }

  if (window.SFX) SFX.ping();
  loading.style.display = 'block';
  document.getElementById('loadingSub').textContent = regenerate
    ? 'Generating a fresh trial. Questions will differ from last time.'
    : 'Generating a unique trial for this topic. Stand by, Hunter.';

  try {
    trialCache.set(currentGate.id, 'loading');
    updatePreloadUI();
    const questions = await SystemAPI.generateTrial(currentGate);
    trialCache.set(currentGate.id, questions);
    trialQuestions = questions;
    loading.style.display = 'none';
    renderTrialQuestions();
    controls.style.display = 'flex';
    updatePreloadUI();
  } catch (e) {
    trialCache.set(currentGate.id, 'error');
    loading.style.display = 'none';
    err.style.display = 'block';
    err.innerHTML = `
      <strong>[ SYSTEM ERROR ]</strong>
      ${escapeHtml(e.message || 'Unknown error.')}
      <div style="margin-top:10px; font-size:0.85rem; color:var(--muted);">
        Falling back to static questions. Check your API key in settings to retry dynamic generation.
      </div>
    `;
    trialQuestions = staticToCommon(currentGate.trial);
    renderTrialQuestions();
    controls.style.display = 'flex';
    updatePreloadUI();
  }
}

/* ============== PRELOAD ============== */
async function preloadTrial(gateId) {
  const useDynamic = SystemAPI.hasKey() && SystemAPI.getSettings().useDynamic;
  if (!useDynamic) return;
  if (trialCache.has(gateId)) return;

  const gate = GATES.find(g => g.id === gateId);
  if (!gate) return;

  trialCache.set(gateId, 'loading');
  updatePreloadUI();
  try {
    const questions = await SystemAPI.generateTrial(gate);
    trialCache.set(gateId, questions);
  } catch (e) {
    trialCache.set(gateId, 'error');
  }
  updatePreloadUI();
}

function updatePreloadUI() {
  const badge = document.getElementById('preloadBadge');
  if (!badge) return;

  const loadingIds = [];
  const readyIds = [];
  for (const [id, v] of trialCache.entries()) {
    if (v === 'loading') loadingIds.push(id);
    else if (Array.isArray(v)) readyIds.push(id);
  }

  const useDynamic = SystemAPI.hasKey() && SystemAPI.getSettings().useDynamic;
  if (!useDynamic) {
    badge.style.display = 'none';
    return;
  }

  if (loadingIds.length > 0) {
    badge.style.display = 'inline-flex';
    badge.classList.remove('ready');
    const g = GATES.find(x => x.id === loadingIds[0]);
    document.getElementById('preloadText').textContent =
      `PRELOADING TRIAL: ${(g?.title || '').toUpperCase()}`;
  } else if (readyIds.length > 0) {
    badge.style.display = 'inline-flex';
    badge.classList.add('ready');
    document.getElementById('preloadText').textContent =
      `◉ ${readyIds.length} TRIAL${readyIds.length > 1 ? 'S' : ''} READY`;
  } else {
    badge.style.display = 'none';
  }

  document.querySelectorAll('.gate').forEach(el => {
    const existing = el.querySelector('.gate-ready');
    if (existing) existing.remove();
  });
  readyIds.forEach(id => {
    const card = document.querySelector(`.gate[data-gate-id="${id}"]`);
    if (card && !card.classList.contains('cleared')) {
      const tag = document.createElement('div');
      tag.className = 'gate-ready';
      tag.textContent = 'READY';
      card.appendChild(tag);
    }
  });
}

function staticToCommon(staticTrial) {
  return staticTrial.map(q => ({
    type: 'mcq_recall',
    question: q.q,
    options: q.opts,
    correctIndex: q.ans,
    explanation: q.why
  }));
}

/* ============== RENDER QUESTIONS ============== */
const TYPE_LABELS = {
  mcq_recall:   { label: 'RECALL',    cls: 't-recall' },
  mcq_scenario: { label: 'SCENARIO',  cls: 't-scenario' },
  spot_flaw:    { label: 'SPOT FLAW', cls: 't-flaw' },
  mcq_causal:   { label: 'CAUSAL',    cls: 't-causal' },
  free_response:{ label: 'FREE RESP', cls: 't-free' }
};

function renderTrialQuestions() {
  const body = document.getElementById('trialBody');
  body.innerHTML = '';
  trialQuestions.forEach((q, qi) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'trial-q';
    const typeInfo = TYPE_LABELS[q.type] || TYPE_LABELS.mcq_recall;
    qDiv.dataset.qi = qi;

    const head = `
      <div class="trial-q-head">
        QUESTION ${String(qi+1).padStart(2,'0')} / ${String(trialQuestions.length).padStart(2,'0')}
        <span class="type-badge ${typeInfo.cls}">${typeInfo.label}</span>
        <button class="report-btn" data-qi="${qi}" title="Report this question">⚐ REPORT</button>
      </div>
      <div class="trial-q-text">${escapeHtml(q.question)}</div>
      ${q.context ? `<div class="flaw-context">${escapeHtml(q.context)}</div>` : ''}
    `;

    if (q.type === 'free_response') {
      qDiv.innerHTML = head + `
        <div class="fr-wrap">
          <textarea class="fr-textarea" placeholder="Answer in your own words. The System grades for understanding, not wording." data-qi="${qi}"></textarea>
          <div>
            <button class="sys-btn primary fr-submit" data-qi="${qi}">SUBMIT FOR JUDGMENT</button>
          </div>
          <div class="fr-grading" data-qi="${qi}" style="display:none;">
            <span class="dot-pulse"></span>
            <span>THE SYSTEM IS EVALUATING YOUR ANSWER...</span>
          </div>
          <div class="fr-result" data-qi="${qi}" style="display:none;"></div>
        </div>
      `;
    } else {
      qDiv.innerHTML = head + `
        <div class="trial-options" data-qi="${qi}"></div>
        <div class="trial-feedback" style="display:none;"></div>
      `;
      const optsDiv = qDiv.querySelector('.trial-options');
      q.options.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'trial-opt';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleMCQAnswer(qi, oi, qDiv));
        optsDiv.appendChild(btn);
      });
    }
    body.appendChild(qDiv);
  });

  body.querySelectorAll('.fr-submit').forEach(btn => {
    btn.addEventListener('click', () => handleFreeResponse(parseInt(btn.dataset.qi, 10)));
  });

  body.querySelectorAll('.report-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.classList.contains('reported')) return;
      openReportMenu(btn, parseInt(btn.dataset.qi, 10));
    });
  });

  const summary = document.createElement('div');
  summary.id = 'trialSummary';
  summary.style.display = 'none';
  body.appendChild(summary);
}

/* ============== REPORT QUESTION ============== */
const REPORT_REASONS = [
  { key: 'wrong_answer', label: 'Wrong correct answer' },
  { key: 'ambiguous',    label: 'Ambiguous / unclear' },
  { key: 'off_topic',    label: 'Off-topic for this lesson' },
  { key: 'too_easy',     label: 'Too easy / trivial' },
  { key: 'too_hard',     label: 'Too hard / unfair' },
  { key: 'typo',         label: 'Typo or formatting issue' },
  { key: 'other',        label: 'Other' }
];

function openReportMenu(anchor, qi) {
  document.querySelectorAll('.report-menu').forEach(m => m.remove());

  const menu = document.createElement('div');
  menu.className = 'report-menu';
  menu.innerHTML = REPORT_REASONS.map(r =>
    `<button data-reason="${r.key}">${r.label}</button>`).join('');

  const rect = anchor.getBoundingClientRect();
  menu.style.top = (rect.bottom + window.scrollY + 4) + 'px';
  menu.style.left = Math.max(8, rect.right - 220 + window.scrollX) + 'px';
  document.body.appendChild(menu);

  menu.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    submitReport(qi, btn.dataset.reason);
    anchor.classList.add('reported');
    anchor.textContent = '⚐ REPORTED';
    menu.remove();
  });

  setTimeout(() => {
    const dismiss = (ev) => {
      if (!menu.contains(ev.target)) {
        menu.remove();
        document.removeEventListener('click', dismiss);
      }
    };
    document.addEventListener('click', dismiss);
  }, 0);
}

function submitReport(qi, reason) {
  const q = trialQuestions[qi];
  if (!q) return;
  state.reportedQuestions = state.reportedQuestions || [];
  state.reportedQuestions.push({
    gateId: currentGate.id,
    question: q.question,
    type: q.type,
    reason,
    at: Date.now()
  });
  saveState();
  if (window.SFX) SFX.ping();
}

/* ============== MCQ ANSWER ============== */
function handleMCQAnswer(qi, oi, qDiv) {
  if (trialLocked[qi]) return;
  trialLocked[qi] = true;
  trialAnswers[qi] = oi;

  const q = trialQuestions[qi];
  const optBtns = qDiv.querySelectorAll('.trial-opt');
  optBtns.forEach((b, i) => {
    b.classList.add('disabled');
    if (i === q.correctIndex) b.classList.add('correct');
    else if (i === oi) b.classList.add('wrong');
  });

  const fb = qDiv.querySelector('.trial-feedback');
  fb.style.display = 'block';
  const correct = oi === q.correctIndex;
  fb.textContent = (correct ? '✓ Correct. ' : '✗ Wrong. ') + (q.explanation || '');
  fb.style.borderLeftColor = correct ? '#4cd8a4' : 'var(--danger)';

  if (window.SFX) (correct ? SFX.correct() : SFX.wrong());

  maybeShowSummary();
}

/* ============== FREE RESPONSE ============== */
async function handleFreeResponse(qi) {
  if (trialLocked[qi]) return;
  const q = trialQuestions[qi];
  const body = document.getElementById('trialBody');
  const qDiv = body.querySelector(`[data-qi="${qi}"]`);
  const textarea = qDiv.querySelector('.fr-textarea');
  const answer = textarea.value.trim();

  if (answer.length < 15) {
    alert('The System demands more than a glance. Write at least 1-2 sentences.');
    return;
  }

  trialLocked[qi] = true;
  const submitBtn = qDiv.querySelector('.fr-submit');
  submitBtn.disabled = true;
  textarea.disabled = true;
  const grading = qDiv.querySelector('.fr-grading');
  grading.style.display = 'flex';

  let result;
  try {
    if (!SystemAPI.hasKey()) {
      result = {
        score: 50,
        pass: answer.length > 40,
        feedback: 'No API key set. Stored your answer without AI grading. Review with your mentor.',
        hitPoints: [],
        missedPoints: q.rubric || [],
        flaggedMisconceptions: []
      };
    } else {
      result = await SystemAPI.gradeAnswer({
        question: q.question,
        rubric: q.rubric || [],
        mustAvoid: q.mustAvoid || [],
        studentAnswer: answer,
        topic: currentGate.title
      });
    }
  } catch (e) {
    result = {
      score: 0,
      pass: false,
      feedback: 'Grading failed: ' + (e.message || 'unknown error') + '. Your answer was saved for manual review.',
      hitPoints: [],
      missedPoints: q.rubric || [],
      flaggedMisconceptions: []
    };
  }

  grading.style.display = 'none';
  if (window.SFX) (result.pass ? SFX.pass() : SFX.fail());
  const resEl = qDiv.querySelector('.fr-result');
  resEl.style.display = 'block';
  resEl.classList.toggle('pass', result.pass);
  resEl.classList.toggle('fail', !result.pass);
  resEl.innerHTML = `
    <div class="fr-score">
      <span class="fr-score-num">${result.score}</span>
      <span class="fr-verdict">${result.pass ? 'UNDERSTANDING CONFIRMED' : 'UNDERSTANDING INCOMPLETE'}</span>
    </div>
    <div class="fr-feedback">${escapeHtml(result.feedback || '')}</div>
    ${(result.hitPoints?.length || result.missedPoints?.length) ? `
      <div class="fr-points">
        ${(result.hitPoints || []).map(p => `<div class="fr-point-hit">${escapeHtml(p)}</div>`).join('')}
        ${(result.missedPoints || []).map(p => `<div class="fr-point-miss">${escapeHtml(p)}</div>`).join('')}
      </div>
    ` : ''}
    ${(result.flaggedMisconceptions?.length) ? `
      <div class="fr-points">
        <div style="font-family:'Orbitron',sans-serif; font-size:0.72rem; letter-spacing:0.2em; color:var(--danger); margin-top:10px;">MISCONCEPTIONS FLAGGED:</div>
        ${result.flaggedMisconceptions.map(p => `<div class="fr-point-miss">${escapeHtml(p)}</div>`).join('')}
      </div>
    ` : ''}
  `;

  trialAnswers[qi] = { type: 'free_response', answer, result };

  state.frAttempts.push({
    gateId: currentGate.id,
    question: q.question,
    answer,
    score: result.score,
    pass: result.pass,
    feedback: result.feedback || '',
    at: Date.now()
  });
  if (result.pass) state.frPassCount += 1;
  saveState();

  maybeShowSummary();
}

/* ============== SUMMARY ============== */
function maybeShowSummary() {
  if (Object.keys(trialLocked).length !== trialQuestions.length) return;

  let correct = 0;
  let total = trialQuestions.length;
  trialQuestions.forEach((q, qi) => {
    const ans = trialAnswers[qi];
    if (q.type === 'free_response') {
      if (ans?.result?.pass) correct++;
    } else {
      if (ans === q.correctIndex) correct++;
    }
  });

  const prevBest = state.bestScores[currentGate.id] || 0;
  const best = Math.max(prevBest, correct);
  state.bestScores[currentGate.id] = best;
  const perfect = correct === total;
  if (perfect && prevBest < total) state.perfectCount += 1;

  state.trialHistory.push({
    gateId: currentGate.id,
    correct,
    total,
    dynamic: SystemAPI.hasKey() && SystemAPI.getSettings().useDynamic,
    at: Date.now()
  });
  saveState();

  const xpEarn = Math.round(currentGate.reward * (correct / total));
  const priorXp = Math.round(currentGate.reward * (prevBest / total));
  const delta = xpEarn - priorXp;
  let leveled = false;
  if (delta > 0) {
    leveled = grantXP(delta);
    if (perfect && !state.achievements.includes('perfect_trial')) unlockAchievement('perfect_trial');
    if (state.perfectCount >= 5 && !state.achievements.includes('flawless_hunter')) unlockAchievement('flawless_hunter');
    if (leveled && window.Music) Music.playOneShot('darkAriaPart1', { durationMs: 7000 });
  }

  const summary = document.getElementById('trialSummary');
  summary.style.display = 'block';
  summary.className = 'trial-summary';
  const verdict = perfect ? 'FLAWLESS' : correct >= total - 1 ? 'EXCELLENT' : correct >= total * 0.6 ? 'PASSED' : 'FAILED';
  summary.innerHTML = `
    <h3>${verdict}</h3>
    <div class="score">${correct} / ${total}</div>
    <p>EXP earned: <strong style="color:var(--gold); text-shadow:0 0 6px var(--gold);">+${delta > 0 ? delta : 0}</strong>${prevBest > 0 ? ` <span style="color:var(--muted); font-size:0.85rem;">(best so far: ${best}/${total})</span>` : ''}</p>
      ${leveled ? `<p style="margin-top:10px; color:var(--gold); font-family:'Orbitron',sans-serif; letter-spacing:0.15em;">◉ LEVEL UP → LV ${state.level}</p>` : ''}
    <p style="margin-top:14px;">${perfect ? 'Your understanding is complete. Now conquer the field mission.' : 'You can proceed to the mission, or regenerate a new trial to strengthen your understanding.'}</p>
    <div style="margin-top:18px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
      <button class="sys-btn ghost small" id="retrySameBtn">RETRY SAME TRIAL</button>
      <button class="sys-btn ghost small" id="regenFromSummaryBtn">REGENERATE FRESH</button>
      <button class="sys-btn primary" id="toMissionBtn">PROCEED TO MISSION &raquo;</button>
    </div>
  `;

  document.getElementById('retrySameBtn').addEventListener('click', () => {
    trialAnswers = {};
    trialLocked = {};
    renderTrialQuestions();
  });
  document.getElementById('regenFromSummaryBtn').addEventListener('click', () => loadTrial({ regenerate: true }));
  document.getElementById('toMissionBtn').addEventListener('click', () => activateTab('mission'));
}

/* ============== MISSION COMPLETE ============== */
function completeMission() {
  if (state.cleared.includes(currentGate.id)) {
    showScreen('hub');
    renderHub();
    return;
  }
  state.cleared.push(currentGate.id);
  const bonus = Math.round(currentGate.reward * 0.5);
  const leveled = grantXP(bonus);

  if (!state.achievements.includes('first_blood')) unlockAchievement('first_blood', true);

  // Week and phase clear achievements — compute from data, not hardcoded.
  const gatesByWeek = new Map();
  for (const g of GATES) {
    if (!gatesByWeek.has(g.week)) gatesByWeek.set(g.week, []);
    gatesByWeek.get(g.week).push(g.id);
  }
  const weekCleared = (w) => (gatesByWeek.get(w) || []).every(id => state.cleared.includes(id));

  if (weekCleared(1) && !state.achievements.includes('week1_cleared')) unlockAchievement('week1_cleared', true);
  if (weekCleared(2) && !state.achievements.includes('week2_cleared')) unlockAchievement('week2_cleared', true);

  const phase1 = [1,2,3,4].every(weekCleared);
  const phase2 = [5,6,7,8].every(weekCleared);
  const phase3 = [9,10,11,12].every(weekCleared);
  const transition = weekCleared(13);
  if (phase1 && !state.achievements.includes('phase1_cleared')) unlockAchievement('phase1_cleared', true);
  if (phase2 && !state.achievements.includes('phase2_cleared')) unlockAchievement('phase2_cleared', true);
  if (phase3 && !state.achievements.includes('phase3_cleared')) unlockAchievement('phase3_cleared', true);
  if (transition && !state.achievements.includes('transition_week')) unlockAchievement('transition_week', true);

  if (state.level >= 5 && !state.achievements.includes('awakened')) unlockAchievement('awakened', true);
  if (state.level >= 10 && !state.achievements.includes('rising_hunter')) unlockAchievement('rising_hunter', true);
  if (state.level >= 15 && !state.achievements.includes('elite_hunter')) unlockAchievement('elite_hunter', true);
  if (state.cleared.length === GATES.length && !state.achievements.includes('monarch')) unlockAchievement('monarch', true);

  saveState();

  trialCache.delete(currentGate.id);
  const idx = GATES.findIndex(g => g.id === currentGate.id);
  if (idx >= 0 && idx + 1 < GATES.length) {
    preloadTrial(GATES[idx + 1].id);
  }

  if (window.SFX) {
    SFX.questCleared();
    if (leveled) setTimeout(() => SFX.levelUp(), 900);
  }
  // Dark Aria plays over the quest-clear moment. 12s clip with BG duck.
  if (window.Music) Music.playOneShot('darkAria', { durationMs: 12000 });

  showNotif(
    '[ QUEST CLEARED ]',
    `
      <div class="notif-line">You cleared:</div>
      <div class="notif-line big">${escapeHtml(currentGate.title.toUpperCase())}</div>
      <div class="reward-item"><span>MISSION EXP</span><span>+${bonus}</span></div>
      ${leveled ? `<div class="notif-line big" style="color:var(--gold); margin-top:14px;">◉ LEVEL UP → LV ${state.level}</div>` : ''}
      <div class="notif-line" style="margin-top:14px; font-size:0.9rem; color:var(--muted);">Return to the dungeon map to choose your next gate.</div>
    `,
    () => { showScreen('hub'); renderHub(); }
  );
}

/* ============== ACHIEVEMENTS ============== */
function unlockAchievement(id, silent = false) {
  if (state.achievements.includes(id)) return;
  state.achievements.push(id);
  saveState();
  if (!silent) {
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (window.SFX) SFX.achievement();
    showNotif('[ ACHIEVEMENT UNLOCKED ]',
      `<div class="notif-line big">${a.icon} &nbsp; ${a.name}</div>
       <div class="notif-line">${a.desc}</div>`);
  }
}

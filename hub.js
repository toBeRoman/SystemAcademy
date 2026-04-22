/* =============================================================
   hub.js — hub render, status/settings/mentor modals, exports/imports
   ============================================================= */

/* ============== HUB RENDER ============== */
function renderHub() {
  document.getElementById('hubName').textContent = state.name || 'PLAYER';
  document.getElementById('hubTitle').textContent = getTitle(state.level);
  document.getElementById('hubLevel').textContent = state.level;
  document.getElementById('xpText').textContent = `${state.xp} / ${state.xpToNext}`;
  document.getElementById('xpFill').style.width = (state.xp / state.xpToNext * 100) + '%';

  const rank = getRank(state.level);
  const rankBadge = document.getElementById('rankBadge');
  rankBadge.textContent = rank;
  rankBadge.className = 'rank-badge r-' + rank;

  document.getElementById('statStr').textContent = state.stats.STR;
  document.getElementById('statInt').textContent = state.stats.INT;
  document.getElementById('statPer').textContent = state.stats.PER;
  document.getElementById('statAgi').textContent = state.stats.AGI;
  document.getElementById('statVit').textContent = state.stats.VIT;
  document.getElementById('statCleared').textContent = `${state.cleared.length} / ${GATES.length}`;
  document.getElementById('statPerfect').textContent = state.perfectCount;
  document.getElementById('statFR').textContent = state.frPassCount;

  const dynBadge = document.getElementById('dynamicBadge');
  const useDynamic = SystemAPI.hasKey() && SystemAPI.getSettings().useDynamic;
  dynBadge.textContent = useDynamic ? '◉ DYNAMIC TRIALS ACTIVE' : '◎ STATIC TRIALS';
  dynBadge.classList.toggle('static', !useDynamic);

  // Cheat mode banner
  let cheatBanner = document.getElementById('cheatBadge');
  if (isCheatHunter()) {
    if (!cheatBanner) {
      cheatBanner = document.createElement('span');
      cheatBanner.id = 'cheatBadge';
      cheatBanner.className = 'cheat-badge';
      cheatBanner.textContent = '⚠ MONARCH AUTHORITY — ALL GATES UNLOCKED';
      dynBadge.after(cheatBanner);
    }
  } else if (cheatBanner) {
    cheatBanner.remove();
  }

  const cheat = isCheatHunter();

  const grid = document.getElementById('gateGrid');
  grid.innerHTML = '';
  GATES.forEach((g, i) => {
    const prevCleared = i === 0 || state.cleared.includes(GATES[i-1].id);
    const isCleared = state.cleared.includes(g.id);
    const locked = !prevCleared && !isCleared && !cheat;

    const el = document.createElement('div');
    el.className = 'gate' + (locked ? ' locked' : '') + (isCleared ? ' cleared' : '');
    el.dataset.gateId = g.id;
    el.style.setProperty('--delay', (i * 0.4) + 's');
    el.innerHTML = `
      <div class="gate-rank">${g.rank}-RANK &bull; WK ${g.week}</div>
      <div class="gate-day">${g.day}</div>
      <div class="gate-title">${g.title}</div>
      <div class="gate-desc">${g.desc}</div>
      <div class="gate-meta">
        <span class="reward">+${g.reward} EXP</span>
        <span class="status">${locked ? '🔒 LOCKED' : isCleared ? '✓ CLEARED' : '» ENTER'}</span>
      </div>
      ${locked ? '<div class="lock-icon">⛨</div>' : ''}
    `;
    if (!locked) el.addEventListener('click', () => openGate(g));
    grid.appendChild(el);
  });

  const nextGate = GATES.find((g, i) => {
    if (state.cleared.includes(g.id)) return false;
    const prevCleared = i === 0 || state.cleared.includes(GATES[i-1].id);
    return prevCleared;
  });
  if (nextGate) preloadTrial(nextGate.id);
  updatePreloadUI();

  const achList = document.getElementById('achList');
  achList.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const unlocked = state.achievements.includes(a.id);
    const el = document.createElement('div');
    el.className = 'ach-item' + (unlocked ? '' : ' locked');
    el.innerHTML = `
      <div class="ach-icon">${a.icon}</div>
      <div>
        <div style="font-weight:700; letter-spacing:0.12em; font-size:0.85rem;">${a.name}</div>
        <div style="font-size:0.8rem; color: var(--muted);">${a.desc}</div>
      </div>
    `;
    achList.appendChild(el);
  });
}

/* ============== STATUS MODAL ============== */
function openStatus() {
  const b = document.getElementById('statusBody');
  b.innerHTML = `
    <div><span>NAME</span><span>${escapeHtml(state.name)}</span></div>
    <div><span>TITLE</span><span>${getTitle(state.level)}</span></div>
    <div><span>LEVEL</span><span>${state.level}</span></div>
    <div><span>RANK</span><span>${getRank(state.level)}</span></div>
    <div><span>EXP</span><span>${state.xp} / ${state.xpToNext}</span></div>
    <div><span>QUESTS CLEARED</span><span>${state.cleared.length} / ${GATES.length}</span></div>
    <div><span>STR</span><span>${state.stats.STR}</span></div>
    <div><span>INT</span><span>${state.stats.INT}</span></div>
    <div><span>PER</span><span>${state.stats.PER}</span></div>
    <div><span>AGI</span><span>${state.stats.AGI}</span></div>
    <div><span>VIT</span><span>${state.stats.VIT}</span></div>
    <div><span>PERFECT TRIALS</span><span>${state.perfectCount}</span></div>
    <div><span>FR ANSWERS PASSED</span><span>${state.frPassCount}</span></div>
  `;
  document.getElementById('statusWindow').classList.add('active');
}

/* ============== SETTINGS MODAL ============== */
function openSettings() {
  document.getElementById('apiKeyInput').value = SystemAPI.getKey();
  const s = SystemAPI.getSettings();
  document.getElementById('modelSelect').value = s.model;
  document.getElementById('dynamicToggle').checked = s.useDynamic;
  document.getElementById('testKeyResult').textContent = '';

  if (window.SFX) {
    const a = SFX.getAudioSettings();
    document.getElementById('audioMutedToggle').checked = a.muted;
    document.getElementById('audioAmbientToggle').checked = a.ambient;
    document.getElementById('audioVolume').value = Math.round(a.volume * 100);
    document.getElementById('volumeValue').textContent = Math.round(a.volume * 100) + '%';
  }

  if (window.Music) {
    const m = Music.getSettings();
    document.getElementById('musicMutedToggle').checked = m.muted;
    document.getElementById('musicVolume').value = Math.round(m.volume * 100);
    document.getElementById('musicVolumeValue').textContent = Math.round(m.volume * 100) + '%';
  }

  document.getElementById('settingsModal').classList.add('active');
}

async function testKey() {
  const keyVal = document.getElementById('apiKeyInput').value.trim();
  const model = document.getElementById('modelSelect').value;
  if (!keyVal) {
    setTestResult('No key entered.', 'err');
    return;
  }
  SystemAPI.setKey(keyVal);
  SystemAPI.setSettings({ model });
  setTestResult('Testing...', '');
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': keyVal,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model,
        max_tokens: 20,
        messages: [{ role: 'user', content: 'Reply with only: OK' }]
      })
    });
    if (!res.ok) {
      const t = await res.text();
      let m; try { m = JSON.parse(t); } catch {}
      throw new Error(m?.error?.message || `HTTP ${res.status}`);
    }
    setTestResult('✓ Key works. Model responded.', 'ok');
  } catch (e) {
    setTestResult('✗ ' + (e.message || 'unknown error'), 'err');
  }
}

function setTestResult(msg, cls) {
  const el = document.getElementById('testKeyResult');
  el.textContent = msg;
  el.className = 'test-result ' + (cls || '');
}

/* ============== MENTOR MODAL ============== */
function openMentor() {
  showMentorList();
  document.getElementById('mentorModal').classList.add('active');
}

function showMentorList() {
  document.getElementById('mentorHeaderTitle').textContent = '[ MENTOR VIEW — HUNTER ROSTER ]';
  document.getElementById('mentorList').style.display = '';
  document.getElementById('mentorDetail').style.display = 'none';
  document.getElementById('mentorBackBtn').style.display = 'none';

  const roster = getRoster();
  const tbody = document.getElementById('mentorTbody');
  tbody.innerHTML = '';
  if (roster.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="m-empty">No hunters yet.</td></tr>`;
    return;
  }
  roster
    .slice()
    .sort((a,b) => (b.lastActive || 0) - (a.lastActive || 0))
    .forEach(p => {
      const s = getPlayerSave(p.id);
      const rank = getRank(s.level);
      const reported = (s.reportedQuestions || []).length;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${escapeHtml(p.name)}</td>
        <td class="m-rank">${rank}</td>
        <td>${s.level}</td>
        <td>${s.cleared.length} / ${GATES.length}</td>
        <td>${s.perfectCount}</td>
        <td>${s.frPassCount}</td>
        <td>${reported > 0 ? `<span style="color:var(--danger); font-weight:700;">${reported}</span>` : '0'}</td>
        <td>${formatDate(p.lastActive)}</td>
      `;
      tr.addEventListener('click', () => showMentorDetail(p));
      tbody.appendChild(tr);
    });
}

function showMentorDetail(player) {
  const s = getPlayerSave(player.id);
  const rank = getRank(s.level);
  const list = document.getElementById('mentorList');
  const detail = document.getElementById('mentorDetail');
  list.style.display = 'none';
  detail.style.display = '';
  document.getElementById('mentorBackBtn').style.display = '';
  document.getElementById('mentorHeaderTitle').textContent = `[ HUNTER: ${player.name} ]`;

  const frAttempts = (s.frAttempts || []).slice().sort((a,b) => b.at - a.at);
  const reports = (s.reportedQuestions || []).slice().sort((a,b) => b.at - a.at);
  const clearedGates = s.cleared.map(id => GATES.find(g => g.id === id)).filter(Boolean);

  const gateNameById = id => (GATES.find(g => g.id === id)?.title) || `Gate #${id}`;

  detail.innerHTML = `
    <div class="mentor-detail-head">
      <div class="rc-rank r-${rank}">${rank}</div>
      <div>
        <div class="hunter-name">${escapeHtml(player.name)}</div>
        <div class="hunter-meta">
          ${getTitle(s.level)} &bull; LV ${s.level} &bull;
          ${s.xp}/${s.xpToNext} EXP &bull;
          ${s.cleared.length}/${GATES.length} cleared &bull;
          ${s.perfectCount} perfect trials &bull;
          ${s.frPassCount} FR passes &bull;
          Last active ${formatDate(player.lastActive)}
        </div>
      </div>
    </div>

    <div class="mentor-section-title">CLEARED GATES (${clearedGates.length})</div>
    <div style="display:flex; flex-wrap:wrap; gap:8px;">
      ${clearedGates.length
        ? clearedGates.map(g =>
          `<span style="padding:4px 10px; border:1px solid var(--gold); color:var(--gold); font-family:'Orbitron',sans-serif; font-size:0.72rem; letter-spacing:0.15em;">${escapeHtml(g.title.toUpperCase())}</span>`
        ).join('')
        : '<span style="color:var(--muted); font-style:italic;">None yet.</span>'}
    </div>

    <div class="mentor-section-title">FREE-RESPONSE LOG (${frAttempts.length})</div>
    ${frAttempts.length === 0
      ? '<div style="color:var(--muted); font-style:italic;">No free-response attempts yet.</div>'
      : frAttempts.map(a => `
        <div class="fr-log-item ${a.pass ? 'pass' : 'fail'}">
          <div class="fr-log-head">
            <span class="gate-name">${escapeHtml(gateNameById(a.gateId))}</span>
            <span class="score-pill">${a.score} / 100 &bull; ${a.pass ? 'PASS' : 'FAIL'}</span>
            <span>${formatDate(a.at)}</span>
          </div>
          <div class="fr-log-q">${escapeHtml(a.question)}</div>
          <div class="fr-log-a">${escapeHtml(a.answer)}</div>
          ${a.feedback ? `<div class="fr-log-fb">System feedback: ${escapeHtml(a.feedback)}</div>` : ''}
        </div>
      `).join('')
    }

    <div class="mentor-section-title">REPORTED QUESTIONS (${reports.length})</div>
    ${reports.length === 0
      ? '<div style="color:var(--muted); font-style:italic;">No questions reported.</div>'
      : reports.map(r => `
        <div class="report-log-item">
          <span class="reason">${escapeHtml((r.reason || 'OTHER').toUpperCase())}</span>
          <strong style="color:var(--violet);">${escapeHtml(gateNameById(r.gateId))}</strong> &bull;
          <span style="color:var(--muted);">${formatDate(r.at)}</span>
          <div style="margin-top:6px; color:#fff;">${escapeHtml(r.question)}</div>
        </div>
      `).join('')
    }
  `;
}

/* ============== EXPORT / IMPORT ============== */
function exportMentorJSON() {
  const roster = getRoster();
  const dump = roster.map(p => ({
    hunter: p,
    save: getPlayerSave(p.id)
  }));
  downloadJSON(dump, `system-academy-roster-${new Date().toISOString().slice(0,10)}.json`);
}

function exportCurrentHunter() {
  if (!currentPlayer) return;
  const payload = {
    type: 'system-academy-hunter',
    version: 1,
    exportedAt: new Date().toISOString(),
    hunter: currentPlayer,
    save: state
  };
  const safeName = currentPlayer.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  downloadJSON(payload, `hunter-${safeName}-${new Date().toISOString().slice(0,10)}.json`);
}

function triggerImport() {
  document.getElementById('importFileInput').click();
}

function handleImportFile(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);

      let entries;
      if (Array.isArray(data)) {
        entries = data;
      } else if (data?.hunter && data?.save) {
        entries = [{ hunter: data.hunter, save: data.save }];
      } else {
        throw new Error('Unrecognized file format.');
      }

      let imported = 0;
      entries.forEach(entry => {
        if (!entry?.hunter?.name || !entry?.save) return;
        const newId = 'h_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7) + '_imp';
        const player = {
          id: newId,
          name: entry.hunter.name,
          createdAt: entry.hunter.createdAt || Date.now(),
          lastActive: Date.now()
        };
        const roster = getRoster();
        roster.push(player);
        saveRoster(roster);
        savePlayerSave(newId, { ...defaultState, ...entry.save, name: player.name });
        imported++;
      });

      showNotif('[ IMPORT COMPLETE ]',
        `<div class="notif-line big">${imported} HUNTER${imported !== 1 ? 'S' : ''} RESTORED</div>
         <div class="notif-line">Their records are now in the roster.</div>`);
      renderRoster();
    } catch (err) {
      showNotif('[ IMPORT FAILED ]',
        `<div class="notif-line big" style="color:var(--danger);">FILE REJECTED</div>
         <div class="notif-line">${escapeHtml(err.message)}</div>`);
    }
    e.target.value = '';
  };
  reader.readAsText(file);
}

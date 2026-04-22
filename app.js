/* =============================================================
   app.js — intro, notifications, event wiring, boot
   Loads last. All other modules' globals are available.
   ============================================================= */

/* ============== INTRO TYPEWRITER ============== */
const introLines = [
  '> A portal has opened above your desktop.',
  '> Inside it lies the path to becoming a developer.',
  '> Each gate teaches you a piece of the craft.',
  '> Clear them. Level up. Rank up.',
  '> The System has chosen you. You cannot refuse.'
];
function runIntroTypewriter() {
  const el = document.getElementById('introText');
  el.textContent = '';
  let li = 0, ci = 0;
  function step() {
    if (li >= introLines.length) return;
    const line = introLines[li];
    if (ci < line.length) {
      el.textContent += line[ci++];
      if (window.SFX && ci % 2 === 0) SFX.type();
      setTimeout(step, 22);
    } else {
      el.textContent += '\n';
      li++; ci = 0;
      setTimeout(step, 260);
    }
  }
  step();
}

/* ============== NOTIFICATIONS ============== */
function showNotif(title, html, onClose) {
  notifQueue.push({ title, html, onClose });
  if (!notifShowing) processNotifQueue();
}
function processNotifQueue() {
  if (!notifQueue.length) { notifShowing = false; return; }
  notifShowing = true;
  const { title, html, onClose } = notifQueue.shift();
  document.getElementById('sysNotifTitle').textContent = title;
  document.getElementById('sysNotifBody').innerHTML = html;
  document.getElementById('sysNotif').classList.add('active');
  if (window.SFX) {
    if (/ERROR/i.test(title)) SFX.glitch();
    else if (/ACHIEVEMENT/i.test(title)) {} // already played
    else if (/QUEST CLEARED/i.test(title)) {} // already played
    else SFX.notify();
  }
  const closeBtn = document.getElementById('sysNotifClose');
  const newBtn = closeBtn.cloneNode(true);
  closeBtn.parentNode.replaceChild(newBtn, closeBtn);
  newBtn.addEventListener('click', () => {
    document.getElementById('sysNotif').classList.remove('active');
    if (onClose) onClose();
    setTimeout(processNotifQueue, 250);
  });
}

/* ============== MISSION CHECKLIST PERSISTENCE ============== */
document.addEventListener('click', (e) => {
  const li = e.target.closest('.mission-checklist li');
  if (!li || !currentGate) return;
  li.classList.toggle('done');
  const items = Array.from(document.querySelectorAll('#missionBody .mission-checklist li'));
  const bools = items.map(el => el.classList.contains('done'));
  state.missionProgress = state.missionProgress || {};
  state.missionProgress[currentGate.id] = bools;
  saveState();
});

/* ============== EVENT WIRING ============== */
function wire() {
  // Roster
  document.getElementById('newHunterBtn').addEventListener('click', () => {
    document.getElementById('playerName').value = '';
    showScreen('intro');
    runIntroTypewriter();
  });
  document.getElementById('settingsBtn').addEventListener('click', openSettings);
  document.getElementById('keyWarnBtn').addEventListener('click', openSettings);
  document.getElementById('mentorBtn').addEventListener('click', openMentor);
  document.getElementById('importHunterBtn').addEventListener('click', triggerImport);
  document.getElementById('importFileInput').addEventListener('change', handleImportFile);

  // Intro
  document.getElementById('acceptBtn').addEventListener('click', () => {
    const name = document.getElementById('playerName').value.trim();
    if (!name) {
      const el = document.getElementById('playerName');
      el.focus();
      el.style.borderColor = 'var(--danger)';
      return;
    }
    const player = createPlayer(name);
    setCurrentPlayer(player);

    const isCheat = player.name === CHEAT_NAME;
    const title = isCheat ? '[ SYSTEM OVERRIDE ]' : '[ NOTIFICATION ]';
    const body = isCheat
      ? `<div class="notif-line big" style="color:var(--violet);">MONARCH AUTHORITY RECOGNIZED</div>
         <div class="notif-line">The dungeon bows to you, ${escapeHtml(player.name)}.</div>
         <div class="notif-line">All ${GATES.length} gates have been unlocked for inspection.</div>
         <div class="notif-line" style="color:var(--muted); font-size:0.85rem; margin-top:10px;">(Debug mode — progress, XP and achievements still track normally.)</div>`
      : `<div class="notif-line big">WELCOME, HUNTER ${escapeHtml(player.name)}</div>
         <div class="notif-line">You have been assigned to the <strong style="color:var(--cyan);">PHASE 1 DUNGEON</strong>.</div>
         <div class="notif-line">Your starting rank is E. Clear all <strong>${GATES.length}</strong> gates across 13 weeks to ascend to Shadow Monarch.</div>`;

    showNotif(title, body, () => { showScreen('hub'); renderHub(); });
  });
  document.getElementById('declineBtn').addEventListener('click', () => {
    showNotif('[ SYSTEM ERROR ]',
      `<div class="notif-line big" style="color:var(--danger);">REFUSAL NOT PERMITTED.</div>
       <div class="notif-line">The contract has already been signed.</div>`);
  });
  document.getElementById('introBackBtn').addEventListener('click', () => {
    showScreen('roster'); renderRoster();
  });

  // Quest nav
  document.getElementById('backBtn').addEventListener('click', () => {
    showScreen('hub'); renderHub();
  });
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => activateTab(t.dataset.tab));
  });
  document.getElementById('toTrialBtn').addEventListener('click', () => activateTab('trial'));
  document.getElementById('missionDoneBtn').addEventListener('click', completeMission);
  document.getElementById('regenBtn').addEventListener('click', () => loadTrial({ regenerate: true }));

  // Hub chrome
  document.getElementById('statsBtn').addEventListener('click', openStatus);
  document.getElementById('statusClose').addEventListener('click', () =>
    document.getElementById('statusWindow').classList.remove('active'));
  document.getElementById('exportHunterBtn').addEventListener('click', exportCurrentHunter);
  document.getElementById('switchBtn').addEventListener('click', () => {
    showScreen('roster'); renderRoster();
  });
  document.getElementById('hubSettingsBtn').addEventListener('click', openSettings);

  // Settings modal
  document.getElementById('settingsClose').addEventListener('click', () =>
    document.getElementById('settingsModal').classList.remove('active'));
  document.getElementById('settingsSave').addEventListener('click', () => {
    const key = document.getElementById('apiKeyInput').value.trim();
    const model = document.getElementById('modelSelect').value;
    const useDynamic = document.getElementById('dynamicToggle').checked;
    SystemAPI.setKey(key);
    SystemAPI.setSettings({ model, useDynamic });

    if (window.SFX) {
      SFX.setAudioSettings({
        muted: document.getElementById('audioMutedToggle').checked,
        ambient: document.getElementById('audioAmbientToggle').checked,
        volume: parseInt(document.getElementById('audioVolume').value, 10) / 100
      });
    }
    if (window.Music) {
      Music.setSettings({
        muted: document.getElementById('musicMutedToggle').checked,
        volume: parseInt(document.getElementById('musicVolume').value, 10) / 100
      });
      // If music was just un-muted, kick the current screen's track
      const active = document.querySelector('.screen.active');
      if (active && !document.getElementById('musicMutedToggle').checked) {
        Music.setScreen(active.id);
      }
    }

    document.getElementById('settingsModal').classList.remove('active');
    if (currentPlayer) renderHub();
    renderRoster();
  });
  document.getElementById('testKeyBtn').addEventListener('click', testKey);

  // SFX live controls
  const volSlider = document.getElementById('audioVolume');
  volSlider?.addEventListener('input', () => {
    const v = parseInt(volSlider.value, 10);
    document.getElementById('volumeValue').textContent = v + '%';
    if (window.SFX) SFX.setAudioSettings({ volume: v / 100 });
  });
  document.getElementById('audioMutedToggle')?.addEventListener('change', (e) => {
    if (window.SFX) SFX.setAudioSettings({ muted: e.target.checked });
  });
  document.getElementById('audioAmbientToggle')?.addEventListener('change', (e) => {
    if (window.SFX) {
      SFX.initCtx();
      SFX.setAudioSettings({ ambient: e.target.checked });
    }
  });
  document.getElementById('audioTestBtn')?.addEventListener('click', () => {
    if (window.SFX) { SFX.initCtx(); SFX.notify(); }
  });

  // Music live controls
  const musicSlider = document.getElementById('musicVolume');
  musicSlider?.addEventListener('input', () => {
    const v = parseInt(musicSlider.value, 10);
    document.getElementById('musicVolumeValue').textContent = v + '%';
    if (window.Music) Music.setSettings({ volume: v / 100 });
  });
  document.getElementById('musicMutedToggle')?.addEventListener('change', (e) => {
    if (window.Music) {
      Music.setSettings({ muted: e.target.checked });
      if (!e.target.checked) {
        const active = document.querySelector('.screen.active');
        if (active) Music.setScreen(active.id);
      }
    }
  });

  // Mentor modal
  document.getElementById('mentorClose').addEventListener('click', () =>
    document.getElementById('mentorModal').classList.remove('active'));
  document.getElementById('mentorExportBtn').addEventListener('click', exportMentorJSON);
  document.getElementById('mentorBackBtn').addEventListener('click', showMentorList);
}

/* ============== BOOT ============== */
window.addEventListener('DOMContentLoaded', () => {
  initParticles();
  migrateLegacy();
  wire();
  wireTutorChat();
  if (window.SFX) SFX.wireButtonSounds();

  const roster = getRoster();
  const currentId = localStorage.getItem(CURRENT_KEY);
  const current = roster.find(p => p.id === currentId);

  if (current) {
    setCurrentPlayer(current);
    showScreen('hub');
    renderHub();
  } else {
    showScreen('roster');
    renderRoster();
  }
});

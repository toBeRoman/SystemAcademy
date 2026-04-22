/* =============================================================
   player.js — multi-student roster, save/load, roster UI
   ============================================================= */

function getRoster() {
  try { return JSON.parse(localStorage.getItem(ROSTER_KEY)) || []; }
  catch { return []; }
}
function saveRoster(r) {
  localStorage.setItem(ROSTER_KEY, JSON.stringify(r));
}
function getPlayerSave(id) {
  try {
    const raw = localStorage.getItem(SAVE_PREFIX + id);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch { return { ...defaultState }; }
}
function savePlayerSave(id, s) {
  localStorage.setItem(SAVE_PREFIX + id, JSON.stringify(s));
}
function saveState() {
  if (!currentPlayer) return;
  savePlayerSave(currentPlayer.id, state);
  const roster = getRoster();
  const p = roster.find(x => x.id === currentPlayer.id);
  if (p) {
    p.lastActive = Date.now();
    saveRoster(roster);
  }
}

function createPlayer(name) {
  const id = 'h_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  const player = {
    id,
    name: name.toUpperCase(),
    createdAt: Date.now(),
    lastActive: Date.now()
  };
  const roster = getRoster();
  roster.push(player);
  saveRoster(roster);
  const fresh = { ...defaultState, name: player.name };
  savePlayerSave(id, fresh);
  return player;
}

function deletePlayer(id) {
  const roster = getRoster().filter(p => p.id !== id);
  saveRoster(roster);
  localStorage.removeItem(SAVE_PREFIX + id);
  if (localStorage.getItem(CURRENT_KEY) === id) {
    localStorage.removeItem(CURRENT_KEY);
  }
}

function setCurrentPlayer(player) {
  currentPlayer = player;
  localStorage.setItem(CURRENT_KEY, player.id);
  state = getPlayerSave(player.id);
  state.name = player.name;
  saveState();
}

function migrateLegacy() {
  const legacy = localStorage.getItem(LEGACY_KEY);
  if (!legacy) return;
  try {
    const old = JSON.parse(legacy);
    if (old?.name && getRoster().length === 0) {
      const p = createPlayer(old.name);
      savePlayerSave(p.id, { ...defaultState, ...old, name: p.name });
      localStorage.setItem(CURRENT_KEY, p.id);
    }
  } catch {}
  localStorage.removeItem(LEGACY_KEY);
}

/* ============== ROSTER RENDER ============== */
function renderRoster() {
  const roster = getRoster();
  const grid = document.getElementById('rosterGrid');
  grid.innerHTML = '';

  if (roster.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; padding:32px; color:var(--muted); letter-spacing:0.1em;">
      No hunters registered. Click <strong style="color:var(--cyan);">+ NEW HUNTER</strong> to begin.
    </div>`;
  } else {
    roster
      .slice()
      .sort((a,b) => (b.lastActive || 0) - (a.lastActive || 0))
      .forEach(p => {
        const s = getPlayerSave(p.id);
        const rank = getRank(s.level);
        const card = document.createElement('div');
        card.className = 'roster-card';
        card.innerHTML = `
          <button class="rc-delete" data-id="${p.id}" title="Remove hunter">✕</button>
          <div class="rc-head">
            <div class="rc-rank r-${rank}">${rank}</div>
            <div>
              <div class="rc-name">${escapeHtml(p.name)}</div>
              <div class="rc-title">${getTitle(s.level)}</div>
            </div>
          </div>
          <div class="rc-stats">
            <span>LV <b>${s.level}</b></span>
            <span>CLEARED <b>${s.cleared.length}/${GATES.length}</b></span>
            <span>EXP <b>${s.xp}</b></span>
          </div>
        `;
        card.addEventListener('click', (e) => {
          if (e.target.classList.contains('rc-delete')) return;
          setCurrentPlayer(p);
          showScreen('hub');
          renderHub();
        });
        card.querySelector('.rc-delete').addEventListener('click', (e) => {
          e.stopPropagation();
          if (confirm(`Remove hunter ${p.name}? Their progress will be lost.`)) {
            deletePlayer(p.id);
            renderRoster();
          }
        });
        grid.appendChild(card);
      });
  }

  document.getElementById('keyWarning').style.display =
    (SystemAPI.hasKey() ? 'none' : 'flex');
}

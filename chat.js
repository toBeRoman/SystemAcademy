/* =============================================================
   chat.js — in-lesson System Tutor chat
   ============================================================= */

function resetTutorChat() {
  chatHistory = [];
  chatBusy = false;
  const msgs = document.getElementById('tutorMessages');
  msgs.innerHTML = `<div class="tutor-empty">No questions yet. The System awaits your inquiry, Hunter.</div>`;
  document.getElementById('tutorInput').value = '';
  document.getElementById('tutorInput').disabled = false;
  document.getElementById('tutorSend').disabled = false;
  document.getElementById('tutorSuggestions').style.display = '';
}

function appendChatMessage(role, content, cls = '') {
  const msgs = document.getElementById('tutorMessages');
  const empty = msgs.querySelector('.tutor-empty');
  if (empty) empty.remove();
  const div = document.createElement('div');
  div.className = `tutor-msg ${role === 'user' ? 'user' : 'system'} ${cls}`;
  const label = role === 'user' ? 'HUNTER' : 'SYSTEM TUTOR';
  div.innerHTML = `<span class="tutor-label">${label}</span><div class="tutor-body-text"></div>`;
  div.querySelector('.tutor-body-text').textContent = content;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

async function sendTutorMessage(text) {
  if (chatBusy || !text) return;
  const input = document.getElementById('tutorInput');
  const sendBtn = document.getElementById('tutorSend');

  if (!SystemAPI.hasKey()) {
    appendChatMessage('assistant',
      'No API key is set. Configure your Claude API key in Settings to awaken me.',
      'error');
    if (window.SFX) SFX.glitch();
    return;
  }

  chatBusy = true;
  input.disabled = true;
  sendBtn.disabled = true;
  sendBtn.textContent = 'THINKING...';

  document.getElementById('tutorSuggestions').style.display = 'none';

  appendChatMessage('user', text);
  if (window.SFX) SFX.click();

  const msgs = document.getElementById('tutorMessages');
  const thinking = document.createElement('div');
  thinking.className = 'tutor-msg system thinking';
  thinking.innerHTML = `<span class="tutor-label">SYSTEM TUTOR</span>The System is weighing your question<span class="tutor-dots"></span>`;
  msgs.appendChild(thinking);
  msgs.scrollTop = msgs.scrollHeight;

  try {
    const reply = await SystemAPI.chatTutor({
      gate: currentGate,
      history: chatHistory,
      userMessage: text
    });
    thinking.remove();
    appendChatMessage('assistant', reply);
    chatHistory.push({ role: 'user', content: text });
    chatHistory.push({ role: 'assistant', content: reply });
    if (window.SFX) SFX.ping();
  } catch (e) {
    thinking.remove();
    appendChatMessage('assistant',
      'The connection faltered: ' + (e.message || 'unknown error') + '. Try again, Hunter.',
      'error');
    if (window.SFX) SFX.glitch();
  }

  input.disabled = false;
  sendBtn.disabled = false;
  sendBtn.textContent = 'ASK »';
  chatBusy = false;
  input.focus();
}

function wireTutorChat() {
  const input = document.getElementById('tutorInput');
  const sendBtn = document.getElementById('tutorSend');
  const suggestions = document.getElementById('tutorSuggestions');

  sendBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendTutorMessage(text);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      sendTutorMessage(text);
    }
  });

  suggestions.addEventListener('click', (e) => {
    const chip = e.target.closest('.tutor-chip');
    if (!chip) return;
    sendTutorMessage(chip.dataset.chip);
  });
}

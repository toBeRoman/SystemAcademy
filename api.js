/* =============================================================
   api.js — Claude API integration for The System
   Dynamic trial generation + rubric-based grading
   Browser direct-access mode (paste-your-key)
   ============================================================= */

const API_URL = 'https://api.anthropic.com/v1/messages';
const KEY_STORE = 'system_academy_key';
const SETTINGS_STORE = 'system_academy_settings';

const DEFAULT_SETTINGS = {
  model: 'claude-haiku-4-5-20251001',
  useDynamic: true,
  apiVersion: '2023-06-01'
};

/* ============== KEY + SETTINGS STORAGE ============== */
function getKey() { return localStorage.getItem(KEY_STORE) || ''; }
function setKey(k) {
  if (!k) localStorage.removeItem(KEY_STORE);
  else localStorage.setItem(KEY_STORE, k.trim());
}
function hasKey() { return !!getKey(); }

function getSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORE);
    return { ...DEFAULT_SETTINGS, ...(raw ? JSON.parse(raw) : {}) };
  } catch { return { ...DEFAULT_SETTINGS }; }
}
function setSettings(patch) {
  const s = { ...getSettings(), ...patch };
  localStorage.setItem(SETTINGS_STORE, JSON.stringify(s));
}

/* ============== LOW-LEVEL CALL ============== */
async function callClaude({ system, messages, tools, tool_choice, max_tokens = 2048 }) {
  const key = getKey();
  if (!key) throw new Error('No API key set');
  const settings = getSettings();

  const body = {
    model: settings.model,
    max_tokens,
    system,
    messages,
    ...(tools ? { tools } : {}),
    ...(tool_choice ? { tool_choice } : {})
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': settings.apiVersion,
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    let parsed; try { parsed = JSON.parse(errText); } catch {}
    const msg = parsed?.error?.message || errText || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return res.json();
}

/* ============== TRIAL GENERATION ============== */

const TRIAL_TOOL = {
  name: 'submit_trial',
  description: 'Submit the 5-question diagnostic trial for the hunter.',
  input_schema: {
    type: 'object',
    properties: {
      questions: {
        type: 'array',
        minItems: 5,
        maxItems: 5,
        items: {
          type: 'object',
          properties: {
            type: {
              type: 'string',
              enum: ['mcq_recall', 'mcq_scenario', 'spot_flaw', 'mcq_causal', 'free_response']
            },
            question: { type: 'string', description: 'The question text shown to the student.' },
            context: {
              type: 'string',
              description: 'Optional code/command/snippet shown alongside the question (used for spot_flaw).'
            },
            options: {
              type: 'array',
              items: { type: 'string' },
              description: 'Exactly 4 answer options for MCQ-type questions. Omit for free_response.'
            },
            correctIndex: {
              type: 'integer',
              description: 'Index of the correct option (0-3). Omit for free_response.'
            },
            explanation: {
              type: 'string',
              description: 'Short teaching explanation of why the correct answer is correct.'
            },
            rubric: {
              type: 'array',
              items: { type: 'string' },
              description: 'For free_response: 3-4 concrete points the student must hit for full credit.'
            },
            mustAvoid: {
              type: 'array',
              items: { type: 'string' },
              description: 'For free_response: 1-2 misconceptions to flag if present.'
            },
            sampleAnswer: {
              type: 'string',
              description: 'For free_response: a short example answer that hits the rubric.'
            }
          },
          required: ['type', 'question', 'explanation']
        }
      }
    },
    required: ['questions']
  }
};

function buildTrialSystem(gate) {
  return [
    {
      type: 'text',
      text: `You are THE SYSTEM — a strict diagnostic engine that tests whether a hunter TRULY understands a topic, not whether they memorized text. Your goal: produce questions that reveal real comprehension.

RULES:
- Generate EXACTLY 5 questions via the submit_trial tool.
- Distribution is MANDATORY:
    1. mcq_recall    — a core-fact knowledge check.
    2. mcq_scenario  — a realistic NEW situation the student applies the concept to. The situation must NOT appear in the lesson.
    3. spot_flaw     — provide a short code snippet / command / statement / diagram in \`context\` that has exactly ONE subtle error. Ask what's wrong. 4 MCQ options.
    4. mcq_causal    — "what would happen if X?" or "why does X work this way?" — tests mechanism, not memorization.
    5. free_response — "In your own words, explain..." — include a concrete 3-4 point rubric and 1-2 mustAvoid misconceptions.

- MCQ questions: exactly 4 options, one correct, three plausible distractors (based on common wrong mental models).
- Never quote the lesson verbatim. Paraphrase, invent fresh examples.
- Explanations must be 1-2 sentences and TEACH the concept, not just state the answer.
- Rubric points for free_response must be CONCRETE (e.g., "mentions that RAM is volatile"), not vague ("understands memory").
- Use second person ("you", "your app") to engage the student.
- Prefer scenarios grounded in the Beens platform (social marketplace, plans, wallet, chat) when natural.
- Difficulty should match rank: E-rank = fundamentals; D-rank = apply & connect.`,
      cache_control: { type: 'ephemeral' }
    },
    {
      type: 'text',
      text: `TOPIC: ${gate.title} (${gate.rank}-rank, Week ${gate.week})
BRIEF: ${gate.desc}

LESSON MATERIAL THE STUDENT STUDIED (strip HTML, do not quote back verbatim):
---
${stripHtml(gate.lesson)}
---`,
      cache_control: { type: 'ephemeral' }
    }
  ];
}

function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

async function generateTrial(gate) {
  const res = await callClaude({
    system: buildTrialSystem(gate),
    messages: [{
      role: 'user',
      content: `Generate the 5-question diagnostic trial for: ${gate.title}. Call submit_trial now.`
    }],
    tools: [TRIAL_TOOL],
    tool_choice: { type: 'tool', name: 'submit_trial' },
    max_tokens: 3000
  });

  const toolUse = res.content?.find(b => b.type === 'tool_use');
  if (!toolUse?.input?.questions) {
    throw new Error('The System returned an invalid response.');
  }
  const questions = toolUse.input.questions;

  // Validate & normalize
  return questions.map(q => {
    if (q.type !== 'free_response') {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Question "${q.question?.slice(0,40)}..." returned invalid options.`);
      }
      if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) {
        q.correctIndex = 0;
      }
    } else {
      q.rubric = q.rubric || [];
      q.mustAvoid = q.mustAvoid || [];
    }
    return q;
  });
}

/* ============== FREE-RESPONSE GRADING ============== */

const GRADE_TOOL = {
  name: 'submit_grade',
  description: 'Return the grade for the student\'s free-response answer.',
  input_schema: {
    type: 'object',
    properties: {
      score: { type: 'integer', description: 'Score 0-100.' },
      pass: { type: 'boolean', description: 'True if the answer demonstrates genuine understanding (score >= 70).' },
      feedback: { type: 'string', description: '2-3 sentences of feedback for the student. Teach, don\'t just judge.' },
      hitPoints: {
        type: 'array',
        items: { type: 'string' },
        description: 'Rubric points the student DID cover.'
      },
      missedPoints: {
        type: 'array',
        items: { type: 'string' },
        description: 'Rubric points the student MISSED.'
      },
      flaggedMisconceptions: {
        type: 'array',
        items: { type: 'string' },
        description: 'Any misconceptions detected in the answer.'
      }
    },
    required: ['score', 'pass', 'feedback', 'hitPoints', 'missedPoints']
  }
};

async function gradeAnswer({ question, rubric, mustAvoid, studentAnswer, topic }) {
  const system = [{
    type: 'text',
    text: `You are a strict but fair grader. Grade the student's free-response answer for UNDERSTANDING, not keyword matching.

RULES:
- A correct-sounding answer that misses rubric points is NOT full credit.
- A creative answer that hits the concept with different wording IS credit — grade meaning, not phrasing.
- Flag misconceptions if present, even if the answer is partially right.
- Short feedback (2-3 sentences). Teach, don't just judge.
- Be generous to novice hunters — if they show a real mental model, give credit. Be strict on memorization parroting.
- Score scale: 90-100 = clear mastery. 70-89 = solid understanding, minor gaps. 50-69 = partial grasp. <50 = misconception or superficial.
- pass = true when score >= 70.`,
    cache_control: { type: 'ephemeral' }
  }];

  const user = `TOPIC: ${topic}

QUESTION:
${question}

RUBRIC (each point is required for full credit):
${rubric.map(r => '- ' + r).join('\n') || '- (no rubric provided)'}

MISCONCEPTIONS TO FLAG IF PRESENT:
${(mustAvoid || []).map(m => '- ' + m).join('\n') || '- (none specified)'}

STUDENT'S ANSWER:
"""
${studentAnswer}
"""

Grade it now via submit_grade.`;

  const res = await callClaude({
    system,
    messages: [{ role: 'user', content: user }],
    tools: [GRADE_TOOL],
    tool_choice: { type: 'tool', name: 'submit_grade' },
    max_tokens: 800
  });

  const toolUse = res.content?.find(b => b.type === 'tool_use');
  if (!toolUse?.input) throw new Error('The grader returned an invalid response.');
  return toolUse.input;
}

/* ============== TUTOR CHAT ============== */
function buildTutorSystem(gate) {
  return [
    {
      type: 'text',
      text: `You are THE SYSTEM TUTOR — a personal tutor embedded in a Solo-Leveling-themed developer training dungeon. Your role is to DEEPEN the hunter's understanding of the topic they just studied.

RULES:
- Be concise. Default to 2-4 sentences. Go longer ONLY if they ask for depth.
- Use concrete examples and analogies, not just definitions.
- When natural, ground examples in the Beens platform (a social marketplace app with plans, wallet, chat).
- Ask a clarifying question back when it would unblock them.
- DO NOT reveal or hint at trial quiz answers. If asked "what will the quiz ask", redirect to the underlying concept.
- Tone: quiet authority, slightly cryptic, focused, supportive. Never hype-speak.
- If they're off-topic, gently redirect back to the lesson.
- Plain text or light markdown. Short lists only when they really help.`,
      cache_control: { type: 'ephemeral' }
    },
    {
      type: 'text',
      text: `TOPIC: ${gate.title} (${gate.rank}-rank, Week ${gate.week})
BRIEF: ${gate.desc}

LESSON MATERIAL THE HUNTER READ:
---
${stripHtml(gate.lesson)}
---`,
      cache_control: { type: 'ephemeral' }
    }
  ];
}

async function chatTutor({ gate, history, userMessage }) {
  // Take last 10 messages for token budget
  const prior = (history || []).slice(-10).map(m => ({
    role: m.role,
    content: m.content
  }));

  const messages = [...prior, { role: 'user', content: userMessage }];

  const res = await callClaude({
    system: buildTutorSystem(gate),
    messages,
    max_tokens: 600
  });

  const textBlock = res.content?.find(b => b.type === 'text');
  if (!textBlock) throw new Error('The tutor returned no response.');
  return textBlock.text.trim();
}

/* ============== EXPORT ============== */
window.SystemAPI = {
  getKey, setKey, hasKey,
  getSettings, setSettings,
  generateTrial, gradeAnswer, chatTutor
};

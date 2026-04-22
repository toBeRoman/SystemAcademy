const ACHIEVEMENTS = [
  { id: 'first_blood',     name: 'FIRST BLOOD',       desc: 'Complete your first quest', icon: '⚔' },
  { id: 'perfect_trial',   name: 'PERFECT TRIAL',     desc: 'Score 100% on a trial', icon: '✦' },
  { id: 'flawless_hunter', name: 'FLAWLESS HUNTER',   desc: 'Score 100% on 5 different trials', icon: '★' },
  { id: 'awakened',        name: 'AWAKENED',          desc: 'Reach Level 5', icon: '◉' },
  { id: 'rising_hunter',   name: 'RISING HUNTER',     desc: 'Reach Level 10', icon: '◎' },
  { id: 'elite_hunter',    name: 'ELITE HUNTER',      desc: 'Reach Level 15', icon: '◈' },
  { id: 'week1_cleared',   name: 'GATE E-RANK',       desc: 'Clear Week 1 (Fundamentals)', icon: '◇' },
  { id: 'week2_cleared',   name: 'GATE D-RANK',       desc: 'Clear Week 2 (HTML/CSS)', icon: '◆' },
  { id: 'phase1_cleared',  name: 'PHASE 1: COMPLETE', desc: 'Clear Weeks 1-4 (Foundations)', icon: '✧' },
  { id: 'phase2_cleared',  name: 'PHASE 2: COMPLETE', desc: 'Clear Weeks 5-8 (Backend + Beens)', icon: '❖' },
  { id: 'phase3_cleared',  name: 'PHASE 3: COMPLETE', desc: 'Clear Weeks 9-12 (Velocity + Capstone)', icon: '◉' },
  { id: 'transition_week', name: 'GRADUATE',          desc: 'Clear Week 13 (Transition)', icon: '♚' },
  { id: 'monarch',         name: 'SHADOW MONARCH',    desc: 'Clear all 65 quests', icon: '♛' }
];

const RANKS = [
  { name: 'E', minLevel: 1 },
  { name: 'D', minLevel: 4 },
  { name: 'C', minLevel: 8 },
  { name: 'B', minLevel: 12 },
  { name: 'A', minLevel: 17 },
  { name: 'S', minLevel: 22 }
];

const TITLES = [
  { level: 1,  title: 'The Awakened' },
  { level: 3,  title: 'Novice Hunter' },
  { level: 5,  title: 'Rising Hunter' },
  { level: 8,  title: 'Seasoned Hunter' },
  { level: 12, title: 'Elite Hunter' },
  { level: 17, title: 'Veteran Hunter' },
  { level: 22, title: 'Shadow Monarch' }
];

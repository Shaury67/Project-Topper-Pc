// Project Topper v8.0 — Bug Fixes, 3D Flashcards, Practice Mode, Animations & Gamification
(function(){
'use strict';

// --- 1. Persistent State Extensions ---
s.preferences = s.preferences || { textSize: 'normal', reduceMotion: false };
if (typeof s.preferences.sound !== 'boolean') s.preferences.sound = false;
s.streak = s.streak || { count: 0, lastDate: '', best: 0 };
s.badges = s.badges || {};
s.bonusXp = typeof s.bonusXp === 'number' ? s.bonusXp : 0;
s.focusDone = typeof s.focusDone === 'number' ? s.focusDone : 0;
s.cardsMastered = typeof s.cardsMastered === 'number' ? s.cardsMastered : 0;
s.planner = s.planner || { date: '2027-01-05', minutes: 60 };
if (!s.planner.date) s.planner.date = '2027-01-05';

function ptReducedMotion(){
  return !!(s.preferences?.reduceMotion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
}

// --- 2. Offline Web Audio Sound Engine (muted by default) ---
let ptAudioCtx = null;
function ptSound(kind){
  if (!s.preferences?.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ptAudioCtx) ptAudioCtx = new AC();
    if (ptAudioCtx.state === 'suspended') ptAudioCtx.resume();
    const now = ptAudioCtx.currentTime;
    const tone = (freq, start, dur, type='sine', vol=0.07) => {
      const o = ptAudioCtx.createOscillator(), g = ptAudioCtx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      o.connect(g); g.connect(ptAudioCtx.destination);
      o.start(now + start); o.stop(now + start + dur + 0.02);
    };
    if (kind === 'flip') tone(520, 0, 0.07, 'triangle', 0.05);
    else if (kind === 'correct') { tone(587, 0, 0.1, 'sine', 0.07); tone(880, 0.08, 0.16, 'sine', 0.07); }
    else if (kind === 'wrong') { tone(260, 0, 0.12, 'sawtooth', 0.045); tone(200, 0.1, 0.16, 'sawtooth', 0.045); }
    else if (kind === 'win' || kind === 'badge') {
      [523, 659, 784, 1046].forEach((f, idx) => tone(f, idx * 0.08, 0.22, 'triangle', 0.07));
    } else if (kind === 'timer') {
      [660, 880, 660, 1046].forEach((f, idx) => tone(f, idx * 0.14, 0.24, 'sine', 0.08));
    }
  } catch (e) {}
}
window.ptSound = ptSound;

// --- 3. Toast & Confetti ---
function ptToast(msg, tone='info'){
  let host = document.getElementById('pt-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'pt-toast-host';
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  const el = document.createElement('div');
  el.className = 'pt-toast ' + tone;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3100);
}
window.ptToast = ptToast;

function ptConfetti(count=85){
  if (ptReducedMotion()) return;
  const c = document.createElement('canvas');
  c.className = 'pt-confetti';
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const colors = ['#ffdf35','#9978ed','#49ba91','#f8a35c','#61a7e9','#e97eab','#ff6b6b'];
  const parts = Array.from({length: count}, () => ({
    x: c.width * (0.2 + Math.random() * 0.6),
    y: c.height * 0.28 + (Math.random() - 0.5) * 80,
    vx: (Math.random() - 0.5) * 14,
    vy: -6 - Math.random() * 11,
    size: 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.28,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));
  const start = performance.now();
  function frame(t){
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = false;
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.34; p.vx *= 0.99; p.rot += p.vr;
      p.life = Math.max(0, 1 - (t - start) / 2400);
      if (p.life > 0 && p.y < c.height + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/3, p.size, p.size * 0.66);
        ctx.restore();
      }
    }
    if (alive && t - start < 2600) requestAnimationFrame(frame);
    else c.remove();
  }
  requestAnimationFrame(frame);
}
window.ptConfetti = ptConfetti;

function ptAnimateNumber(el, target, suffix=''){
  if (!el) return;
  if (ptReducedMotion()) { el.textContent = target + suffix; return; }
  const start = performance.now(), dur = 420;
  function step(t){
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
window.ptAnimateNumber = ptAnimateNumber;

// --- 4. Streaks, Ranks & Badges ---
const ptBadgeDefs = [
  { id: 'first_ch', icon: '🌱', title: 'First Chapter', desc: 'Complete your first chapter' },
  { id: 'five_ch', icon: '📘', title: 'Momentum Builder', desc: 'Complete 5 chapters' },
  { id: 'half_syl', icon: '⚡', title: 'Halfway Hero', desc: 'Complete 11 chapters' },
  { id: 'all_syl', icon: '👑', title: 'Syllabus Legend', desc: 'Complete all 21 chapters' },
  { id: 'first_test', icon: '📝', title: 'Test Ready', desc: 'Complete your first MCQ test' },
  { id: 'high_score', icon: '🎯', title: 'Sharp Shooter', desc: 'Score 80% or higher on a test' },
  { id: 'perfect_score', icon: '🏆', title: 'Flawless 100%', desc: 'Score 100% on any test' },
  { id: 'streak_3', icon: '🔥', title: '3-Day Streak', desc: 'Study 3 days in a row' },
  { id: 'focus_1', icon: '⏱️', title: 'Focus Ninja', desc: 'Finish a full Focus Timer session' },
  { id: 'cards_10', icon: '🃏', title: 'Recall Master', desc: 'Master 10 flashcards' }
];
window.ptBadgeDefs = ptBadgeDefs;

function ptTodayStr(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}

function ptTouchStreak(){
  const today = ptTodayStr();
  if (s.streak.lastDate === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yStr = y.getFullYear() + '-' + String(y.getMonth()+1).padStart(2,'0') + '-' + String(y.getDate()).padStart(2,'0');
  s.streak.count = (s.streak.lastDate === yStr) ? (s.streak.count || 0) + 1 : 1;
  s.streak.lastDate = today;
  s.streak.best = Math.max(s.streak.best || 0, s.streak.count);
  save();
  ptCheckBadges();
}
window.ptTouchStreak = ptTouchStreak;

function ptUnlock(id){
  if (s.badges[id]) return;
  const def = ptBadgeDefs.find(b => b.id === id);
  if (!def) return;
  s.badges[id] = Date.now();
  s.bonusXp += 30;
  save();
  ptSound('badge');
  ptToast(def.icon + ' Badge unlocked: ' + def.title + ' (+30 XP)', 'win');
}

function ptCheckBadges(){
  const doneCount = Object.values(s.done || {}).filter(Boolean).length;
  if (doneCount >= 1) ptUnlock('first_ch');
  if (doneCount >= 5) ptUnlock('five_ch');
  if (doneCount >= 11) ptUnlock('half_syl');
  if (doneCount >= 21) ptUnlock('all_syl');
  if ((s.scores || []).length >= 1) ptUnlock('first_test');
  if ((s.scores || []).some(x => x.max && (x.mark / x.max) >= 0.8)) ptUnlock('high_score');
  if ((s.scores || []).some(x => x.max && x.mark >= x.max)) ptUnlock('perfect_score');
  if ((s.streak?.count || 0) >= 3) ptUnlock('streak_3');
  if ((s.focusDone || 0) >= 1) ptUnlock('focus_1');
  if ((s.cardsMastered || 0) >= 10) ptUnlock('cards_10');
}
window.ptCheckBadges = ptCheckBadges;

function ptRankInfo(xp){
  const tiers = [
    { name: 'Rising Learner', icon: '🌱', min: 0 },
    { name: 'Concept Builder', icon: '📘', min: 300 },
    { name: 'Chapter Champion', icon: '⚡', min: 800 },
    { name: 'Mock Master', icon: '🎯', min: 1600 },
    { name: 'Topper Elite', icon: '👑', min: 2800 }
  ];
  let idx = 0;
  for (let k = 0; k < tiers.length; k++) if (xp >= tiers[k].min) idx = k;
  const cur = tiers[idx], next = tiers[idx + 1];
  const pct = next ? Math.min(100, Math.round((xp - cur.min) / (next.min - cur.min) * 100)) : 100;
  return { ...cur, nextMin: next ? next.min : null, pct };
}
window.ptRankInfo = ptRankInfo;

// --- 5. Upgrade Stats Strip + Header Sound Button ---
const statsBeforeV8 = stats;
stats = function(){
  statsBeforeV8();
  const n = Object.values(s.done || {}).filter(Boolean).length;
  const xp = n * 100 + (s.scores || []).length * 50 + (s.bonusXp || 0);
  if ($('xp')) $('xp').textContent = xp;
  const examDate = s.planner?.date || '2027-01-05';
  const daysLeft = Math.max(0, Math.ceil((new Date(examDate + 'T00:00:00') - new Date()) / 86400000));
  if ($('days')) {
    $('days').textContent = daysLeft;
    const smalls = $('days').parentElement?.querySelectorAll('small');
    if (smalls && smalls.length > 1) {
      const dt = new Date(examDate + 'T00:00:00');
      smalls[1].textContent = isNaN(dt) ? examDate : dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    }
  }
  const statsGrid = document.querySelector('.stats');
  if (statsGrid) {
    let streakTile = document.getElementById('pt-streak-tile');
    if (!streakTile) {
      streakTile = document.createElement('div');
      streakTile.id = 'pt-streak-tile';
      streakTile.className = 'tile';
      statsGrid.appendChild(streakTile);
    }
    const r = ptRankInfo(xp);
    streakTile.innerHTML =
      '<small>Streak &amp; Rank</small>' +
      '<div class="big">' + (s.streak?.count || 0) + 'd 🔥</div>' +
      '<small>' + r.icon + ' ' + r.name + (r.nextMin ? ' · ' + (r.nextMin - xp) + ' XP to next' : ' · Max rank!') + '</small>' +
      '<div class="bar" style="margin-top:8px"><div class="fill" style="width:' + r.pct + '%;background:linear-gradient(90deg,#9978ed,#ffca18)"></div></div>';
  }
};

const doneBeforeV8 = done;
done = function(i, v){
  doneBeforeV8(i, v);
  if (v) {
    ptTouchStreak();
    ptSound('correct');
    ptCheckBadges();
    ptToast('Chapter marked complete! +100 XP', 'win');
  }
};

// Quick sound toggle in header
function ptSyncSoundBtn(){
  const b = document.getElementById('pt-sound-btn');
  if (!b) return;
  const on = !!s.preferences.sound;
  b.textContent = on ? '🔊' : '🔇';
  b.title = on ? 'Sound effects: ON (click to mute)' : 'Sound effects: OFF (click to enable)';
  b.setAttribute('aria-pressed', String(on));
}
(function addSoundBtn(){
  const h = document.querySelector('header');
  if (!h || document.getElementById('pt-sound-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'pt-sound-btn';
  btn.type = 'button';
  btn.className = 'soft';
  btn.style.padding = '10px 12px';
  btn.onclick = () => {
    s.preferences.sound = !s.preferences.sound;
    save();
    ptSyncSoundBtn();
    if (s.preferences.sound) ptSound('flip');
    ptToast(s.preferences.sound ? 'Sound effects enabled' : 'Sound effects muted');
  };
  h.appendChild(btn);
  ptSyncSoundBtn();
})();

// --- 6. Complete Sanskrit Challenges (Chapters 18-20) ---
if (typeof textbookChallenges !== 'undefined') {
  if (!textbookChallenges['18'] || !textbookChallenges['18'].length) {
    textbookChallenges['18'] = [
      ['अभ्यास · भौगोलिक वैशिष्ट्य', 'उत्तर-पूर्व भारत (ईशान्य कोण) की प्राकृतिक और सांस्कृतिक विविधता का संक्षेप में वर्णन कीजिए।', 'उत्तर-पूर्व भारत में हरे-भरे पर्वत, नदियाँ, समृद्ध वनस्पति, विविध जनजातीय संस्कृतियाँ और पारंपरिक लोकनृत्य इसकी अनूठी पहचान हैं।'],
      ['अभ्यास · व्याकरण प्रयोग', '“भारतस्य मनोहरम्” में प्रयुक्त विभक्ति और विशेषण-विशेष्य सम्बन्ध स्पष्ट कीजिए।', '“भारतस्य” में षष्ठी विभक्ति एकवचन (सम्बन्ध कारक) है और “मनोहरम्” विशेषण उत्तर-पूर्व के सौन्दर्य की विशेषता बताता है।'],
      ['अभ्यास · चिन्तन प्रश्न', 'सप्तभगिन्यः (सात बहनें) क्षेत्र का राष्ट्रीय एकता में क्या योगदान है?', 'विविध भाषाओं, त्योहारों और परम्पराओं के माध्यम से यह क्षेत्र भारत की “अनेकता में एकता” को सुदृढ़ करता है।']
    ];
  }
  if (!textbookChallenges['19'] || !textbookChallenges['19'].length) {
    textbookChallenges['19'] = [
      ['अभ्यास · मुख्य भाव', '“हितभुक्, मितभुक्, ऋतुभुक्” — इन तीन शब्दों का स्वास्थ्य के सन्दर्भ में अर्थ स्पष्ट कीजिए।', 'हितभुक् = स्वास्थ्यकर भोजन करने वाला; मितभुक् = उचित/सीमित मात्रा में भोजन करने वाला; ऋतुभुक् = मौसम के अनुकूल भोजन करने वाला।'],
      ['अभ्यास · तर्क प्रश्न', 'पक्षी ने “कोऽरुक्?” प्रश्न तीन बार क्यों पूछा और वाग्भट के उत्तर से क्या संदेश मिलता है?', 'बार-बार पूछना प्रश्न के महत्त्व को दर्शाता है; उत्तर बताता है कि निरोग रहने का आधार संतुलित आहार और संयमित दिनचर्या है।'],
      ['अभ्यास · व्याकरण', '“कोऽरुक्” का संधि-विच्छेद कीजिए और अवग्रह (ऽ) का कारण बताइए।', 'कः + अरुक् = कोऽरुक् (विसर्ग संधि)। पूर्व रूप संधि के कारण “अ” का लोप होकर अवग्रह चिह्न (ऽ) लगाया गया है।']
    ];
  }
  if (!textbookChallenges['20'] || !textbookChallenges['20'].length) {
    textbookChallenges['20'] = [
      ['अभ्यास · नैतिक विश्लेषण', '“सन्निमित्ते वरं त्यागः” सूक्ति का अर्थ उदाहरण सहित स्पष्ट कीजिए।', 'अच्छे उद्देश्य, धर्म या लोकहित के लिए किया गया व्यक्तिगत त्याग श्रेष्ठ होता है और मनुष्य को महान बनाता है।'],
      ['अभ्यास · पात्र चिन्तन', 'पाठ में कर्तव्य और स्वार्थ के बीच संघर्ष कैसे दिखाया गया है?', 'कठिन परिस्थिति में व्यक्तिगत लाभ के स्थान पर सत्य और कर्तव्य का चयन करने से सच्चे चरित्र की परीक्षा होती है।'],
      ['अभ्यास · व्याकरण', '“सन्निमित्ते” और “वरम्” पदों का अर्थ तथा वाक्य में उनकी भूमिका बताइए।', '“सन्निमित्ते” (सत् + निमित्ते, सप्तमी एकवचन) का अर्थ “अच्छे उद्देश्य के लिए” और “वरम्” (अव्यय) का अर्थ “श्रेष्ठ” है।']
    ];
  }
}

// --- 7. Fixed 3D Flip Flashcard Studio (Full Bank + Confidence Loop + Keyboard) ---
let ptFlashQueue = [];
let ptFlashPos = 0;
let ptFlashMastered = new Set();
let ptFlashLessonIdx = 0;

openFlash = function(i){
  ptFlashLessonIdx = i;
  flashLesson = i;
  const bank = (typeof spBank === 'function') ? spBank(i) : lessons[i].qa.map(([q,a]) => ({i, q, a}));
  ptFlashQueue = bank.length ? bank.map((x, idx) => ({ ...x, id: idx })) : [{ i, q: lessons[i].title, a: lessons[i].revision, id: 0 }];
  ptFlashPos = 0;
  ptFlashMastered = new Set();
  flashIndex = 0;
  flipped = false;
  if ($('flashPick')) $('flashPick').value = i;
  drawFlash();
};

drawFlash = function(){
  const deck = $('deck');
  if (!deck || !ptFlashQueue.length) return;
  if (ptFlashPos >= ptFlashQueue.length) ptFlashPos = 0;
  if (ptFlashPos < 0) ptFlashPos = ptFlashQueue.length - 1;
  flashIndex = ptFlashPos;
  const l = lessons[ptFlashLessonIdx];
  const card = ptFlashQueue[ptFlashPos];
  const totalUnique = new Set(ptFlashQueue.map(c => c.id)).size;
  const pct = Math.round((ptFlashMastered.size / Math.max(1, totalUnique)) * 100);

  deck.innerHTML =
    '<section class="fc-wrap">' +
      '<div class="fc-top">' +
        '<div><b>' + esc(l.title) + '</b> · Card ' + (ptFlashPos + 1) + ' / ' + ptFlashQueue.length + '</div>' +
        '<span class="pill">' + ptFlashMastered.size + ' / ' + totalUnique + ' mastered</span>' +
      '</div>' +
      '<div class="bar" style="margin:8px 0 16px"><div class="fill" style="width:' + pct + '%"></div></div>' +
      '<div class="fc-stage" onclick="ptFlashFlip()" role="button" tabindex="0" aria-label="Flip flashcard">' +
        '<div id="pt-fc-card" class="fc-card' + (flipped ? ' flipped' : '') + '">' +
          '<div class="fc-face fc-front"><span class="fc-label">QUESTION</span><div class="fc-text">' + esc(card.q) + '</div><small class="muted">Tap card or press Space to reveal</small></div>' +
          '<div class="fc-face fc-back"><span class="fc-label">ANSWER</span><div class="fc-text">' + esc(card.a) + '</div><small class="muted">Rate your recall below</small></div>' +
        '</div>' +
      '</div>' +
      '<div class="actions fc-controls">' +
        '<button type="button" class="soft" onclick="ptFlashStep(-1)">← Prev</button>' +
        '<button type="button" class="orange" onclick="ptFlashRate(false)">↻ Review again</button>' +
        '<button type="button" class="green" onclick="ptFlashRate(true)">✓ Got it</button>' +
        '<button type="button" class="soft" onclick="ptFlashStep(1)">Next →</button>' +
        '<button type="button" class="soft" onclick="ptFlashShuffle()">🔀 Shuffle</button>' +
      '</div>' +
      '<small class="muted">Shortcuts: Space = flip · ←/→ = prev/next · 1 = review again · 2 = got it</small>' +
    '</section>';
};

window.ptFlashFlip = function(){
  flipped = !flipped;
  ptSound('flip');
  const el = document.getElementById('pt-fc-card');
  if (el) el.classList.toggle('flipped', flipped);
  else drawFlash();
};

window.ptFlashStep = function(delta){
  if (!ptFlashQueue.length) return;
  ptFlashPos = (ptFlashPos + delta + ptFlashQueue.length) % ptFlashQueue.length;
  flipped = false;
  ptSound('flip');
  drawFlash();
};

window.ptFlashShuffle = function(){
  ptFlashQueue = shuffle(ptFlashQueue);
  ptFlashPos = 0;
  flipped = false;
  ptSound('flip');
  drawFlash();
  ptToast('Flashcard deck shuffled');
};

window.ptFlashRate = function(gotIt){
  if (!ptFlashQueue.length) return;
  const card = ptFlashQueue[ptFlashPos];
  ptTouchStreak();
  if (gotIt) {
    const wasNew = !ptFlashMastered.has(card.id);
    ptFlashMastered.add(card.id);
    ptSound('correct');
    if (wasNew) {
      s.cardsMastered = (s.cardsMastered || 0) + 1;
      s.bonusXp = (s.bonusXp || 0) + 5;
      save();
      stats();
      ptCheckBadges();
    }
    const totalUnique = new Set(ptFlashQueue.map(c => c.id)).size;
    if (ptFlashMastered.size >= totalUnique && wasNew) {
      ptConfetti(60);
      ptSound('win');
      ptToast('All ' + totalUnique + ' cards mastered! Great recall!', 'win');
    }
    ptFlashPos = (ptFlashPos + 1) % ptFlashQueue.length;
  } else {
    ptSound('wrong');
    // Re-insert this card 2 slots ahead so it comes back soon
    if (ptFlashQueue.length > 2) {
      const insertAt = Math.min(ptFlashQueue.length, ptFlashPos + 3);
      ptFlashQueue.splice(insertAt, 0, { ...card });
    }
    ptFlashPos = (ptFlashPos + 1) % ptFlashQueue.length;
    ptToast('Added back to your review queue');
  }
  flipped = false;
  drawFlash();
};

document.addEventListener('keydown', e => {
  if (!$('deck') || !$('deck').querySelector('.fc-stage')) return;
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  if (['input','textarea','select'].includes(tag)) return;
  if (e.code === 'Space') { e.preventDefault(); window.ptFlashFlip(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); window.ptFlashStep(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); window.ptFlashStep(-1); }
  else if (e.key === '1') { e.preventDefault(); window.ptFlashRate(false); }
  else if (e.key === '2') { e.preventDefault(); window.ptFlashRate(true); }
});

// --- 8. Fixed Diverse Math/Science/SST MCQ Engine + Practice Mode ---
let ptExamMode = 'timed'; // 'timed' or 'practice'

function ptNum(v){ return String(Math.round(v * 1000) / 1000); }

function ptMathTemplates(i, t){
  const out = [];
  const push = (q, a, wrongs) => {
    const opts = [...new Set([String(a), ...wrongs.map(String)])].slice(0, 4);
    if (opts.length === 4) out.push({ i, q, a: String(a), opts, mc: true });
  };
  const r = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

  if (i === 0) { // Proportional Reasoning
    for (let k = 0; k < 2; k++) {
      const n = r(3, 9), unit = r(12, 32), m = n + r(2, 6);
      push(`If ${n} notebooks cost ₹${n*unit}, what is the cost of ${m} notebooks?`, `₹${m*unit}`, [`₹${(m-1)*unit}`, `₹${(m+1)*unit}`, `₹${n*unit + m}`]);
    }
    for (let k = 0; k < 2; k++) {
      const a = r(2, 5), b = a + r(1, 4), mult = r(10, 40) * 5;
      const total = (a + b) * mult;
      push(`Divide ₹${total} in the ratio ${a}:${b}. What is the larger share?`, `₹${b*mult}`, [`₹${a*mult}`, `₹${Math.round(total/2)}`, `₹${(b+1)*mult}`]);
    }
    if (t >= 1) {
      const spd = r(4, 9) * 10, hrs = r(2, 5), hrs2 = hrs + r(1, 3);
      push(`A car travels ${spd*hrs} km in ${hrs} hours at uniform speed. How far will it go in ${hrs2} hours?`, `${spd*hrs2} km`, [`${spd*(hrs2-1)} km`, `${spd*hrs + hrs2*10} km`, `${spd*(hrs2+1)} km`]);
      const sc = r(2, 8), cm = r(3, 7);
      push(`On a map with scale 1:${sc}0000, what real distance in km does ${cm} cm represent?`, `${ptNum(sc * cm / 10)} km`, [`${ptNum(sc * cm)} km`, `${ptNum(sc * cm / 100)} km`, `${ptNum((sc + cm) / 2)} km`]);
    }
    if (t >= 2) {
      const w = r(4, 10), d1 = r(6, 12), w2 = w * 2;
      push(`If ${w} workers finish a wall in ${d1} days (inverse proportion), how many days will ${w2} workers take?`, `${d1/2} days`, [`${d1*2} days`, `${d1-2} days`, `${d1+2} days`]);
      const k = r(2, 7);
      push(`A ${5*k} L mixture has milk and water in ratio 3:2. How much water must be added to make the ratio 1:1?`, `${k} L`, [`${2*k} L`, `${3*k} L`, `${ptNum(k/2)} L`]);
    }
  } else if (i === 1) { // Fractions in Disguise
    for (let k = 0; k < 2; k++) {
      const den = [20, 25, 50][k % 3], num = r(3, den - 3);
      const pct = ptNum((num / den) * 100);
      push(`Convert the fraction ${num}/${den} into a percentage.`, `${pct}%`, [`${ptNum(Number(pct)/2)}%`, `${ptNum(Number(pct)+5)}%`, `${num}%`]);
    }
    for (let k = 0; k < 2; k++) {
      const cp = r(2, 9) * 100, p = [10, 15, 20, 25][r(0, 3)];
      const sp = cp + cp * p / 100;
      push(`An item bought for ₹${cp} is sold at a ${p}% profit. What is the selling price?`, `₹${sp}`, [`₹${cp - cp*p/100}`, `₹${cp + p}`, `₹${sp + 20}`]);
    }
    if (t >= 1) {
      const mp = r(3, 10) * 100, disc = [10, 20, 25][r(0, 2)];
      push(`A jacket marked at ₹${mp} has a ${disc}% discount. Find its sale price.`, `₹${mp*(100-disc)/100}`, [`₹${mp*disc/100}`, `₹${mp-disc}`, `₹${mp*(100+disc)/100}`]);
      const P = r(2, 8) * 500, R = [6, 8, 10][r(0, 2)], T = r(2, 4);
      push(`Find the simple interest on ₹${P} at ${R}% per annum for ${T} years.`, `₹${P*R*T/100}`, [`₹${P*R/100}`, `₹${P + P*R*T/100}`, `₹${P*R*(T+1)/100}`]);
    }
    if (t >= 2) {
      const base = r(2, 7) * 100, ch = [10, 20][r(0, 1)];
      const fin = base * (1 + ch/100) * (1 - ch/100);
      push(`A price of ₹${base} rises by ${ch}% and then falls by ${ch}%. What is the final price?`, `₹${ptNum(fin)}`, [`₹${base}`, `₹${ptNum(base*(1 - 2*ch/100))}`, `₹${ptNum(base*(1 + ch*ch/10000))}`]);
      const P = r(1, 5) * 1000;
      push(`Find the compound interest on ₹${P} for 2 years at 10% per annum compounded yearly.`, `₹${P * 0.21}`, [`₹${P * 0.20}`, `₹${P * 1.21}`, `₹${P * 0.22}`]);
    }
  } else if (i === 2) { // Baudhayana-Pythagoras
    const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
    for (let k = 0; k < 2; k++) {
      const [a,b,c] = triples[k], m = r(1, 4);
      push(`A right triangle has perpendicular legs ${a*m} cm and ${b*m} cm. Find its hypotenuse.`, `${c*m} cm`, [`${(a+b)*m} cm`, `${(c+2)*m} cm`, `${Math.abs(b-a)*m} cm`]);
    }
    const [a2,b2,c2] = triples[r(0, 2)], m2 = r(1, 3);
    push(`A right triangle has hypotenuse ${c2*m2} cm and one leg ${a2*m2} cm. Find the other leg.`, `${b2*m2} cm`, [`${(c2-a2)*m2} cm`, `${(c2+a2)*m2} cm`, `${(b2+1)*m2} cm`]);
    if (t >= 1) {
      const side = r(3, 12);
      push(`Find the exact diagonal of a square with side ${side} cm.`, `${side}√2 cm`, [`${2*side} cm`, `${side}√3 cm`, `${side*side} cm`]);
    }
    if (t >= 2) {
      const s2 = r(2, 8);
      push(`A right triangle has legs ${s2} cm and ${2*s2} cm. Find its exact hypotenuse.`, `${s2}√5 cm`, [`${3*s2} cm`, `${s2}√3 cm`, `${2*s2}√2 cm`]);
      const eq = r(2, 7) * 2;
      push(`Find the exact area of an equilateral triangle of side ${eq} cm.`, `${(eq*eq/4)}√3 cm²`, [`${(eq*eq/2)}√3 cm²`, `${eq*eq} cm²`, `${(eq*eq/4)}√2 cm²`]);
    }
  } else if (i === 5) { // Density & Solutions — FIXED! Varied densities & volumes!
    const densities = [2, 2.5, 3, 4, 4.5, 5, 7.5, 8, 9];
    for (let k = 0; k < 3; k++) {
      const d = densities[r(0, densities.length - 1)], v = [10, 20, 25, 40, 50][r(0, 4)];
      const m = ptNum(d * v);
      push(`An object has mass ${m} g and volume ${v} cm³. What is its density?`, `${d} g/cm³`, [`${ptNum(d*2)} g/cm³`, `${ptNum(v/d)} g/cm³`, `${ptNum(d+1.5)} g/cm³`]);
    }
    if (t >= 1) {
      const d = [2, 3, 4, 5, 8][r(0, 4)], v = r(12, 35);
      push(`A block has density ${d} g/cm³ and volume ${v} cm³. Calculate its mass.`, `${d*v} g`, [`${ptNum(v/d)} g`, `${d+v} g`, `${d*v*2} g`]);
    }
    if (t >= 2) {
      const d = r(2, 6), vObj = r(15, 45), vWater = r(4, 9) * 10;
      const mass = d * vObj;
      push(`A solid of mass ${mass} g and density ${d} g/cm³ is submerged in ${vWater} mL of water. What is the new water level?`, `${vWater + vObj} mL`, [`${vWater + mass} mL`, `${vWater - vObj} mL`, `${vWater + d} mL`]);
    }
  } else if (i === 6) { // Light: Mirrors & Lenses
    for (let k = 0; k < 2; k++) {
      const ang = r(15, 70);
      push(`A light ray strikes a plane mirror at an angle of incidence of ${ang}° to the normal. What is the angle of reflection?`, `${ang}°`, [`${90-ang}°`, `${2*ang}°`, `${180-ang}°`]);
    }
    const dist = r(15, 80);
    push(`An object stands ${dist} cm in front of a plane mirror. What is the distance between the object and its image?`, `${2*dist} cm`, [`${dist} cm`, `${dist/2} cm`, `${dist+10} cm`]);
    if (t >= 2) {
      const mAng = r(15, 65), inc = 90 - mAng;
      push(`An incident ray makes ${mAng}° with the surface of a plane mirror. Find the angle between the incident and reflected rays.`, `${2*inc}°`, [`${2*mAng}°`, `${inc}°`, `${180-mAng}°`]);
    }
  } else if (i === 10) { // Dynamics of Population — FIXED! Varied population densities!
    const densList = [120, 150, 180, 240, 320, 400, 450, 600, 750];
    for (let k = 0; k < 3; k++) {
      const d = densList[r(0, densList.length - 1)], area = [20, 25, 40, 50, 80, 100][r(0, 5)];
      push(`A district of area ${area} km² has ${d * area} people. Calculate its population density.`, `${d} people/km²`, [`${d*10} people/km²`, `${ptNum(d/2)} people/km²`, `${d+50} people/km²`]);
    }
    if (t >= 2) {
      const births = r(18, 40) * 100, deaths = r(6, 15) * 100, mig = r(-4, 6) * 100;
      const net = births - deaths + mig;
      push(`In one year, a town records ${births} births, ${deaths} deaths, and net migration of ${mig >= 0 ? '+' + mig : mig}. What is the net population change?`, `${net >= 0 ? '+' + net : net}`, [`${births + deaths}`, `${births - deaths}`, `${net + 200}`]);
    }
  }
  return out;
}

function ptBuildBank(i, t){
  const base = spBank(i).map(x => ({ ...x }));
  const hard = (typeof challengeItems === 'function' ? challengeItems(i) : []).filter(x => x.a && x.q);
  const arr = t >= 2 ? [...hard, ...base] : [...base, ...hard.slice(0, 2)];
  const out = [];

  // Add varied generated numerical problems (never 30 copies of one template!)
  if ([0, 1, 2, 5, 6, 10].includes(i)) {
    out.push(...ptMathTemplates(i, t));
  }

  // Build same-subject fallback distractor pool for cleaner options
  const subIdx = bounds.findIndex((v, j) => i >= v && i < bounds[j + 1]);
  const subAnswers = [];
  if (subIdx >= 0) {
    for (let c = bounds[subIdx]; c < bounds[subIdx + 1]; c++) {
      spBank(c).forEach(x => subAnswers.push(x.a));
    }
  }
  const ownAnswers = [...new Set(arr.map(x => x.a).filter(Boolean))];
  const subjectPool = [...new Set([...ownAnswers, ...subAnswers.filter(Boolean)])];

  for (const x of arr) {
    const close = (pool) => shuffle(pool.filter(a => a !== x.a && a.length > 0 && Math.abs(a.length - x.a.length) < Math.max(55, x.a.length)));
    let alts = close(ownAnswers).slice(0, 3);
    if (alts.length < 3) {
      const more = close(subjectPool.filter(a => !alts.includes(a))).slice(0, 3 - alts.length);
      alts = [...alts, ...more];
    }
    if (alts.length < 3) {
      const any = shuffle(subjectPool.filter(a => a !== x.a && !alts.includes(a))).slice(0, 3 - alts.length);
      alts = [...alts, ...any];
    }
    if (alts.length === 3) out.push({ ...x, opts: [x.a, ...alts], mc: true });
  }

  const seen = new Set();
  return out.filter(x => x.opts.length === 4 && new Set(x.opts).size === 4 && !seen.has(x.q) && seen.add(x.q));
}
window.ptBuildBank = ptBuildBank;

window.ptSelectMode = function(mode){
  ptExamMode = mode === 'practice' ? 'practice' : 'timed';
  document.querySelectorAll('#pt-mode-switch button').forEach(b => {
    const active = b.dataset.mode === ptExamMode;
    b.classList.toggle('chosen', active);
    b.setAttribute('aria-pressed', String(active));
  });
  const info = document.getElementById('pt-mode-info');
  if (info) {
    info.textContent = ptExamMode === 'practice'
      ? 'Instant feedback after every click, live combo streak, and immediate answer check.'
      : 'Timed exam simulation with live progress bar and full answer review at the end.';
  }
};

const setupBeforeV8 = testSetup;
testSetup = function(i=0, mock=false){
  setupBeforeV8(i, mock);
  if (examRun || current !== 'tests') return;
  const lvlInfo = $('release-level-info');
  if (lvlInfo && !document.getElementById('pt-mode-switch')) {
    lvlInfo.insertAdjacentHTML('afterend',
      '<h3>Test mode</h3>' +
      '<div id="pt-mode-switch" class="level-switch" style="--level-color:#ffdf35" role="group" aria-label="Test mode">' +
        '<button type="button" data-mode="timed" onclick="ptSelectMode(\'timed\')">⏱ Timed Exam</button>' +
        '<button type="button" data-mode="practice" onclick="ptSelectMode(\'practice\')">⚡ Practice Mode</button>' +
      '</div>' +
      '<p id="pt-mode-info" class="muted"></p>'
    );
    window.ptSelectMode(ptExamMode);
  }
};

window.ptPracticePick = function(j, k){
  if (!examRun || examRun.mode !== 'practice') return;
  if (examRun.locked[j]) return;
  const x = examRun.q[j];
  const chosen = x.opts[k];
  examRun.locked[j] = true;
  examRun.practiceAnswers[j] = chosen;
  const isRight = chosen === x.a;

  const qEl = document.getElementById('pt-q-' + j);
  if (qEl) {
    qEl.querySelectorAll('input[type=radio]').forEach(r => r.disabled = true);
    const labels = qEl.querySelectorAll('.option');
    labels.forEach((lbl, idx) => {
      if (x.opts[idx] === x.a) lbl.classList.add('pt-opt-correct');
      else if (idx === k && !isRight) lbl.classList.add('pt-opt-wrong');
    });
    const fb = qEl.querySelector('.pt-fb');
    if (fb) {
      fb.hidden = false;
      fb.className = 'pt-fb ' + (isRight ? 'ok' : 'bad');
      fb.textContent = isRight ? '✓ Correct! Nice work.' : '✗ Correct answer: ' + x.a;
    }
  }
  if (isRight) {
    examRun.combo = (examRun.combo || 0) + 1;
    examRun.bestCombo = Math.max(examRun.bestCombo || 0, examRun.combo);
    ptSound('correct');
  } else {
    examRun.combo = 0;
    ptSound('wrong');
  }
  const comboEl = document.getElementById('pt-combo');
  if (comboEl) {
    comboEl.textContent = examRun.combo >= 2 ? '🔥 ' + examRun.combo + 'x Streak!' : '';
    comboEl.hidden = examRun.combo < 2;
  }
  answered();
};

const oldGetAnswer = getAnswer;
getAnswer = function(x, j){
  if (examRun && examRun.mode === 'practice' && examRun.practiceAnswers && examRun.practiceAnswers[j]) {
    return examRun.practiceAnswers[j];
  }
  return oldGetAnswer(x, j);
};

const oldAnswered = answered;
answered = function(){
  oldAnswered();
  if (!examRun) return;
  const count = examRun.q.filter((x, j) => getAnswer(x, j).trim()).length;
  const pct = Math.round(count / Math.max(1, examRun.q.length) * 100);
  const fill = document.getElementById('pt-test-prog');
  if (fill) fill.style.width = pct + '%';
};

launchExam = function(){
  if (examRun) return;
  try {
    const mock = $('kind').value === 'mock';
    const i = +$('selection').value;
    const t = releaseDifficulty;
    const d = releaseLevels[t];
    const mode = ptExamMode;
    const ids = mock ? Array.from({ length: bounds[i+1] - bounds[i] }, (_, k) => bounds[i] + k) : [i];
    if (!ids.length || ids.some(j => !lessons[j])) throw Error('Choose a valid chapter or subject.');
    const target = mock ? 20 : [10, 10, 15, 20][t];
    const pool = ids.flatMap(j => ptBuildBank(j, t));
    let chosen = [];
    if (mock) ids.forEach(j => chosen.push(...shuffle(pool.filter(x => x.i === j)).slice(0, 2)));
    chosen.push(...shuffle(pool.filter(x => !chosen.includes(x))).slice(0, Math.max(0, target - chosen.length)));
    chosen = shuffle(chosen);
    if (!chosen.length) { releaseError('No questions are available for this selection.'); return; }

    const max = mock ? 40 : chosen.length;
    const q = chosen.map((x, j) => ({
      ...x,
      opts: shuffle(x.opts),
      marks: Math.floor(max / chosen.length) + (j < max % chosen.length ? 1 : 0)
    }));

    examRun = {
      q, max, d, mode,
      name: mock ? subjects[i] + ' mock' : lessons[i].title,
      deadline: Date.now() + (mock ? 40 : Math.max(10, q.length * 2)) * 60000,
      mock,
      locked: {},
      practiceAnswers: {},
      combo: 0,
      bestCombo: 0
    };
    current = 'exam';

    render(
      '<section>' +
        '<div class="testbar">' +
          '<div style="flex:1;min-width:200px">' +
            '<strong>' + esc(examRun.name) + ' · ' + d + ' · ' + (mode === 'practice' ? '⚡ Practice' : max + ' marks') + '</strong>' +
            '<div class="pt-prog"><div id="pt-test-prog" class="pt-prog-fill"></div></div>' +
          '</div>' +
          '<span id="pt-combo" class="pill pt-combo" hidden></span>' +
          (mode === 'timed' ? '<span class="big" id="examClock"></span>' : '<span class="pill">Untimed</span>') +
          '<button class="danger" onclick="show(\'tests\')">Exit</button>' +
        '</div>' +
        '<p class="muted">' + q.length + ' MCQs' + (q.length < target ? ' · All available distinct questions used.' : '') + '</p>' +
        '<p id="answered"></p>' +
        q.map((x, j) =>
          '<div class="question" id="pt-q-' + j + '">' +
            '<h3>' + (j + 1) + '. ' + esc(x.q) + ' <small>(' + x.marks + ' ' + (x.marks === 1 ? 'mark' : 'marks') + ')</small></h3>' +
            x.opts.map((a, k) =>
              '<label class="option"><input type="radio" name="q' + j + '" value="' + k + '" onchange="' + (mode === 'practice' ? 'ptPracticePick(' + j + ',' + k + ')' : 'answered()') + '"> ' + esc(a) + '</label>'
            ).join('') +
            '<div class="pt-fb" hidden></div>' +
          '</div>'
        ).join('') +
        '<button onclick="finishExam()">' + (mode === 'practice' ? 'Finish practice & save' : 'Submit test') + '</button>' +
      '</section>'
    );
    answered();
    if (mode === 'timed') {
      examTick();
      examInterval = setInterval(examTick, 250);
    }
    window.scrollTo(0, 0);
  } catch (e) {
    stopExam();
    releaseError(e.message || 'The test could not be opened.');
  }
};

finishExam = function(){
  if (!examRun) return;
  const t = examRun;
  const answers = t.q.map((x, j) => getAnswer(x, j));
  let mark = 0;
  const questions = t.q.map((x, j) => {
    const chosen = (answers[j] || '').trim();
    const correct = chosen === x.a;
    const k = spKey(x.i, x.q);
    if (correct) {
      mark += x.marks;
      if (s.mistakes[k]) s.mistakes[k].resolved = true;
    } else if (chosen) {
      // Only record mistakes when user actually answered incorrectly (not skipped)
      const m = s.mistakes[k] || { i: x.i, q: x.q, a: x.a, count: 0 };
      m.count++;
      m.last = chosen;
      m.resolved = false;
      s.mistakes[k] = m;
    }
    return { i: x.i, q: x.q, a: x.a, chosen: answers[j] || '', correct, marks: x.marks };
  });
  stopExam();
  s.attempts.push({ date: Date.now(), name: t.name, d: t.d, mode: t.mode, mark, max: t.max, questions });
  s.scores.push({ subject: t.name, mark, max: t.max });
  ptTouchStreak();
  save();
  stats();
  ptCheckBadges();

  const pct = Math.round(mark / Math.max(1, t.max) * 100);
  const rightCount = questions.filter(x => x.correct).length;
  current = 'examresult';
  render(
    '<section class="pt-result-hero">' +
      '<span class="tag">' + (pct >= 80 ? 'Outstanding work!' : pct >= 50 ? 'Good progress!' : 'Keep practising!') + '</span>' +
      '<h1>Test results</h1>' +
      '<div class="big"><span id="pt-score-num">0</span> / ' + t.max + ' <small>(' + pct + '%)</small></div>' +
      '<div class="bar" style="margin:10px 0 14px"><div class="fill" style="width:' + pct + '%"></div></div>' +
      '<p>' + rightCount + ' of ' + questions.length + ' correct' + (t.bestCombo >= 2 ? ' · Best streak: 🔥 ' + t.bestCombo + 'x' : '') + ' · Saved automatically.</p>' +
      '<div class="actions">' +
        '<button onclick="show(\'sp-mistakes\')">Review mistakes</button>' +
        '<button class="soft" onclick="show(\'sp-analysis\')">Performance analysis</button>' +
        '<button class="soft" onclick="show(\'tests\')">New test</button>' +
      '</div>' +
    '</section>' +
    '<section><h2>Answer review</h2>' +
      questions.map(x =>
        '<div class="question">' +
          '<b>' + (x.correct ? '✅ Correct' : (x.chosen ? '❌ Incorrect' : '⏭️ Skipped')) + ' · ' + esc(x.q) + '</b>' +
          '<p>Your answer: ' + esc(x.chosen || 'Not attempted') + '</p>' +
          '<p>Correct answer: ' + esc(x.a) + '</p>' +
          spQuestion(x) +
        '</div>'
      ).join('') +
    '</section>'
  );
  ptAnimateNumber(document.getElementById('pt-score-num'), mark);
  if (pct >= 80) {
    ptConfetti(95);
    ptSound('win');
  } else {
    ptSound('flip');
  }
  window.scrollTo(0, 0);
};

// --- 9. Unlocked Personalised Study Planner (Editable Exam Date) ---
refinePlanner = function(){
  const curDate = s.planner?.date || '2027-01-05';
  const curMin = s.planner?.minutes || 60;
  render(
    spHead('Personalised Study Planner', 'Choose your target exam date and daily study time. Your schedule balances hard and light subjects with morning revision.') +
    '<section>' +
      '<div class="actions" style="align-items:flex-end">' +
        '<label>Target exam date<br><input id="sp-date" type="date" value="' + esc(curDate) + '"></label>' +
        '<label>Daily study time (min)<br><input id="sp-min" type="number" min="15" max="240" step="5" value="' + esc(curMin) + '"></label>' +
        '<button id="sp-generate" onclick="refineGenerate()">Generate study plan</button>' +
      '</div>' +
      '<div id="sp-plan"></div>' +
    '</section>'
  );
  refinePlan();
};

refineGenerate = function(){
  const dVal = $('sp-date')?.value || s.planner?.date || '2027-01-05';
  const m = +$('sp-min').value;
  if (!dVal || isNaN(new Date(dVal + 'T00:00:00'))) { ptToast('Choose a valid exam date.', 'warn'); return; }
  if (!Number.isFinite(m) || m < 15 || m > 240) { ptToast('Enter 15–240 minutes.', 'warn'); return; }
  s.planner = { date: dVal, minutes: Math.round(m) };
  save();
  stats();
  $('sp-generate').disabled = true;
  $('sp-plan').innerHTML = '<div class="plan-loading" role="status"><span class="plan-spinner"></span><b>Generating your study plan…</b><p>Balancing subjects and scheduling morning revision.</p></div>';
  setTimeout(() => {
    if (current !== 'sp-planner' || !$('sp-plan')) return;
    refinePlan();
    if ($('sp-generate')) $('sp-generate').disabled = false;
    ptSound('flip');
    ptToast('Study plan updated!', 'win');
  }, ptReducedMotion() ? 50 : 650);
};

refinePlan = function(){
  const planHost = $('sp-plan');
  if (!planHost) return;
  const targetDate = s.planner?.date || '2027-01-05';
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const end = new Date(targetDate + 'T00:00:00');
  const days = Math.round((end - today) / 86400000);
  if (days <= 0) {
    planHost.innerHTML = '<p>This exam date has arrived or passed. Pick a new target date above to generate a fresh plan.</p>';
    return;
  }
  const order = spOrder(), hard = order.filter(i => i < 11), light = order.filter(i => i >= 11);
  let previous = [];
  s.spPlanDone = s.spPlanDone || {};
  const m = s.planner.minutes || 60;
  function task(date, i, n, type){
    const key = date.toDateString() + '::' + type + '::' + i;
    return '<label class="plan-task"><input type="checkbox" data-key="' + esc(key) + '" ' + (s.spPlanDone[key] ? 'checked' : '') + ' onchange="s.spPlanDone[this.dataset.key]=this.checked;save();if(this.checked){ptTouchStreak();ptSound(\'correct\')}"><span><b>' + n + ' min · ' + esc(type) + '</b><br>' + esc(subject(i) + ' / ' + lessons[i].title) + '</span><button type="button" class="soft" onclick="' + (type === 'Morning revision' ? 'spRevision' : 'chapter') + '(' + i + ')">Open</button></label>';
  }
  let html = '';
  for (let d = 0; d < Math.min(days, 60); d++) {
    const date = new Date(today); date.setDate(today.getDate() + d);
    const picks = [hard[d % hard.length], light[d % light.length]];
    const rev = d ? Math.min(20, Math.floor(m / 3)) : 0;
    const remaining = m - rev, first = Math.ceil(remaining * 0.6), second = remaining - first;
    html += '<div class="plan-day"><h3>' + date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' }) + '</h3>' +
      (d ? task(date, previous[0], Math.ceil(rev / 2), 'Morning revision') + task(date, previous[1], Math.floor(rev / 2), 'Morning revision') : '') +
      task(date, picks[0], first, 'Demanding subject') + task(date, picks[1], second, 'Lighter subject') + '</div>';
    previous = picks;
  }
  const prettyDate = end.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  planHost.innerHTML = '<h2>Your study plan</h2><p>' + esc(prettyDate) + ' · ' + m + ' min/day · ' + days + ' days remaining. Morning recall is built into your daily time.</p>' + html;
};
spPages['sp-planner'] = refinePlanner;

// --- 10. Clean Collapsible Text Backup Below Embedded PDFs ---
const resourceBeforeV8 = resource;
resource = function(i, t){
  resourceBeforeV8(i, t);
  if (examRun || current !== 'resource' || !['notes', 'revision'].includes(t)) return;
  const doc = $('content')?.querySelector('.printdoc');
  const frame = doc?.querySelector('iframe');
  if (!doc || !frame) return;

  const isRev = t === 'revision';
  const pdfHref = 'Study PDFs/' + i + '-' + t + '.pdf';
  const downloadName = lessons[i].title + (isRev ? ' - 1-Page Handwritten Revision.pdf' : ' - Detailed Notes.pdf');

  // Cache-bust iframe so freshly generated PDFs load immediately
  frame.src = pdfHref + '?v=8';
  frame.id = 'pt-pdf-frame';
  frame.classList.add('pt-pdf-frame');

  // Clean heading label
  const h2 = doc.querySelector('h2');
  if (h2) h2.textContent = isRev ? '1-Page Handwritten Revision Sheet' : 'Detailed Notes (NCERT Format)';

  // Upgrade the top toolbar into a clean, all-in-one PDF viewer bar
  const actions = doc.querySelector('.actions');
  if (actions) {
    actions.className = 'pt-pdf-bar noPrint';
    actions.innerHTML =
      '<div class="pt-pdf-left">' +
        '<button type="button" class="soft" onclick="chapter(' + i + ')">← Chapter</button>' +
        '<button type="button" class="purple" onclick="resource(' + i + ',\'' + (isRev ? 'notes' : 'revision') + '\')">' +
          (isRev ? '📘 Detailed Notes' : '⚡ 1-Page Revision') +
        '</button>' +
      '</div>' +
      '<div class="pt-pdf-right">' +
        '<button type="button" class="soft" id="pt-pdf-expand" onclick="ptTogglePdfExpand()">⛶ Expand</button>' +
        '<a class="btn blue" href="' + esc(pdfHref) + '?v=8" target="_blank" rel="noopener">↗ Open in New Tab</a>' +
        '<a class="btn green" href="' + esc(pdfHref) + '" download="' + esc(downloadName) + '">⬇ Download PDF</a>' +
      '</div>';
  }

  const extraNodes = [];
  let sib = frame.nextSibling;
  while (sib) {
    const next = sib.nextSibling;
    extraNodes.push(sib);
    sib = next;
  }
  if (extraNodes.length) {
    const details = document.createElement('details');
    details.className = 'pt-text-toggle';
    details.innerHTML = '<summary>📖 Show offline text notes &amp; practice Q&amp;A</summary><div class="pt-text-body"></div>';
    const body = details.querySelector('.pt-text-body');
    extraNodes.forEach(n => body.appendChild(n));
    frame.after(details);
  }
};

window.ptTogglePdfExpand = function(){
  const f = document.getElementById('pt-pdf-frame');
  const b = document.getElementById('pt-pdf-expand');
  if (!f || !b) return;
  const expanded = f.classList.toggle('expanded');
  b.textContent = expanded ? '↙ Collapse' : '⛶ Expand';
  ptSound('flip');
};

// --- 11. Interactive Mind Map (Click-to-Reveal Recall Mode) ---
spMind = function(i){
  guard(() => {
    current = 'resource';
    const l = lessons[i];
    let items = String(l.notes).split(/(?<=[.!?।])\s+/).filter(Boolean).slice(0, 8);
    if (items.length < 4) items.push(...spBank(i).slice(0, 5).map(x => x.q + ' → ' + x.a));
    render(
      '<section>' +
        '<div class="actions">' +
          '<button class="soft" onclick="chapter(' + i + ')">← Back to chapter</button>' +
          '<button type="button" class="purple" onclick="ptMindToggleAll(true)">🙈 Hide all (Quiz me)</button>' +
          '<button type="button" class="green" onclick="ptMindToggleAll(false)">👀 Reveal all</button>' +
        '</div>' +
        '<h1>Interactive Chapter Mind Map</h1>' +
        '<p class="muted">Click any concept branch to hide or reveal it while testing your memory.</p>' +
        '<div class="sp-map">' +
          '<div class="sp-hub">' + esc(l.title) + '</div>' +
          '<div class="sp-branches">' +
            items.map((x, k) =>
              '<div class="sp-node pt-mind-card" style="animation-delay:' + (k * 60) + 'ms" tabindex="0" role="button" onclick="this.classList.toggle(\'pt-masked\');ptSound(\'flip\')">' +
                '<b>Concept ' + (k + 1) + '</b>' +
                '<p>' + esc(x) + '</p>' +
                '<small class="pt-mask-hint">Tap to reveal</small>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  });
};

window.ptMindToggleAll = function(hide){
  document.querySelectorAll('.pt-mind-card').forEach(el => el.classList.toggle('pt-masked', !!hide));
  ptSound('flip');
};

// --- 12. Animated Circular SVG Focus Timer ---
let ptTimerTotal = 1500;
let ptTimerIsBreak = false;

window.ptSetTimer = function(mins, isBreak=false){
  clearInterval(timer);
  timer = null;
  ptTimerTotal = mins * 60;
  left = ptTimerTotal;
  ptTimerIsBreak = isBreak;
  ptUpdateTimerUI();
  ptSound('flip');
};

function ptUpdateTimerUI(){
  const clk = $('clock');
  if (clk) clk.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  const ring = document.getElementById('pt-ring-fg');
  if (ring) {
    const circ = 2 * Math.PI * 96;
    const ratio = Math.max(0, Math.min(1, left / Math.max(1, ptTimerTotal)));
    ring.style.strokeDasharray = String(circ);
    ring.style.strokeDashoffset = String(circ * (1 - ratio));
  }
  const wrap = document.getElementById('pt-ring-wrap');
  if (wrap) wrap.classList.toggle('running', !!timer);
  const lbl = document.getElementById('pt-timer-mode');
  if (lbl) lbl.textContent = ptTimerIsBreak ? 'Break time · Relax & stretch' : (timer ? 'Deep focus active…' : 'Ready to focus');
}
tick = ptUpdateTimerUI;

runTimer = function(){
  if (timer) return;
  if (left <= 0) left = ptTimerTotal;
  ptSound('flip');
  timer = setInterval(() => {
    left = Math.max(0, left - 1);
    ptUpdateTimerUI();
    if (!left) {
      clearInterval(timer);
      timer = null;
      ptUpdateTimerUI();
      ptSound('timer');
      if (!ptTimerIsBreak) {
        s.focusDone = (s.focusDone || 0) + 1;
        s.bonusXp = (s.bonusXp || 0) + 25;
        ptTouchStreak();
        save();
        stats();
        ptCheckBadges();
        ptConfetti(70);
        ptToast('Focus session complete! +25 XP — take a 5-min break!', 'win');
      } else {
        ptToast('Break finished! Ready for the next sprint?');
      }
    }
  }, 1000);
  ptUpdateTimerUI();
};

function ptRenderTimer(){
  render(
    spHead('Focus Timer', 'Pick a study sprint, stay off distractions, and earn +25 Focus XP per completed session.') +
    '<section class="pt-timer-card">' +
      '<div class="actions" style="justify-content:center">' +
        '<button type="button" class="soft" onclick="ptSetTimer(15,false)">15m Sprint</button>' +
        '<button type="button" class="soft" onclick="ptSetTimer(25,false)">25m Pomodoro</button>' +
        '<button type="button" class="soft" onclick="ptSetTimer(45,false)">45m Deep Study</button>' +
        '<button type="button" class="green" onclick="ptSetTimer(5,true)">5m Break</button>' +
      '</div>' +
      '<div id="pt-ring-wrap" class="pt-ring-wrap">' +
        '<svg viewBox="0 0 220 220" width="220" height="220">' +
          '<circle class="pt-ring-bg" cx="110" cy="110" r="96"></circle>' +
          '<circle id="pt-ring-fg" class="pt-ring-fg" cx="110" cy="110" r="96"></circle>' +
        '</svg>' +
        '<div class="pt-ring-center">' +
          '<div class="big" id="clock">25:00</div>' +
          '<small id="pt-timer-mode" class="muted">Ready to focus</small>' +
        '</div>' +
      '</div>' +
      '<div class="actions" style="justify-content:center">' +
        '<button type="button" onclick="runTimer()">▶ Start</button>' +
        '<button type="button" class="soft" onclick="clearInterval(timer);timer=null;ptUpdateTimerUI()">⏸ Pause</button>' +
        '<button type="button" class="soft" onclick="clearInterval(timer);timer=null;left=ptTimerTotal;ptUpdateTimerUI()">↺ Reset</button>' +
      '</div>' +
      '<p class="muted" style="text-align:center">Sessions completed: <b>' + (s.focusDone || 0) + '</b></p>' +
    '</section>'
  );
  ptUpdateTimerUI();
}
spPages['timer'] = ptRenderTimer;

// --- 13. Badges & Rank Showcase in Performance Analysis ---
const analysisBeforeV8 = spPages['sp-analysis'];
spPages['sp-analysis'] = function(){
  analysisBeforeV8();
  const n = Object.values(s.done || {}).filter(Boolean).length;
  const xp = n * 100 + (s.scores || []).length * 50 + (s.bonusXp || 0);
  const rank = ptRankInfo(xp);
  const unlockedCount = ptBadgeDefs.filter(b => s.badges && s.badges[b.id]).length;
  const html =
    '<section>' +
      '<h2>Rank &amp; Achievements (' + unlockedCount + ' / ' + ptBadgeDefs.length + ')</h2>' +
      '<p><b>' + rank.icon + ' ' + rank.name + '</b> · ' + xp + ' XP · Current streak: <b>' + (s.streak?.count || 0) + 'd</b> (Best: ' + (s.streak?.best || 0) + 'd)</p>' +
      '<div class="bar" style="margin-bottom:16px"><div class="fill" style="width:' + rank.pct + '%;background:linear-gradient(90deg,#9978ed,#ffca18)"></div></div>' +
      '<div class="pt-badges">' +
        ptBadgeDefs.map(b => {
          const unlocked = !!(s.badges && s.badges[b.id]);
          return '<div class="pt-badge' + (unlocked ? '' : ' locked') + '"><span class="pt-b-ico">' + b.icon + '</span><div><b>' + esc(b.title) + '</b><br><small>' + esc(b.desc) + '</small></div></div>';
        }).join('') +
      '</div>' +
    '</section>';
  $('content')?.insertAdjacentHTML('beforeend', html);
};

// --- 14. Settings v8.0 (Sound Effects Toggle + Restore Fix) & Drawer Shortcut ---
const settingsBeforeV8 = spPages.settings;
settingsPage = function(){
  settingsBeforeV8();
  const root = $('content');
  if (!root) return;
  const appearance = root.querySelector('section');
  if (appearance && !document.getElementById('pt-sound-setting')) {
    appearance.insertAdjacentHTML('beforeend',
      '<div class="settings-row" id="pt-sound-setting">' +
        '<div><b>Sound effects</b><p class="muted">Play subtle chimes for flips, correct answers, badges and focus timer.</p></div>' +
        '<label><input type="checkbox" ' + (s.preferences.sound ? 'checked' : '') + ' onchange="setStudyPreference(\'sound\',this.checked);ptSyncSoundBtn();if(this.checked)ptSound(\'correct\')"> Enabled</label>' +
      '</div>'
    );
  }
  root.querySelectorAll('p').forEach(p => {
    if (p.textContent.trim() === 'App Version - 7.0') p.textContent = 'App Version - 9.0';
  });
};
spPages.settings = settingsPage;

restoreProgress = async function(){
  const f = $('restore-progress')?.files[0];
  if (!f) return releaseError('Select a Project Topper JSON backup.');
  try {
    const x = JSON.parse(await f.text());
    if (!x || typeof x !== 'object' || !Array.isArray(x.scores) || !x.done || typeof x.done !== 'object') throw Error('Invalid Project Topper backup.');
    if (!confirm('Replace current local progress with this backup?')) return;
    const clean = { ...s };
    for (const k of ['name','done','scores','attempts','mistakes','bookmarks','reviews','planner','theme','preferences','spPlanDone','streak','badges','bonusXp','focusDone','cardsMastered','wholeChapter']) {
      if (Object.prototype.hasOwnProperty.call(x, k)) clean[k] = x[k];
    }
    if (!clean.planner || !clean.planner.date) clean.planner = { date: '2027-01-05', minutes: 60 };
    localStorage.setItem('projectTopperV1', JSON.stringify(clean));
    for (let i = 0; i < 21; i++) {
      if (Array.isArray(x.chapterChecklists?.[i])) {
        localStorage.setItem('projectTopperChecklist-' + i, JSON.stringify(x.chapterChecklists[i].slice(0, 4).map(Boolean)));
      }
    }
    location.reload();
  } catch (e) {
    releaseError('Backup could not be restored: ' + e.message);
  }
};

// Add Flashcard Studio button to drawer menu if not present
(function addFlashDrawerBtn(){
  const drawer = $('drawer');
  if (!drawer || drawer.querySelector('[data-pt-flash-btn]')) return;
  const b = document.createElement('button');
  b.className = 'soft';
  b.dataset.ptFlashBtn = '1';
  b.textContent = '🃏 Flashcard Studio';
  b.onclick = () => { menu(false); show('flash'); };
  const ref = [...drawer.querySelectorAll('button')].find(x => /Exam studio/i.test(x.textContent));
  if (ref) ref.after(b);
  else drawer.appendChild(b);
})();

// --- 15. V8 Styles (3D Flip, Practice Feedback, SVG Timer, Badges, Toast, Dark Mode) ---
const v8Style = document.createElement('style');
v8Style.textContent = `
button:active,.btn:active{transform:scale(.97)!important}
.fc-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.fc-stage{perspective:1100px;cursor:pointer;margin:6px 0 14px;user-select:none}
.fc-card{position:relative;min-height:220px;transform-style:preserve-3d;transition:transform .52s cubic-bezier(.22,1,.36,1)}
.fc-card.flipped{transform:rotateY(180deg)}
.fc-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:20px;padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;border:2px solid #dfd4ff;box-shadow:0 10px 28px #2b214712}
.fc-front{background:linear-gradient(145deg,#f5f0ff,#ffffff)}
.fc-back{background:linear-gradient(145deg,#dcfaec,#ffffff);border-color:#9fe0c4;transform:rotateY(180deg)}
.fc-label{font-size:11px;font-weight:850;letter-spacing:1.4px;opacity:.65}
.fc-text{font-size:21px;font-weight:700;line-height:1.45;margin:12px 0;max-width:680px}
.fc-controls{justify-content:center}
.pt-prog{height:8px;background:#00000014;border-radius:99px;overflow:hidden;margin-top:6px}
.pt-prog-fill{height:100%;width:0;background:linear-gradient(90deg,#64c8a0,#5d50d6);transition:width .3s ease}
.pt-combo{background:#ffdf35;color:#292334;animation:ptPop .3s ease}
.option.pt-opt-correct{background:#d4f7e4!important;border-color:#2ea36b!important;color:#123d28!important;animation:ptPulse .4s ease}
.option.pt-opt-wrong{background:#ffe0e5!important;border-color:#d94b5b!important;color:#5c1620!important;animation:ptShake .36s ease}
.pt-fb{margin-top:8px;padding:10px 14px;border-radius:11px;font-weight:650;font-size:14px}
.pt-fb.ok{background:#e2f9ee;color:#18593a}
.pt-fb.bad{background:#ffeaee;color:#781b29}
.pt-text-toggle{margin-top:16px;background:#f8f6ff;border:1px solid #e4dff2}
.pt-text-body{margin-top:12px}
.pt-pdf-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;background:#fff8d6;border:1px solid #ecd98a;border-radius:16px;margin-bottom:14px}
.pt-pdf-left,.pt-pdf-right{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.pt-pdf-bar button,.pt-pdf-bar .btn{font-size:13.5px;padding:9px 13px}
.pt-pdf-frame{transition:height .25s ease}
.pt-pdf-frame.expanded{height:94vh!important}
html[data-study-theme=dark] .pt-pdf-bar{background:#303242;border-color:#515368}
.pt-mind-card{cursor:pointer;transition:transform .2s,box-shadow .2s,filter .2s;animation:ptPop .38s both}
.pt-mind-card:hover{transform:translateY(-3px);box-shadow:0 8px 20px #27203b14}
.pt-mind-card .pt-mask-hint{display:none;color:#6c5ce7;font-weight:700;margin-top:6px}
.pt-mind-card.pt-masked p{filter:blur(7px);opacity:.35;user-select:none}
.pt-mind-card.pt-masked .pt-mask-hint{display:block}
.pt-timer-card{text-align:center}
.pt-ring-wrap{position:relative;width:220px;height:220px;margin:22px auto;display:grid;place-items:center}
.pt-ring-wrap svg{transform:rotate(-90deg)}
.pt-ring-bg{fill:none;stroke:#ece8f5;stroke-width:12}
.pt-ring-fg{fill:none;stroke:#6c5ce7;stroke-width:12;stroke-linecap:round;transition:stroke-dashoffset .45s linear,stroke .3s}
.pt-ring-wrap.running .pt-ring-fg{stroke:#32a67d}
.pt-ring-center{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:16px}
.pt-badges{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.pt-badge{display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:#fff8d6;border:1px solid #f0dc82;transition:transform .2s}
.pt-badge:hover{transform:translateY(-2px)}
.pt-badge.locked{opacity:.45;filter:grayscale(.9);background:#f3f2f7;border-color:#e2e0eb}
.pt-b-ico{font-size:28px;line-height:1}
#pt-toast-host{position:fixed;bottom:20px;right:20px;z-index:200;display:flex;flex-direction:column;gap:8px;max-width:min(90vw,340px);pointer-events:none}
.pt-toast{background:#242139;color:#fff;padding:12px 16px;border-radius:14px;font-weight:650;font-size:14px;box-shadow:0 10px 30px #00000033;animation:ptToastIn .28s ease}
.pt-toast.win{background:#1c7c54}
.pt-toast.warn{background:#a62d39}
.pt-toast.out{opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s}
.pt-confetti{position:fixed;inset:0;z-index:250;pointer-events:none}
@keyframes ptPop{from{opacity:0;transform:scale(.93) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
@keyframes ptPulse{0%{transform:scale(1)}45%{transform:scale(1.018)}100%{transform:scale(1)}}
@keyframes ptShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}60%{transform:translateX(6px)}}
@keyframes ptToastIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
html[data-study-theme=dark] .fc-front{background:linear-gradient(145deg,#33344a,#262838);border-color:#545674;color:#f2f2fa}
html[data-study-theme=dark] .fc-back{background:linear-gradient(145deg,#21443a,#262838);border-color:#3a7c66;color:#f2f2fa}
html[data-study-theme=dark] .pt-ring-bg{stroke:#3c3e52}
html[data-study-theme=dark] .pt-badge{background:#383649;border-color:#685f8c}
html[data-study-theme=dark] .pt-badge.locked{background:#2a2c38;border-color:#3f4152}
html[data-study-theme=dark] .pt-text-toggle{background:#2d2f3f;border-color:#4b4d63}
html[data-study-theme=dark] .pt-fb.ok{background:#1b3f30;color:#aef0cf}
html[data-study-theme=dark] .pt-fb.bad{background:#4a2029;color:#ffc4ce}
html[data-study-motion=reduced] .fc-card,html[data-study-motion=reduced] .pt-ring-fg,html[data-study-motion=reduced] .pt-prog-fill{transition:none!important}
@media(prefers-reduced-motion:reduce){.fc-card,.pt-ring-fg,.pt-prog-fill{transition:none!important}}
`;
document.head.appendChild(v8Style);

// Sync stats & badges immediately on load
stats();
ptCheckBadges();
})();

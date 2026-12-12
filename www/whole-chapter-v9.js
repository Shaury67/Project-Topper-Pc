// Project Topper v9.0 — Guided "Study Whole Chapter" Mastery Flow (All 21 Chapters)
(function(){
'use strict';

// --- 1. Persistent State ---
s.wholeChapter = s.wholeChapter || {};

function wcState(i){
  if (!s.wholeChapter[i]) {
    s.wholeChapter[i] = {
      step: 1,            // 1: One-Shot, 2: Imp NCERT Qs, 3: Test, 4: Fail-Revision Loop, 5: Mastered
      oneShotDone: false,
      learned: {},        // { idx: true }
      revSlidesDone: false,
      revSheetDone: false,
      relearned: {},      // { idx: true }
      attempts: 0,
      lastScore: null,
      lastMax: null,
      lastPct: null,
      missedQs: [],       // [{ q, a, chosen }]
      passed: false,
      xpAwarded: false
    };
  }
  return s.wholeChapter[i];
}

// --- 2. Ensure ALL 21 Chapters Have Rich Important NCERT Questions ---
const wcExtraNcert = {
  15: [
    ['पाठ्यपुस्तक प्रश्न · मुख्य भाव', 'कविता "मत बाँधो" का केंद्रीय संदेश अपने शब्दों में स्पष्ट कीजिए।', 'कविता संदेश देती है कि मनुष्य के सपनों, विचारों और कल्पना को संकीर्ण बंधनों में नहीं बाँधना चाहिए, क्योंकि स्वतंत्र कल्पना ही नए निर्माण और प्रगति को जन्म देती है।'],
    ['पाठ्यपुस्तक प्रश्न · शीर्षक', 'कविता का शीर्षक "मत बाँधो" कितना सार्थक है? तर्क सहित बताइए।', '"मत बाँधो" सीधा और प्रभावशाली आग्रह है जो कविता के मूल भाव—सपनों और विचारों की मुक्त उड़ान—को पूरी तरह व्यक्त करता है।'],
    ['भाषा की बात · काव्य सौंदर्य', 'कविता में प्रयुक्त प्रतीकों (सुगंध, बीज, सपने) का अर्थ और महत्व लिखिए।', 'सुगंध विचारों के सहज विस्तार, बीज नव-निर्माण की संभावना और सपने उज्ज्वल भविष्य की आकांक्षा के प्रतीक हैं।']
  ],
  16: [
    ['पाठ्यपुस्तक प्रश्न · पात्र-चित्रण', 'एकांकी "नए मेहमान" में विश्वनाथ और रेवती के स्वभाव की तुलना कीजिए।', 'रेवती व्यावहारिक है और सीमित घर, गर्मी व स्वास्थ्य की चिंता करती है; विश्वनाथ सामाजिक मर्यादा व आतिथ्य-भाव निभाने का प्रयास करते हैं।'],
    ['पाठ्यपुस्तक प्रश्न · हास्य व व्यंग्य', 'नाटक में संवाद किस प्रकार हास्य और सामाजिक व्यंग्य दोनों उत्पन्न करते हैं?', 'भीषण गर्मी व छोटे घर में अचानक आए मेहमानों पर पात्रों की सहज बातचीत रोज़मर्रा के तनाव को हल्के-फुल्के हास्य और शहरी जीवन की विवशता के रूप में प्रस्तुत करती है।'],
    ['पाठ्यपुस्तक प्रश्न · शीर्षक', 'एकांकी का शीर्षक "नए मेहमान" क्यों उपयुक्त है?', 'पूरी कथा और उसकी सभी हास्यपूर्ण उलझनें बिन बुलाए नए मेहमानों के अचानक आगमन के इर्द-गिर्द घूमती हैं।']
  ],
  17: [
    ['अभ्यास · एकपदेन / पूर्णवाक्येन', 'संस्कृतभाषा की क्या विशेषताएँ पाठ "मञ्जुलमञ्जूषा सुन्दरसुरभाषा" में बताई गई हैं?', 'संस्कृत अत्यंत मधुर, वैज्ञानिक व्याकरण से युक्त, नवरस-समृद्ध साहित्य वाली और अनेक भारतीय भाषाओं की पोषिका देववाणी है।'],
    ['अभ्यास · व्याकरण', 'श्लोक का अर्थ समझने में पदच्छेद, अन्वय और विभक्ति किस प्रकार सहायता करते हैं?', 'पदच्छेद संधियुक्त शब्दों को अलग करता है, अन्वय उन्हें अर्थपूर्ण क्रम में रखता है और विभक्ति शब्दों का कारक-सम्बन्ध स्पष्ट करती है।'],
    ['अभ्यास · शब्दार्थ', '"मञ्जुलमञ्जूषा" तथा "सुरभाषा" पदों का अर्थ स्पष्ट कीजिए।', 'मञ्जुलमञ्जूषा = सुंदर पिटारा/संदूक; सुरभाषा = देवभाषा अर्थात् संस्कृत।']
  ],
  18: [
    ['अभ्यास · संधि-विच्छेद', '"कोणमैशान्यम्" का संधि-विच्छेद कीजिए तथा "ईशान्यम्" का अर्थ लिखिए।', 'कोणम् + ऐशान्यम् = कोणमैशान्यम्। ईशान्यम् का अर्थ है उत्तर-पूर्व दिशा (North-East)।'],
    ['अभ्यास · पाठ बोध', 'पाठ "पश्यत कोणमैशान्यं भारतस्य मनोहरम्" में उत्तर-पूर्व भारत का क्या महत्व बताया गया है?', 'यह क्षेत्र पर्वतों, नदियों, घने वनों तथा विविध जनजातीय संस्कृतियों के माध्यम से भारत की प्राकृतिक शोभा और एकता को समृद्ध करता है।']
  ],
  19: [
    ['अभ्यास · पाठ संदेश', 'अच्छे स्वास्थ्य (आरोग्य) के लिए पाठ में आहार के अतिरिक्त किन बातों पर बल दिया गया है?', 'संतुलित आहार के साथ-साथ स्वच्छता, पर्याप्त निद्रा और नियमित संयमित दिनचर्या पर बल दिया गया है।'],
    ['अभ्यास · शब्द-अंतर', 'भोजन के सन्दर्भ में "हित" और "मित" के बीच क्या अंतर है?', '"हित" भोजन की गुणवत्ता (स्वास्थ्यकर होना) और "मित" भोजन की मात्रा (उचित व सीमित होना) को दर्शाता है।']
  ],
  20: [
    ['अभ्यास · संधि-विच्छेद', '"सन्निमित्ते" का संधि-विच्छेद और विभक्ति बताइए।', 'सत् + निमित्ते = सन्निमित्ते (व्यञ्जन संधि)। इसमें सप्तमी विभक्ति एकवचन है।'],
    ['अभ्यास · नैतिक शिक्षा', 'पाठ "सन्निमित्ते वरं त्यागः" विद्यार्थियों को क्या प्रेरणा देता है?', 'यह पाठ सिखाता है कि सत्य, कर्तव्य, करुणा और परहित के लिए व्यक्तिगत स्वार्थ का त्याग करना ही सच्चा धर्म है।']
  ]
};

function wcImportantQuestions(i){
  const list = [];
  const seen = new Set();
  const add = (ref, q, a) => {
    if (!q || !a || seen.has(q)) return;
    seen.add(q);
    list.push({ ref: ref || 'Important NCERT', q, a });
  };
  if (typeof challengeItems === 'function') {
    challengeItems(i).forEach(x => add('NCERT · ' + x.ref, x.q, x.a));
  }
  if (wcExtraNcert[i]) {
    wcExtraNcert[i].forEach(([ref, q, a]) => add(ref, q, a));
  }
  if (typeof studyPacks !== 'undefined' && studyPacks[i]?.examples) {
    studyPacks[i].examples.forEach((ex, idx) => add('Worked NCERT Example ' + (idx + 1), ex.q, ex.a));
  }
  // Guarantee at least 5 important questions per chapter using chapter QA bank
  if (list.length < 5 && typeof spBank === 'function') {
    spBank(i).forEach(x => {
      if (list.length < 5) add('Core NCERT Question', x.q, x.a);
    });
  }
  return list.slice(0, 7);
}
window.wcImportantQuestions = wcImportantQuestions;

// --- 3. One-Shot Video Link / Embed Helper (All 21 Chapters) ---
function wcVideoInfo(i){
  const ytId = (typeof confirmedClassLectures !== 'undefined' && confirmedClassLectures[i]) ? confirmedClassLectures[i] : null;
  if (ytId) {
    return {
      hasEmbed: true,
      ytId,
      watchUrl: 'https://www.youtube.com/watch?v=' + ytId,
      embedUrl: 'https://www.youtube-nocookie.com/embed/' + ytId
    };
  }
  const query = encodeURIComponent('NCERT Class 8 ' + subject(i) + ' ' + lessons[i].title + ' one shot full chapter');
  return {
    hasEmbed: false,
    ytId: null,
    watchUrl: 'https://www.youtube.com/results?search_query=' + query,
    embedUrl: null
  };
}

// --- 4. Animated Concept Slides Builder (for Step 4 Revision Loop) ---
function wcRevisionSlides(i){
  const l = lessons[i];
  const pk = (typeof studyPacks !== 'undefined' && studyPacks[i]) ? studyPacks[i] : null;
  const slides = [];
  if (pk && pk.rev) {
    slides.push({
      badge: 'SLIDE 1 · BIG IDEA',
      icon: '💡',
      title: l.title,
      accent: '#7c3aed',
      tagline: pk.rev.tagline,
      points: pk.rev.core.slice(0, 3)
    });
    if (pk.rev.core.length > 3) {
      slides.push({
        badge: 'SLIDE 2 · CORE CONCEPTS',
        icon: '🧩',
        title: 'Key Mechanisms & Ideas',
        accent: '#0d9488',
        tagline: 'Lock these points into memory before the retest',
        points: pk.rev.core.slice(3)
      });
    }
    slides.push({
      badge: 'SLIDE 3 · FORMULAS & RULES',
      icon: '⚡',
      title: 'Must-Remember Formulas / Word Bank',
      accent: '#d97706',
      tagline: 'Read aloud once to boost active recall',
      points: pk.rev.formulas
    });
    slides.push({
      badge: 'SLIDE 4 · EXAM TRAPS & TRICK',
      icon: '🚨',
      title: 'Avoid These Common Mistakes',
      accent: '#e11d48',
      tagline: pk.rev.miniExample,
      points: pk.rev.traps
    });
  } else {
    slides.push({
      badge: 'SLIDE 1 · NOTES',
      icon: '📘',
      title: l.title,
      accent: '#7c3aed',
      tagline: l.revision,
      points: [l.notes]
    });
  }
  return slides;
}

// --- 5. Active Guided Journey Runtime ---
let wcActiveIdx = 0;
let wcSlidePos = 0;
let wcTestRun = null;
const WC_PASS_PCT = 70;
const WC_XP_REWARD = 150;

function wcHeaderBar(i, st){
  const l = lessons[i];
  const steps = [
    { n: 1, label: '1. One-Shot', done: st.oneShotDone },
    { n: 2, label: '2. Imp NCERT Qs', done: wcImportantQuestions(i).every((_, idx) => st.learned[idx]) },
    { n: 3, label: '3. Chapter Test', done: st.passed },
    { n: 4, label: '4. Revise (If Fail)', done: st.passed || (st.revSlidesDone && st.revSheetDone && wcImportantQuestions(i).every((_, idx) => st.relearned[idx])) },
    { n: 5, label: '5. Pass + XP', done: st.passed }
  ];
  return (
    '<section class="wc-hero">' +
      '<div class="wc-top-row">' +
        '<button type="button" class="soft" onclick="chapter(' + i + ')">← Back to Chapter</button>' +
        '<span class="pill">🏆 Reward: +' + WC_XP_REWARD + ' Mastery XP</span>' +
      '</div>' +
      '<p class="tag" style="margin-top:10px">' + esc(subject(i)) + ' · Complete Chapter Journey</p>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="wc-stepper">' +
        steps.map(sp => {
          const isCur = st.step === sp.n;
          const cls = sp.done ? 'done' : (isCur ? 'active' : 'locked');
          const clickable = sp.done || isCur || (sp.n === 1) || (sp.n === 2 && st.oneShotDone);
          return '<button type="button" class="wc-step-pill ' + cls + '" ' +
            (clickable ? 'onclick="wcGoStep(' + i + ',' + sp.n + ')"' : 'disabled') + '>' +
            '<span class="wc-dot">' + (sp.done ? '✓' : sp.n) + '</span> ' + esc(sp.label) +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>'
  );
}

window.wcGoStep = function(i, stepNum){
  const st = wcState(i);
  if (stepNum === 3) { wcStartMasteryTest(i); return; }
  st.step = stepNum;
  save();
  openWholeChapter(i);
};

// --- Step 1: Complete One-Shot ---
function wcRenderStep1(i, st){
  const vid = wcVideoInfo(i);
  const pk = (typeof studyPacks !== 'undefined' && studyPacks[i]) ? studyPacks[i] : null;
  return (
    '<section class="wc-card wc-anim-in">' +
      '<span class="tag">Step 1 of 5 · Watch &amp; Understand</span>' +
      '<h2>🎬 Complete the Chapter One-Shot</h2>' +
      '<p class="muted">Finish the full chapter One-Shot lecture first so every concept is crystal clear before practising Important NCERT Questions.</p>' +
      (vid.hasEmbed
        ? '<div class="wc-video-box">' +
            '<iframe src="' + esc(vid.embedUrl) + '" title="Chapter One-Shot Video" allowfullscreen loading="lazy"></iframe>' +
          '</div>' +
          '<div class="actions">' +
            '<a class="btn purple" href="' + esc(vid.watchUrl) + '" target="_blank" rel="noopener">▶ Watch One-Shot on YouTube ↗</a>' +
            '<button type="button" class="soft" onclick="resource(' + i + ',\'notes\')">📘 Peek Detailed Notes</button>' +
          '</div>'
        : '<div class="wc-brief-box">' +
            '<h3>📺 Chapter One-Shot Video + Quick Briefing</h3>' +
            '<p>' + esc(pk ? pk.overview : lessons[i].notes) + '</p>' +
            (pk?.rev?.core ? '<ul>' + pk.rev.core.slice(0, 4).map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' : '') +
            '<div class="actions">' +
              '<a class="btn purple" href="' + esc(vid.watchUrl) + '" target="_blank" rel="noopener">▶ Open One-Shot Search on YouTube ↗</a>' +
              '<button type="button" class="soft" onclick="resource(' + i + ',\'notes\')">📘 Open Detailed Notes PDF</button>' +
            '</div>' +
          '</div>'
      ) +
      '<div class="wc-check-confirm">' +
        '<label><input type="checkbox" id="wc-os-chk" ' + (st.oneShotDone ? 'checked' : '') + ' onchange="wcToggleOneShot(' + i + ',this.checked)"> I have watched / completed the One-Shot explanation for this chapter.</label>' +
      '</div>' +
      '<div class="actions" style="margin-top:14px">' +
        '<button type="button" id="wc-s1-next" class="wc-primary-btn" onclick="wcFinishStep1(' + i + ')">' +
          '✓ One-Shot Done — Learn Important NCERT Questions →' +
        '</button>' +
      '</div>' +
    '</section>'
  );
}

window.wcToggleOneShot = function(i, val){
  const st = wcState(i);
  st.oneShotDone = !!val;
  save();
  if (val && typeof ptSound === 'function') ptSound('correct');
};

window.wcFinishStep1 = function(i){
  const st = wcState(i);
  st.oneShotDone = true;
  st.step = 2;
  if (typeof ptTouchStreak === 'function') ptTouchStreak();
  save();
  if (typeof ptSound === 'function') ptSound('correct');
  if (typeof ptToast === 'function') ptToast('Step 1 complete! Now master the Important NCERT Questions.', 'win');
  openWholeChapter(i);
};

// --- Step 2: Learn Important NCERT Questions ---
function wcRenderStep2(i, st){
  const qs = wcImportantQuestions(i);
  const learnedCount = qs.filter((_, idx) => st.learned[idx]).length;
  const allLearned = learnedCount === qs.length;
  const pct = Math.round(learnedCount / Math.max(1, qs.length) * 100);

  return (
    '<section class="wc-card wc-anim-in">' +
      '<span class="tag">Step 2 of 5 · Active Learning</span>' +
      '<h2>📚 Learn Important NCERT Questions</h2>' +
      '<p class="muted">Read each Important NCERT Question, check the model answer, and click <b>Mark Learned</b> on every card to unlock your Chapter Mastery Test.</p>' +
      '<div class="wc-mini-prog">' +
        '<div><b>Progress:</b> ' + learnedCount + ' / ' + qs.length + ' NCERT Questions Learned (' + pct + '%)</div>' +
        '<div class="bar" style="margin-top:6px"><div class="fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<div class="wc-q-stack">' +
        qs.map((item, idx) => {
          const isDone = !!st.learned[idx];
          return (
            '<div class="wc-q-card' + (isDone ? ' learned' : '') + '" style="animation-delay:' + (idx * 55) + 'ms">' +
              '<div class="wc-q-head">' +
                '<span class="pill">' + esc(item.ref) + '</span>' +
                '<button type="button" class="' + (isDone ? 'green' : 'soft') + '" onclick="wcMarkLearned(' + i + ',' + idx + ')">' +
                  (isDone ? '✓ Learned' : 'Mark Learned') +
                '</button>' +
              '</div>' +
              '<h3>Q' + (idx + 1) + '. ' + esc(item.q) + '</h3>' +
              '<details ' + (isDone ? '' : 'open') + '>' +
                '<summary>View NCERT Model Answer</summary>' +
                '<p>' + esc(item.a) + '</p>' +
              '</details>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<div class="actions" style="margin-top:16px">' +
        (!allLearned ? '<button type="button" class="soft" onclick="wcMarkAllLearned(' + i + ')">✓ Mark All Learned</button>' : '') +
        '<button type="button" class="wc-primary-btn' + (allLearned ? ' pulse' : '') + '" ' +
          (allLearned ? '' : 'disabled ') +
          'onclick="wcStartMasteryTest(' + i + ')">' +
          (allLearned ? '📝 Take Chapter Mastery Test →' : '🔒 Learn all ' + qs.length + ' questions to unlock Test') +
        '</button>' +
      '</div>' +
    '</section>'
  );
}

window.wcMarkLearned = function(i, idx){
  const st = wcState(i);
  st.learned[idx] = !st.learned[idx];
  save();
  if (st.learned[idx] && typeof ptSound === 'function') ptSound('correct');
  openWholeChapter(i);
};

window.wcMarkAllLearned = function(i){
  const st = wcState(i);
  wcImportantQuestions(i).forEach((_, idx) => { st.learned[idx] = true; });
  save();
  if (typeof ptSound === 'function') ptSound('correct');
  openWholeChapter(i);
};

// --- Step 3: Chapter Mastery Test ---
window.wcStartMasteryTest = function(i){
  const st = wcState(i);
  st.step = 3;
  save();

  // Build 10 distinct MCQs using v8's upgraded bank
  let pool = (typeof window.ptBuildBank === 'function') ? window.ptBuildBank(i, st.attempts > 0 ? 2 : 1) : [];
  if (!pool.length && typeof spBank === 'function') {
    const raw = spBank(i);
    const ans = [...new Set(raw.map(x => x.a))];
    pool = raw.map(x => {
      const alts = shuffle(ans.filter(a => a !== x.a)).slice(0, 3);
      return alts.length >= 1 ? { ...x, opts: shuffle([x.a, ...alts]), mc: true } : null;
    }).filter(Boolean);
  }
  const chosen = shuffle(pool).slice(0, Math.min(10, pool.length)).map(x => ({
    ...x,
    opts: shuffle(x.opts)
  }));

  wcTestRun = { i, q: chosen, startedAt: Date.now() };
  wcActiveIdx = i;
  current = 'whole-chapter';

  render(
    wcHeaderBar(i, st) +
    '<section class="wc-card wc-anim-in">' +
      '<div class="testbar">' +
        '<div style="flex:1;min-width:200px">' +
          '<strong>📝 Chapter Mastery Test · Attempt #' + (st.attempts + 1) + '</strong>' +
          '<div class="pt-prog"><div id="wc-test-prog" class="pt-prog-fill"></div></div>' +
        '</div>' +
        '<span class="pill">Pass Mark: ' + WC_PASS_PCT + '% (' + Math.ceil(chosen.length * WC_PASS_PCT / 100) + '/' + chosen.length + ')</span>' +
      '</div>' +
      '<p class="muted" id="wc-ans-count">0 / ' + chosen.length + ' answered · Score at least ' + WC_PASS_PCT + '% to earn +' + WC_XP_REWARD + ' Chapter Mastery XP!</p>' +
      chosen.map((x, j) =>
        '<div class="question">' +
          '<h3>' + (j + 1) + '. ' + esc(x.q) + '</h3>' +
          x.opts.map((a, k) =>
            '<label class="option"><input type="radio" name="wcq' + j + '" value="' + k + '" onchange="wcUpdateTestProg()"> ' + esc(a) + '</label>'
          ).join('') +
        '</div>'
      ).join('') +
      '<div class="actions">' +
        '<button type="button" class="wc-primary-btn" onclick="wcSubmitMasteryTest()">Submit Mastery Test →</button>' +
      '</div>' +
    '</section>'
  );
  window.scrollTo(0, 0);
};

window.wcUpdateTestProg = function(){
  if (!wcTestRun) return;
  const total = wcTestRun.q.length;
  let answered = 0;
  for (let j = 0; j < total; j++) {
    if (document.querySelector('input[name=wcq' + j + ']:checked')) answered++;
  }
  const fill = document.getElementById('wc-test-prog');
  if (fill) fill.style.width = Math.round(answered / Math.max(1, total) * 100) + '%';
  const cnt = document.getElementById('wc-ans-count');
  if (cnt) cnt.textContent = answered + ' / ' + total + ' answered · Pass Mark: ' + WC_PASS_PCT + '%';
};

window.wcSubmitMasteryTest = function(){
  if (!wcTestRun) return;
  const { i, q } = wcTestRun;
  const st = wcState(i);
  let correct = 0;
  const missed = [];
  const recordedQuestions = [];

  q.forEach((x, j) => {
    const el = document.querySelector('input[name=wcq' + j + ']:checked');
    const chosen = el ? x.opts[+el.value] : '';
    const isOk = chosen === x.a;
    const k = spKey(i, x.q);
    if (isOk) {
      correct++;
      if (s.mistakes[k]) s.mistakes[k].resolved = true;
    } else {
      missed.push({ q: x.q, a: x.a, chosen: chosen || 'Skipped' });
      if (chosen) {
        const m = s.mistakes[k] || { i, q: x.q, a: x.a, count: 0 };
        m.count++;
        m.last = chosen;
        m.resolved = false;
        s.mistakes[k] = m;
      }
    }
    recordedQuestions.push({ i, q: x.q, a: x.a, chosen, correct: isOk, marks: 1 });
  });

  const max = q.length;
  const pct = Math.round((correct / Math.max(1, max)) * 100);
  st.attempts++;
  st.lastScore = correct;
  st.lastMax = max;
  st.lastPct = pct;
  st.missedQs = missed;

  // Log into global performance tracker too
  s.attempts.push({ date: Date.now(), name: lessons[i].title + ' · Mastery', d: 'Mastery', mark: correct, max, questions: recordedQuestions });
  s.scores.push({ subject: lessons[i].title + ' (Mastery)', mark: correct, max });

  wcTestRun = null;

  if (pct >= WC_PASS_PCT) {
    st.passed = true;
    st.step = 5;
    s.done[i] = true;
    if (!st.xpAwarded) {
      st.xpAwarded = true;
      s.bonusXp = (s.bonusXp || 0) + WC_XP_REWARD;
    }
    if (typeof ptTouchStreak === 'function') ptTouchStreak();
    save();
    stats();
    if (typeof ptCheckBadges === 'function') ptCheckBadges();
    openWholeChapter(i);
    if (typeof ptConfetti === 'function') ptConfetti(110);
    if (typeof ptSound === 'function') ptSound('win');
    if (typeof ptToast === 'function') ptToast('🏆 Chapter Passed! +' + WC_XP_REWARD + ' Chapter Mastery XP awarded!', 'win');
  } else {
    // Failed! Reset fail-revision checklist so the user MUST revise before retaking!
    st.step = 4;
    st.revSlidesDone = false;
    st.revSheetDone = false;
    st.relearned = {};
    wcSlidePos = 0;
    if (typeof ptTouchStreak === 'function') ptTouchStreak();
    save();
    stats();
    if (typeof ptSound === 'function') ptSound('wrong');
    if (typeof ptToast === 'function') ptToast('Scored ' + pct + '% (need ' + WC_PASS_PCT + '%). Complete the Animated Revision Loop to unlock your retest!', 'warn');
    openWholeChapter(i);
  }
};

// --- Step 4: Fail-Recovery Animated Revision + Revision Sheet + Relearn Loop ---
function wcRenderStep4(i, st){
  const slides = wcRevisionSlides(i);
  if (wcSlidePos >= slides.length) wcSlidePos = slides.length - 1;
  if (wcSlidePos < 0) wcSlidePos = 0;
  const curSlide = slides[wcSlidePos];
  const qs = wcImportantQuestions(i);
  const relearnDoneCount = qs.filter((_, idx) => st.relearned[idx]).length;
  const allRelearned = relearnDoneCount === qs.length;
  const subTasksDone = (st.revSlidesDone ? 1 : 0) + (st.revSheetDone ? 1 : 0) + (allRelearned ? 1 : 0);
  const readyForRetest = subTasksDone === 3;
  const pdfHref = 'Study PDFs/' + i + '-revision.pdf';

  return (
    '<section class="wc-fail-banner wc-anim-in">' +
      '<span class="tag">Step 4 · Smart Revision Required Before Retest</span>' +
      '<h2>You scored ' + st.lastScore + ' / ' + st.lastMax + ' (' + st.lastPct + '%) — Pass mark is ' + WC_PASS_PCT + '%</h2>' +
      '<p>No worries! Complete all <b>3 quick revision stages</b> below (Animated Recap + 1-Page Handwritten Revision Sheet + Relearn Important NCERT Questions) to unlock your Retest.</p>' +
      '<div class="wc-mini-prog">' +
        '<div><b>Revision Recovery Progress:</b> ' + subTasksDone + ' / 3 Stages Complete</div>' +
        '<div class="bar" style="margin-top:6px"><div class="fill" style="width:' + Math.round(subTasksDone / 3 * 100) + '%"></div></div>' +
      '</div>' +
    '</section>' +

    // Sub-task 4A: Animated Concept Revision Carousel
    '<section class="wc-card wc-anim-in">' +
      '<div class="wc-q-head">' +
        '<h2>' + (st.revSlidesDone ? '✅' : '🎬') + ' Stage 4A · Animated Concept Revision</h2>' +
        '<span class="pill">Slide ' + (wcSlidePos + 1) + ' / ' + slides.length + '</span>' +
      '</div>' +
      '<div class="wc-slide" style="--slide-accent:' + curSlide.accent + '">' +
        '<div class="wc-slide-badge">' + esc(curSlide.badge) + '</div>' +
        '<div class="wc-slide-icon">' + curSlide.icon + '</div>' +
        '<h3>' + esc(curSlide.title) + '</h3>' +
        '<p class="wc-slide-tag">' + esc(curSlide.tagline) + '</p>' +
        '<ul class="wc-slide-pts">' +
          curSlide.points.map((pt, idx) => '<li style="animation-delay:' + (idx * 95) + 'ms">' + esc(pt) + '</li>').join('') +
        '</ul>' +
      '</div>' +
      '<div class="actions" style="justify-content:center;margin-top:12px">' +
        '<button type="button" class="soft" ' + (wcSlidePos === 0 ? 'disabled ' : '') + 'onclick="wcSlideNav(' + i + ',-1)">← Previous Slide</button>' +
        (wcSlidePos < slides.length - 1
          ? '<button type="button" onclick="wcSlideNav(' + i + ',1)">Next Animated Slide →</button>'
          : '<button type="button" class="green" onclick="wcMarkSlidesDone(' + i + ')">' + (st.revSlidesDone ? '✓ Animated Recap Completed' : '✓ Finish Animated Recap') + '</button>'
        ) +
      '</div>' +
    '</section>' +

    // Sub-task 4B: 1-Page Handwritten Revision Sheet
    '<section class="wc-card wc-anim-in">' +
      '<div class="wc-q-head">' +
        '<h2>' + (st.revSheetDone ? '✅' : '📝') + ' Stage 4B · 1-Page Handwritten Revision Sheet</h2>' +
        '<div class="actions" style="margin:0">' +
          '<a class="btn blue" href="' + esc(pdfHref) + '?v=8" target="_blank" rel="noopener">↗ Open Full Tab</a>' +
          '<a class="btn green" href="' + esc(pdfHref) + '" download="' + esc(lessons[i].title) + ' - 1-Page Handwritten Revision.pdf">⬇ Download</a>' +
        '</div>' +
      '</div>' +
      '<p class="muted">Scan the entire 1-page handwritten notebook sheet carefully—pay special attention to the yellow formula sticky note and red exam traps.</p>' +
      '<iframe src="' + esc(pdfHref) + '?v=8" title="1-Page Handwritten Revision Sheet" style="width:100%;height:72vh;border:1px solid #d8d2c5;border-radius:14px;margin:10px 0"></iframe>' +
      '<div class="actions">' +
        '<button type="button" class="' + (st.revSheetDone ? 'green' : '') + '" onclick="wcMarkSheetDone(' + i + ')">' +
          (st.revSheetDone ? '✓ Revision Sheet Reviewed' : '✓ I Revised the 1-Page Sheet') +
        '</button>' +
      '</div>' +
    '</section>' +

    // Sub-task 4C: Missed Questions + Relearn Important NCERT Questions
    '<section class="wc-card wc-anim-in">' +
      '<div class="wc-q-head">' +
        '<h2>' + (allRelearned ? '✅' : '🔁') + ' Stage 4C · Relearn Missed &amp; Important NCERT Questions</h2>' +
        '<span class="pill">' + relearnDoneCount + ' / ' + qs.length + ' relearned</span>' +
      '</div>' +
      (st.missedQs && st.missedQs.length
        ? '<div class="wc-missed-box"><h3>❌ What you missed on the last test (' + st.missedQs.length + ')</h3>' +
            st.missedQs.map(m =>
              '<div class="wc-missed-item"><b>' + esc(m.q) + '</b><br><small>Your answer: ' + esc(m.chosen) + '</small><br><span class="wc-right-ans">✓ Correct: ' + esc(m.a) + '</span></div>'
            ).join('') +
          '</div>'
        : ''
      ) +
      '<p class="muted">Re-check each Important NCERT Question below and tap <b>Relearned ✓</b> once you can answer it from memory.</p>' +
      '<div class="wc-q-stack">' +
        qs.map((item, idx) => {
          const ok = !!st.relearned[idx];
          return (
            '<div class="wc-q-card' + (ok ? ' learned' : '') + '">' +
              '<div class="wc-q-head">' +
                '<span class="pill">' + esc(item.ref) + '</span>' +
                '<button type="button" class="' + (ok ? 'green' : 'orange') + '" onclick="wcMarkRelearned(' + i + ',' + idx + ')">' +
                  (ok ? '✓ Relearned' : 'Confirm Relearned') +
                '</button>' +
              '</div>' +
              '<h3>Q' + (idx + 1) + '. ' + esc(item.q) + '</h3>' +
              '<details open><summary>Model Answer</summary><p>' + esc(item.a) + '</p></details>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<div class="actions" style="margin-top:16px">' +
        (!allRelearned ? '<button type="button" class="soft" onclick="wcMarkAllRelearned(' + i + ')">✓ Mark All Relearned</button>' : '') +
        '<button type="button" class="wc-primary-btn' + (readyForRetest ? ' pulse' : '') + '" ' +
          (readyForRetest ? '' : 'disabled ') +
          'onclick="wcStartMasteryTest(' + i + ')">' +
          (readyForRetest ? '🎯 Retake Chapter Mastery Test Now →' : '🔒 Finish all 3 revision stages (' + subTasksDone + '/3) to unlock Retest') +
        '</button>' +
      '</div>' +
    '</section>'
  );
}

window.wcSlideNav = function(i, delta){
  wcSlidePos += delta;
  if (typeof ptSound === 'function') ptSound('flip');
  openWholeChapter(i);
};

window.wcMarkSlidesDone = function(i){
  const st = wcState(i);
  st.revSlidesDone = true;
  save();
  if (typeof ptSound === 'function') ptSound('correct');
  if (typeof ptToast === 'function') ptToast('Animated Recap complete! Now check the 1-Page Revision Sheet.', 'win');
  openWholeChapter(i);
};

window.wcMarkSheetDone = function(i){
  const st = wcState(i);
  st.revSheetDone = true;
  save();
  if (typeof ptSound === 'function') ptSound('correct');
  if (typeof ptToast === 'function') ptToast('Revision Sheet complete! Now relearn the Important NCERT Questions.', 'win');
  openWholeChapter(i);
};

window.wcMarkRelearned = function(i, idx){
  const st = wcState(i);
  st.relearned[idx] = !st.relearned[idx];
  save();
  if (st.relearned[idx] && typeof ptSound === 'function') ptSound('correct');
  openWholeChapter(i);
};

window.wcMarkAllRelearned = function(i){
  const st = wcState(i);
  wcImportantQuestions(i).forEach((_, idx) => { st.relearned[idx] = true; });
  save();
  if (typeof ptSound === 'function') ptSound('correct');
  openWholeChapter(i);
};

// --- Step 5: Chapter Mastered & XP Celebration ---
function wcRenderStep5(i, st){
  const nextIdx = i + 1 < lessons.length ? i + 1 : null;
  const n = Object.values(s.done || {}).filter(Boolean).length;
  const xp = n * 100 + (s.scores || []).length * 50 + (s.bonusXp || 0);
  const rank = (typeof window.ptRankInfo === 'function') ? window.ptRankInfo(xp) : { icon: '🏆', name: 'Topper', pct: 100 };

  return (
    '<section class="wc-win-card wc-anim-in">' +
      '<div class="wc-trophy">🏆</div>' +
      '<span class="tag">Chapter Mastered!</span>' +
      '<h1>' + esc(lessons[i].title) + ' — Complete!</h1>' +
      '<p>You passed the Mastery Test with <b>' + st.lastScore + ' / ' + st.lastMax + ' (' + st.lastPct + '%)</b> in ' + st.attempts + ' attempt(s) and unlocked full Chapter XP.</p>' +
      '<div class="wc-xp-burst">+<span id="wc-xp-num">' + WC_XP_REWARD + '</span> Chapter Mastery XP Earned!</div>' +
      '<div class="grid" style="margin:18px 0">' +
        '<div class="statbox">Total XP<div class="big">' + xp + '</div></div>' +
        '<div class="statbox">Current Rank<div class="big" style="font-size:24px">' + rank.icon + ' ' + esc(rank.name) + '</div></div>' +
        '<div class="statbox">Chapters Done<div class="big">' + n + ' / 21</div></div>' +
      '</div>' +
      '<div class="actions" style="justify-content:center">' +
        (nextIdx !== null ? '<button type="button" class="wc-primary-btn" onclick="openWholeChapter(' + nextIdx + ')">🚀 Study Next Chapter: ' + esc(lessons[nextIdx].title) + ' →</button>' : '') +
        '<button type="button" class="soft" onclick="wcStartMasteryTest(' + i + ')">🔁 Retake Mastery Test</button>' +
        '<button type="button" class="soft" onclick="chapter(' + i + ')">← Chapter Page</button>' +
      '</div>' +
    '</section>'
  );
}

// --- 6. Main Entry Point ---
function openWholeChapter(i){
  guard(() => {
    wcActiveIdx = i;
    current = 'whole-chapter';
    const st = wcState(i);
    if (st.step === 3 && !wcTestRun) {
      wcStartMasteryTest(i);
      return;
    }
    let body = '';
    if (st.step === 1) body = wcRenderStep1(i, st);
    else if (st.step === 2) body = wcRenderStep2(i, st);
    else if (st.step === 4) body = wcRenderStep4(i, st);
    else body = wcRenderStep5(i, st);

    render(wcHeaderBar(i, st) + body);
    if (st.step === 5 && typeof window.ptAnimateNumber === 'function') {
      window.ptAnimateNumber(document.getElementById('wc-xp-num'), WC_XP_REWARD);
    }
    window.scrollTo(0, 0);
  });
}
window.openWholeChapter = openWholeChapter;

// --- 7. Inject "Study Whole Chapter" Button on Every Chapter & Subject Card ---
const chapterBeforeV9 = chapter;
chapter = function(i){
  chapterBeforeV9(i);
  if (examRun || current !== 'chapter') return;
  const root = $('content');
  const head = root?.querySelector('.chapterHeader') || root?.querySelector('section');
  if (!head || head.querySelector('.wc-launch-banner')) return;
  const st = wcState(i);
  const statusTxt = st.passed
    ? '🏆 Chapter Mastered (' + st.lastPct + '% · +' + WC_XP_REWARD + ' XP claimed)'
    : (st.step === 4 ? '🔄 Revision Loop Active (Step 4 of 5)'
      : (st.step > 1 ? '⚡ In Progress (Step ' + st.step + ' of 5)' : 'One-Shot → Imp NCERT Qs → Test → Smart Revision → Chapter XP'));

  head.insertAdjacentHTML('beforeend',
    '<div class="wc-launch-banner">' +
      '<div>' +
        '<b>Guided Chapter Mastery Flow</b>' +
        '<div class="muted" style="font-size:13.5px">' + esc(statusTxt) + '</div>' +
      '</div>' +
      '<button type="button" class="wc-primary-btn" onclick="openWholeChapter(' + i + ')">' +
        (st.passed ? '🏆 Review Whole Chapter' : (st.step > 1 ? '▶ Resume Whole Chapter' : '🚀 Study Whole Chapter')) +
      '</button>' +
    '</div>'
  );
};

const subjectBeforeV9 = subjectPage;
subjectPage = function(j){
  subjectBeforeV9(j);
  if (examRun || current !== 'subject') return;
  const cards = $('content')?.querySelectorAll('.grid .tile') || [];
  cards.forEach((card, k) => {
    const i = bounds[j] + k;
    const actions = card.querySelector('.actions');
    if (!actions || actions.querySelector('[data-wc-btn]')) return;
    const st = wcState(i);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.wcBtn = '1';
    btn.className = st.passed ? 'green' : 'wc-mini-launch';
    btn.textContent = st.passed ? '🏆 Whole Chapter ✓' : '🚀 Study Whole Chapter';
    btn.onclick = () => openWholeChapter(i);
    actions.prepend(btn);
  });
};

// --- 8. Styles (Animations, Stepper, Video Box, Revision Slides, Dark Mode) ---
const v9Style = document.createElement('style');
v9Style.textContent = `
.wc-launch-banner{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:14px 0;padding:16px 18px;border-radius:18px;background:linear-gradient(120deg,#fff3b0,#efe8ff);border:1.5px solid #e3cf74;box-shadow:0 6px 18px #33255c10}
.wc-primary-btn{background:linear-gradient(120deg,#ffdf35,#ffbe1a)!important;color:#231c35!important;font-weight:850;padding:13px 20px;border-radius:14px;box-shadow:0 6px 16px #e6b80038}
.wc-primary-btn:disabled{opacity:.48;cursor:not-allowed;transform:none!important;box-shadow:none}
.wc-primary-btn.pulse{animation:wcPulse 1.6s ease-in-out infinite}
.wc-mini-launch{background:linear-gradient(120deg,#ffdf35,#ffc425)!important;color:#241d35!important;font-weight:800}
.wc-hero{background:linear-gradient(135deg,#fff8d6,#f5f0ff);border:1.5px solid #e9dfa6}
.wc-top-row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.wc-stepper{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.wc-step-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:99px;font-size:13px;font-weight:750;background:#ece8f6;color:#4a4361;border:1px solid #dcd5ee}
.wc-step-pill.active{background:#ffdf35;color:#241e35;border-color:#e0b800;box-shadow:0 4px 12px #e6be0033}
.wc-step-pill.done{background:#d4f7e4;color:#145233;border-color:#7bd8aa}
.wc-step-pill.locked{opacity:.55;cursor:not-allowed}
.wc-dot{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,0.1);font-size:11px;font-weight:900}
.wc-card{position:relative}
.wc-anim-in{animation:wcFadeUp .38s cubic-bezier(.22,1,.36,1) both}
.wc-video-box{position:relative;padding-top:56.25%;border-radius:18px;overflow:hidden;background:#111;margin:14px 0;box-shadow:0 10px 26px #0000001c}
.wc-video-box iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.wc-brief-box{background:#f7f4ff;border:1.5px solid #dcd2fb;border-radius:16px;padding:16px 18px;margin:12px 0}
.wc-check-confirm{margin-top:14px;padding:14px;border-radius:14px;background:#fff9df;border:1px solid #ecd982;font-weight:650}
.wc-mini-prog{padding:12px 14px;background:#f7f5fc;border-radius:14px;margin:10px 0 16px}
.wc-q-stack{display:grid;gap:12px}
.wc-q-card{padding:16px;border-radius:16px;border:1.5px solid #e6e0f0;background:#fff;transition:border-color .2s,background .2s;animation:wcFadeUp .35s both}
.wc-q-card.learned{border-color:#64c8a0;background:#f2fdf7}
.wc-q-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.wc-fail-banner{background:linear-gradient(125deg,#fff0f2,#fff8df);border:1.5px solid #f0b2bc}
.wc-slide{margin:12px 0;padding:24px;border-radius:20px;background:linear-gradient(145deg,#ffffff,#f7f3ff);border:2px solid var(--slide-accent,#7c3aed);box-shadow:0 12px 28px #261b4714;animation:wcSlidePop .42s cubic-bezier(.22,1,.36,1) both}
.wc-slide-badge{display:inline-block;padding:4px 11px;border-radius:99px;background:var(--slide-accent,#7c3aed);color:#fff;font-size:11px;font-weight:850;letter-spacing:1px}
.wc-slide-icon{font-size:44px;margin:8px 0 2px;animation:float 3s ease-in-out infinite}
.wc-slide-tag{font-weight:700;color:#4f4672;margin:4px 0 12px}
.wc-slide-pts{margin:0;padding-left:20px}
.wc-slide-pts li{margin:8px 0;font-size:15.5px;line-height:1.5;animation:wcFadeUp .36s both}
.wc-missed-box{background:#fff1f3;border:1.5px solid #f2b8c2;border-radius:16px;padding:14px 16px;margin:10px 0 16px}
.wc-missed-item{padding:10px 0;border-bottom:1px dashed #e7b5be}
.wc-missed-item:last-child{border:0}
.wc-right-ans{color:#157347;font-weight:750}
.wc-win-card{text-align:center;background:linear-gradient(145deg,#fffbe0,#ecfdf5);border:2px solid #5bc79b}
.wc-trophy{font-size:74px;animation:wcBounce 1.4s ease-in-out infinite}
.wc-xp-burst{display:inline-block;margin:10px auto 4px;padding:12px 24px;border-radius:99px;background:linear-gradient(120deg,#7c3aed,#4f46e5);color:#fff;font-size:20px;font-weight:850;box-shadow:0 10px 26px #5b21b638;animation:wcSlidePop .5s ease both}
@keyframes wcFadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes wcSlidePop{from{opacity:0;transform:scale(.94) translateX(16px)}to{opacity:1;transform:scale(1) translateX(0)}}
@keyframes wcPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,204,24,.55)}50%{box-shadow:0 0 0 12px rgba(255,204,24,0)}}
@keyframes wcBounce{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-9px) scale(1.06)}}
html[data-study-theme=dark] .wc-launch-banner,html[data-study-theme=dark] .wc-hero{background:linear-gradient(135deg,#2d2f42,#352e4a)!important;border-color:#5b547c}
html[data-study-theme=dark] .wc-step-pill{background:#34364a;color:#d6d7e6;border-color:#4e5068}
html[data-study-theme=dark] .wc-step-pill.active{background:#ffdf35;color:#241e35}
html[data-study-theme=dark] .wc-step-pill.done{background:#1d4a37;color:#b8f5d6;border-color:#2e7d5b}
html[data-study-theme=dark] .wc-brief-box,html[data-study-theme=dark] .wc-mini-prog{background:#2d2f40;border-color:#4b4e68}
html[data-study-theme=dark] .wc-check-confirm{background:#3a3524;border-color:#6b5f31}
html[data-study-theme=dark] .wc-q-card{background:#282a38;border-color:#46485e}
html[data-study-theme=dark] .wc-q-card.learned{background:#1d392e;border-color:#3a8a68}
html[data-study-theme=dark] .wc-slide{background:linear-gradient(145deg,#2a2c3d,#332e4a)}
html[data-study-theme=dark] .wc-slide-tag{color:#c9c3e8}
html[data-study-theme=dark] .wc-fail-banner{background:linear-gradient(135deg,#42242c,#3a3322)!important;border-color:#7d3d4a}
html[data-study-theme=dark] .wc-missed-box{background:#3e2129;border-color:#783846}
html[data-study-theme=dark] .wc-right-ans{color:#8cf0bd}
html[data-study-theme=dark] .wc-win-card{background:linear-gradient(145deg,#2f3425,#1c3b30)!important;border-color:#3f9c74}
html[data-study-motion=reduced] .wc-anim-in,html[data-study-motion=reduced] .wc-slide,html[data-study-motion=reduced] .wc-trophy,html[data-study-motion=reduced] .wc-primary-btn.pulse{animation:none!important}
@media(prefers-reduced-motion:reduce){.wc-anim-in,.wc-slide,.wc-trophy,.wc-primary-btn.pulse{animation:none!important}}
`;
document.head.appendChild(v9Style);
})();

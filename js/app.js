// ============================================================
// APPLICATION STATE
// ============================================================
const State = {
  name: '', grade: '', stream: '',
  currentQ: 0,
  answers: [],
  scores: null,
  topCareers: null,
  normalizedScores: null,
  wantsAbroad: true,
  sliderValues: {},
};

// ============================================================
// SCREEN NAV
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) { el.classList.add('active'); window.scrollTo(0, 0); }
}

// ============================================================
// QUESTION RENDERER
// ============================================================
function renderQuestion(index) {
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;
  const container = document.getElementById('question-container');

  document.querySelector('.progress-section').textContent = `Section ${q.section}: ${q.sectionName}`;
  document.querySelector('.progress-count').textContent   = `${index + 1} / ${total}`;
  document.querySelector('.progress-bar-fill').style.width = `${((index + 1) / total) * 100}%`;

  container.innerHTML = buildQuestionHTML(q);
  bindQuestionHandlers(q);
  restoreAnswer(q);
}

// ── HTML BUILDERS ─────────────────────────────────────────
function buildQuestionHTML(q) {
  let body = '';

  if (['card-grid', 'image-grid', 'scenario'].includes(q.type)) {
    body = `<div class="options-grid">${q.options.map(o => `
      <div class="option-card" data-id="${o.id}" role="button" tabindex="0">
        <div class="option-emoji">${o.emoji}</div>
        <div class="option-label">${o.label}</div>
        <div class="option-sublabel">${o.sublabel}</div>
      </div>`).join('')}</div>`;
  }

  if (q.type === 'spirit-pick') {
    body = `<div class="spirit-grid">${q.options.map(o => `
      <div class="spirit-card" data-id="${o.id}" role="button" tabindex="0">
        <div class="spirit-emoji">${o.emoji}</div>
        <div class="spirit-name">${o.label}</div>
        <div class="spirit-desc">${o.sublabel}</div>
      </div>`).join('')}</div>`;
  }

  if (q.type === 'abroad-pick') {
    body = `<div class="abroad-grid">${q.options.map(o => `
      <div class="abroad-card" data-id="${o.id}" role="button" tabindex="0">
        <div class="abroad-emoji">${o.emoji}</div>
        <div class="abroad-label">${o.label}</div>
        <div class="abroad-sub">${o.sublabel}</div>
      </div>`).join('')}</div>`;
  }

  if (q.type === 'iq-puzzle' || q.type === 'iq-visual') {
    body = `
      <div class="iq-sequence">${q.flavor}</div>
      <div class="options-row">${q.options.map(o => `
        <div class="option-pill" data-id="${o.id}" role="button" tabindex="0">${o.label}</div>`).join('')}</div>
      <div class="iq-explanation" id="iq-explanation">${q.explanation}</div>`;
  }

  if (q.type === 'multi-select') {
    body = `
      <div class="multi-grid">${q.options.map(o => `
        <div class="tag-option" data-id="${o.id}" role="button" tabindex="0">
          <span>${o.emoji}</span><span>${o.label}</span>
        </div>`).join('')}</div>
      <div class="multi-hint" id="multi-hint">Pick up to ${q.maxSelect}</div>`;
  }

  if (q.type === 'slider') {
    const val = State.sliderValues[q.id] || 5;
    body = `
      <div class="slider-container">
        <div class="slider-labels"><span>${q.leftLabel}</span><span>${q.rightLabel}</span></div>
        <input type="range" class="slider" id="slider-${q.id}" min="${q.min}" max="${q.max}" value="${val}">
        <div class="slider-value" id="slider-val-${q.id}">${val}</div>
      </div>`;
  }

  const flavor = (q.type !== 'iq-puzzle' && q.type !== 'iq-visual')
    ? `<div class="question-flavor">${q.flavor}</div>` : '';

  return `
    <div class="glass question-card">
      <div class="section-tag"><span class="section-dot"></span> ${q.sectionName}</div>
      <div class="question-prompt">${q.prompt}</div>
      ${flavor}
      ${body}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="btn-back">← Back</button>
      <button class="btn btn-primary" id="btn-next" disabled>
        ${State.currentQ === QUESTIONS.length - 1 ? 'See My Results →' : 'Next →'}
      </button>
    </div>`;
}

// ── HANDLERS ──────────────────────────────────────────────
function bindQuestionHandlers(q) {
  const nextBtn = document.getElementById('btn-next');
  const backBtn = document.getElementById('btn-back');

  backBtn.style.visibility = State.currentQ === 0 ? 'hidden' : 'visible';
  backBtn.addEventListener('click', () => {
    if (State.currentQ > 0) { State.currentQ--; renderQuestion(State.currentQ); }
  });

  nextBtn.addEventListener('click', () => {
    if (State.currentQ < QUESTIONS.length - 1) {
      const prev = QUESTIONS[State.currentQ].section;
      State.currentQ++;
      const next = QUESTIONS[State.currentQ].section;
      if (next !== prev) {
        showSectionTransition(QUESTIONS[State.currentQ], () => renderQuestion(State.currentQ));
      } else {
        renderQuestion(State.currentQ);
      }
    } else {
      startAnalysis();
    }
  });

  // Single-select cards
  if (['card-grid', 'image-grid', 'spirit-pick', 'scenario', 'abroad-pick'].includes(q.type)) {
    const selector = q.type === 'spirit-pick' ? '.spirit-card'
                   : q.type === 'abroad-pick'  ? '.abroad-card'
                   : '.option-card';
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll(selector).forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        recordSingleAnswer(q, card.dataset.id);
        nextBtn.disabled = false;
        // Vibrate subtly on mobile
        if (navigator.vibrate) navigator.vibrate(30);
      });
    });
  }

  // IQ types
  if (['iq-puzzle', 'iq-visual'].includes(q.type)) {
    document.querySelectorAll('.option-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('correct-reveal') || pill.classList.contains('wrong-reveal')) return;
        const id  = pill.dataset.id;
        const opt = q.options.find(o => o.id === id);
        pill.classList.add(opt.correct ? 'correct-reveal' : 'wrong-reveal');
        if (!opt.correct) {
          const correct = q.options.find(o => o.correct);
          document.querySelector(`.option-pill[data-id="${correct.id}"]`).classList.add('correct-reveal');
        }
        document.getElementById('iq-explanation').classList.add('visible');
        recordSingleAnswer(q, id);
        nextBtn.disabled = false;
      });
    });
  }

  // Multi-select
  if (q.type === 'multi-select') {
    const existing = State.answers.find(a => a.questionId === q.id);
    let selected = existing ? [...existing.selected] : [];

    document.querySelectorAll('.tag-option').forEach(tag => {
      if (selected.includes(tag.dataset.id)) tag.classList.add('selected');
      tag.addEventListener('click', () => {
        const id = tag.dataset.id;
        if (selected.includes(id)) {
          selected = selected.filter(s => s !== id);
          tag.classList.remove('selected');
        } else if (selected.length < q.maxSelect) {
          selected.push(id);
          tag.classList.add('selected');
        }
        document.querySelectorAll('.tag-option').forEach(t => {
          if (!selected.includes(t.dataset.id) && selected.length >= q.maxSelect) t.classList.add('disabled');
          else t.classList.remove('disabled');
        });
        const hint = document.getElementById('multi-hint');
        hint.textContent = selected.length >= q.maxSelect
          ? `Maximum ${q.maxSelect} selected ✓`
          : `Pick up to ${q.maxSelect - selected.length} more`;
        recordMultiAnswer(q, selected);
        nextBtn.disabled = selected.length === 0;
      });
    });
    nextBtn.disabled = selected.length === 0;
  }

  // Slider
  if (q.type === 'slider') {
    const slider     = document.getElementById(`slider-${q.id}`);
    const valDisplay = document.getElementById(`slider-val-${q.id}`);
    slider.addEventListener('input', () => {
      const v = parseInt(slider.value);
      valDisplay.textContent = v;
      State.sliderValues[q.id] = v;
      recordSliderAnswer(q, v);
    });
    recordSliderAnswer(q, parseInt(slider.value));
    nextBtn.disabled = false;
  }
}

function restoreAnswer(q) {
  const ans = State.answers.find(a => a.questionId === q.id);
  if (!ans) return;
  if (['card-grid','image-grid','scenario'].includes(q.type)) {
    const el = document.querySelector(`.option-card[data-id="${ans.selected}"]`);
    if (el) { el.classList.add('selected'); document.getElementById('btn-next').disabled = false; }
  }
  if (q.type === 'spirit-pick') {
    const el = document.querySelector(`.spirit-card[data-id="${ans.selected}"]`);
    if (el) { el.classList.add('selected'); document.getElementById('btn-next').disabled = false; }
  }
  if (q.type === 'abroad-pick') {
    const el = document.querySelector(`.abroad-card[data-id="${ans.selected}"]`);
    if (el) { el.classList.add('selected'); document.getElementById('btn-next').disabled = false; }
  }
}

// ── ANSWER RECORDS ─────────────────────────────────────────
function recordSingleAnswer(q, selectedId) {
  const idx   = State.answers.findIndex(a => a.questionId === q.id);
  const entry = { questionId: q.id, type: q.type, selected: selectedId };
  if (idx >= 0) State.answers[idx] = entry; else State.answers.push(entry);
}
function recordMultiAnswer(q, selected) {
  const idx   = State.answers.findIndex(a => a.questionId === q.id);
  const entry = { questionId: q.id, type: 'multi-select', selected: [...selected] };
  if (idx >= 0) State.answers[idx] = entry; else State.answers.push(entry);
}
function recordSliderAnswer(q, value) {
  const idx   = State.answers.findIndex(a => a.questionId === q.id);
  const entry = { questionId: q.id, type: 'slider', value };
  if (idx >= 0) State.answers[idx] = entry; else State.answers.push(entry);
}

// ============================================================
// SECTION TRANSITIONS
// ============================================================
const SECTION_INTROS = {
  2: { emoji: '🧠', text: 'Section 2: Brain Games' },
  3: { emoji: '🎭', text: 'Section 3: Real Talk' },
  4: { emoji: '✨', text: 'Section 4: Your Vibe' },
};
function showSectionTransition(nextQ, cb) {
  const intro = SECTION_INTROS[nextQ.section];
  if (!intro) { cb(); return; }
  const overlay = document.getElementById('section-transition');
  overlay.querySelector('.section-transition-emoji').textContent = intro.emoji;
  overlay.querySelector('.section-transition-text').textContent  = intro.text;
  overlay.classList.add('visible');
  setTimeout(() => { overlay.classList.remove('visible'); cb(); }, 1600);
}

// ============================================================
// ANALYSIS & LOADING
// ============================================================
function startAnalysis() {
  showScreen('loading-screen');

  // Calculate scores and abroad pref
  State.scores         = calculateScores(State.answers);
  State.wantsAbroad    = getAbroadPref(State.answers);
  const result         = matchCareer(State.scores);
  State.topCareers     = result.sorted;
  State.normalizedScores = result.normalized;

  // Animate loading steps
  const steps = document.querySelectorAll('.loading-step');
  let i = 0;
  const iv = setInterval(() => {
    if (i < steps.length) {
      steps[i].querySelector('.step-icon').textContent = '✓';
      steps[i].classList.add('done'); i++;
    } else {
      clearInterval(iv);
      setTimeout(showReveal, 500);
    }
  }, 600);
}

// ============================================================
// PERSONALITY REVEAL
// ============================================================
function showReveal() {
  showScreen('reveal-screen');
  const top  = State.topCareers[0][0];
  const arch = ARCHETYPES[top];

  document.getElementById('archetype-emoji').textContent   = arch.emoji;
  document.getElementById('archetype-name').textContent    = arch.name;
  document.getElementById('archetype-tagline').textContent = arch.tagline;
  document.getElementById('reveal-name').textContent = State.name ? `, ${State.name}` : '';

  // Dimension bars
  const dims    = State.scores;
  const dimKeys = ['T', 'C', 'S', 'B', 'N', 'H'];
  const dimMax  = Math.max(...dimKeys.map(k => dims[k] || 0)) || 1;
  const barsEl  = document.getElementById('dim-bars');
  barsEl.innerHTML = dimKeys.map(k => {
    const pct   = Math.round(((dims[k] || 0) / dimMax) * 100);
    const color = getDimColor(k);
    return `<div class="dim-row">
      <div class="dim-label">${getDimensionLabel(k)}</div>
      <div class="dim-bar-bg"><div class="dim-bar-fill" style="width:0%;background:${color}" data-w="${pct}"></div></div>
      <div class="dim-val">${pct}%</div>
    </div>`;
  }).join('');

  setTimeout(() => {
    document.querySelectorAll('.dim-bar-fill').forEach(b => b.style.width = b.dataset.w + '%');
  }, 120);
}

// ============================================================
// RESULTS DASHBOARD
// ============================================================
function buildResults() {
  showScreen('results-screen');
  const inner  = document.getElementById('results-inner');
  const top2   = State.topCareers.slice(0, 2);
  const abroad = State.wantsAbroad;

  inner.innerHTML = `
    <div class="results-header">
      <div class="match-badge">✦ Personalised for ${State.name || 'you'}</div>
      <h1>Your Career <span class="gradient-text">Blueprint</span></h1>
      <p style="color:var(--text2);margin-top:0.5rem;max-width:580px;margin-inline:auto;font-size:0.95rem">
        Based on your personality, cognitive style, and interests —
        here are the ${abroad ? 'Indian and international' : 'Indian'} paths built for you.
      </p>
      ${abroad ? `<div class="abroad-note">✈️ International options included based on your preference</div>` : ''}
    </div>

    <div class="glass radar-section">
      <h3>Your Strength Profile</h3>
      <canvas id="radarChart"></canvas>
    </div>

    ${top2.map((c, idx) => buildCareerBlock(c[0], c[1], idx === 0 ? 'primary' : 'secondary', idx, abroad)).join('')}

    <div class="results-footer">
      <p class="footer-disclaimer">
        📚 Data sourced from NIRF 2024, QS World Rankings 2025, official college websites,
        Times Higher Education, and verified student community reviews.
        Fees and rankings are subject to annual revision.
      </p>
      <button class="btn btn-ghost" onclick="location.reload()" style="margin-top:1.5rem">
        ↩ Start Over
      </button>
    </div>`;

  setTimeout(drawRadar, 100);
  setTimeout(animateSentimentBars, 400);
}

function buildCareerBlock(careerKey, matchPct, cls, idx, abroad) {
  const indiaData = COLLEGES_DB.india[careerKey];
  const intlData  = COLLEGES_DB.intl[careerKey];
  if (!indiaData) return '';
  const label = idx === 0 ? '🥇 Best Match' : '🥈 Strong Alternate';
  const colorVar = idx === 0 ? 'var(--purple)' : 'var(--cyan)';

  return `
  <div class="career-result ${cls}">
    <div class="career-header glass">
      <div class="career-rank">${label}</div>
      <div class="career-title-row">
        <span class="career-icon">${indiaData.careerIcon}</span>
        <span class="career-title">${indiaData.careerTitle}</span>
        <span class="match-pct" style="color:${colorVar}">${matchPct}%</span>
      </div>
      <p class="career-desc">${indiaData.description}</p>
      ${indiaData.prepTip ? `<div class="prep-tip">💡 <strong>Prep Tip:</strong> ${indiaData.prepTip}</div>` : ''}
    </div>

    <div class="colleges-section">
      <!-- INDIA -->
      <div class="country-section-header">
        <span class="country-flag">🇮🇳</span>
        <span class="country-label">Top Colleges in India</span>
      </div>
      ${indiaData.paths.map(path => `
        <div class="stream-tag">✦ ${path.stream} — ${path.tag}</div>
        <div class="college-cards">
          ${path.colleges.map(col => buildCollegeCard(col, false)).join('')}
        </div>
      `).join('')}

      ${abroad && intlData ? `
      <!-- INTERNATIONAL -->
      <div class="country-section-header" style="margin-top:1.8rem">
        <span class="country-flag">🌍</span>
        <span class="country-label">Top International Colleges</span>
        <span class="intl-note">Based on your study-abroad openness</span>
      </div>
      ${intlData.paths.map(path => `
        <div class="stream-tag intl-stream">✦ ${path.stream} — ${path.tag}</div>
        <div class="college-cards">
          ${path.colleges.map(col => buildCollegeCard(col, true)).join('')}
        </div>
      `).join('')}
      ` : ''}
    </div>
  </div>`;
}

function buildCollegeCard(col, isIntl) {
  const sentClass = col.sentiment.score >= 85 ? 'sentiment-good' : 'sentiment-avg';
  const rankLabel = col.nirf
    ? `<div class="nirf-badge">🏆 NIRF #${col.nirf} · ${col.naac}</div>`
    : col.qsRank
      ? `<div class="nirf-badge qs-badge">🌐 QS World Rank #${col.qsRank}</div>`
      : '';

  return `
  <div class="college-card ${isIntl ? 'intl-card' : ''}">
    <div class="college-flag-name">
      <span class="col-flag">${col.flag || '🏫'}</span>
      <div>
        <div class="college-name">${col.name}</div>
        <div class="college-course">${col.course}</div>
      </div>
    </div>
    ${rankLabel}
    <div class="college-meta">
      <div class="meta-item">
        <span class="meta-icon-label">📍 Location</span>
        <span class="meta-value">${col.city}, ${col.state}</span>
      </div>
      <div class="meta-item">
        <span class="meta-icon-label">⏱ Duration</span>
        <span class="meta-value">${col.duration}</span>
      </div>
      <div class="meta-item">
        <span class="meta-icon-label">💰 Total Fees</span>
        <span class="meta-value">${col.totalFees}</span>
      </div>
      <div class="meta-item">
        <span class="meta-icon-label">📅 Est.</span>
        <span class="meta-value">${col.established}</span>
      </div>
    </div>

    <div class="salary-bar-container">
      <div class="salary-label">Avg. Package: <strong>${col.avgSalary}</strong></div>
      <div class="salary-bar-bg"><div class="salary-bar-fill" style="width:68%"></div></div>
    </div>

    <div class="sentiment-block">
      <div class="sentiment-header">
        <span class="sentiment-title">🗣 Community Sentiment</span>
        <span class="sentiment-score-badge ${sentClass}">${col.sentiment.score}/100</span>
      </div>
      <div class="sentiment-bar-bg">
        <div class="sentiment-bar-fill" style="width:0%" data-w="${col.sentiment.score}%"></div>
      </div>
      <div class="reviews-list">
        ${col.sentiment.reviews.slice(0, 2).map(r => `
          <div class="review-item">
            <span class="review-quote">❝</span>
            <span>${r}</span>
          </div>`).join('')}
        <div class="concern-row">
          <span class="concern-icon">⚠</span>
          <span>${col.sentiment.concern}</span>
        </div>
      </div>
    </div>

    <div class="pros-cons">
      <div class="pros-col">
        <div class="pc-title">Pros</div>
        ${(col.pros || []).slice(0, 3).map(p => `
          <div class="pc-item"><span class="pc-dot">●</span><span>${p}</span></div>`).join('')}
      </div>
      <div class="cons-col">
        <div class="pc-title">Cons</div>
        ${(col.cons || []).slice(0, 3).map(c => `
          <div class="pc-item"><span class="pc-dot">●</span><span>${c}</span></div>`).join('')}
      </div>
    </div>

    <div class="exam-tag">🎯 Admission: ${col.exam}</div>
  </div>`;
}

// ── RADAR CHART ────────────────────────────────────────────
function drawRadar() {
  const dims   = State.scores;
  const canvas = document.getElementById('radarChart');
  if (!canvas || !window.Chart) return;
  const keys   = ['T', 'C', 'S', 'B', 'N', 'H'];
  const labels = ['Technical', 'Creative', 'Social', 'Business', 'Scientific', 'Humanistic'];
  const maxDim = Math.max(...keys.map(k => dims[k] || 0)) || 1;
  const data   = keys.map(k => Math.round(((dims[k] || 0) / maxDim) * 100));

  new Chart(canvas, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: 'rgba(108,99,255,0.15)',
        borderColor: '#6c63ff',
        pointBackgroundColor: '#00d4ff',
        pointBorderColor: '#fff',
        borderWidth: 2, pointRadius: 5,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1400, easing: 'easeInOutQuart' },
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { display: false },
          grid: { color: 'rgba(255,255,255,0.07)' },
          angleLines: { color: 'rgba(255,255,255,0.07)' },
          pointLabels: { color: '#b0b8d4', font: { size: 11, weight: '500' } }
        }
      }
    }
  });
}

function animateSentimentBars() {
  document.querySelectorAll('.sentiment-bar-fill').forEach(el => {
    el.style.width = el.dataset.w;
  });
}

// ============================================================
// ONBOARDING
// ============================================================
function initOnboarding() {
  document.getElementById('btn-start-quiz').addEventListener('click', () => {
    const grade  = document.getElementById('input-grade').value;
    const stream = document.getElementById('input-stream').value;
    if (!grade) { document.getElementById('input-grade').style.borderColor = 'var(--coral)'; return; }
    State.name   = document.getElementById('input-name').value.trim() || 'Friend';
    State.grade  = grade;
    State.stream = stream;
    showScreen('quiz-screen');
    renderQuestion(0);
  });
}

// ============================================================
// BOOT
// ============================================================
// Scripts are at end of <body> — DOM is fully parsed when this runs.
// Using a robust init that works whether DOMContentLoaded has fired or not.
function _boot() {
  showScreen('welcome-screen');
  document.getElementById('btn-begin').addEventListener('click', () => showScreen('onboarding-screen'));
  document.getElementById('btn-see-results').addEventListener('click', buildResults);
  initOnboarding();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _boot);
} else {
  _boot(); // DOM already ready
}

// ============================================================
// SCORING ENGINE — 16 questions, abroad-aware
// ============================================================

function calculateScores(answers) {
  const dims = { T: 0, C: 0, S: 0, B: 0, N: 0, H: 0, IQ: 0 };

  answers.forEach(ans => {
    const q = QUESTIONS.find(q => q.id === ans.questionId);
    if (!q) return;

    if (q.type === 'multi-select') {
      (ans.selected || []).forEach(optId => {
        const opt = q.options.find(o => o.id === optId);
        if (opt) Object.entries(opt.scores).forEach(([k, v]) => dims[k] = (dims[k] || 0) + v);
      });
    } else if (q.type === 'slider') {
      const result = q.scoreMap(ans.value);
      Object.entries(result).forEach(([k, v]) => dims[k] = (dims[k] || 0) + v);
    } else if (q.type === 'abroad-pick') {
      // abroad flag handled separately; still add dim scores
      const opt = q.options.find(o => o.id === ans.selected);
      if (opt) Object.entries(opt.scores).forEach(([k, v]) => dims[k] = (dims[k] || 0) + v);
    } else {
      const opt = q.options.find(o => o.id === ans.selected);
      if (opt) Object.entries(opt.scores).forEach(([k, v]) => dims[k] = (dims[k] || 0) + v);
    }
  });

  return dims;
}

function getAbroadPref(answers) {
  const abroadAns = answers.find(a => a.questionId === 15);
  if (!abroadAns) return true; // default show both
  const opt = QUESTIONS.find(q => q.id === 15)?.options.find(o => o.id === abroadAns.selected);
  return opt ? (opt.abroad !== false) : true;
}

function matchCareer(dims) {
  const profiles = {
    engineering: () => dims.T * 0.5 + dims.N * 0.15 + dims.IQ * 0.35,
    medicine:    () => dims.N * 0.5 + dims.S * 0.3  + dims.IQ * 0.2,
    design:      () => dims.C * 0.6 + dims.T * 0.2  + dims.H * 0.2,
    business:    () => dims.B * 0.5 + dims.S * 0.3  + dims.T * 0.2,
    law:         () => dims.H * 0.5 + dims.S * 0.3  + dims.B * 0.2,
    sciences:    () => dims.N * 0.4 + dims.T * 0.3  + dims.IQ * 0.3,
    humanities:  () => dims.H * 0.5 + dims.C * 0.3  + dims.S * 0.2,
    commerce:    () => dims.B * 0.4 + dims.T * 0.3  + dims.H * 0.3,
  };

  const rawScores = {};
  Object.entries(profiles).forEach(([career, fn]) => rawScores[career] = fn());

  const max   = Math.max(...Object.values(rawScores));
  const min   = Math.min(...Object.values(rawScores));
  const range = max - min || 1;

  const normalized = {};
  Object.entries(rawScores).forEach(([k, v]) => {
    normalized[k] = Math.round(55 + ((v - min) / range) * 45); // range 55–100 for display
  });

  const sorted = Object.entries(normalized).sort((a, b) => b[1] - a[1]);
  return { sorted, normalized, dims };
}

function getDimensionLabel(key) {
  return { T: "Technical", C: "Creative", S: "Social", B: "Business", N: "Scientific", H: "Humanistic", IQ: "Logical" }[key] || key;
}

function getDimColor(key) {
  return { T: "#6c63ff", C: "#ff9f43", S: "#00d4ff", B: "#00ff88", N: "#fd79a8", H: "#fdcb6e", IQ: "#a29bfe" }[key] || "#fff";
}

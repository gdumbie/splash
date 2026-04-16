/* ══════════════════════════════════════
   LUMINA — script.js
   Personality quiz · Bahasa Indonesia
   ══════════════════════════════════════

   Personality Categories:
   A = The Dreamer      (Pemimpi)
   B = The Explorer     (Penjelajah)
   C = The Nurturer     (Perawat)
   D = The Creator      (Pencipta)
   E = The Thinker      (Pemikir)
   ══════════════════════════════════════ */

/* ─── DATA: Questions ─── */
const QUESTIONS = [
  {
    id: 1,
    type: "choice",
    text: "Saat kamu punya waktu bebas, apa yang paling ingin kamu lakukan?",
    options: [
      { text: "Melamun dan membayangkan dunia ideal",       scores: { A: 3, B: 0, C: 0, D: 1, E: 0 } },
      { text: "Mencoba hal baru yang belum pernah ada",     scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "Menghabiskan waktu bersama orang tersayang", scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "Membuat atau menciptakan sesuatu",           scores: { A: 1, B: 0, C: 0, D: 3, E: 0 } },
      { text: "Membaca atau meriset topik menarik",         scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 2,
    type: "choice",
    text: "Temanmu sedang mengalami masalah besar. Apa reaksi pertamamu?",
    options: [
      { text: "Membayangkan betapa beratnya perasaan mereka",    scores: { A: 2, B: 0, C: 2, D: 0, E: 0 } },
      { text: "Langsung mengajak mereka keluar untuk refreshing", scores: { A: 0, B: 3, C: 1, D: 0, E: 0 } },
      { text: "Mendengarkan dan memeluk mereka",                  scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "Membuat sesuatu spesial untuk menghibur mereka",   scores: { A: 0, B: 0, C: 1, D: 3, E: 0 } },
      { text: "Menganalisis masalahnya dan mencari solusi",       scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 3,
    type: "slider",
    text: "Seberapa sering kamu merasa 'terlahir di era yang salah'?",
    min: 0, max: 10,
    labelMin: "Jarang sekali",
    labelMax: "Hampir selalu",
    scoreMap: (val) => {
      // High value = more Dreamer, Low = more Explorer
      if (val >= 7)       return { A: 3, B: 0, C: 0, D: 1, E: 0 };
      else if (val >= 4)  return { A: 1, B: 1, C: 1, D: 1, E: 1 };
      else                return { A: 0, B: 3, C: 0, D: 0, E: 1 };
    }
  },
  {
    id: 4,
    type: "choice",
    text: "Saat kamu merasa kewalahan, apa yang biasanya kamu lakukan?",
    options: [
      { text: "Pergi ke alam terbuka atau tempat tenang",         scores: { A: 2, B: 2, C: 0, D: 0, E: 0 } },
      { text: "Mencari aktivitas fisik atau petualangan baru",    scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "Menghubungi sahabat atau keluarga",                scores: { A: 0, B: 0, C: 3, D: 0, E: 0 } },
      { text: "Menulis, melukis, atau mengekspresikan diri",      scores: { A: 1, B: 0, C: 0, D: 3, E: 0 } },
      { text: "Membuat daftar dan merapikan pikiranmu",           scores: { A: 0, B: 0, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 5,
    type: "choice",
    text: "Kalimat mana yang paling menggambarkan cara kamu melihat dunia?",
    options: [
      { text: "\"Dunia ini bisa jauh lebih indah dari sekarang\"",  scores: { A: 3, B: 1, C: 0, D: 1, E: 0 } },
      { text: "\"Setiap hari adalah petualangan baru\"",            scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "\"Orang-orang di sekitarku adalah segalanya\"",      scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "\"Aku ingin meninggalkan sesuatu yang berarti\"",    scores: { A: 1, B: 0, C: 1, D: 3, E: 0 } },
      { text: "\"Memahami cara kerja sesuatu sangat memuaskan\"",   scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 6,
    type: "slider",
    text: "Seberapa nyaman kamu berada sendirian dalam waktu lama?",
    min: 0, max: 10,
    labelMin: "Tidak nyaman",
    labelMax: "Sangat nyaman",
    scoreMap: (val) => {
      if (val >= 7)       return { A: 2, B: 0, C: 0, D: 2, E: 3 };
      else if (val >= 4)  return { A: 1, B: 1, C: 1, D: 1, E: 1 };
      else                return { A: 0, B: 2, C: 3, D: 0, E: 0 };
    }
  },
  {
    id: 7,
    type: "choice",
    text: "Di sebuah pesta, kamu biasanya...",
    options: [
      { text: "Duduk di pojok, melamun dan mengamati",               scores: { A: 3, B: 0, C: 0, D: 1, E: 1 } },
      { text: "Menjadi orang yang pertama mengajak main game baru",  scores: { A: 0, B: 3, C: 1, D: 0, E: 0 } },
      { text: "Mengecek satu per satu tamu untuk memastikan mereka senang", scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "Mendekorasi atau menyiapkan suasana yang estetik",     scores: { A: 1, B: 0, C: 0, D: 3, E: 0 } },
      { text: "Mencari tamu yang bisa diajak diskusi mendalam",       scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 8,
    type: "choice",
    text: "Apa yang paling sering kamu ceritakan kepada sahabatmu?",
    options: [
      { text: "Mimpi, visi, dan dunia yang kamu bayangkan",         scores: { A: 3, B: 1, C: 0, D: 1, E: 0 } },
      { text: "Pengalaman seru dan hal-hal yang baru dicoba",       scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "Perasaan dan kondisi emosi orang-orang di sekitar",  scores: { A: 0, B: 0, C: 3, D: 0, E: 0 } },
      { text: "Proyek atau karya yang sedang kamu kerjakan",        scores: { A: 1, B: 0, C: 0, D: 3, E: 0 } },
      { text: "Teori menarik atau hal yang baru kamu pelajari",     scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 9,
    type: "slider",
    text: "Seberapa sering kamu merasa terinspirasi oleh hal-hal kecil di sekitarmu?",
    min: 0, max: 10,
    labelMin: "Sangat jarang",
    labelMax: "Setiap saat",
    scoreMap: (val) => {
      if (val >= 8)       return { A: 2, B: 1, C: 1, D: 3, E: 0 };
      else if (val >= 5)  return { A: 1, B: 1, C: 1, D: 1, E: 1 };
      else                return { A: 0, B: 2, C: 0, D: 0, E: 3 };
    }
  },
  {
    id: 10,
    type: "choice",
    text: "Jika kamu bisa hidup dalam satu setting ini, kamu pilih yang mana?",
    options: [
      { text: "Alam fantasi dengan makhluk ajaib dan sihir",      scores: { A: 3, B: 1, C: 0, D: 1, E: 0 } },
      { text: "Kota pelabuhan yang sibuk, penuh pelaut dan misteri", scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "Desa kecil yang hangat dan semua orang saling kenal", scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "Studio seni raksasa dengan semua alat yang kamu mau", scores: { A: 1, B: 0, C: 0, D: 3, E: 0 } },
      { text: "Perpustakaan terbesar di dunia, penuh pengetahuan",  scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 11,
    type: "choice",
    text: "Kesuksesan bagimu berarti...",
    options: [
      { text: "Hidup sesuai dengan nilai dan impianmu",            scores: { A: 3, B: 1, C: 0, D: 1, E: 0 } },
      { text: "Telah mencoba banyak hal berbeda dalam hidupmu",    scores: { A: 0, B: 3, C: 0, D: 1, E: 0 } },
      { text: "Dikelilingi orang-orang yang kamu cintai",          scores: { A: 0, B: 0, C: 3, D: 0, E: 1 } },
      { text: "Meninggalkan karya yang bisa dinikmati banyak orang", scores: { A: 1, B: 0, C: 1, D: 3, E: 0 } },
      { text: "Memahami dan menguasai bidang yang kamu minati",    scores: { A: 0, B: 1, C: 0, D: 0, E: 3 } },
    ]
  },
  {
    id: 12,
    type: "slider",
    text: "Saat mengambil keputusan, seberapa besar kamu mengandalkan perasaan vs logika?",
    min: 0, max: 10,
    labelMin: "Murni logika",
    labelMax: "Murni perasaan",
    scoreMap: (val) => {
      if (val >= 7)       return { A: 3, B: 0, C: 2, D: 1, E: 0 };
      else if (val >= 4)  return { A: 1, B: 1, C: 1, D: 1, E: 0 };
      else                return { A: 0, B: 1, C: 0, D: 0, E: 3 };
    }
  }
];

/* ─── DATA: Results ─── */
const RESULTS = {
  A: {
    emoji: "🌙",
    title: "The Dreamer",
    subtitle: "Si Pemimpi",
    desc: "Kamu hidup di antara dua dunia — dunia nyata dan dunia yang kamu bayangkan. Imajinasimu adalah kekuatan terbesar, dan kamu sering melihat potensi yang orang lain lewatkan. Meski kadang terasa asing di tempat ini, justru itulah yang membuatmu unik.",
    traits: ["Imajinatif", "Sensitif", "Idealis", "Intuitif"],
    traitColors: ["#d6c9f8", "#f9c6d5", "#bde3f9", "#ffd9b8"],
  },
  B: {
    emoji: "🌊",
    title: "The Explorer",
    subtitle: "Si Penjelajah",
    desc: "Hidupmu adalah petualangan tanpa henti. Kamu selalu lapar akan pengalaman baru, tempat baru, dan tantangan baru. Rasa penasaranmu membuat kamu berani melangkah saat orang lain masih ragu — dan itulah yang paling menarik dari dirimu.",
    traits: ["Berani", "Spontan", "Adaptif", "Energetik"],
    traitColors: ["#bde3f9", "#b8f0e0", "#ffd9b8", "#d6c9f8"],
  },
  C: {
    emoji: "🌸",
    title: "The Nurturer",
    subtitle: "Si Perawat",
    desc: "Kamu adalah tempat pulang bagi orang-orang di sekitarmu. Empatimu sangat dalam, dan kamu secara alami tahu cara membuat orang lain merasa dilihat dan dihargai. Kehangatan yang kamu bawa tidak ternilai — jagalah juga dirimu sendiri, ya.",
    traits: ["Empatik", "Hangat", "Setia", "Penyayang"],
    traitColors: ["#f9c6d5", "#ffd9b8", "#b8f0e0", "#d6c9f8"],
  },
  D: {
    emoji: "✨",
    title: "The Creator",
    subtitle: "Si Pencipta",
    desc: "Dunia terasa lebih berwarna saat kamu ada. Kamu memiliki dorongan kuat untuk menciptakan — entah itu seni, ide, atau pengalaman. Kamu percaya bahwa ekspresi diri adalah cara terbaik untuk terhubung dengan dunia.",
    traits: ["Kreatif", "Ekspresif", "Visioner", "Bersemangat"],
    traitColors: ["#ffd9b8", "#f9c6d5", "#d6c9f8", "#b8f0e0"],
  },
  E: {
    emoji: "🔭",
    title: "The Thinker",
    subtitle: "Si Pemikir",
    desc: "Pikiranmu adalah labirin yang indah. Kamu tidak puas dengan jawaban permukaan — kamu ingin memahami *mengapa* dan *bagaimana* di balik segalanya. Kecerdasanmu dan kedalaman analisismu adalah hadiah yang tidak semua orang punya.",
    traits: ["Analitis", "Mendalam", "Kritis", "Objektif"],
    traitColors: ["#bde3f9", "#d6c9f8", "#b8f0e0", "#ffd9b8"],
  }
};

/* ─── STATE ─── */
let currentQ = 0;
let answers  = {};    // { questionIndex: { scores: {A,B,C,D,E} } }
let scores   = { A: 0, B: 0, C: 0, D: 0, E: 0 };
let sliderVal = 5;    // temp store for current slider value

/* ─── DOM refs ─── */
const screens = {
  splash:   document.getElementById("screen-splash"),
  question: document.getElementById("screen-question"),
  result:   document.getElementById("screen-result"),
};

/* ─── SCREEN TRANSITIONS ─── */
function showScreen(name) {
  const current = document.querySelector(".screen.active");
  const next    = screens[name];
  if (!next || next === current) return;

  if (current) {
    current.classList.add("exit-up");
    setTimeout(() => { current.classList.remove("active","exit-up"); }, 380);
  }

  next.classList.add("enter-from-bottom");
  requestAnimationFrame(() => {
    next.classList.add("active");
    setTimeout(() => next.classList.remove("enter-from-bottom"), 380);
  });
}

/* ─── PROGRESS COMPONENT ─── */
function updateProgress(index, total) {
  const pct = ((index) / total) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-label").textContent = `${index + 1} / ${total}`;
}

/* ─── QUESTION RENDERER ─── */
function renderQuestion(index) {
  const q    = QUESTIONS[index];
  const card = document.getElementById("question-card");

  // Animate card out
  card.classList.add("slide-out-left");

  setTimeout(() => {
    // Update number
    document.getElementById("q-number").textContent = String(index + 1).padStart(2, "0");
    document.getElementById("q-text").textContent   = q.text;

    // Clear options area
    const container = document.getElementById("q-options");
    container.innerHTML = "";

    if (q.type === "choice") {
      renderChoiceOptions(q, index, container);
    } else if (q.type === "slider") {
      renderSliderOption(q, index, container);
    }

    // Update next button visibility
    const nextBtn = document.getElementById("btn-next");
    if (answers[index]) {
      nextBtn.classList.remove("hidden");
    } else {
      nextBtn.classList.add("hidden");
    }

    // Slide card back in
    card.classList.remove("slide-out-left");
    card.classList.add("slide-in");
    setTimeout(() => card.classList.remove("slide-in"), 300);

  }, 260);

  updateProgress(index, QUESTIONS.length);
  document.getElementById("btn-back").style.visibility = index === 0 ? "hidden" : "visible";
}

function renderChoiceOptions(q, qIndex, container) {
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    if (answers[qIndex] && answers[qIndex].optionIndex === i) btn.classList.add("selected");

    btn.innerHTML = `<span class="opt-dot"></span><span>${opt.text}</span>`;

    btn.addEventListener("click", () => {
      // Deselect all
      container.querySelectorAll(".opt-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");

      // Store answer
      answers[qIndex] = { scores: opt.scores, optionIndex: i };

      // Show next button with slight delay for UX
      setTimeout(() => {
        document.getElementById("btn-next").classList.remove("hidden");
      }, 180);
    });

    container.appendChild(btn);
  });
}

function renderSliderOption(q, qIndex, container) {
  const saved = answers[qIndex] ? answers[qIndex].value : 5;
  sliderVal   = saved;

  const pct = (saved / q.max) * 100;

  container.innerHTML = `
    <div class="slider-wrapper">
      <div class="slider-value-display">
        <div class="slider-value-number" id="slider-num">${saved}</div>
        <div class="slider-value-sub">${getSliderLabel(saved, q.max)}</div>
      </div>
      <input
        type="range"
        id="q-slider"
        min="${q.min}"
        max="${q.max}"
        step="1"
        value="${saved}"
        style="--pct: ${pct}%"
      />
      <div class="slider-labels">
        <span>${q.labelMin}</span>
        <span>${q.labelMax}</span>
      </div>
    </div>
  `;

  const slider   = container.querySelector("#q-slider");
  const numDisp  = container.querySelector("#slider-num");
  const subDisp  = container.querySelector(".slider-value-sub");

  slider.addEventListener("input", () => {
    const val = parseInt(slider.value);
    sliderVal  = val;
    numDisp.textContent  = val;
    subDisp.textContent  = getSliderLabel(val, q.max);
    const p = (val / q.max) * 100;
    slider.style.setProperty("--pct", p + "%");

    answers[qIndex] = { scores: q.scoreMap(val), value: val };
    document.getElementById("btn-next").classList.remove("hidden");
  });

  // Pre-fill if already answered
  if (!answers[qIndex]) {
    answers[qIndex] = { scores: q.scoreMap(saved), value: saved };
    document.getElementById("btn-next").classList.remove("hidden");
  }
}

function getSliderLabel(val, max) {
  const pct = val / max;
  if (pct <= 0.2)  return "Hampir tidak pernah";
  if (pct <= 0.4)  return "Jarang";
  if (pct <= 0.6)  return "Kadang-kadang";
  if (pct <= 0.8)  return "Sering";
  return "Hampir selalu";
}

/* ─── NAVIGATION ─── */
function goNext() {
  if (!answers[currentQ]) return;

  if (currentQ < QUESTIONS.length - 1) {
    currentQ++;
    renderQuestion(currentQ);
  } else {
    // Quiz done — calculate & show result
    calculateResult();
    showScreen("result");
  }
}

function goBack() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion(currentQ);
  }
}

/* ─── SCORE CALCULATION ─── */
function calculateResult() {
  scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  Object.values(answers).forEach(ans => {
    if (ans && ans.scores) {
      Object.entries(ans.scores).forEach(([cat, val]) => {
        scores[cat] += val;
      });
    }
  });

  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  renderResult(winner);
  saveToStorage(winner);
}

/* ─── RESULT RENDERER ─── */
function renderResult(key) {
  const r = RESULTS[key];

  document.getElementById("result-badge").textContent = r.emoji;
  document.getElementById("result-title").textContent = r.title;
  document.getElementById("result-desc").textContent  = r.desc;

  const traitsEl = document.getElementById("result-traits");
  traitsEl.innerHTML = r.traits.map((t, i) => `
    <span class="trait-pill" style="
      background: ${r.traitColors[i]}40;
      border-color: ${r.traitColors[i]};
      color: #1a1523;
    ">${t}</span>
  `).join("");
}

/* ─── SHARE ─── */
function handleShare() {
  const text = `Aku dapat hasil ${RESULTS[getTopCategory()].title} di Lumina Quiz! ✨ Coba juga kamu 💕`;
  if (navigator.share) {
    navigator.share({ title: "Lumina Quiz", text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      const toast = document.getElementById("share-toast");
      toast.classList.remove("hidden");
      setTimeout(() => toast.classList.add("hidden"), 3000);
    });
  }
}

function getTopCategory() {
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

/* ─── RESTART ─── */
function restart() {
  currentQ = 0;
  answers  = {};
  scores   = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  localStorage.removeItem("lumina-progress");
  renderQuestion(0);
  showScreen("question");
}

/* ─── localStorage persistence ─── */
function saveToStorage(winner) {
  localStorage.setItem("lumina-progress", JSON.stringify({
    currentQ, answers, scores, winner, done: true
  }));
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem("lumina-progress");
    if (!raw) return false;
    const data = JSON.parse(raw);

    if (data.done && data.winner) {
      scores  = data.scores;
      answers = data.answers;
      renderResult(data.winner);
      showScreen("result");
      return true;
    }

    if (data.currentQ != null) {
      currentQ = data.currentQ;
      answers  = data.answers || {};
      scores   = data.scores  || { A: 0, B: 0, C: 0, D: 0, E: 0 };
      renderQuestion(currentQ);
      showScreen("question");
      return true;
    }
  } catch (_) { /* ignore */ }
  return false;
}

/* ─── EVENT LISTENERS ─── */
document.getElementById("btn-start").addEventListener("click", () => {
  renderQuestion(0);
  showScreen("question");
});

document.getElementById("btn-next").addEventListener("click", goNext);
document.getElementById("btn-back").addEventListener("click", goBack);
document.getElementById("btn-share").addEventListener("click", handleShare);
document.getElementById("btn-restart").addEventListener("click", restart);

/* Keyboard support */
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && screens.question.classList.contains("active")) goNext();
  if (e.key === "ArrowLeft" && screens.question.classList.contains("active")) goBack();
  if (e.key === "ArrowRight" && screens.question.classList.contains("active")) goNext();
});

/* ─── INIT ─── */
(function init() {
  const resumed = loadFromStorage();
  if (!resumed) {
    screens.splash.classList.add("active");
  }
})();

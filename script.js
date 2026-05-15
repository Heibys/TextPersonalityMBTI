/* =============================================
   MBTI PERSONALITY SCANNER — script.js
   Vanilla JS, no framework
   ============================================= */

// =============================================
// DATA: PERTANYAAN QUIZ
// Setiap pertanyaan memiliki dimensi (E/I, S/N, T/F, J/P)
// dan skor A/B yang menambah ke sisi kiri/kanan dimensi
// =============================================
const SESSIONS = [
  {
    id: 1,
    label: "Sesi 1/4",
    title: "Energi & Sosial",
    dimension: "EI",
    questions: [
      {
        text: "Saat baterai sosial kamu habis setelah nongkrong seharian, kamu...",
        a: "Langsung kabur ke kamar dan mode airplane ON selama 48 jam",
        b: "Tetap di sana demi lore — siapa tau ada drama baru",
        scoreA: "I", scoreB: "E"
      },
      {
        text: "Kalau ada pesta dan kamu nggak kenal siapa-siapa, reaksi pertama kamu...",
        a: "Scan ruangan, cari pojok nyaman, teman = HP",
        b: "Langsung cari orang paling random dan mulai ngobrol",
        scoreA: "I", scoreB: "E"
      },
      {
        text: "Notifikasi group chat 999+ kamu anggap sebagai...",
        a: "Side quest yang nggak wajib diselesaikan",
        b: "Konten gratis, scroll sampai bosen",
        scoreA: "I", scoreB: "E"
      },
      {
        text: "Hari idealmu di weekend adalah...",
        a: "Di kasur, headphones on, tidak terdistraksi",
        b: "Keluar, ketemu orang, konten berlimpah",
        scoreA: "I", scoreB: "E"
      },
      {
        text: "Kalau ada project group, kamu biasanya...",
        a: "Bagian yang kerja sendiri diem-diem trus hasilnya bagus",
        b: "Yang organize semua orang dan ngomong paling banyak",
        scoreA: "I", scoreB: "E"
      },
    ]
  },
  {
    id: 2,
    label: "Sesi 2/4",
    title: "Cara Otak Kamu Jalan",
    dimension: "SN",
    questions: [
      {
        text: "Kamu lebih sering hidup di...",
        a: "Realita — ini, sekarang, faktual",
        b: "Kepala sendiri — skenario alternate universe nonstop",
        scoreA: "S", scoreB: "N"
      },
      {
        text: "Saat ngasih petunjuk arah, kamu bilang...",
        a: "Belok kiri di lampu merah, 200m, gedung biru",
        b: "Ntar ngerti sendiri kok, ikutin feeling aja",
        scoreA: "S", scoreB: "N"
      },
      {
        text: "Kalau lihat awan berbentuk unik, kamu...",
        a: "\"Oh, awan.\" (lanjut aktivitas)",
        b: "Dua puluh menit kemudian masih mikirin artinya",
        scoreA: "S", scoreB: "N"
      },
      {
        text: "Buku favorit kamu lebih condong ke...",
        a: "How-to, self-help, biografi, hal nyata",
        b: "Sci-fi, fantasy, alternate history, anything fictional",
        scoreA: "S", scoreB: "N"
      },
      {
        text: "Kamu percaya pada...",
        a: "Data, fakta, pengalaman terbukti",
        b: "Intuisi, firasat, 'kayaknya gitu deh'",
        scoreA: "S", scoreB: "N"
      },
    ]
  },
  {
    id: 3,
    label: "Sesi 3/4",
    title: "Logic vs Heart",
    dimension: "TF",
    questions: [
      {
        text: "Teman curhat ke kamu soal masalah. Kamu otomatis...",
        a: "Langsung kasih solusi step-by-step yang logis",
        b: "Dengerin dulu, validasi perasaannya, baru saran",
        scoreA: "T", scoreB: "F"
      },
      {
        text: "Ada drama di grup, kamu...",
        a: "Analisa situasi dari semua sisi kayak FBI profiler",
        b: "Udah kebawa feeling dan kasian sama yang terlibat",
        scoreA: "T", scoreB: "F"
      },
      {
        text: "Keputusan besar kamu buat berdasarkan...",
        a: "Pro-con list, data, logika — perasaan belakangan",
        b: "Gut feeling + 'apakah ini feels right?'",
        scoreA: "T", scoreB: "F"
      },
      {
        text: "Orang kasih kritik ke kamu, kamu...",
        a: "Proses secara objektif, evaluasi valid atau nggak",
        b: "Mungkin sedikit ke-feel, tapi coba pahami maksudnya",
        scoreA: "T", scoreB: "F"
      },
      {
        text: "Saat film favorit kamu berakhir sad, kamu...",
        a: "\"Plot devicenya masuk akal sih.\" (nggak nangis)",
        b: "Nangis bahkan 3 hari kemudian masih kepikiran",
        scoreA: "T", scoreB: "F"
      },
    ]
  },
  {
    id: 4,
    label: "Sesi 4/4",
    title: "Hidup & Chaos Management",
    dimension: "JP",
    questions: [
      {
        text: "Deadline menurutmu adalah...",
        a: "Tanggal wajib yang harus dikejar — udah dicicil dari hari pertama",
        b: "Alarm motivasi terbaik yang Tuhan ciptakan",
        scoreA: "J", scoreB: "P"
      },
      {
        text: "Tasmu/kamarmu biasanya dalam kondisi...",
        a: "Organized — setiap barang ada tempatnya",
        b: "Chaos yang cuma kamu yang ngerti sistemnya",
        scoreA: "J", scoreB: "P"
      },
      {
        text: "Liburan idealmu adalah...",
        a: "Itinerary detail H-2 bulan, booking udah semua",
        b: "Berangkat, tiba, baru googling 'tempat makan enak di sini'",
        scoreA: "J", scoreB: "P"
      },
      {
        text: "Kalau ada rencana yang tiba-tiba berubah, kamu...",
        a: "Sedikit (atau sangat) terganggu, butuh menyesuaikan ulang",
        b: "Fine aja, fleksibel — malah sering lebih seru",
        scoreA: "J", scoreB: "P"
      },
      {
        text: "Akhir pekan produktifmu artinya...",
        a: "Semua to-do list tercoret, rumah bersih, tidur tepat waktu",
        b: "Tiga tab baru terbuka, satu proyek dimulai, nggak ada yang selesai",
        scoreA: "J", scoreB: "P"
      },
    ]
  }
];

// =============================================
// DATA: MBTI PROFILES (16 tipe)
// =============================================
const MBTI_DATA = {
  INTJ: {
    tagline: "The Mastermind Who Hates Smalltalk",
    desc: "Kamu punya rencana untuk segalanya — termasuk bagaimana cara menghindari pesta ulang tahun. Otak kamu jalan kayak server 24/7: selalu proses, selalu strategi. Sayangnya output-nya sering tersimpan dalam kepala sendiri.",
    quote: "\"Dunia bakal lebih efisien kalau orang-orang dengerin aku.\"",
    strengths: ["Strategis level grandmaster", "Mandiri banget", "Visi jangka panjang solid", "Decisif"],
    weaknesses: ["Bisa keliatan arogan", "Intoleran terhadap inefficiency", "Workaholic tersembunyi", "Terlalu kritis"],
    vibe: "Light Yagami kalau nggak jadi villain • Satu-satunya di grup yang punya backup plan"
  },
  INTP: {
    tagline: "The Sleep-Deprived Scientist",
    desc: "Otak kamu nggak punya tombol off. 3AM dan kamu masih deep-dive di Wikipedia tentang topik yang nggak ada hubungannya sama kehidupan. Kamu suka teori, konsep, dan debat intelektual lebih dari kebanyakan hal di dunia ini.",
    quote: "\"Terlalu pintar untuk tidur tepat waktu.\"",
    strengths: ["Analitis dan kritis", "Kreatif dalam problem-solving", "Objektif", "Penasaran banget"],
    weaknesses: ["Prokrastinasi elite", "Susah eksekusi", "Nggak perhatiin perasaan orang", "Living in head 24/7"],
    vibe: "Tab browser 47 sekaligus • Ngomong 'bentar' tapi 3 jam kemudian masih di situ"
  },
  ENTJ: {
    tagline: "The CEO Who Wasn't Asked",
    desc: "Kamu masuk ke ruangan dan tiba-tiba semua orang kerja buat kamu. Bukan karena intimidasi — kamu memang natural leader yang tau cara ngomong biar orang mau ikut. Visimu kuat, eksekusimu lebih kuat.",
    quote: "\"Kalo kamu nggak kasih semua, kasih ke siapa?\"",
    strengths: ["Leadership natural", "Confident level max", "Efisien dan organized", "Visioner"],
    weaknesses: ["Agresif", "Nggak sabaran", "Bisa toxic positivity", "Susah delegasi"],
    vibe: "The main character yang emang layak jadi main character • 5-year plan udah ada di kepala"
  },
  ENTP: {
    tagline: "Chaos With a Point",
    desc: "Kamu suka debat bukan karena kamu yakin kamu benar, tapi karena prosesnya seru. Devil's advocate adalah mode default kamu. Ide-idemu datang 10 per menit, eksekusinya... ntar dulu deh.",
    quote: "\"Kalau hidup adalah side quest, kamu ambil semuanya.\"",
    strengths: ["Inovatif", "Quick-witted", "Charming secara intelektual", "Adaptable"],
    weaknesses: ["Nggak fokus", "Argumentatif", "Ide banyak selesai dikit", "Suka challenge orang"],
    vibe: "Plot twist dalam bentuk manusia • Always playing devil's advocate bahkan sama diri sendiri"
  },
  INFJ: {
    tagline: "The Rare Empathetic Mastermind",
    desc: "Kamu bisa ngerti perasaan orang sebelum mereka ngomong. Rare combo: visioner sekaligus empatik. Kamu punya misi besar dalam hidup dan nggak takut fight for it — tapi caranya soft dan meaningful.",
    quote: "\"Aku nggak banyak ngomong, tapi pas ngomong, dengerin.\"",
    strengths: ["Empati tinggi", "Visioner", "Principled", "Kreatif dan insightful"],
    weaknesses: ["Perfeksionis berlebihan", "Burnout mode sering", "Susah open up", "Sensitif"],
    vibe: "Therapist tapi nggak certified • Udah tau ending cerita sebelum kamu cerita"
  },
  INFP: {
    tagline: "The Dreamer With Unfinished Drafts",
    desc: "Kamu punya dunia dalam kepala yang lebih vivid dari realita. Folder 'nanti jadi' penuh sama ide, tulisan, dan projek yang menunggu momentum yang tepat. Idealis kelas berat dengan empati tanpa batas.",
    quote: "\"Aku nggak galau, aku sedang emotionally processing.\"",
    strengths: ["Empatik dan caring", "Kreatif tinggi", "Autentik", "Loyal ke nilai-nilai"],
    weaknesses: ["Terlalu idealistik", "Self-critical level dewa", "Avoidant konflik", "Mood-dependent"],
    vibe: "Punya journal tapi jarang diisi • Nangis pas dengerin lagu yang relate"
  },
  ENFJ: {
    tagline: "The Mom Friend Who Has A Plan",
    desc: "Kamu lahir buat connect orang. Natural facilitator yang bisa baca room, tau siapa yang butuh diperhatiin, dan bikin semua orang ngerasa dihargai. Kamu punya agenda — tapi agendanya emang untuk kebaikan bersama.",
    quote: "\"Aku yakin kamu bisa, percaya deh sama aku.\"",
    strengths: ["Charismatic dan inspiratif", "Empatik", "Organized", "Reliable"],
    weaknesses: ["Terlalu idealistik soal orang", "Neglect diri sendiri", "Susah tegur balik", "Approval-seeking"],
    vibe: "Tipe yang kasih semangat ke semua orang tapi lupa istirahat sendiri"
  },
  ENFP: {
    tagline: "Chaos With Good Intentions",
    desc: "Energimu menular ke semua orang di ruangan. Kamu bisa ngobrolin apa aja dengan siapa aja dan genuinely excited. Kelemahannya: semuanya menarik perhatianmu, jadi fokus sering jadi korban pertama.",
    quote: "\"Besok pasti aku mulai — aku serius kali ini.\"",
    strengths: ["Energetic dan enthusiastic", "Kreatif", "Empati tinggi", "Spontan dan fun"],
    weaknesses: ["Banyak mulai sedikit selesai", "Overthinker soal relasi", "Nggak suka rutinitas", "Overthinking"],
    vibe: "Main character energy tanpa script • 'Tau nggak sih' tapi beneran tau"
  },
  ISTJ: {
    tagline: "The Responsible One Nobody Asked To Be",
    desc: "Kamu reliable, dan semua orang tau itu. Kalau ada yang butuh sesuatu dikerjain bener — mereka datang ke kamu. Tradisi dan struktur bukan cuma preference, itu cara kamu make sense of the world.",
    quote: "\"Udah aku list semua kemungkinannya dari semalam.\"",
    strengths: ["Dependable banget", "Organized", "Patient", "Principled"],
    weaknesses: ["Resist perubahan", "Workaholic", "Terlalu rigid", "Susah ekspresif"],
    vibe: "Udah buat to-do list untuk besok sejak 3 hari lalu • Bawa charger cadangan"
  },
  ISFJ: {
    tagline: "The Silent Support System",
    desc: "Kamu selalu ada buat orang lain — bahkan sebelum mereka minta. Kamu inget detail kecil tentang semua orang yang kamu peduli, dan itu bukan kebetulan. Kamu emang memerhatikan.",
    quote: "\"Nggak papa kok, yang penting kamu baik-baik aja.\"",
    strengths: ["Caring dan loyal", "Perhatian ke detail", "Reliable", "Hardworking"],
    weaknesses: ["Susah bilang no", "Sering diabaikan kebutuhannya", "Resist perubahan", "Overprotective"],
    vibe: "Yang inget ulang tahun semua orang • Tapi sering lupa hari ulang tahun sendiri"
  },
  ESTJ: {
    tagline: "The Manager of Everything, Even If Unofficial",
    desc: "Kamu tau cara ngejalanin sesuatu dengan benar, dan kamu nggak malu bilang itu. Order, struktur, dan sistem bukan cuma tools — itu nilai hidup. Orang mungkin kadang lelah, tapi nggak bisa deny hasilnya bagus.",
    quote: "\"Kalau nggak ada yang mau jadi leader, aku aja.\"",
    strengths: ["Organized dan efisien", "Trustworthy", "Dedicated", "Strong leadership"],
    weaknesses: ["Infleksibel", "Judgemental", "Workaholic", "Kurang empati"],
    vibe: "Yang kirim meeting recap bahkan untuk hangout biasa • 'Kita harus lebih terstruktur'"
  },
  ESFJ: {
    tagline: "The Social Glue of Every Group",
    desc: "Kamu yang bikin grup tetap connected. Inisiatif gathering, inget siapa lagi ulang tahun, mastiin semua orang ngerasa included — itu kamu. Kamu thrive when people are happy.",
    quote: "\"Yuk kita hangout lagi, udah lama banget!\"",
    strengths: ["Hangat dan caring", "Loyal", "Social skills top tier", "Organized"],
    weaknesses: ["Need approval", "Terlalu take things personally", "Gossip magnet", "Resist kritik"],
    vibe: "Yang organize acara reuni padahal nggak diminta • Semua orang suka, nggak ada yang tau kenapa"
  },
  ISTP: {
    tagline: "The Fix-It Guy Who Doesn't Talk Much",
    desc: "Kamu observer, bukan performer. Kamu bisa mecahin masalah yang bikin orang lain pusing dalam waktu setengahnya — diam-diam tanpa drama. Logis, cool, dan nggak perlu validasi siapapun.",
    quote: "\"Aku udah fix itu tadi. Nggak ada yang nanya sih.\"",
    strengths: ["Practical dan resourceful", "Cool under pressure", "Independen", "Fleksibel"],
    weaknesses: ["Susah ekspresi emosi", "Nggak suka commitment", "Bisa keliatan cuek", "Egois kadang"],
    vibe: "Yang bisa benerin motor tapi nggak bisa ngomong perasaan • Quiet confidence unlocked"
  },
  ISFP: {
    tagline: "The Aesthetic Soul With Hidden Depth",
    desc: "Kamu artist dalam berbagai bentuk. Sensitif sama keindahan, suara, warna, cerita — dan kamu ekspresi itu semua dengan caramu sendiri. Orang sering salah baca kamu karena kamu nggak banyak ngomong tentang diri sendiri.",
    quote: "\"Ini nggak ada vibe-nya.\"",
    strengths: ["Artistik dan kreatif", "Empati tinggi", "Adaptable", "Loyal ke orang dekat"],
    weaknesses: ["Avoidant konflik ekstrem", "Susah long-term planning", "Overly sensitive", "Moody"],
    vibe: "Foto-fotonya aesthetic tapi nggak punya caption yang pas • Pilih feeling over logic"
  },
  ESTP: {
    tagline: "The Risk-Taker Who Figures It Out Mid-Air",
    desc: "Kamu action dulu, pikir belakangan — dan somehow selalu works out. Energimu tinggi, adaptasimu cepat, dan boredom adalah musuhmu. Kamu best ketika situation butuh improvisasi cepat.",
    quote: "\"Gampang itu, langsung gas aja dulu.\"",
    strengths: ["Bold dan percaya diri", "Adaptable", "Practical", "Charming dan fun"],
    weaknesses: ["Impulsif", "Risk-blind", "Nggak sabar", "Bisa kurang sensitif"],
    vibe: "Selalu tau cara keluar dari situasi apapun • 'Nggak ada yang impossible' bukan cuma quote"
  },
  ESFP: {
    tagline: "The Walking Serotonin Dispenser",
    desc: "Kamu adalah alasan orang mau dateng ke acara itu. Spontan, hangat, dan genuinely suka bikin orang senang. Hidup buat kamu adalah tentang moment — bukan planning, bukan past, tapi right now.",
    quote: "\"Yaudah enjoy aja dulu, ntar diurusin.\"",
    strengths: ["Fun dan entertaining", "Spontan", "Warm dan caring", "Adaptable"],
    weaknesses: ["Susah fokus jangka panjang", "Avoidant masalah serius", "Impulsif", "Need attention"],
    vibe: "Main karakter di film road trip • 'Hidup terlalu pendek untuk boring'"
  }
};

// =============================================
// STATE
// =============================================
let userName = "";
let currentSession = 0;   // 0–3
let currentQ = 0;         // index dalam session
let globalQ = 0;          // total pertanyaan yang sudah dijawab
let scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
let clickCount = 0;       // untuk easter egg
let clickTimer = null;
let easterShown = false;

// Total pertanyaan
const TOTAL_QUESTIONS = SESSIONS.reduce((sum, s) => sum + s.questions.length, 0);

// =============================================
// CANVAS BACKGROUND (particle animation)
// =============================================
(function initCanvas() {
  const canvas = document.getElementById("bg-canvas");
  const ctx    = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(60, Math.floor(W * H / 14000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Radial glow centers
    const glows = [
      { x: W * 0.2, y: H * 0.3, r: 300, c: "rgba(108,127,255,0.06)" },
      { x: W * 0.8, y: H * 0.7, r: 250, c: "rgba(168,85,247,0.05)" },
      { x: W * 0.5, y: H * 0.5, r: 200, c: "rgba(125,249,255,0.03)" },
    ];
    glows.forEach(g => {
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, g.c);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    });

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(108,127,255,${p.alpha})`;
      ctx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,127,255,${0.06 * (1 - d/120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener("resize", () => { resize(); createParticles(); });
})();

// =============================================
// SCREEN NAVIGATION
// =============================================
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });
  const target = document.getElementById(id);
  // brief delay for transition
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      target.classList.add("active");
    });
  });
}

// =============================================
// EASTER EGG (spam detection)
// =============================================
function trackClick() {
  clickCount++;
  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => { clickCount = 0; }, 1500);

  if (clickCount >= 7 && !easterShown) {
    easterShown = true;
    document.getElementById("easter-egg").classList.remove("hidden");
  }
}

document.getElementById("easter-close").addEventListener("click", () => {
  document.getElementById("easter-egg").classList.add("hidden");
  easterShown = false;
  clickCount = 0;
});

// =============================================
// INTRO SCREEN
// =============================================
document.getElementById("btn-start").addEventListener("click", function() {
  trackClick();
  const input = document.getElementById("user-name").value.trim();
  if (!input) {
    document.getElementById("user-name").placeholder = "Isi namamu dulu ya!";
    document.getElementById("user-name").style.borderBottomColor = "#ff6b6b";
    return;
  }
  userName = input;
  // Save to localStorage
  localStorage.setItem("mbti_name", userName);
  // Reset scores
  scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
  currentSession = 0;
  currentQ = 0;
  globalQ = 0;

  showScreen("screen-quiz");
  document.getElementById("quiz-name").textContent = userName;
  loadQuestion();
});

// =============================================
// QUIZ LOGIC
// =============================================
function loadQuestion() {
  const session = SESSIONS[currentSession];
  const q       = session.questions[currentQ];

  // Update progress
  const pct = Math.round((globalQ / TOTAL_QUESTIONS) * 100);
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("progress-label").textContent = `${globalQ} / ${TOTAL_QUESTIONS}`;

  // Session info
  document.getElementById("session-label").textContent = session.label;
  document.getElementById("session-title").textContent = session.title;

  // Question number (padded)
  const qNum = String(globalQ + 1).padStart(2, "0");
  document.getElementById("q-number").textContent = `Pertanyaan ${qNum}`;

  // Question text & choices
  document.getElementById("q-text").textContent = q.text;
  document.getElementById("choice-a-text").textContent = q.a;
  document.getElementById("choice-b-text").textContent = q.b;

  // Reset choice buttons
  const card = document.getElementById("question-card");
  card.classList.remove("slide-out", "slide-in");

  document.getElementById("choice-a").classList.remove("selected", "wrong");
  document.getElementById("choice-b").classList.remove("selected", "wrong");
  document.getElementById("choice-a").disabled = false;
  document.getElementById("choice-b").disabled = false;
}

function answerQuestion(choice) {
  trackClick();

  const session = SESSIONS[currentSession];
  const q       = session.questions[currentQ];
  const score   = (choice === "A") ? q.scoreA : q.scoreB;

  // Add score
  scores[score]++;

  // Visual feedback
  const btnA = document.getElementById("choice-a");
  const btnB = document.getElementById("choice-b");

  if (choice === "A") {
    btnA.classList.add("selected");
    btnB.classList.add("wrong");
  } else {
    btnB.classList.add("selected");
    btnA.classList.add("wrong");
  }

  btnA.disabled = true;
  btnB.disabled = true;

  // Animate card out, then load next
  setTimeout(() => {
    const card = document.getElementById("question-card");
    card.classList.add("slide-out");

    setTimeout(() => {
      advanceQuestion();
    }, 280);
  }, 350);
}

function advanceQuestion() {
  const session = SESSIONS[currentSession];
  currentQ++;
  globalQ++;

  const card = document.getElementById("question-card");
  card.classList.remove("slide-out");
  card.classList.add("slide-in");

  if (currentQ >= session.questions.length) {
    // Move to next session
    currentSession++;
    currentQ = 0;

    if (currentSession >= SESSIONS.length) {
      // All done — go to loading
      showLoadingScreen();
      return;
    }
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      loadQuestion();
      const card2 = document.getElementById("question-card");
      card2.classList.remove("slide-in");
    });
  });
}

// Bind choice buttons
document.getElementById("choice-a").addEventListener("click", () => answerQuestion("A"));
document.getElementById("choice-b").addEventListener("click", () => answerQuestion("B"));

// =============================================
// LOADING SCREEN
// =============================================
const LOADING_MSGS = [
  "Menganalisis trauma, humor, dan kebiasaan overthinking...",
  "Menghitung rasio tab browser yang terbuka...",
  "Scanning pola reply chat kamu...",
  "Mendeteksi level anxiety vs confidence...",
  "Validasi apakah kamu tipe yang skip cutscene...",
  "Crosschecking dengan database 7 miliar manusia...",
  "Menghitung berapa kali kamu bilang 'sebentar lagi'...",
  "AI sedang bergosip tentang kamu...",
  "Generating hasil yang 'mengejutkan'...",
  "Finalisasi kepribadian kamu...",
];

function showLoadingScreen() {
  showScreen("screen-loading");

  const loadingBar  = document.getElementById("loading-bar");
  const loadingText = document.getElementById("loading-text");
  const loadingPct  = document.getElementById("loading-percent");

  let progress  = 0;
  let msgIndex  = 0;
  let textTimer = null;

  function nextMsg() {
    loadingText.style.opacity = "0";
    setTimeout(() => {
      msgIndex = (msgIndex + 1) % LOADING_MSGS.length;
      loadingText.textContent = LOADING_MSGS[msgIndex];
      loadingText.style.opacity = "1";
    }, 300);
    textTimer = setTimeout(nextMsg, 900);
  }

  loadingText.textContent = LOADING_MSGS[0];
  textTimer = setTimeout(nextMsg, 900);

  const interval = setInterval(() => {
    progress += Math.random() * 3.5 + 0.5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      clearTimeout(textTimer);
      // Show result after short pause
      setTimeout(() => {
        showResult();
      }, 600);
    }
    loadingBar.style.width  = progress + "%";
    loadingPct.textContent  = Math.floor(progress) + "%";
  }, 60);
}

// =============================================
// COMPUTE MBTI TYPE
// =============================================
function computeMBTI() {
  const e_or_i = scores.E >= scores.I ? "E" : "I";
  const s_or_n = scores.S >= scores.N ? "S" : "N";
  const t_or_f = scores.T >= scores.F ? "T" : "F";
  const j_or_p = scores.J >= scores.P ? "J" : "P";
  return e_or_i + s_or_n + t_or_f + j_or_p;
}

// =============================================
// SHOW RESULT SCREEN
// =============================================
function showResult() {
  const type    = computeMBTI();
  const profile = MBTI_DATA[type];

  // Save to localStorage
  localStorage.setItem("mbti_result", type);

  // Fill DOM
  document.getElementById("result-greeting").textContent = "Hey,";
  document.getElementById("result-username").textContent = userName;
  document.getElementById("result-type").textContent     = type;
  document.getElementById("result-tagline").textContent  = `${type} — ${profile.tagline}`;
  document.getElementById("result-quote").textContent    = profile.quote;
  document.getElementById("result-desc").textContent     = profile.desc;
  document.getElementById("vibe-text").textContent       = profile.vibe;

  // Strengths & Weaknesses
  const strengthsList = document.getElementById("result-strengths");
  const weaknessList  = document.getElementById("result-weaknesses");
  strengthsList.innerHTML = "";
  weaknessList.innerHTML  = "";
  profile.strengths.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    strengthsList.appendChild(li);
  });
  profile.weaknesses.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    weaknessList.appendChild(li);
  });

  // Stats bars
  const statsGrid = document.getElementById("stats-grid");
  statsGrid.innerHTML = "";

  const dims = [
    { left: "E", right: "I", label: "Ekstravert / Introvert" },
    { left: "S", right: "N", label: "Sensing / iNtuition" },
    { left: "T", right: "F", label: "Thinking / Feeling" },
    { left: "J", right: "P", label: "Judging / Perceiving" },
  ];

  dims.forEach(dim => {
    const lScore = scores[dim.left];
    const rScore = scores[dim.right];
    const total  = lScore + rScore || 1;
    const lPct   = Math.round((lScore / total) * 100);
    const rPct   = 100 - lPct;

    const dominant = lScore >= rScore ? dim.left : dim.right;
    const isLeft   = dominant === dim.left;

    const item = document.createElement("div");
    item.className = "stat-item";
    item.innerHTML = `
      <div class="stat-label">${dim.label}</div>
      <div class="stat-bar-wrap">
        <div class="stat-bar" data-width="${isLeft ? lPct : rPct}%"></div>
      </div>
      <div class="stat-values">
        <span class="${isLeft ? 'dominant' : ''}">${dim.left} ${lPct}%</span>
        <span class="${!isLeft ? 'dominant' : ''}">${dim.right} ${rPct}%</span>
      </div>
    `;
    statsGrid.appendChild(item);
  });

  // Show result screen
  showScreen("screen-result");

  // Animate stat bars after screen appears
  setTimeout(() => {
    document.querySelectorAll(".stat-bar").forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
    // Launch confetti
    launchConfetti();
  }, 400);
}

// =============================================
// CONFETTI EFFECT
// =============================================
function launchConfetti() {
  // Create canvas for confetti
  let cvs = document.getElementById("confetti-canvas");
  if (!cvs) {
    cvs = document.createElement("canvas");
    cvs.id = "confetti-canvas";
    document.body.appendChild(cvs);
  }
  cvs.width  = window.innerWidth;
  cvs.height = window.innerHeight;
  const ctx = cvs.getContext("2d");

  const colors = ["#6c7fff","#a855f7","#7df9ff","#ffffff","#ff6b6b","#6bffb8"];
  const pieces = [];

  for (let i = 0; i < 100; i++) {
    pieces.push({
      x: Math.random() * cvs.width,
      y: Math.random() * cvs.height - cvs.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 14 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 6,
      alpha: 1
    });
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    pieces.forEach(p => {
      p.y   += p.vy;
      p.x   += p.vx;
      p.rot += p.rotV;
      if (frame > 80) p.alpha -= 0.015;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x + p.w/2, p.y + p.h/2);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 160) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, cvs.width, cvs.height);
  }
  draw();
}

// =============================================
// SHARE RESULT
// =============================================
document.getElementById("btn-share").addEventListener("click", () => {
  const type    = localStorage.getItem("mbti_result") || "???";
  const profile = MBTI_DATA[type];
  const tagline = profile ? profile.tagline : "";
  const text    = `Hasil MBTI Scanner-ku: ${type} — ${tagline}\n${profile ? profile.quote : ''}\n\nCoba juga di MBTI Personality Scanner!`;

  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById("share-toast");
    toast.classList.remove("hidden");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
    setTimeout(() => toast.classList.add("hidden"), 3000);
  }).catch(() => {
    alert("Salin manual ya:\n\n" + text);
  });
});

// =============================================
// RETRY
// =============================================
document.getElementById("btn-retry").addEventListener("click", () => {
  // Reset state
  scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
  currentSession = 0;
  currentQ       = 0;
  globalQ        = 0;
  clickCount     = 0;
  easterShown    = false;

  // Reset progress bar
  document.getElementById("progress-bar").style.width = "0%";

  showScreen("screen-intro");

  // Prefill name
  document.getElementById("user-name").value = localStorage.getItem("mbti_name") || "";
});

// =============================================
// INIT: check localStorage for returning user
// =============================================
(function init() {
  const savedName = localStorage.getItem("mbti_name");
  if (savedName) {
    document.getElementById("user-name").value = savedName;
  }
})();

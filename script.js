// =============================================
// EDIT BAGIAN INI: isi biodata dan 4 narasi kamu
// =============================================
const materials = [
  {
    day: 1,
    title: "Cerita Tentang HMSI",
    presenter: "Nabil Nur Fauzan & Syukri Mar-am, S.Kom",
    category: "DAY 01 / PLANET 01",
    body: `HMSI atau Himpunan Mahasiswa Sistem Informasi merupakan organisasi yang menjadi wadah bagi mahasiswa Sistem Informasi untuk saling berkomunikasi, menyampaikan aspirasi, serta memperoleh berbagai informasi yang berkaitan dengan kehidupan akademik maupun non-akademik. HMSI dibentuk pada 23 Juli 2016 dan memiliki peran sebagai sarana komunikatif, akomodatif, serta penghubung dalam berbagai kegiatan mahasiswa. Melalui HMSI, mahasiswa juga dapat memperoleh informasi mengenai berbagai kesempatan dan kegiatan, salah satunya informasi mengenai lomba-lomba yang dapat mendukung pengembangan kemampuan dan pengalaman mahasiswa.`
  },
  {
    day: 1,
    title: "Sistem Informasi",
    presenter: "Devi Gusmita, S.Kom., M.Kom.",
    category: "DAY 01 / PLANET 02",
    body: `Sistem Informasi merupakan suatu bidang yang memiliki keterkaitan antara teknologi, manajemen, dan bisnis. Dalam penerapannya, Sistem Informasi tidak hanya berkaitan dengan penggunaan teknologi, tetapi juga bagaimana teknologi tersebut dapat mendukung proses manajemen dan kebutuhan bisnis. Selain memahami Sistem Informasi, mahasiswa juga perlu memperhatikan etika dalam berkomunikasi, khususnya ketika menghubungi dosen di lingkungan perkuliahan. Ketika menyampaikan suatu gagasan atau menghubungi dosen, mahasiswa perlu memperhatikan sopan santun, menggunakan bahasa yang baik dan terstruktur, serta menyampaikan pesan pada waktu yang sesuai. Komunikasi dengan dosen sebaiknya dilakukan dengan memperhatikan jam kerja agar menghargai waktu dosen.`
  },
  {
    day: 2,
    title: "Pentingnya Public Speaking",
    presenter: "Irwansyah, S.Sos., CPSP",
    category: "DAY 02 / PLANET 03",
    body: `Public speaking merupakan teknik berbicara yang digunakan untuk menyampaikan suatu informasi atau gagasan sekaligus memengaruhi pendengar di hadapan khalayak ramai atau di depan umum. Kemampuan public speaking tidak hanya bergantung pada apa yang disampaikan, tetapi juga bagaimana seorang pembicara membawa dirinya ketika berhadapan dengan pendengar. Penampilan yang rapi, penggunaan tata bahasa yang terstruktur, kontak mata yang baik, serta gesture ketika berbicara menjadi beberapa hal yang perlu diperhatikan. Dengan memperhatikan unsur-unsur tersebut, pembicara dapat menciptakan suasana komunikasi yang lebih nyaman sehingga pendengar lebih mudah menerima dan mempercayai pesan yang disampaikan.`
  },
  {
    day: 2,
    title: "Psikologi - Kompas Diri",
    presenter: "Fitri Fazrika Sari, M.Psi., Psikolog",
    category: "DAY 02 / PLANET 04",
    body: `Menjaga kesehatan psikologi sangat penting bagi mahasiswa, terutama pada masa transisi dari SMA ke perkuliahan karena budaya belajar dan tekanan yang dihadapi cukup berbeda. Mahasiswa dapat mengalami stres akibat tuntutan perkuliahan, sehingga penting untuk mengenal diri lebih dalam melalui Kompas Jiwa dengan memahami titik balik, modal awal, celah pertumbuhan, potensi diri, dan arah hidup. Dengan memahami diri sendiri, mahasiswa dapat mengelola stres dengan lebih baik, meningkatkan kesejahteraan mental, dan mengembangkan potensi diri secara optimal. Selain itu, mahasiswa juga dapat memanfaatkan sumber daya yang tersedia di kampus, seperti konseling psikologi, untuk mendapatkan dukungan dan bimbingan dalam menghadapi tantangan perkuliahan.`
  }
];

// Starfield canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let stars = [];
let width = 0, height = 0, dpr = 1;
function resizeStarfield() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + "px"; canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(180, Math.floor(width * height / 6500)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    radius: Math.random() * 1.35 + .2, speed: Math.random() * .22 + .04,
    alpha: Math.random() * .65 + .2, phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, width, height);
  for (const star of stars) {
    const shimmer = .55 + Math.sin(time * .001 + star.phase) * .3;
    ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220,226,255,${star.alpha * shimmer})`; ctx.fill();
    star.y += star.speed; star.x -= star.speed * .18;
    if (star.y > height + 3) { star.y = -3; star.x = Math.random() * width; }
    if (star.x < -3) star.x = width + 3;
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeStarfield); resizeStarfield(); requestAnimationFrame(drawStars);

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("galaxy-theme");
if (savedTheme === "light") document.body.classList.add("light");
function updateThemeIcon() {
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☀";
  themeToggle.title = document.body.classList.contains("light") ? "Aktifkan mode gelap" : "Aktifkan mode terang";
}
updateThemeIcon();
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("galaxy-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
});

// Mobile navigation
const navLinks = document.getElementById("navLinks");
document.getElementById("menuToggle").addEventListener("click", () => navLinks.classList.toggle("show"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("show")));

// Catalog: Day 1 / Day 2 navigation
const dayTabs = document.querySelectorAll(".day-tab");
const dayPanels = document.querySelectorAll(".day-panel");
function activateDay(day) {
  dayTabs.forEach(tab => {
    const active = tab.dataset.day === String(day);
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  dayPanels.forEach(panel => {
    const active = panel.dataset.day === String(day);
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
}
dayTabs.forEach(tab => tab.addEventListener("click", () => activateDay(tab.dataset.day)));
activateDay(1);

// Planet-travel narrative modal
const modal = document.getElementById("materialModal");
const modalTitle = document.getElementById("modalTitle");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalPresenter = document.getElementById("modalPresenter");
const modalBody = document.getElementById("modalBody");
const modalPlanet = document.getElementById("modalPlanet");
const modalTravel = document.getElementById("modalTravel");
function openMaterial(index) {
  const item = materials[index];
  modalTitle.textContent = item.title;
  modalEyebrow.textContent = item.category;
  modalPresenter.textContent = `Pemateri: ${item.presenter}`;
  modalBody.textContent = item.body;
  modalPlanet.style.setProperty("--planet-color", ["#8e7bff", "#f79f4d", "#44bae4", "#ffd391"][index]);
  modal.classList.add("traveling");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => modal.classList.remove("traveling"), 850);
}
document.querySelectorAll("[data-material]").forEach(button => {
  button.addEventListener("click", () => openMaterial(Number(button.dataset.material)));
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Static Open to Learn badge — no expand/collapse interaction.
const learningLabel = document.getElementById("learningLabel");
if (learningLabel) learningLabel.textContent = "OPEN TO LEARN";

// Built-in soundtrack. Browsers may block autoplay with sound until the first user gesture.
const audio = document.getElementById("audio");
const musicPlay = document.getElementById("musicPlay");
const trackName = document.getElementById("trackName");
const trackStatus = document.getElementById("trackStatus");
const musicDisc = document.getElementById("musicDisc");
const musicPlayer = document.getElementById("musicPlayer");
const musicHide = document.getElementById("musicHide");
const musicReopen = document.getElementById("musicReopen");
audio.src = "assets/interstellar-focus.mp3";
audio.loop = true;
trackName.textContent = "Interstellar Focus • Your Galaxy";
trackStatus.textContent = "Mencoba memulai otomatis…";
function setPlaying(playing) {
  musicPlay.textContent = playing ? "Ⅱ" : "▶";
  musicPlay.setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik");
  musicDisc.classList.toggle("playing", playing);
  trackStatus.textContent = playing ? "Now playing • Your soundtrack" : "Tekan putar untuk melanjutkan";
}
function tryAutoplay() {
  audio.play().then(() => setPlaying(true)).catch(() => {
    trackStatus.textContent = "Klik sekali untuk memulai soundtrack";
  });
}
window.addEventListener("load", tryAutoplay);
document.addEventListener("pointerdown", () => {
  if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
}, { once: true });
musicPlay.addEventListener("click", () => {
  if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => { trackStatus.textContent = "Soundtrack tidak dapat diputar"; });
  else { audio.pause(); setPlaying(false); }
});
audio.addEventListener("ended", () => setPlaying(false));

// Hide/reopen music player without stopping playback.
musicHide.addEventListener("click", () => { musicPlayer.classList.add("hidden"); musicReopen.classList.add("visible"); });
musicReopen.addEventListener("click", () => { musicPlayer.classList.remove("hidden"); musicReopen.classList.remove("visible"); });

document.getElementById("year").textContent = new Date().getFullYear();

// Highlight navigation section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));


// Scroll reveal: sections and important text gently emerge from below/side as they enter the viewport.
const revealTargets = document.querySelectorAll(
  '.section-heading, .about-grid > *, .bio-note, .bio-content h3, .bio-content > .muted, .skill-list, .inline-link, .day-switcher, .journey-line, .material-card, .contact-panel, footer'
);
revealTargets.forEach((el, index) => {
  el.classList.add('reveal-on-scroll');
  if (el.matches('.about-grid > *')) el.classList.add(index % 2 ? 'reveal-right' : 'reveal-left');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    } else {
      entry.target.classList.remove('is-visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

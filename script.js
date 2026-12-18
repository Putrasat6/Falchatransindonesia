// Konfigurasi Utama
const WA = "6281234567890"; // GANTI dengan nomor WhatsApp Anda (format 62..., tanpa + atau 0 di depan)

const CARS = [
  { n: "Toyota Avanza", c: "MPV", s: 7, t: "Manual / Matic", f: "Bensin", b: "2 koper", p: 350000, col: "#e8e4dc" },
  { n: "Mitsubishi Xpander", c: "MPV", s: 7, t: "Matic", f: "Bensin", b: "3 koper", p: 450000, col: "#9aa7b0" },
  { n: "Toyota Innova Reborn", c: "MPV", s: 7, t: "Matic", f: "Diesel", b: "4 koper", p: 600000, col: "#3a3f45" },
  { n: "Honda Brio", c: "City Car", s: 5, t: "Manual / Matic", f: "Bensin", b: "1 koper", p: 300000, col: "#d65a4a" },
  { n: "Toyota Alphard", c: "Premium", s: 7, t: "Matic", f: "Bensin", b: "4 koper", p: 1800000, col: "#f4f1ea" },
  { n: "Toyota Hiace", c: "Rombongan", s: 14, t: "Manual", f: "Diesel", b: "8 koper", p: 1200000, col: "#f4f1ea" }
];

// Helper Functions
const formatRupiah = (nominal) => `Rp ${nominal.toLocaleString("id-ID")}`;

const createWaLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

function carSVG(col, anim = false) {
  const wheels = [60, 176]
    .map(
      (x) => `
      <circle cx="${x}" cy="86" r="16" fill="#1c2a2c"/>
      <g class="${anim ? "wheel" : ""}">
        <circle cx="${x}" cy="86" r="8" fill="#cfd8d8"/>
        <path d="M${x} 79V93M${x - 7} 86H${x + 7}" stroke="#1c2a2c" stroke-width="2.5"/>
      </g>`
    )
    .join("");

  return `
    <svg viewBox="0 0 240 110" role="img" aria-label="Ilustrasi mobil">
      <ellipse cx="120" cy="96" rx="96" ry="6" fill="rgba(0,0,0,.18)"/>
      <path d="M14 78 Q12 60 34 56 L66 32 Q72 27 82 27 H150 Q162 27 170 34 L198 56 Q226 60 228 78 V86 H14Z" fill="${col}"/>
      <path d="M74 36 H112 V56 H56Z M120 36 H150 Q156 36 160 40 L180 56 H120Z" fill="#bfe9ec" opacity=".95"/>
      <rect x="214" y="66" width="12" height="7" rx="3" fill="#ffe9a3"/>
      <rect x="14" y="68" width="10" height="7" rx="3" fill="#ff7a6b"/>
      ${wheels}
    </svg>`;
}

// Render Hero Car
const heroCarEl = document.getElementById("heroCar");
if (heroCarEl) {
  heroCarEl.innerHTML = `<div class="hero-car">${carSVG("#f4f1ea", true)}</div>`;
}

// Injeksi Keyframes Animasi Pop
const styleEl = document.createElement("style");
styleEl.textContent = `
  @keyframes pop {
    from { opacity: 0; transform: translateY(24px) scale(.96); }
    to { opacity: 1; transform: none; }
  }
`;
document.head.appendChild(styleEl);

// Filter & Render Daftar Mobil
const categories = ["Semua", ...new Set(CARS.map((car) => car.c))];
let currentCategory = "Semua";

const chipsEl = document.getElementById("chips");
const carsBoxEl = document.getElementById("cars");

function renderCars() {
  if (!chipsEl || !carsBoxEl) return;

  chipsEl.innerHTML = categories
    .map(
      (cat) => `
      <button class="chip${cat === currentCategory ? " on" : ""}" data-c="${cat}">
        ${cat}
      </button>`
    )
    .join("");

  const filteredCars = CARS.filter(
    (car) => currentCategory === "Semua" || car.c === currentCategory
  );

  carsBoxEl.innerHTML = filteredCars
    .map(
      (car, i) => `
      <article class="car rv in" style="animation: pop .5s ${i * 0.07}s both">
        <div class="pic">
          <span class="badge">${car.c}</span>
          ${carSVG(car.col, false)}
        </div>
        <div class="body">
          <h3>${car.n}</h3>
          <div class="specs">
            <span>👥 ${car.s} kursi</span>
            <span>⚙️ ${car.t}</span>
            <span>⛽ ${car.f}</span>
            <span>🧳 ${car.b}</span>
          </div>
          <div class="price">
            <div>
              <small>mulai dari</small><br>
              <b>${formatRupiah(car.p)}</b>
            </div>
            <small>/ hari</small>
          </div>
          <a class="btn btn-wa" href="#" data-car="${car.n}">💬 Pesan via WhatsApp</a>
        </div>
      </article>`
    )
    .join("");
}

if (chipsEl) {
  chipsEl.addEventListener("click", (e) => {
    const selectedCategory = e.target.getAttribute("data-c");
    if (selectedCategory) {
      currentCategory = selectedCategory;
      renderCars();
    }
  });
}

renderCars();

// Event Listener Tombol WhatsApp
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-car], a[data-wa]");
  if (!link) return;

  e.preventDefault();

  let msg = link.getAttribute("data-wa");
  const carName = link.getAttribute("data-car");

  if (carName) {
    const carData = CARS.find((item) => item.n === carName);
    if (carData) {
      msg = [
        "Halo Falcha Trans, saya ingin menyewa mobil:",
        `• Mobil: ${carName}`,
        `• Harga: ${formatRupiah(carData.p)} / hari`,
        "",
        "Mohon info ketersediaan.",
        "Tanggal sewa: ...",
        "Layanan (dengan sopir / lepas kunci): ..."
      ].join("\n");
    }
  }

  if (msg) {
    window.open(createWaLink(msg), "_blank", "noopener");
  }
});

// Animasi Scroll Reveal (.rv)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".rv").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

// Animasi Counter Angka ([data-n])
document.querySelectorAll("[data-n]").forEach((el) => {
  const endValue = Number(el.getAttribute("data-n"));
  let startTime = null;

  const counterObserver = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    counterObserver.disconnect();

    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 1500, 1);
      const suffix = progress === 1 && endValue > 100 ? "+" : "";
      el.textContent = `${Math.round(endValue * progress)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      }
    };

    requestAnimationFrame(animateCounter);
  });

  counterObserver.observe(el);
});

// Menu Navigasi Mobile (Burger Menu)
const burger = document.querySelector(".burger");
const menu = document.querySelector(".nav ul");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}


// Yıl otomatik
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------- Tema toggler ---------------- */
const themeKey = 'portfolio-theme';
const htmlEl = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');


const savedTheme = localStorage.getItem(themeKey);
if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
  if (toggleBtn) toggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  htmlEl.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  if (toggleBtn) toggleBtn.textContent = prefersDark ? '☀️' : '🌙';
}

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem(themeKey, next);
    toggleBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

/* ---------------- Mobil menü ---------------- */
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Menüden bir öğe seçildiğinde menüyü kapat
  navList.addEventListener('click', (e) => {
    if (e.target.tagName.toLowerCase() === 'a') {
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------------- Aktif sayfa linki ---------------- */
(function markActiveNav() {
  const links = document.querySelectorAll('.nav-list a');
  if (!links.length) return;
  const path = window.location.pathname;
  const currentPage = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    // Aynı dosya ise aktif
    if (href.endsWith(currentPage)) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();

/* ---------------- Form doğrulama (sadece contact.html'de) ---------------- */
const form = document.getElementById('contactForm');
if (form) {
  const statusEl = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name;
    const email = form.email;
    const message = form.message;

    let valid = true;

    // Hataları temizle
    form.querySelectorAll('.error').forEach(el => el.textContent = '');

    if (!name.value.trim()) {
      name.nextElementSibling.textContent = 'Lütfen adınızı giriniz.';
      valid = false;
    }
    if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
      email.nextElementSibling.textContent = 'Geçerli bir e‑posta giriniz.';
      valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.nextElementSibling.textContent = 'Mesaj en az 10 karakter olmalı.';
      valid = false;
    }

    if (!valid) {
      if (statusEl) statusEl.textContent = 'Eksik/hatalı alanlar var. Lütfen kontrol edin.';
      return;
    }

    // (Simülasyon) Backend yok; kullanıcıya geri bildirim veriyoruz.
    if (statusEl) statusEl.textContent = 'Teşekkürler! Mesajınız gönderildi (simülasyon).';
    form.reset();
  });
}

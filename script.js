// PAGE LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('page-loader').classList.add('hide');
  }, 1800);
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, {passive: true});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// DARK MODE
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const sunIcon = `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`;
const moonIcon = `<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>`;

let dark = localStorage.getItem('theme') === 'dark';

function applyTheme() {
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeIcon.innerHTML = dark ? sunIcon : moonIcon;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

applyTheme();
themeToggle.addEventListener('click', () => {
  dark = !dark;
  applyTheme();
});

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});

reveals.forEach(el => observer.observe(el));

// ACCORDION
function toggleAcc(header) {
  const item = header.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// PRODUCT TABS
function setTab(btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
      window.scrollTo({
        top: target.offsetTop - navH,
        behavior: 'smooth'
      });
    }
  });
});

// STICKY CTA HIDE ON FOOTER
const stickyCta = document.querySelector('.sticky-cta');
const footerEl = document.querySelector('footer');

if (stickyCta && footerEl) {
  window.addEventListener('scroll', () => {
    const footerTop = footerEl.getBoundingClientRect().top;
    stickyCta.style.display = footerTop < window.innerHeight ? 'none' : '';
  }, {passive: true});
}

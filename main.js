/* =====================================================
   V1CT0R SECURITY — SHARED JS
   Three themes: black | dark | light
   Normal system cursor (no custom cursor)
   ===================================================== */

/* ── Anti-FOUC: apply theme before first paint ── */
(function () {
  var t = localStorage.getItem('v1ct0r-theme') || 'black';
  document.documentElement.setAttribute('data-theme', t);
})();

document.addEventListener('DOMContentLoaded', function () {

  /* ══════════════════════════════════════
     THEME SWITCHER
     ══════════════════════════════════════ */
  var THEMES = ['black', 'dark', 'light'];

  function applyTheme(theme) {
    if (!THEMES.includes(theme)) theme = 'black';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('v1ct0r-theme', theme);
    syncAllButtons(theme);
  }

  function syncAllButtons(theme) {
    document.querySelectorAll('.theme-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
  }

  /* Wire up every .theme-btn on the page */
  document.querySelectorAll('.theme-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.dataset.theme);
    });
  });

  /* Initialise to saved/default */
  var saved = localStorage.getItem('v1ct0r-theme') || 'black';
  applyTheme(saved);

  /* ══════════════════════════════════════
     NAVBAR SCROLL
     ══════════════════════════════════════ */
  var navbar = document.querySelector('nav');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ══════════════════════════════════════
     MOBILE HAMBURGER
     ══════════════════════════════════════ */
  var ham = document.getElementById('hamburger');
  var mob = document.getElementById('mobileMenu');
  if (ham && mob) {
    ham.addEventListener('click', function () {
      var open = mob.classList.toggle('open');
      ham.children[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)'  : '';
      ham.children[1].style.opacity   = open ? '0' : '1';
      ham.children[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
    });
  }

  /* ══════════════════════════════════════
     SCROLL REVEAL
     ══════════════════════════════════════ */
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('up');
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
    obs.observe(el);
  });

  /* ══════════════════════════════════════
     PAGE TRANSITIONS
     ══════════════════════════════════════ */
  var trans = document.getElementById('pageTrans');
  if (trans) {
    /* fade in */
    requestAnimationFrame(function () { trans.classList.remove('out'); });
  }

  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#') || href.startsWith('mailto') ||
        href.startsWith('tel')  || href.startsWith('javascript')) return;
    if (link.target === '_blank') return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      var dest = href;
      if (trans) {
        trans.classList.add('out');
        setTimeout(function () { window.location.href = dest; }, 360);
      } else {
        window.location.href = dest;
      }
    });
  });

  /* ══════════════════════════════════════
     SKILL BAR ANIMATION (about page)
     ══════════════════════════════════════ */
  var fillObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('animated');
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-fill').forEach(function (el) {
    fillObs.observe(el);
  });

});

/* ── Close mobile menu (called inline from HTML) ── */
function closeMob() {
  var mob = document.getElementById('mobileMenu');
  var ham = document.getElementById('hamburger');
  if (mob) mob.classList.remove('open');
  if (ham) {
    ham.children[0].style.transform = '';
    ham.children[1].style.opacity   = '1';
    ham.children[2].style.transform = '';
  }
}

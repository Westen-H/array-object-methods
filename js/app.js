document.addEventListener('DOMContentLoaded', () => {
  /* ===============================
     0) TEMA CLARO/OSCURO
  =============================== */
  const body = document.body;
  const btnTheme = document.getElementById('themeButton');
  const THEME_KEY = 'theme'; // 'light' | 'dark'

  function applyTheme(mode) {
    if (mode === 'light') body.classList.add('light');
    else body.classList.remove('light');
    updateButton();
  }

  function updateButton() {
    if (!btnTheme) return;
    const isLight = body.classList.contains('light');
    btnTheme.textContent = isLight ? '🌙' : '☀️';
    btnTheme.title = isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
  }

  const saved = localStorage.getItem(THEME_KEY);
  if (saved) applyTheme(saved);
  else if (window.matchMedia('(prefers-color-scheme: light)').matches)
    applyTheme('light');

  btnTheme?.addEventListener('click', () => {
    const next = body.classList.contains('light') ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  /* ===============================
     1) ACORDEÓN (H2 → .metodos)
  =============================== */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function slideDown(el) {
    el.removeAttribute('hidden');
    if (prefersReduced) return;
    const h = el.scrollHeight;
    el.style.height = '0px';
    el.classList.add('collapsing');
    requestAnimationFrame(() => (el.style.height = h + 'px'));
    el.addEventListener('transitionend', function end() {
      el.classList.remove('collapsing');
      el.style.height = '';
      el.removeEventListener('transitionend', end);
    });
  }

  function slideUp(el) {
    if (prefersReduced) {
      el.setAttribute('hidden', '');
      return;
    }
    const h = el.scrollHeight;
    el.style.height = h + 'px';
    el.classList.add('collapsing');
    requestAnimationFrame(() => (el.style.height = '0px'));
    el.addEventListener('transitionend', function end() {
      el.classList.remove('collapsing');
      el.style.height = '';
      el.setAttribute('hidden', '');
      el.removeEventListener('transitionend', end);
    });
  }

  document.querySelectorAll('section.categoria').forEach(section => {
    const h2 = section.querySelector('h2[data-accordion="group"]');
    const list = section.querySelector('.metodos');
    if (!h2 || !list) return;
    h2.addEventListener('click', () => {
      const isHidden = list.hasAttribute('hidden');
      isHidden ? slideDown(list) : slideUp(list);
    });
  });

  /* ===============================
     2) NAV ACTIVO
  =============================== */
  const nav = document.querySelector('nav[aria-label="Índice"]');
  if (nav) {
    const map = new Map();
    nav.querySelectorAll('a[href^="#"]').forEach(a => {
      const id = a.getAttribute('href').slice(1);
      if (id) map.set(id, a);
    });

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          const id = e.target.id;
          if (!id) return;
          const link = map.get(id);
          if (!link) return;
          if (e.isIntersecting) {
            nav.querySelectorAll('a.active').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
          }
        });
      },
      { root: null, rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    document.querySelectorAll('section.categoria').forEach(sec => io.observe(sec));
  }

  /* ===============================
     3) LIMPIEZA DE EJEMPLOS (sin spans)
  =============================== */
  function plainifyAll() {
    document.querySelectorAll('.block.ejemplo code, pre code').forEach(code => {
      const raw = code.textContent
        .replace(/\r\n/g, '\n')
        .replace(/\u00A0/g, ' ')
        .trimEnd();
      code.textContent = raw;
    });
  }

  plainifyAll();
  requestAnimationFrame(plainifyAll);
  setTimeout(plainifyAll, 80);
});


































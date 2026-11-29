/* Nymyx — cabecera, progreso de lectura y entrada de secciones */
(() => {
  'use strict';

  const head = document.getElementById('head');
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const label = toggle ? toggle.querySelector('.sr-only') : null;
  const bar = document.getElementById('progressBar');

  /* cabecera y barra de progreso */
  let queued = false;

  function paint() {
    const y = window.scrollY;
    head.classList.toggle('is-stuck', y > 10);

    if (bar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, y / scrollable) : 0;
      bar.style.width = (ratio * 100).toFixed(2) + '%';
    }
    queued = false;
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paint();

  /* menú móvil */
  function setNav(open) {
    head.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      setNav(!head.classList.contains('nav-open'));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNav(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && head.classList.contains('nav-open')) {
        setNav(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* entrada de secciones */
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!('IntersectionObserver' in window) || still.matches) {
    items.forEach((item) => item.classList.add('is-in'));
  } else {
    const watcher = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach((item) => watcher.observe(item));
  }

  /* año del pie */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

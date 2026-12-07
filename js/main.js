/* NS profesionalni upravnik – interakcije (bez biblioteka) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Senka ispod navigacije pri skrolu
  const nav = $('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobilni meni
  const burger = $('.burger');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Zatvori meni' : 'Otvori meni');
  };
  burger?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.mmenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Česta pitanja
  $$('.qa button').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.closest('.qa');
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));

  // Koraci: linija se puni pri skrolu, brojevi se pale redom
  const steps = $('.steps');
  const stepEls = steps ? $$('.step', steps) : [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const updateSteps = () => {
    if (!steps) return;
    const r = steps.getBoundingClientRect();
    const start = window.innerHeight * 0.85, end = window.innerHeight * 0.4;
    const p = reduce ? 1 : Math.max(0, Math.min(1, (start - r.top) / (start - end + r.height * 0.5)));
    steps.style.setProperty('--p', p);
    stepEls.forEach((s, i) => s.classList.toggle('on', p >= i / stepEls.length + 0.02));
  };
  window.addEventListener('scroll', () => requestAnimationFrame(updateSteps), { passive: true });
  window.addEventListener('resize', updateSteps); updateSteps();

  // Pojavljivanje sekcija pri skrolu
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));
})();

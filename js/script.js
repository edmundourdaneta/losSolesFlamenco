/* ════════════════════════════════════════════════════════════════════
   LOS SOLES · Tablao Flamenco
   script.js — refined, minimal, restrained.

   01 · Preloader (calm fade)
   02 · Scroll progress
   03 · Navigation (sticky + mobile menu)
   04 · Reveal-on-scroll (IntersectionObserver)
   05 · Testimonial carousel
   06 · Gallery lightbox
   07 · Contact form
   08 · Smooth scroll for anchor links
   09 · Hero scroll fade
   10 · Footer year + video play tease
   ════════════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 01 · PRELOADER ──────────────────────────────────────────── */
  const preloader = $('#preloader');
  function dismissPreloader() {
    if (!preloader) return;
    document.documentElement.classList.add('is-loaded');
    setTimeout(() => preloader.classList.add('is-gone'), 700);
    setTimeout(() => preloader.classList.add('is-removed'), 1700);
  }
  if (document.readyState === 'complete') dismissPreloader();
  else window.addEventListener('load', dismissPreloader);

  /* ── 02 · SCROLL PROGRESS ─────────────────────────────────────── */
  const progressBar = $('#scrollProgress');
  function updateProgress() {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ── 03 · NAVIGATION ──────────────────────────────────────────── */
  const nav = $('#nav');
  const burger = $('#navBurger');
  const mobileMenu = $('#mobileMenu');

  function updateNav() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', () => setMenu(!burger.classList.contains('is-open')));
  $$('.mobile-menu__links a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ── 04 · REVEAL ON SCROLL ────────────────────────────────────── */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const siblings = Array.from(entry.target.parentElement.children).filter(c => c.classList.contains('reveal'));
          const idx = siblings.indexOf(entry.target);
          entry.target.style.setProperty('--rev-delay', `${Math.min(idx * 0.06, 0.36)}s`);
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  /* ── 05 · TESTIMONIAL CAROUSEL ────────────────────────────────── */
  const testiCards = $$('.testi__card');
  const testiDots = $$('.testi__dot');
  let testiIdx = 0;
  let testiTimer = null;

  function setTesti(i) {
    if (!testiCards.length) return;
    testiIdx = (i + testiCards.length) % testiCards.length;
    testiCards.forEach((c, k) => c.classList.toggle('is-active', k === testiIdx));
    testiDots.forEach((d, k) => d.classList.toggle('is-active', k === testiIdx));
  }
  function nextTesti() { setTesti(testiIdx + 1); }
  function prevTesti() { setTesti(testiIdx - 1); }
  function startTestiAuto() {
    stopTestiAuto();
    if (prefersReduce) return;
    testiTimer = setInterval(nextTesti, 8000);
  }
  function stopTestiAuto() { if (testiTimer) { clearInterval(testiTimer); testiTimer = null; } }

  $('#testiNext')?.addEventListener('click', () => { nextTesti(); startTestiAuto(); });
  $('#testiPrev')?.addEventListener('click', () => { prevTesti(); startTestiAuto(); });
  testiDots.forEach(d => d.addEventListener('click', () => {
    setTesti(parseInt(d.dataset.index, 10));
    startTestiAuto();
  }));

  const testiStage = $('.testi__stage');
  if (testiStage && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? startTestiAuto() : stopTestiAuto());
    }, { threshold: 0.3 }).observe(testiStage);
  }
  if (testiStage) {
    let sx = 0, sy = 0;
    testiStage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    testiStage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) nextTesti(); else prevTesti();
        startTestiAuto();
      }
    }, { passive: true });
  }

  /* ── 06 · GALLERY LIGHTBOX ────────────────────────────────────── */
  const tiles = $$('#galleryGrid .g-tile');
  const lightbox = $('#lightbox');
  const lbStage = $('#lightboxStage');
  const lbCaption = $('#lightboxCaption');
  const lbCount = $('#lightboxCount');
  let lbIdx = 0;

  function openLightbox(i) {
    if (!lightbox || !tiles.length) return;
    lbIdx = (i + tiles.length) % tiles.length;
    renderLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function renderLightbox() {
    const tile = tiles[lbIdx];
    if (!tile) return;
    const art = tile.dataset.art;
    const cap = tile.dataset.caption || '';
    lbStage.innerHTML = `<div class="g-tile" data-art="${art}" style="position:absolute;inset:0;cursor:default;"><div class="g-tile__inner"></div></div>`;
    lbCaption.textContent = cap;
    lbCount.textContent = `${String(lbIdx + 1).padStart(2, '0')} · ${String(tiles.length).padStart(2, '0')}`;
  }

  tiles.forEach((t, i) => t.addEventListener('click', () => openLightbox(i)));
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  $('#lightboxNext')?.addEventListener('click', () => { lbIdx = (lbIdx + 1) % tiles.length; renderLightbox(); });
  $('#lightboxPrev')?.addEventListener('click', () => { lbIdx = (lbIdx - 1 + tiles.length) % tiles.length; renderLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % tiles.length; renderLightbox(); }
    if (e.key === 'ArrowLeft')  { lbIdx = (lbIdx - 1 + tiles.length) % tiles.length; renderLightbox(); }
  });
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ── 07 · CONTACT FORM ────────────────────────────────────────── */
  const form = $('#contactForm');
  const note = $('#formNote');
  if (form) {
    $$('.field select, .field input[type="date"], .field input[type="number"]', form).forEach(el => {
      const field = el.closest('.field');
      const sync = () => field.classList.toggle('field--has-value', !!el.value);
      el.addEventListener('change', sync);
      el.addEventListener('input', sync);
      sync();
    });
    $$('.field input[type="text"], .field input[type="email"], .field textarea', form).forEach(el => {
      if (!el.placeholder) el.placeholder = ' ';
    });

    /* Custom number spinner buttons */
    $$('.field--spin', form).forEach(field => {
      const input = field.querySelector('input[type="number"]');
      const up = field.querySelector('.field__spin-btn--up');
      const down = field.querySelector('.field__spin-btn--down');
      if (!input) return;
      const min = input.min !== '' ? parseInt(input.min, 10) : -Infinity;
      const max = input.max !== '' ? parseInt(input.max, 10) : Infinity;
      const step = input.step !== '' && input.step !== 'any' ? parseInt(input.step, 10) || 1 : 1;
      const bump = (dir) => {
        let curr = parseInt(input.value, 10);
        if (isNaN(curr)) curr = min === -Infinity ? 0 : min - dir * step;
        let next = curr + dir * step;
        if (next < min) next = min;
        if (next > max) next = max;
        input.value = next;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      up?.addEventListener('click', () => bump(1));
      down?.addEventListener('click', () => bump(-1));
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const email = (fd.get('email') || '').toString().trim();
      const type = (fd.get('type') || '').toString();
      const i18n = window.LosSolesI18n;
      const tr = (k) => (i18n ? i18n.tr(k) : '');

      if (!name || !email || !type) {
        note.textContent = tr('form.err.req') || 'Please share your name, email and event type to begin.';
        note.style.color = 'var(--terracotta)';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = tr('form.err.mail') || 'Please share a valid email so we can reply.';
        note.style.color = 'var(--terracotta)';
        return;
      }

      note.textContent = tr('form.sending') || 'Sending your enquiry…';
      note.style.color = 'var(--gold-soft)';

      setTimeout(() => {
        const tmpl = tr('form.ok') || 'Thank you, {name}. We will write to you, in person, within one working day.';
        note.textContent = tmpl.replace('{name}', name.split(' ')[0]);
        note.style.color = 'var(--gold)';
        form.reset();
        $$('.field--has-value', form).forEach(f => f.classList.remove('field--has-value'));
      }, 900);
    });
  }

  /* ── 08 · SMOOTH SCROLL ANCHORS ───────────────────────────────── */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const tgt = document.querySelector(id);
      if (!tgt) return;
      e.preventDefault();
      const top = tgt.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: prefersReduce ? 'auto' : 'smooth' });
    });
  });

  /* ── 09 · HERO SCROLL FADE ────────────────────────────────────── */
  const dancer = $('.hero__dancer');
  function heroScroll() {
    const y = window.scrollY;
    if (!dancer) return;
    if (y > window.innerHeight) return;
    dancer.style.opacity = Math.max(0, 0.78 - y / (window.innerHeight * 0.9));
  }
  if (!prefersReduce && dancer) {
    window.addEventListener('scroll', heroScroll, { passive: true });
  }

  /* ── 10 · YEAR + VIDEO PLAY TEASE ─────────────────────────────── */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const videoPlay = $('#videoPlay');
  if (videoPlay) {
    videoPlay.addEventListener('click', () => {
      const poster = $('.video__poster');
      if (!poster) return;
      poster.classList.toggle('is-playing');
      if (!poster.querySelector('[data-soon]')) {
        const i18n = window.LosSolesI18n;
        const noteEl = document.createElement('p');
        noteEl.textContent = (i18n && i18n.tr('vid.soon')) || 'Film coming soon — currently in final colour grade.';
        noteEl.style.cssText = 'position:absolute;left:50%;top:64%;transform:translateX(-50%);font-family:var(--serif);font-style:italic;color:var(--gold-soft);font-size:1rem;z-index:3;letter-spacing:.02em;text-align:center;';
        noteEl.setAttribute('data-soon', 'true');
        noteEl.setAttribute('data-i18n', 'vid.soon');
        poster.appendChild(noteEl);
      }
    });
  }

})();

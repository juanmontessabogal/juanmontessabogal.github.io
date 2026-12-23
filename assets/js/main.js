/* Juan Montes Sabogal — interacciones del portafolio (sin dependencias) */
(() => {
  const doc = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- Idioma ES / EN ---------- */
  const setLang = (lang) => {
    $$('[data-en]').forEach((el) => {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.es;
    });
    $$('[data-en-attr]').forEach((el) => {
      el.dataset.enAttr.split('||').forEach((pair) => {
        const [attr, en] = pair.split('|');
        const key = 'es' + attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
        if (el.dataset[key] === undefined) el.dataset[key] = el.getAttribute(attr) || '';
        el.setAttribute(attr, lang === 'en' ? en : el.dataset[key]);
      });
    });
    doc.lang = lang;
    const t = doc.dataset[lang === 'en' ? 'titleEn' : 'titleEs'];
    if (t) document.title = t;
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    store.set('jm-lang', lang);
  };
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  doc.dataset.titleEs = document.title;
  if (store.get('jm-lang') === 'en') setLang('en');

  /* ---------- Tema claro / oscuro ---------- */
  const themeBtns = $$('.theme-btn');
  const syncTheme = () => {
    const dark = doc.dataset.theme === 'dark';
    themeBtns.forEach((b) => b.setAttribute('aria-pressed', String(dark)));
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0e121a' : '#f6f5f1');
  };
  themeBtns.forEach((b) => b.addEventListener('click', () => {
    doc.dataset.theme = doc.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('jm-theme', doc.dataset.theme);
    syncTheme();
  }));
  syncTheme();

  /* ---------- Header: fondo al bajar y se esconde al seguir bajando ---------- */
  const header = $('.header');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header?.classList.toggle('is-scrolled', y > 16);
    header?.classList.toggle('is-hidden', y > 480 && y > lastY + 4 && !doc.classList.contains('menu-open'));
    if (y < lastY) header?.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // Al navegar con teclado el header siempre se muestra
  header?.addEventListener('focusin', () => header.classList.remove('is-hidden'));

  /* ---------- Menú móvil ---------- */
  const menuBtn = $('.menu-btn');
  const closeMenu = () => { doc.classList.remove('menu-open'); menuBtn?.setAttribute('aria-expanded', 'false'); };
  menuBtn?.addEventListener('click', () => {
    const open = !doc.classList.contains('menu-open');
    doc.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('.mobile-menu a').forEach((a) => a.addEventListener('click', closeMenu));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && doc.classList.contains('menu-open')) { closeMenu(); menuBtn?.focus(); } });

  /* ---------- Revelado al entrar en pantalla ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  $$('.reveal, .fig').forEach((el) => io.observe(el));

  /* ---------- Índice: resalta la sección visible ---------- */
  const navLinks = $$('.nav a[href^="#"]');
  if (navLinks.length) {
    const map = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.removeAttribute('aria-current'));
        map.get(e.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Filtro de proyectos ---------- */
  const chips = $$('.chip');
  const status = $('.filter-status');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    $$('.work').forEach((w) => {
      const on = f === 'all' || w.dataset.cats.split(' ').includes(f);
      w.classList.toggle('is-dim', !on);
      w.querySelector('a')?.setAttribute('tabindex', on ? '0' : '-1');
      if (on) shown++;
    });
    if (status) status.textContent = doc.lang === 'en' ? `${shown} project${shown === 1 ? '' : 's'} shown` : `${shown} proyecto${shown === 1 ? '' : 's'} visible${shown === 1 ? '' : 's'}`;
  }));

  /* ---------- Copiar correo ---------- */
  $$('.copy').forEach((btn) => btn.addEventListener('click', async () => {
    const label = $('.copy__label', btn);
    const prev = label.innerHTML;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.dataset.done = 'true';
      label.textContent = doc.lang === 'en' ? 'Copied ✓' : 'Copiado ✓';
      setTimeout(() => { label.innerHTML = prev; btn.dataset.done = 'false'; }, 1800);
    } catch (e) { location.href = 'mailto:' + btn.dataset.copy; }
  }));

  /* ---------- Barra de progreso de lectura ---------- */
  const bar = $('.progress');
  if (bar) {
    const upd = () => { const h = doc.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    upd();
  }

  /* ---------- Galería a pantalla completa ---------- */
  const lb = $('.lightbox');
  if (lb) {
    const shots = $$('.shot button');
    const img = $('.lightbox__stage img', lb);
    const count = $('.lightbox__count', lb);
    const cap = $('.lightbox__caption', lb);
    let i = 0, lastFocus;
    const show = (n, swap = true) => {
      i = (n + shots.length) % shots.length;
      const b = shots[i];
      const load = () => {
        img.src = b.dataset.full; img.alt = $('img', b).alt;
        count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`;
        cap.textContent = $('figcaption span:last-child', b.parentElement)?.textContent || '';
        img.classList.remove('is-swap');
      };
      if (swap && !reduce) { img.classList.add('is-swap'); setTimeout(load, 180); } else load();
    };
    const open = (n) => {
      lastFocus = document.activeElement;
      show(n, false);
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      doc.style.overflow = 'hidden';
      $('[data-lb="close"]', lb).focus();
    };
    const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); doc.style.overflow = ''; lastFocus?.focus(); };
    shots.forEach((b, n) => b.addEventListener('click', () => open(n)));
    $('[data-lb="close"]', lb).addEventListener('click', close);
    $('[data-lb="prev"]', lb).addEventListener('click', () => show(i - 1));
    $('[data-lb="next"]', lb).addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', (e) => { if (e.target.classList.contains('lightbox__stage')) close(); });
    addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Año del pie ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

/* ============================================================
   BEYOND FITNESS · Interaction layer v2
   ============================================================ */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── Loader ─────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  const hideLoader = () => loader && loader.classList.add('done');
  if (loader) {
    if (document.readyState === 'complete') setTimeout(hideLoader, 500);
    else window.addEventListener('load', () => setTimeout(hideLoader, 500));
    setTimeout(hideLoader, 3500); // safety
  }

  /* ── Navbar scroll state ────────────────────────────── */
  const nav = document.getElementById('nav');
  if (nav) {
    const sync = () => nav.classList.toggle('scrolled', window.scrollY > 24);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  /* ── Mobile sheet menu ──────────────────────────────── */
  const burger = document.getElementById('burger');
  const sheet = document.getElementById('sheet');
  if (burger && sheet) {
    const close = () => {
      burger.classList.remove('open');
      sheet.classList.remove('open');
      document.body.classList.remove('no-scroll');
      burger.setAttribute('aria-expanded', 'false');
    };
    const open = () => {
      burger.classList.add('open');
      sheet.classList.add('open');
      document.body.classList.add('no-scroll');
      burger.setAttribute('aria-expanded', 'true');
    };
    burger.addEventListener('click', () => {
      sheet.classList.contains('open') ? close() : open();
    });
    sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    const mq = window.matchMedia('(min-width: 1024px)');
    mq.addEventListener('change', (e) => { if (e.matches) close(); });
  }

  /* ── Scroll reveal ──────────────────────────────────── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const el = e.target;
        if (el.dataset.delay) el.style.setProperty('--rd', el.dataset.delay + 'ms');
        el.classList.add('in');
        if (el.dataset.staggerChildren) {
          const step = parseInt(el.dataset.staggerChildren, 10) || 80;
          const start = parseInt(el.dataset.staggerStart || 100, 10);
          Array.from(el.children).forEach((c, i) => {
            c.style.setProperty('--rd', start + i * step + 'ms');
            c.classList.add('in');
          });
        }
        revealObs.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObs.observe(el));

  /* ── Animated counters ──────────────────────────────── */
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || 0, 10);
    const duration = parseInt(el.dataset.duration || 1800, 10);
    let started = false;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          const v = (target * eased).toFixed(decimals);
          el.textContent = parseFloat(v).toLocaleString('en-IN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(el);
  });

  /* ── Magnetic buttons (desktop only) ────────────────── */
  if (isFine && !reduce) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const s = parseFloat(el.dataset.magnetic) || 0.22;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * s}px, ${y * s}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ── Cursor glow ────────────────────────────────────── */
  if (isFine && !reduce) {
    const glow = document.getElementById('cursorGlow');
    if (glow) {
      let tx = 0, ty = 0, x = 0, y = 0;
      document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
      const step = () => {
        x += (tx - x) * 0.14;
        y += (ty - y) * 0.14;
        glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        requestAnimationFrame(step);
      };
      step();
    }
  }

  /* ── Service card pointer glow ──────────────────────── */
  document.querySelectorAll('.svc-card').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });

  /* ── FAQ accordion ──────────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      if (isOpen) {
        a.style.maxHeight = '0px';
        item.classList.remove('open');
        q.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── Contact form → WhatsApp ────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const lines = ['name', 'phone', 'goal']
        .map((k) => `${k}: ${data.get(k) || '—'}`)
        .join('\n');
      const msg = encodeURIComponent(
        `Hi Beyond Fitness, I'd like to book a consultation.\n\n${lines}\n\nNotes: ${data.get('message') || '—'}`
      );
      const btn = form.querySelector('button[type="submit"]');
      const originalHTML = btn ? btn.innerHTML : '';
      if (btn) btn.innerHTML = 'Opening WhatsApp…';
      setTimeout(() => {
        window.open(`https://wa.me/919114911432?text=${msg}`, '_blank');
        if (btn) {
          btn.innerHTML = 'Sent ✓';
          setTimeout(() => { btn.innerHTML = originalHTML; form.reset(); }, 2200);
        }
      }, 500);
    });
  }

  /* ── Sheet link stagger index ───────────────────────── */
  document.querySelectorAll('.sheet-link').forEach((el, i) => {
    el.style.setProperty('--i', i);
  });

  /* ── WhatsApp FAB: hide near footer to avoid overlap ── */
  const fab = document.getElementById('fabWa');
  const footerEl = document.querySelector('.footer');
  if (fab && footerEl && 'IntersectionObserver' in window) {
    const fabObs = new IntersectionObserver(
      ([entry]) => fab.classList.toggle('is-hidden', entry.isIntersecting),
      { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
    );
    fabObs.observe(footerEl);
  }

  /* ── Year ───────────────────────────────────────────── */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

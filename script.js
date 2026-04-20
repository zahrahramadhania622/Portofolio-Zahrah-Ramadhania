/* ============================================================
   ZAHRAH RAMADHANIA — PORTFOLIO SCRIPT
   Features: sticky header, active nav, dark mode, mobile nav,
   scroll reveal, skill bars, portfolio filter, contact form,
   smooth scroll, parallax hero text
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. THEME TOGGLE ── */
  const html        = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon   = document.getElementById('theme-icon');

  const savedTheme = localStorage.getItem('zahrah-theme') || 'light';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('zahrah-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'ph ph-moon' : 'ph ph-sun';
  }

  /* ── 2. STICKY HEADER ── */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  }, { passive: true });

  /* ── 3. ACTIVE NAV ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link =>
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`)
    );
  }
  updateActiveNav();

  /* ── 4. MOBILE NAV ── */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  hamburger.addEventListener('click',   () => { mobileNav.classList.add('open');    document.body.style.overflow = 'hidden'; });
  mobileClose.addEventListener('click', () => { mobileNav.classList.remove('open'); document.body.style.overflow = ''; });
  document.querySelectorAll('.mobile-nav-link').forEach(link =>
    link.addEventListener('click', () => { mobileNav.classList.remove('open'); document.body.style.overflow = ''; })
  );

  /* ── 5. SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const parent = entry.target.closest('.portfolio-grid, .soft-skills-grid, .tools-icons, .cert-grid');
      const delay  = parent ? [...parent.children].indexOf(entry.target) * 80 : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }, delay);
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObs.observe(el));

  /* ── 6. SKILL BARS ── */
  const skillItems = document.querySelectorAll('.skill-item');
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const pct  = entry.target.getAttribute('data-pct');
      const fill = entry.target.querySelector('.skill-fill');
      if (fill) setTimeout(() => { fill.style.width = pct + '%'; }, 200);
      skillObs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  skillItems.forEach(item => skillObs.observe(item));

  /* ── 7. PORTFOLIO FILTER ── */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.style.opacity   = '0';
        card.style.transform = 'translateY(12px) scale(.97)';
        setTimeout(() => {
          card.style.display = match ? '' : 'none';
          if (match) requestAnimationFrame(() => {
            card.style.transition = 'opacity .4s, transform .4s';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0) scale(1)';
          });
        }, 200);
      });
    });
  });

  /* ── 8. CONTACT FORM ── */
  const form        = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled  = true;
      btn.innerHTML = '<i class="ph ph-circle-notch"></i> Mengirim...';

      // Simulate async — replace with actual backend fetch
      setTimeout(() => {
        form.reset();
        btn.disabled  = false;
        btn.innerHTML = '<i class="ph ph-paper-plane-tilt"></i> Kirim Pesan';
        formSuccess.classList.add('visible');
        setTimeout(() => formSuccess.classList.remove('visible'), 5000);
      }, 1600);
    });
  }

  /* ── 9. SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0);
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  /* ── 10. HERO PARALLAX ── */
  const heroBgText = document.querySelector('.hero-bg-text');
  const heroBlobs  = document.querySelectorAll('.blob');

  if (heroBgText) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${y * 0.18}px))`;
      heroBlobs.forEach((blob, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        blob.style.transform = `translate(${dir * y * 0.04}px, ${y * 0.06}px)`;
      });
    }, { passive: true });
  }

});

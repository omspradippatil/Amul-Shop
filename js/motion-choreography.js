/**
 * Shree Laxmi Amul Shopiee — GSAP Motion Choreography & Tactile 3D Interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  initScrollUI();
  initLiveStoreStatus();
  initCurrentYear();
  init3DCardTilt();
  initMagneticControls();
  initFlavorPills();
  initAtelierLightbox();
  initGSAPChoreography();
});

function isReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initScrollUI() {
  const navWrap = document.querySelector('.atelier-nav-wrap');
  const progressBar = document.querySelector('.scroll-progress-bar');
  const backToTop = document.getElementById('back-to-top');

  const updateScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (navWrap) {
      navWrap.classList.toggle('scrolled', y > 24);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }
    if (backToTop) {
      backToTop.classList.toggle('show', y > 320);
    }
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
    });
  }
}

function initLiveStoreStatus() {
  const statusEls = document.querySelectorAll('[data-store-status]');
  if (!statusEls.length) return;

  try {
    // Compute current time in Asia/Kolkata (IST)
    const now = new Date();
    const istParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: 'numeric',
      minute: 'numeric'
    }).formatToParts(now);

    const hour = Number(istParts.find((p) => p.type === 'hour')?.value ?? 12);
    const isOpen = hour >= 7 && hour < 23;

    statusEls.forEach((el) => {
      const dot = el.querySelector('.live-dot');
      const label = el.querySelector('[data-status-text]');
      if (dot) dot.classList.toggle('closed', !isOpen);
      if (label) {
        label.textContent = isOpen
          ? 'Open Now • Daily 7 AM – 11 PM'
          : 'Closed Now • Opens 7:00 AM Daily';
      }
    });
  } catch {
    // Fallback leaves static HTML text intact
  }
}

function initCurrentYear() {
  const y = document.getElementById('currentYear');
  if (y) y.textContent = String(new Date().getFullYear());
}

function init3DCardTilt() {
  if (isReducedMotion() || !window.matchMedia('(hover: hover)').matches) return;

  const cards = document.querySelectorAll('.card-3d-tilt');
  cards.forEach((card) => {
    let glare = card.querySelector('.card-3d-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'card-3d-glare';
      card.appendChild(glare);
    }

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotY = (px - 0.5) * 9;
      const rotX = (0.5 - py) * 9;

      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave, { passive: true });
  });
}

function initMagneticControls() {
  if (isReducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
  if (typeof gsap === 'undefined') return;

  const targets = document.querySelectorAll('.btn-magnetic');
  targets.forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.22);
      yTo((e.clientY - r.top - r.height / 2) * 0.22);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
  });
}

function initFlavorPills() {
  const pills = document.querySelectorAll('[data-flavor-key]');
  if (!pills.length) return;

  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const key = btn.getAttribute('data-flavor-key');
      if (window.Creamery3D && typeof window.Creamery3D.setFlavor === 'function') {
        window.Creamery3D.setFlavor(key);
      }
    });
  });
}

function initAtelierLightbox() {
  const triggers = Array.from(document.querySelectorAll('[data-atelier-lightbox]'));
  if (!triggers.length) return;

  const modal = document.createElement('div');
  modal.className = 'atelier-lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Image preview');
  modal.innerHTML = `
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Close preview"><i class="bi bi-x-lg"></i></button>
    <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>
    <img src="" alt="" />
    <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>
  `;
  document.body.appendChild(modal);

  const imgEl = modal.querySelector('img');
  const closeBtn = modal.querySelector('.lightbox-close');
  const prevBtn = modal.querySelector('.lightbox-prev');
  const nextBtn = modal.querySelector('.lightbox-next');
  let currentIdx = 0;

  const showAt = (idx) => {
    currentIdx = (idx + triggers.length) % triggers.length;
    const target = triggers[currentIdx];
    const src = target.getAttribute('href') || target.dataset.src;
    const alt = target.querySelector('img')?.alt || target.dataset.title || 'Store photo';
    imgEl.src = src;
    imgEl.alt = alt;
  };

  const openAt = (idx) => {
    showAt(idx);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggers.forEach((el, idx) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openAt(idx);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => showAt(currentIdx - 1));
  nextBtn.addEventListener('click', () => showAt(currentIdx + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showAt(currentIdx - 1);
    if (e.key === 'ArrowRight') showAt(currentIdx + 1);
  });
}

function initGSAPChoreography() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Hero Staggered Kinetic Entrance
    const heroItems = document.querySelectorAll('.hero-reveal');
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    const stage = document.querySelector('.hero-3d-stage');
    if (stage) {
      gsap.from(stage, {
        scale: 0.94,
        opacity: 0,
        duration: 1.0,
        ease: 'expo.out',
        clearProps: 'transform,opacity'
      });
    }

    // Scroll-triggered section reveals
    if (typeof ScrollTrigger !== 'undefined') {
      document.querySelectorAll('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Animated Stat Counters
      document.querySelectorAll('[data-count-to]').forEach((el) => {
        const target = Number(el.getAttribute('data-count-to') || 0);
        const suffix = el.getAttribute('data-count-suffix') || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          }
        });
      });
    }
  });
}

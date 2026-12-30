/* ==========================================================================
   PUMEN SHIPPING AND LOGISTICS PVT. LTD. — Interactive Engine
   Adapts 21st.dev patterns:
     - Header Navbar + Sheet Drawer (ln-dev7/header-17, karthikmudunuri/header-02)
     - Bento Grid Cursor Spotlight (my/bento-grid)
     - Scroll Animated Timeline (ibrandify/scroll-timeline)
     - Contact Form Validation & States (kevingirelli/contact-form)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initRevealObserver();
  initBentoSpotlight();
  initScrollTimeline();
  initNetworkSelector();
  initExportGallery();
  initContactForm();
  initCopyButtons();
});

/* 1. Sticky Navbar + Active Link Highlight */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const updateNav = () => {
    if (window.scrollY > 36) {
      navbar.classList.remove('at-top');
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('at-top');
    }

    let currentId = '';
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}

/* Mobile Sheet Menu */
function initMobileDrawer() {
  const openBtn = document.getElementById('mobileMenuOpen');
  const closeBtn = document.getElementById('mobileMenuClose');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  const drawer = document.getElementById('mobileDrawer');
  const drawerLinks = drawer ? drawer.querySelectorAll('a') : [];

  if (!openBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  openBtn.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
  drawerLinks.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
    }
  });
}

/* 2. Scroll Reveal Observer */
function initRevealObserver() {
  const els = document.querySelectorAll('.reveal-up');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* 3. Bento Grid Cursor Spotlight (21st.dev my/bento-grid) */
function initBentoSpotlight() {
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (!canHover) return;

  const cards = document.querySelectorAll('.bento-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
    });
  });
}

/* 4. Scroll Animated Timeline (21st.dev ibrandify/scroll-timeline) */
function initScrollTimeline() {
  const container = document.getElementById('logisticsTimeline');
  const progressBar = document.getElementById('timelineProgress');
  const items = document.querySelectorAll('.timeline-item');

  if (!container || !progressBar || items.length === 0) return;

  const handleScroll = () => {
    const rect = container.getBoundingClientRect();
    const triggerPoint = window.innerHeight * 0.58;
    const totalHeight = rect.height || 1;
    const scrolledPast = triggerPoint - rect.top;
    const progress = Math.max(0, Math.min(1, scrolledPast / totalHeight));

    progressBar.style.height = `${(progress * 100).toFixed(2)}%`;

    items.forEach((item, index) => {
      const itemThreshold = index / (items.length - 1 || 1);
      if (progress >= itemThreshold - 0.08) {
        item.classList.add('is-active');
      } else {
        item.classList.remove('is-active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* 6. Global Logistics Network Corridor Selector */
function initNetworkSelector() {
  const buttons = document.querySelectorAll('.corridor-btn');
  const detailTitle = document.getElementById('corridorDetailTitle');
  const detailDesc = document.getElementById('corridorDetailDesc');
  const detailTransit = document.getElementById('corridorDetailTransit');
  const routeGroups = document.querySelectorAll('.route-group');
  const portGroups = document.querySelectorAll('.port-group');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const corridorData = {
    europe: {
      title: 'India ↔ Europe & UK',
      desc: 'Maritime trade lane connecting Indian west & south coast gateways via Suez and the Mediterranean to Northern European and UK ports.'
    },
    middleeast: {
      title: 'India ↔ Middle East & Red Sea',
      desc: 'Regional maritime connections linking Indian Ocean gateways with Arabian Gulf and Red Sea ports.'
    },
    fareast: {
      title: 'India ↔ Far East & ASEAN',
      desc: 'Eastbound maritime lanes connecting Indian gateways through Southeast Asia to major East Asian ports.'
    },
    americas: {
      title: 'India ↔ North & South America',
      desc: 'Long-haul ocean corridors linking India with major East Coast, Gulf Coast, West Coast, and South American ports.'
    }
  };

  const animateRoutes = (group) => {
    if (reducedMotion || !group) return;
    group.querySelectorAll('.trade-route-line').forEach((path) => {
      if (typeof path.getTotalLength !== 'function') return;
      const len = path.getTotalLength();
      path.style.transition = 'none';
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      path.getBoundingClientRect();
      path.style.transition = 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
      path.style.strokeDashoffset = '0';
    });
  };

  const selectRegion = (key) => {
    buttons.forEach((b) => {
      const active = b.getAttribute('data-corridor') === key;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    const data = corridorData[key];
    if (data && detailTitle && detailDesc && detailTransit) {
      detailTitle.textContent = data.title;
      detailDesc.textContent = data.desc;
      detailTransit.textContent = 'Transit times vary by carrier, routing, service availability and destination.';
    }

    routeGroups.forEach((rg) => {
      const match = rg.getAttribute('data-route-group') === key;
      rg.classList.toggle('is-active', match);
      if (match) animateRoutes(rg);
    });

    portGroups.forEach((pg) => {
      pg.classList.toggle('is-active', pg.getAttribute('data-port-group') === key);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectRegion(btn.getAttribute('data-corridor'));
    });
  });

  const initialActive = document.querySelector('.route-group.is-active');
  if (initialActive) animateRoutes(initialActive);
}

/* 7. India's Major Export Products Horizontal Gallery */
function initExportGallery() {
  const viewport = document.getElementById('exportGalleryViewport');
  const prevBtn = document.getElementById('exportPrevBtn');
  const nextBtn = document.getElementById('exportNextBtn');
  const counterEl = document.getElementById('exportCounter');
  const progressFill = document.getElementById('exportProgressFill');
  if (!viewport) return;

  const cards = viewport.querySelectorAll('.export-card');
  const total = cards.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isDragging = false;
  let isHovering = false;
  let isTouching = false;
  let inView = false;
  let startX = 0;
  let startScrollLeft = 0;
  let autoRaf = null;

  const updateUI = () => {
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const ratio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    const currentIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));

    if (counterEl) {
      counterEl.textContent = `${String(currentIdx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (progressFill) {
      progressFill.style.width = `${Math.max(8, ratio * 100).toFixed(1)}%`;
    }
    if (prevBtn) prevBtn.disabled = viewport.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = viewport.scrollLeft >= maxScroll - 4;
  };

  const stepScroll = (direction) => {
    const cardWidth = cards[0] ? cards[0].offsetWidth + 20 : 312;
    const step = window.innerWidth >= 1024 ? cardWidth * 2 : cardWidth;
    viewport.scrollBy({ left: direction * step, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  if (prevBtn) prevBtn.addEventListener('click', () => stepScroll(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepScroll(1));

  viewport.addEventListener('scroll', updateUI, { passive: true });
  window.addEventListener('resize', updateUI, { passive: true });

  // Mouse drag-to-scroll
  viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    isDragging = true;
    startX = e.clientX;
    startScrollLeft = viewport.scrollLeft;
    viewport.classList.add('is-dragging');
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    viewport.scrollLeft = startScrollLeft - dx;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  viewport.addEventListener('mouseenter', () => { isHovering = true; });
  viewport.addEventListener('mouseleave', () => { isHovering = false; });
  viewport.addEventListener('touchstart', () => { isTouching = true; }, { passive: true });
  viewport.addEventListener('touchend', () => { setTimeout(() => { isTouching = false; }, 1200); }, { passive: true });

  // Very gentle idle drift when visible and not interacted with
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
    }, { threshold: 0.25 });
    obs.observe(viewport);

    const drift = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (inView && !isDragging && !isHovering && !isTouching && maxScroll > 0) {
        if (viewport.scrollLeft < maxScroll - 1) {
          viewport.scrollLeft += 0.35;
        } else {
          viewport.scrollLeft = 0;
        }
      }
      autoRaf = requestAnimationFrame(drift);
    };
    autoRaf = requestAnimationFrame(drift);
  }

  updateUI();
}

/* 8. Contact Form Validation & Submission */
function initContactForm() {
  const form = document.getElementById('pumenContactForm');
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (!form || !statusBox || !submitBtn) return;

  const setFieldError = (id, message) => {
    const input = document.getElementById(id);
    const err = document.getElementById(`${id}Error`);
    if (input) input.classList.toggle('error', Boolean(message));
    if (err) err.textContent = message || '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusBox.className = 'form-status';
    statusBox.textContent = '';

    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('workEmail').value.trim();
    const service = document.getElementById('serviceType').value.trim();
    const message = document.getElementById('cargoDetails').value.trim();

    let valid = true;
    setFieldError('fullName', '');
    setFieldError('workEmail', '');
    setFieldError('cargoDetails', '');

    if (name.length < 2) {
      setFieldError('fullName', 'Please enter your full name.');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('workEmail', 'Please enter a valid business email address.');
      valid = false;
    }
    if (message.length < 10) {
      setFieldError('cargoDetails', 'Please share brief shipment or route details (min 10 characters).');
      valid = false;
    }

    if (!valid) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Dispatching Enquiry...';

    setTimeout(() => {
      const refId = `PMN-${Math.floor(100000 + Math.random() * 900000)}`;
      statusBox.className = 'form-status success';
      statusBox.innerHTML = `<strong>Enquiry Received (${refId})</strong> — Thank you, ${escapeHtml(name)}. Our ${escapeHtml(service)} desk will respond to <strong>${escapeHtml(email)}</strong> within 2 business hours.`;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 650);
  });
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        // Clipboard fallback ignored silently
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

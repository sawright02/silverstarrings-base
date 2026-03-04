/* ==============================================
   Silver Star Ring Co. — app.js
   Navigation · Scroll animations · Form · PWA
   ============================================== */

'use strict';

/* ─── DOM refs ───────────────────────────────── */
const nav        = document.getElementById('main-nav');
const menuBtn    = document.getElementById('menu-btn');
const navLinks   = document.getElementById('nav-links');
const navOverlay = document.getElementById('nav-overlay');
const heroIcon   = document.querySelector('.hero-icon');

/* ─── Navigation — scroll state ─────────────── */
function onScroll() {
  // Frosted glass nav after 20px
  nav.classList.toggle('scrolled', window.scrollY > 20);

  // Subtle parallax on hero icon
  if (heroIcon) {
    const y = window.scrollY * 0.055;
    heroIcon.style.transform = `translateY(${y}px)`;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

/* ─── Navigation — mobile menu ───────────────── */
function openMenu() {
  navLinks.classList.add('open');
  navOverlay.classList.add('active');
  menuBtn.classList.add('active');
  menuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navLinks.classList.remove('open');
  navOverlay.classList.remove('active');
  menuBtn.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', () => {
  navLinks.classList.contains('open') ? closeMenu() : openMenu();
});

navOverlay.addEventListener('click', closeMenu);

// Close on any nav-link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
});

/* ─── Smooth scroll — anchor links ───────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();

    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─── Reveal on scroll — IntersectionObserver ── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
);

revealEls.forEach(el => observer.observe(el));

/* ─── Contact form ───────────────────────────── */
const contactForm    = document.getElementById('contact-form');
const formSuccessEl  = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;

    // Loading state
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    // Simulate async send (replace with real fetch to your endpoint)
    setTimeout(() => {
      contactForm.style.opacity = '0';
      contactForm.style.transform = 'translateY(-8px)';
      contactForm.style.transition = 'opacity 0.35s ease, transform 0.35s ease';

      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccessEl.classList.add('active');
      }, 350);
    }, 1100);
  });
}

/* ─── Product card — hover sound (visual only) ─ */
// Subtle scale pulse on card focus for accessibility
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('focusin', () => {
    card.style.transform = 'translateY(-6px)';
    card.style.boxShadow = '0 20px 60px rgba(30, 23, 16, 0.13)';
  });
  card.addEventListener('focusout', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });
});

/* ─── Active nav link on scroll ─────────────── */
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -40% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));

/* ─── Marquee — pause on reduced motion ─────── */
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const marqueeTrack = document.querySelector('.marquee-track');

function applyMotionPreference(mq) {
  if (marqueeTrack) {
    marqueeTrack.style.animationPlayState = mq.matches ? 'paused' : 'running';
  }
}
if (mediaQuery.addEventListener) {
  mediaQuery.addEventListener('change', applyMotionPreference);
}
applyMotionPreference(mediaQuery);

/* ─── PWA — Service Worker registration ─────── */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then(reg => {
        console.log('[SW] Registered:', reg.scope);
      })
      .catch(err => {
        console.warn('[SW] Registration failed:', err);
      });
  });
}

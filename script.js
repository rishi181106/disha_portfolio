/* ============================================================
   DISHA NAHATA — PORTFOLIO
   Interactions & Animations (Performance Optimized)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Navigation ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Navbar scroll effect (optimized with rAF) ---
  const navbar = document.querySelector('.navbar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // --- Active nav link tracking ---
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinksAll.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  });

  sections.forEach(section => sectionObserver.observe(section));

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.05
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Smooth scroll for contents cards ---
  const NAVBAR_HEIGHT = 80;

  document.querySelectorAll('.contents-card').forEach(card => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-target');
      if (target) {
        const section = document.querySelector(target);
        if (section) {
          // Step 1: Instant jump near target (triggers lazy image loading)
          const roughTop = section.getBoundingClientRect().top + window.pageYOffset - NAVBAR_HEIGHT;
          window.scrollTo({ top: roughTop, behavior: 'instant' });

          // Step 2: After layout settles (images claim space), smooth scroll to exact position
          setTimeout(() => {
            const exactTop = section.getBoundingClientRect().top + window.pageYOffset - NAVBAR_HEIGHT;
            window.scrollTo({ top: exactTop, behavior: 'smooth' });
          }, 150);
        }
      }
    });
  });

  // --- Parallax effect on hero logo (optimized with rAF) ---
  const heroLogo = document.querySelector('.hero-logo');
  if (heroLogo) {
    let parallaxTicking = false;

    window.addEventListener('scroll', () => {
      if (!parallaxTicking) {
        requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          if (scrolled < window.innerHeight) {
            heroLogo.style.transform = `translate3d(0, ${scrolled * 0.3}px, 0)`;
          }
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }

  // --- Progressive Image Loading ---
  // Use IntersectionObserver to load images only when near viewport
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        // Decode image off main thread for smoother rendering
        if (img.decode) {
          img.decode().then(() => {
            img.classList.add('loaded');
          }).catch(() => {
            img.classList.add('loaded');
          });
        } else {
          img.classList.add('loaded');
        }
        imageObserver.unobserve(img);
      }
    });
  }, {
    rootMargin: '200px 0px',  // Start loading 200px before visible
    threshold: 0.01
  });

  lazyImages.forEach(img => {
    // Add fade-in class for smooth appearance
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';

    if (img.complete && img.naturalHeight > 0) {
      img.style.opacity = '1';
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      }, { once: true });
      imageObserver.observe(img);
    }
  });

  // --- Year auto-update in footer ---
  const yearSpan = document.querySelector('.footer-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

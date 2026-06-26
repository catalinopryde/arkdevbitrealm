/* ========================================
   arkdevbitrealm.com - Animations JS
   Scroll reveal, intersection observer
   ======================================== */

(function() {
  'use strict';

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-anim], [data-stagger], .progress').forEach(el => {
      el.classList.add('in-view');
    });
    return;
  }

  const observerOptions = {
    threshold: 0.10,
    rootMargin: '0px 0px -60px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-anim], [data-stagger]').forEach(el => {
    revealObserver.observe(el);
  });

  // Progress bar observer
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.progress').forEach(el => {
    progressObserver.observe(el);
  });

  // Hero parallax (subtle)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');
    const heroOrb = document.querySelector('.hero-orb');

    if (hero && heroVisual && heroOrb) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroOrb.style.transform = 'translate(' + (x * -20) + 'px, ' + (y * -20) + 'px)';
        heroVisual.style.transform = 'perspective(1000px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 5) + 'deg)';
      });

      hero.addEventListener('mouseleave', () => {
        heroOrb.style.transform = '';
        heroVisual.style.transform = '';
      });
    }
  }

  // Scroll-driven hero visual translate
  let ticking = false;
  const updateOnScroll = () => {
    const hero = document.querySelector('.hero');
    if (hero) {
      const scrolled = window.scrollY;
      const heroHeight = hero.offsetHeight;
      if (scrolled < heroHeight) {
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
          const offset = scrolled * 0.15;
          heroVisual.style.setProperty('--scroll-offset', offset + 'px');
        }
      }
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  // Card hover micro-animations
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = 'translateY(-4px) perspective(800px) rotateX(' + (-y * 0.5) + 'deg) rotateY(' + (x * 0.5) + 'deg)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

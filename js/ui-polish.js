/* UI/UX Pro Max enhancements: reading progress, scroll spy, back-to-top,
   staggered day transitions, and smooth budget number tweening. */
(() => {
  'use strict';

  function initialize() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progressBar = document.querySelector('.read-progress');
    const topnav = document.querySelector('header.topnav');
    const backToTop = document.getElementById('backToTop');
    const todayBtn = document.getElementById('todayBtn');
    const navLinks = Array.from(document.querySelectorAll('#mainLinks a[href^="#"]'));

    // 1. Reading progress bar, elevated header & Back-to-Top visibility
    let scrollTick = 0;
    const syncScrollUI = () => {
      scrollTick = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));

      if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', ratio.toFixed(4));
      }
      if (topnav) {
        topnav.classList.toggle('is-scrolled', y > 40);
      }
      if (backToTop) {
        const show = y > 500;
        backToTop.hidden = false;
        backToTop.classList.toggle('is-visible', show);
        backToTop.setAttribute('aria-hidden', String(!show));
        backToTop.tabIndex = show ? 0 : -1;
        if (todayBtn) {
          backToTop.classList.toggle('has-today-btn', !todayBtn.hidden);
        }
      }
    };

    const scheduleScrollUI = () => {
      if (!scrollTick) {
        scrollTick = window.requestAnimationFrame(syncScrollUI);
      }
    };

    window.addEventListener('scroll', scheduleScrollUI, { passive: true });
    window.addEventListener('resize', scheduleScrollUI, { passive: true });
    syncScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
      });
    }

    // 2. Scroll Spy for primary navigation links
    if ('IntersectionObserver' in window && navLinks.length) {
      const sectionByLink = new Map();
      const targets = [];
      for (const link of navLinks) {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        if (section) {
          sectionByLink.set(section, link);
          targets.push(section);
        }
      }

      const setActiveLink = (activeLink) => {
        for (const link of navLinks) {
          const active = link === activeLink;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      };

      const visibleSections = new Map();
      const spy = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSections.set(entry.target, entry.intersectionRatio);
          else visibleSections.delete(entry.target);
        }
        if (!visibleSections.size) return;
        let bestSection = null;
        let bestTop = Infinity;
        for (const section of visibleSections.keys()) {
          const top = Math.abs(section.getBoundingClientRect().top - 120);
          if (top < bestTop) {
            bestTop = top;
            bestSection = section;
          }
        }
        if (bestSection) setActiveLink(sectionByLink.get(bestSection));
      }, { rootMargin: '-18% 0px -60% 0px', threshold: [0, 0.15, 0.5] });

      targets.forEach((section) => spy.observe(section));
    }

    // 3. Staggered day-change transition & mobile day-nav centering
    let firstDayRender = true;
    let switchTimer = 0;
    let lastDayImageSrc = document.getElementById('dayImage')?.getAttribute('src') || '';

    window.addEventListener('hokkaido:daychange', () => {
      if (firstDayRender) {
        firstDayRender = false;
        return;
      }

      if (!reducedMotion.matches) {
        const dayContent = document.querySelector('.day-content');
        if (dayContent) {
          dayContent.classList.remove('is-switching');
          void dayContent.offsetWidth;
          dayContent.classList.add('is-switching');
          clearTimeout(switchTimer);
          switchTimer = window.setTimeout(() => dayContent.classList.remove('is-switching'), 380);
        }

        const steps = document.querySelectorAll('#dayTimeline .time-step');
        steps.forEach((step, index) => {
          step.style.setProperty('--step-index', String(Math.min(index, 8)));
          step.classList.remove('is-day-enter');
          void step.offsetWidth;
          step.classList.add('is-day-enter');
        });

        const dayImage = document.getElementById('dayImage');
        const nextSrc = dayImage?.getAttribute('src') || '';
        if (dayImage && nextSrc && nextSrc !== lastDayImageSrc) {
          lastDayImageSrc = nextSrc;
          dayImage.classList.remove('is-photo-swap');
          void dayImage.offsetWidth;
          dayImage.classList.add('is-photo-swap');
        }
      }

      if (window.innerWidth <= 840) {
        const activeNav = document.querySelector('#dayNav .day-nav.active');
        if (activeNav && typeof activeNav.scrollIntoView === 'function') {
          activeNav.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest'
          });
        }
      }
    });

    // 4. Budget per-person number tweening (does not block print.js)
    const perCost = document.getElementById('perCost');
    if (perCost && 'MutationObserver' in window) {
      const parseNT = (text) => {
        const m = String(text || '').match(/^NT\$([\d,]+)$/);
        return m ? Number(m[1].replace(/,/g, '')) : null;
      };
      const formatNT = (n) => 'NT$' + Math.round(n).toLocaleString('en-US');

      let currentAmount = parseNT(perCost.textContent);
      let targetText = perCost.textContent;
      let tweenFrame = 0;
      let writing = false;

      const finishTween = () => {
        if (tweenFrame) {
          cancelAnimationFrame(tweenFrame);
          tweenFrame = 0;
        }
        if (targetText && perCost.textContent !== targetText) {
          writing = true;
          perCost.textContent = targetText;
          writing = false;
        }
      };

      window.addEventListener('beforeprint', finishTween);

      const budgetObserver = new MutationObserver(() => {
        if (writing) return;
        const nextText = perCost.textContent;
        const nextAmount = parseNT(nextText);
        targetText = nextText;

        if (reducedMotion.matches || nextAmount === null || currentAmount === null || nextAmount === currentAmount) {
          currentAmount = nextAmount;
          return;
        }

        const from = currentAmount;
        const to = nextAmount;
        currentAmount = nextAmount;
        if (tweenFrame) cancelAnimationFrame(tweenFrame);

        const start = performance.now();
        const duration = 260;

        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = from + (to - from) * eased;
          writing = true;
          perCost.textContent = progress >= 1 ? nextText : formatNT(value);
          writing = false;
          if (progress < 1) {
            tweenFrame = requestAnimationFrame(tick);
          } else {
            tweenFrame = 0;
          }
        };

        tweenFrame = requestAnimationFrame(tick);
      });

      budgetObserver.observe(perCost, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();

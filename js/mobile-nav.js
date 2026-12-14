/* Mobile bottom navigation + long-section folding (2026-12-14).
   - Bottom tab bar (5 items) that marks the current group while scrolling.
   - "今天" jumps to today's itinerary during the trip (reuses #todayBtn from app.js).
   - On phones, very long blocks are folded with an "展開" button. Focus, anchor links
     and printing always reveal the full content. */
(() => {
  'use strict';

  const MOBILE = window.matchMedia('(max-width: 767px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const ICONS = {
    today: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.6"/>',
    trip: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z"/><path d="M9 4v14M15 6v14"/>',
    shop: '<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    pay: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    prep: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14.5 9.5H17M14.5 15.5H17"/>'
  };

  // Label, target and the page blocks that count as "inside" this tab.
  const TABS = [
    { key: 'today', label: '今天', href: '#days', sections: ['#days'] },
    { key: 'trip', label: '行程', href: '#routes', sections: ['#routes', '.story', '#realGallery'] },
    { key: 'shop', label: '購物', href: '#discover-hub', sections: ['#discover-hub'] },
    { key: 'pay', label: '支付', href: '#payment-2027', sections: ['#payment-2027', '#budget'] },
    { key: 'prep', label: '準備', href: '#checklist', sections: ['#checklist', '.section.prep'] }
  ];

  // Blocks folded on phones: selector, folded height (px), what the button names.
  const FOLDS = [
    ['#discover-hub .dept-route-card', 760, '完整購物動線'],
    ['#discover-hub .dept-choice-grid', 980, '全部百貨選擇'],
    ['#payment-2027 .pay-card-grid', 1100, '全部信用卡優惠'],
    ['#payment-2027 .pay-coupon-grid', 640, '全部商店優惠券'],
    ['#tax-refund-2027', 900, '退稅與機場購物說明'],
    ['#checklistCategories', 1000, '完整行前清單'],
    ['#dayStayCard', 520, '住宿詳細資訊']
  ];

  function buildBottomNav() {
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', '手機快速導覽');
    nav.innerHTML = TABS.map((t) =>
      `<a href="${t.href}" data-bnav="${t.key}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[t.key]}</svg><span>${t.label}</span></a>`
    ).join('');
    document.body.appendChild(nav);

    const links = Array.from(nav.querySelectorAll('a'));
    const todayBtn = document.getElementById('todayBtn');

    nav.querySelector('[data-bnav="today"]').addEventListener('click', (event) => {
      // During the trip, app.js shows #todayBtn: reuse it to select today and scroll there.
      if (todayBtn && !todayBtn.hidden) {
        event.preventDefault();
        todayBtn.click();
      }
    });

    const groups = TABS.map((t) => ({
      key: t.key,
      els: t.sections.flatMap((s) => Array.from(document.querySelectorAll(s)))
    }));

    let current = '';
    let tick = 0;
    const sync = () => {
      tick = 0;
      const probe = window.innerHeight * 0.35;
      let found = '';
      for (const g of groups) {
        if (g.els.some((el) => {
          const r = el.getBoundingClientRect();
          return r.height > 0 && r.top <= probe && r.bottom > probe;
        })) { found = g.key; break; }
      }
      if (found === current) return;
      current = found;
      for (const a of links) {
        if (a.dataset.bnav === found) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    };
    const schedule = () => { if (!tick) tick = requestAnimationFrame(sync); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hokkaido:daychange', schedule);
    sync();
  }

  const folds = [];

  function setupFolds() {
    for (const [selector, height, label] of FOLDS) {
      const el = document.querySelector(selector);
      if (!el) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mfold-toggle';
      button.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (!el.id) el.id = 'mfold-' + folds.length;
      button.setAttribute('aria-controls', el.id);
      el.after(button);
      const fold = { el, button, height, label, open: false };
      button.addEventListener('click', () => {
        setOpen(fold, !fold.open);
        if (!fold.open) {
          el.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        }
      });
      // Keyboard users never land inside hidden text.
      el.addEventListener('focusin', () => { if (!fold.open && el.classList.contains('mfold')) setOpen(fold, true); });
      folds.push(fold);
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => folds.forEach(refresh));
      folds.forEach((f) => ro.observe(f.el));
    }
    MOBILE.addEventListener('change', () => folds.forEach(refresh));
    folds.forEach(refresh);

    // Anchor links (menu, "退稅新制說明 →", #cts-duty-free-guide) open the fold first.
    const revealHash = (hash) => {
      if (!hash || hash.length < 2) return;
      let target = null;
      try { target = document.querySelector(hash); } catch (_) { return; }
      if (!target) return;
      for (const f of folds) {
        if (!f.open && f.el.classList.contains('mfold') && (f.el === target || f.el.contains(target))) setOpen(f, true);
      }
    };
    document.addEventListener('click', (event) => {
      const a = event.target.closest && event.target.closest('a[href^="#"]');
      if (a) revealHash(a.getAttribute('href'));
    }, true);
    window.addEventListener('hashchange', () => revealHash(location.hash));
    revealHash(location.hash);
    window.addEventListener('beforeprint', () => folds.forEach((f) => setOpen(f, true)));
  }

  function refresh(fold) {
    const { el, button, height } = fold;
    if (!MOBILE.matches) {
      el.classList.remove('mfold');
      button.hidden = true;
      return;
    }
    if (fold.open) return;
    // Only fold when it saves at least about a third of a screen.
    const full = el.scrollHeight;
    const worth = full > height + 260;
    el.style.setProperty('--mfold-h', height + 'px');
    el.classList.toggle('mfold', worth);
    button.hidden = !worth;
    if (worth) button.textContent = '展開' + fold.label;
  }

  function setOpen(fold, open) {
    fold.open = open;
    fold.el.classList.toggle('mfold', !open && MOBILE.matches);
    fold.button.setAttribute('aria-expanded', String(open));
    fold.button.textContent = open ? '收合' + fold.label : '展開' + fold.label;
    if (!open) refresh(fold);
  }

  function init() {
    buildBottomNav();
    setupFolds();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Mobile bottom navigation + long-section folding (2026-12-14, bottom bar reworked 2026-12-16).
   - Bottom bar (5 items) for the trip day: the date (opens a list of the nine days) and
     時程／地圖／美食／購物 of that day. The bar never changes, wherever the reader is
     (ui-ux-pro-max: bottom-nav-limit, navigation-consistency, nav-hierarchy).
     Pre-trip pages (支付、準備、路線、市區百貨) are in the ☰ menu.
   - The header slides away while scrolling down and comes back on scroll up.
   - On phones, very long blocks are folded with an "展開" button. Focus, anchor links
     and printing always reveal the full content. */
(() => {
  'use strict';

  const MOBILE = window.matchMedia('(max-width: 767px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const ICONS = {
    plan: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z"/><path d="M9 4v14M15 6v14"/>',
    food: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 4.5c0 1.5 1 1.5 1 3M13 4.5c0 1.5 1 1.5 1 3"/>',
    shop: '<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };

  // The four parts of the day. "href" is the part's anchor; "tab" opens a 當日探索 tab.
  const TABS = [
    { key: 'plan', label: '時程', href: '#dayTimeline' },
    { key: 'map', label: '地圖', href: '#dd-map-panel' },
    { key: 'food', label: '美食', href: '#dd-primary-tabs', tab: 'dd-tab-food' },
    { key: 'shop', label: '購物', href: '#dd-primary-tabs', tab: 'dd-tab-shopping' }
  ];

  // Blocks folded on phones: selector, folded height (px), what the button names.
  const FOLDS = [
    ['#pay-panel-mobile .pay-coupon-grid', 640, '全部支付情境']
  ];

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
    window.addEventListener('beforeprint', () => {
      folds.forEach((f) => setOpen(f, true));
      document.querySelectorAll('details.ed-disclosure').forEach((d) => { d.open = true; });
    });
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

  // ---- Header, jumps and the trip-day bottom bar (2026-12-16) ----
  const scrollBehavior = () => (reducedMotion.matches ? 'auto' : 'smooth');

  // While a jump is scrolling, the header stays hidden (an upward jump must not bring it back).
  let jumping = 0;
  let setHeaderHidden = () => {};
  const endJump = () => { clearTimeout(jumping); jumping = 0; };
  window.addEventListener('scrollend', () => { if (jumping) setTimeout(endJump, 50); });
  for (const type of ['touchstart', 'wheel', 'keydown']) {
    window.addEventListener(type, () => { if (jumping) endJump(); }, { passive: true });
  }

  // The header slides away on scroll down and comes back on scroll up (phones only).
  function setupHeaderHide() {
    const menu = document.getElementById('mainLinks');
    let hidden = false;
    let lastY = window.scrollY;
    let tick = 0;
    setHeaderHidden = (value) => {
      if (value && (!MOBILE.matches || window.scrollY < 120 || (menu && menu.classList.contains('open')))) value = false;
      if (value === hidden) return;
      hidden = value;
      document.body.classList.toggle('header-hidden', value);
    };
    const sync = () => {
      tick = 0;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (jumping) setHeaderHidden(true);
      else if (dy > 4) setHeaderHidden(true);
      else if (dy < -12 || y < 120) setHeaderHidden(false);
    };
    window.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(sync); }, { passive: true });
    MOBILE.addEventListener('change', () => setHeaderHidden(false));
    document.getElementById('menuBtn')?.addEventListener('click', () => setHeaderHidden(false));
  }

  // Scroll so the target sits near the top (the header hides during the jump on phones).
  function scrollBelowBars(el) {
    if (!el) return;
    let offset = 12;
    if (MOBILE.matches) {
      clearTimeout(jumping);
      jumping = setTimeout(endJump, 3000);
      setHeaderHidden(true);
    } else {
      const header = document.querySelector('body > .topnav');
      if (header) offset += header.getBoundingClientRect().height;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: scrollBehavior() });
  }

  // Open a 當日探索 tab (and a meal tab), then bring it into view.
  function showDiscover(tabId, meal) {
    const tab = document.getElementById(tabId);
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    let target = document.getElementById('dd-primary-tabs');
    if (meal) {
      const mealTab = document.getElementById('dd-meal-tab-' + meal);
      if (mealTab && !mealTab.hidden) {
        if (mealTab.getAttribute('aria-selected') !== 'true') mealTab.click();
        target = document.getElementById('dd-meal-tabs') || target;
      }
    }
    scrollBelowBars(target);
  }

  // Trip data lives in js/app.js (classic script globals).
  const dayIndex = () => ((typeof state !== 'undefined' && Number.isInteger(state.day)) ? state.day : 0);
  const dayCount = () => ((typeof dates !== 'undefined' && dates.length) || 9);
  const dayDate = (i) => ((typeof dates !== 'undefined' && dates[i]) ? dates[i] : '');
  const dayTitle = (i) => { try { return typeof getDay === 'function' ? getDay(i).title : ''; } catch (_) { return ''; } };
  const dayStay = (i) => {
    try {
      const s = typeof getDay === 'function' ? (getDay(i).stay || '').split('｜')[0] : '';
      return s && s !== '—（返台）' ? '住' + s : (i === dayCount() - 1 ? '返台' : '');
    } catch (_) {
      return '';
    }
  };
  const todayIndex = () => (typeof tripDayIndex === 'function' ? tripDayIndex() : -1);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Which part of the day is on screen: plan / map / food / shop, or '' outside #days.
  function currentPart() {
    const probe = Math.min(160, window.innerHeight * 0.3);
    const inside = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top <= probe && r.bottom > probe;
    };
    if (inside(document.getElementById('dd-map-panel'))) return 'map';
    if (inside(document.getElementById('day-discover'))) {
      const food = document.getElementById('dd-tab-food');
      return food && food.getAttribute('aria-selected') === 'true' ? 'food' : 'shop';
    }
    if (inside(document.getElementById('days'))) return 'plan';
    return '';
  }

  function buildDaySheet() {
    const sheet = document.createElement('dialog');
    sheet.className = 'day-sheet';
    sheet.id = 'daySheet';
    sheet.setAttribute('aria-labelledby', 'daySheetTitle');
    sheet.innerHTML =
      '<div class="day-sheet-head"><h2 id="daySheetTitle">選擇日期</h2>' +
      '<button type="button" class="day-sheet-close" aria-label="關閉日期清單">' + svg(ICONS.close) + '</button></div>' +
      '<ol class="day-sheet-list"></ol>';
    document.body.appendChild(sheet);
    const list = sheet.querySelector('.day-sheet-list');

    const close = () => { if (sheet.open) sheet.close(); else sheet.removeAttribute('open'); };
    sheet.querySelector('.day-sheet-close').addEventListener('click', close);
    // A tap on the dimmed area outside the panel closes it.
    sheet.addEventListener('click', (event) => { if (event.target === sheet) close(); });

    list.addEventListener('click', (event) => {
      const button = event.target.closest('[data-sheet-day]');
      if (!button) return;
      const i = Number(button.dataset.sheetDay);
      const part = currentPart();
      close();
      if (i !== dayIndex() && typeof selectDay === 'function') selectDay(i);
      // Wait for the new day's meal tabs and map to finish updating.
      requestAnimationFrame(() => {
        if (part === 'map') openDayMap();
        const target = TABS.find(t => t.key === part)?.href || '#dayTimeline';
        scrollBelowBars(document.querySelector(target));
      });
    });

    return {
      open(opener) {
        const today = todayIndex();
        const current = dayIndex();
        let html = '';
        for (let i = 0; i < dayCount(); i++) {
          const stayTag = dayStay(i);
          const meta = (stayTag ? `<span class="day-sheet-stay">${esc(stayTag)}</span>` : '') +
            (i === today ? '<span class="day-sheet-today">今天</span>' : '');
          html += `<li><button type="button" data-sheet-day="${i}"${i === current ? ' aria-current="date"' : ''}>` +
            `<span class="day-sheet-n">D${i + 1}</span>` +
            `<span class="day-sheet-text"><strong>${esc(dayDate(i))}</strong><small>${esc(dayTitle(i))}</small></span>` +
            `<span class="day-sheet-meta">${meta}</span>` +
            '</button></li>';
        }
        list.innerHTML = html;
        sheet.returnFocusTo = opener;
        if (typeof sheet.showModal === 'function') sheet.showModal();
        else sheet.setAttribute('open', '');
        const selected = list.querySelector('[aria-current]');
        if (selected) {
          selected.focus();
          selected.scrollIntoView({ block: 'nearest' });
        }
      },
      sheet
    };
  }

  function buildBottomNav() {
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', '當日行程導覽');
    nav.innerHTML =
      '<button type="button" class="bnav-day" aria-haspopup="dialog" aria-controls="daySheet">' +
        '<span class="bnav-day-n"></span><span class="bnav-day-d"></span></button>' +
      TABS.map((t) => `<a href="${t.href}" data-bnav="${t.key}">${svg(ICONS[t.key])}<span>${t.label}</span></a>`).join('');
    document.body.appendChild(nav);

    const dayButton = nav.querySelector('.bnav-day');
    const links = Array.from(nav.querySelectorAll('[data-bnav]'));
    const daySheet = buildDaySheet();
    const quick = document.createElement('button');
    quick.type = 'button';
    quick.className = 'quick-day';
    quick.setAttribute('aria-haspopup', 'dialog');
    quick.setAttribute('aria-controls', 'daySheet');
    document.querySelector('.nav-actions')?.prepend(quick);
    quick.addEventListener('click', () => daySheet.open(quick));
    const jump = document.querySelector('.trip-jump');
    jump?.addEventListener('click', () => scrollBelowBars(document.getElementById('dayTimeline')));

    const syncDay = () => {
      const i = dayIndex();
      const date = dayDate(i).split(' ')[0];
      quick.textContent = 'D' + (i + 1) + '　' + dayDate(i);
      quick.setAttribute('aria-label', quick.textContent + '，選擇日期');
      if (jump) jump.querySelector('span').textContent = 'D' + (i + 1) + '　' + date + '　→';
      dayButton.querySelector('.bnav-day-n').textContent = 'D' + (i + 1);
      dayButton.querySelector('.bnav-day-d').textContent = date;
      dayButton.setAttribute('aria-label', `第 ${i + 1} 天 ${date}${i === todayIndex() ? '（今天）' : ''}，選擇日期`);
      dayButton.classList.toggle('is-today', i === todayIndex());
    };
    dayButton.addEventListener('click', () => daySheet.open(dayButton));
    daySheet.sheet.addEventListener('close', () => daySheet.sheet.returnFocusTo?.focus({ preventScroll: true }));

    nav.addEventListener('click', (event) => {
      const a = event.target.closest('[data-bnav]');
      if (!a) return;
      event.preventDefault();
      const item = TABS.find((t) => t.key === a.dataset.bnav);
      if (item.tab) {
        document.getElementById('discover-hub').hidden = true;
        showDiscover(item.tab);
      }
      else {
        if (item.key === 'map') openDayMap();
        scrollBelowBars(document.querySelector(item.href));
      }
    });

    let current = null;
    let tick = 0;
    const sync = () => {
      tick = 0;
      const found = currentPart();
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
    document.getElementById('dd-primary-tabs')?.addEventListener('click', schedule);
    window.addEventListener('hokkaido:daychange', () => { syncDay(); schedule(); });
    syncDay();
    sync();
  }

  // ---- Day map fold (2026-12-16) ----
  // On phones the day map (~590px) starts folded behind one button. Anything that needs
  // the map (bottom bar 地圖, "回到當日地圖", "在當日地圖查看", shop locate) opens it first.
  let openDayMap = () => {};

  function setupMapFold() {
    const panel = document.getElementById('dd-map-panel');
    const heading = panel && panel.querySelector('.dd-map-heading');
    if (!heading) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dd-map-toggle';
    button.setAttribute('aria-controls', 'fg-local-map dept-map-card mapViews');
    heading.after(button);

    let open = false;
    const apply = () => {
      const folded = MOBILE.matches && !open;
      panel.classList.toggle('is-map-folded', folded);
      button.hidden = !MOBILE.matches;
      button.setAttribute('aria-expanded', String(!folded));
      button.innerHTML = '<span>' + (folded ? '展開當日地圖' : '收合地圖') + '</span>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9.5 6 6 6-6"/></svg>';
    };
    const setOpen = (value) => {
      const was = open;
      open = value;
      apply();
      if (open && !was) {
        // Short fade-in (opacity/transform only; none with reduced motion, see CSS).
        panel.classList.remove('is-map-opening');
        void panel.offsetWidth;
        panel.classList.add('is-map-opening');
        setTimeout(() => panel.classList.remove('is-map-opening'), 400);
        // Leaflet measured a hidden box: let it measure again and fit the day.
        if (typeof window.hokkaidoRefreshDayMap === 'function') window.hokkaidoRefreshDayMap();
      }
    };
    openDayMap = () => { if (MOBILE.matches && !open) setOpen(true); };

    button.addEventListener('click', () => {
      setOpen(!open);
      if (!open) scrollBelowBars(panel);
    });
    MOBILE.addEventListener('change', apply);
    apply();

    // Open before the click reaches food-guide.js, so it measures and scrolls to a visible map.
    document.addEventListener('click', (event) => {
      const t = event.target.closest && event.target.closest('a[href="#dd-map-panel"], [data-dd-place]');
      if (t) { panel.dispatchEvent(new Event('guide:day-map')); openDayMap(); }
    }, true);
    panel.addEventListener('guide:open-map', () => {
      openDayMap();
      requestAnimationFrame(() => scrollBelowBars(panel));
    });
    const focus = window.hokkaidoFocusDayMap;
    if (typeof focus === 'function') {
      window.hokkaidoFocusDayMap = (spot) => {
        panel.dispatchEvent(new Event('guide:day-map'));
        openDayMap();
        return focus(spot);
      };
    }
  }

  // ---- Route overview map fold (Option D mobile) ----
  // On phones, #route-map starts collapsed behind a clear toggle button to keep
  // above-the-fold focused on the trip strip and daily itinerary.
  function setupRouteMapFold() {
    const block = document.getElementById('route-map');
    const heading = block && block.querySelector('.route-map-head');
    if (!heading) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'route-map-toggle';
    button.setAttribute('aria-controls', 'liveHokkaidoMap');
    heading.after(button);

    let open = false;
    const apply = () => {
      const folded = MOBILE.matches && !open;
      block.classList.toggle('is-route-map-folded', folded);
      button.hidden = !MOBILE.matches;
      button.setAttribute('aria-expanded', String(!folded));
      button.innerHTML = '<span>' + (folded ? '展開北海道旅程地圖' : '收合北海道旅程地圖') + '</span>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9.5 6 6 6-6"/></svg>';
    };
    const setOpen = (value) => {
      const was = open;
      open = value;
      apply();
      if (open && !was) {
        window.dispatchEvent(new Event('resize'));
        requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
      }
    };

    button.addEventListener('click', () => {
      setOpen(!open);
      if (!open) scrollBelowBars(block);
    });
    MOBILE.addEventListener('change', apply);
    window.addEventListener('beforeprint', () => { if (MOBILE.matches && !open) setOpen(true); });
    document.addEventListener('click', (event) => {
      const a = event.target.closest && event.target.closest('a[href="#route-map"]');
      if (a && MOBILE.matches && !open) setOpen(true);
    }, true);
    apply();
  }

  // Timeline "看午餐選擇 →" links (rendered by app.js) open that meal's tab.
  function setupMealLinks() {
    document.addEventListener('click', (event) => {
      const a = event.target.closest && event.target.closest('[data-goto-meal]');
      if (!a) return;
      event.preventDefault();
      showDiscover('dd-tab-food', a.dataset.gotoMeal);
    });
  }

  // Derive the compact overview from the existing itinerary. The full weather
  // and clothing cards remain in place for desktop, printing and expansion.
  function setupOverview() {
    const strip = document.querySelector('#routes .ed-command-strip');
    if (!strip) return;
    const flights = Array.from(strip.querySelectorAll('.is-flight .trip-copy'), copy => {
      const date = copy.querySelector('small').textContent.split('·').pop().trim();
      const number = copy.querySelector('.trip-flight-meta').firstChild.textContent.replace('星宇航空 ', '');
      const times = Array.from(copy.querySelectorAll('strong span:not(.trip-arrow)'), span => {
        const [city, time] = span.textContent.trim().split(/\s+/);
        return '<span><b>' + esc(time) + '</b>' + esc(city) + '</span>';
      });
      return '<li><span>' + esc(date) + '<small>' + esc(number) + '</small></span>' + times.join('<i>→</i>') + '</li>';
    });
    const stays = Array.from(strip.querySelectorAll('.is-stay .trip-copy'), copy => {
      const city = copy.querySelector('strong').firstChild.textContent.trim();
      const hotel = copy.querySelector('.trip-hotel').textContent.replace(city, '').trim();
      return '<li><time>' + esc(copy.querySelector('small').textContent.split('–')[0]) + '</time><b>' +
        esc(city) + '</b><span>' + esc(hotel) + '</span><em>' + esc(copy.querySelector('em').textContent) + '</em></li>';
    });
    const summary = document.createElement('div');
    summary.className = 'trip-summary';
    summary.innerHTML = '<button type="button" class="trip-jump">查看行程<span></span></button>' +
      '<h2>來回航班<small>星宇航空</small></h2><ul class="flight-list">' + flights.join('') +
      '</ul><h2>住宿路線<small>五段住宿・八晚</small></h2><ol class="stay-list">' + stays.join('') +
      '</ol><button type="button" class="trip-more" aria-expanded="false" aria-controls="tripDetails">展開航班、天氣與穿搭詳情</button>';
    strip.id = 'tripDetails';
    strip.before(summary);
    // Flight dates open the timeline; overnight stops open that hotel's check-in day.
    for (const [list, kind, target] of [
      ['.flight-list', '.is-flight', 'dayTimeline'],
      ['.stay-list', '.is-stay', 'dayStayCard']
    ]) {
      const steps = strip.querySelectorAll(kind);
      summary.querySelectorAll(list + ' > li').forEach((row, index) => {
        const [, month, date] = steps[index].dataset.from.split('-').map(Number);
        const day = dates.findIndex(d => d.split(' ')[0] === month + '/' + date);
        if (day < 0) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'overview-link';
        button.setAttribute('aria-label', dayDate(day) + (target === 'dayTimeline' ? ' 查看行程' : ' 查看住宿'));
        button.addEventListener('click', () => {
          if (day !== dayIndex()) selectDay(day);
          scrollBelowBars(document.getElementById(target));
        });
        row.append(button);
      });
    }
    const more = summary.querySelector('.trip-more');
    more.addEventListener('click', () => {
      const expanded = more.getAttribute('aria-expanded') !== 'true';
      more.setAttribute('aria-expanded', String(expanded));
      more.textContent = (expanded ? '收合' : '展開') + '航班、天氣與穿搭詳情';
    });
  }

  function init() {
    setupOverview();
    setupHeaderHide();
    buildBottomNav();
    setupRouteMapFold();
    setupMapFold();
    setupMealLinks();
    setupFolds();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

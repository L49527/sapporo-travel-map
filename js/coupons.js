/* Hokkaido 2027 — Portable Coupon Data & Native <dialog> Manager
   Single source of truth for the Hokkaido shopping coupons.
   Every coupon opens the official page online; no offline barcodes are stored.
   Expiry dates checked on 2026/12/27 against each coupon page.
   Brand-color ticket-card UI inspired by kyushu-travel-map. */
(() => {
  'use strict';

  const TAX_REFUND_NOTE = '2026/11 新制：結帳先折商店 %，10% 消費稅於 6/19 新千歲離境退還。';

  const CATEGORY_FILTERS = [
    { id: 'all', label: '全部' },
    { id: 'today', label: '今日順路' },
    { id: 'drugstore', label: '藥妝' },
    { id: 'dept', label: '百貨・家電・運動' }
  ];

  const TRIP_END = '2027-06-19';

  /**
   * Stores for the Hokkaido 2027/6 trip.
   * Daikoku Drug (online-only) replaced by Cocokara Fine & Sugi Pharmacy.
   * expires: last valid date of the current coupon; null = the page shows no date.
   * days: matches .day-nav[data-day] ("0" = 6/11 ... "8" = 6/19).
   */
  const HOKKAIDO_COUPONS = [
    {
      id: 'biccamera',
      name: '東急 BicCamera',
      en: 'BIC CAMERA',
      category: 'dept',
      icon: '📷',
      logo: './assets/logos/biccamera.svg',
      color: '#ED1A3D',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-04-30',
      discount: '免稅 + 7%',
      desc: '電器 7%・藥妝 5%・日本酒 3%',
      tip: '💡 結帳前出示手機條碼，電器與藥妝可合併結帳',
      url: 'https://app.likejapan.com/zh-hk/coupon/BIC-CAMERA-%E5%84%AA%E6%83%A0%E5%88%B8',
      days: ['1', '7']
    },
    {
      id: 'donki',
      name: '唐吉訶德 Don Quijote',
      en: 'DON QUIJOTE',
      category: 'drugstore',
      icon: '🐧',
      logo: './assets/logos/donki.svg',
      color: '#1E2A5E',
      textColor: '#FFFFFF',
      mode: 'dynamic',
      image: null,
      expires: '2027-09-30',
      discount: '免稅 + 5%~7%',
      desc: '滿 ¥11,000 折 5%・滿 ¥33,000 折 7%',
      tip: '💡 須連網點擊顯示動態條碼，截圖無效',
      url: 'https://japanportal.donki-global.com/coupon/?ptcd=0029000101',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'satudora',
      name: '札幌藥妝 Satudora',
      en: 'SAPPORO DRUG STORE',
      category: 'drugstore',
      icon: '💊',
      logo: './assets/logos/satudora.svg',
      color: '#0075C2',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-09-30',
      discount: '免稅 + 5%~7%',
      desc: '北海道在地藥妝・JCB 專屬優惠',
      tip: '💡 結帳前出示優惠券並刷 JCB 卡付款',
      url: 'https://www.specialoffers.jcb/zh-tw/campaign/detail/satudora/89680/',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'tsuruha',
      name: '鶴羽藥妝 TSURUHA',
      en: 'TSURUHA DRUG',
      category: 'drugstore',
      icon: '🦢',
      logo: './assets/logos/tsuruha.svg',
      color: '#E60012',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-12-31',
      discount: '免稅 + 3%~7%',
      desc: '滿 ¥10,000 3%・¥30,000 5%・¥50,000 7%',
      tip: '💡 結帳前出示手機條碼，未稅滿額可享折扣',
      url: 'https://app.likejapan.com/zh-hk/coupon/tsuruha-drug',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'matsumoto',
      name: '松本清 Matsumoto Kiyoshi',
      en: 'MATSUMOTO KIYOSHI',
      category: 'drugstore',
      icon: '🟡',
      logo: './assets/logos/matsumoto.svg',
      color: '#FFF100',
      textColor: '#1A1A1A',
      mode: 'link',
      image: null,
      expires: '2027-03-31',
      discount: '免稅 + 3%~7%',
      desc: '滿 ¥10,000 3%・¥30,000 5%・¥50,000 7%',
      tip: '💡 結帳前出示官方頁面條碼即可',
      url: 'https://app.likejapan.com/zh-hk/coupon/%E8%97%A5%E5%A6%9D%E5%BA%97%E6%9D%BE%E6%9C%AC%E6%B8%85%E5%84%AA%E6%83%A0%E5%88%B8',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'sundrug',
      name: '尚都樂客 Sundrug',
      en: 'SUNDRUG',
      category: 'drugstore',
      icon: '🛍️',
      logo: './assets/logos/sundrug.svg',
      color: '#D91F26',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: null,
      discount: '免稅 + 3%~7%',
      desc: '滿 ¥10,000 3%・¥30,000 5%・¥50,000 7%',
      tip: '💡 結帳並辦理退稅登記時出示手機條碼掃描',
      url: 'https://app.likejapan.com/zh-hk/coupon/sundrug-coupon-7percent-off',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'cocokara',
      name: 'Cocokara Fine',
      en: 'COCOKARA FINE',
      category: 'drugstore',
      icon: '💗',
      logo: './assets/logos/cocokara.svg',
      color: '#EA5480',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-03-31',
      discount: '免稅 + 3%~7%',
      desc: '狸小路・PARCO 藥妝美妝適用',
      tip: '💡 結帳前出示手機條碼即可',
      url: 'https://app.likejapan.com/zh-hk/coupon/cocokarafine-coupon',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'sugi',
      name: '杉藥局 Sugi Pharmacy',
      en: 'SUGI PHARMACY',
      category: 'drugstore',
      icon: '🌿',
      logo: './assets/logos/sugi.svg',
      color: '#183883',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-02-28',
      discount: '免稅 + 最高 8%',
      desc: '狸小路常駐藥妝・保健食品齊全',
      tip: '💡 結帳前出示手機條碼即可',
      url: 'https://app.likejapan.com/zh-hk/coupon/sugi-pharmacy',
      days: ['0', '1', '6', '7']
    },
    {
      id: 'daimaru',
      name: '大丸札幌店',
      en: 'DAIMARU SAPPORO',
      category: 'dept',
      icon: '🏬',
      logo: './assets/logos/daimaru.svg',
      color: '#006633',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-08-31',
      discount: '免稅 + 5%',
      desc: '指定專櫃滿額 95 折・札幌站直結',
      tip: '💡 結帳前出示優惠券與護照正本',
      url: 'https://app.likejapan.com/zh-hk/coupon/daimaru-departmentstore-5percent-off',
      days: ['1', '7']
    },
    {
      id: 'alpen',
      name: 'Alpen / Sports DEPO',
      en: 'ALPEN GROUP',
      category: 'dept',
      icon: '👟',
      logo: './assets/logos/alpen.svg',
      color: '#003399',
      textColor: '#FFFFFF',
      mode: 'link',
      image: null,
      expires: '2027-12-31',
      discount: '95 折 + 免稅',
      desc: '小樽・宮の沢・月寒・光星',
      tip: '💡 出示護照正本與觀光客條碼即享 5% OFF',
      url: 'https://app.likejapan.com/zh-hk/coupon/alpen-coupon',
      days: ['5', '6', '7']
    }
  ];

  const SHOP_COUPON_MAP = {
    daimaru: ['daimaru'],
    tokyu: ['biccamera'],
    parco: ['cocokara'],
    tanukikoji: ['satudora', 'donki', 'matsumoto', 'sundrug', 'cocokara', 'tsuruha', 'sugi'],
    alpen: ['alpen'],
    alpenOtaru: ['alpen'],
    alpenMiyanosawa: ['alpen'],
    alpenKosei: ['alpen'],
    alpenTsukisamu: ['alpen'],
    satudora: ['satudora'],
    tsuruha: ['tsuruha'],
    donki: ['donki'],
    biccamera: ['biccamera'],
    matsumoto: ['matsumoto'],
    sundrug: ['sundrug'],
    cocokara: ['cocokara'],
    sugi: ['sugi']
  };

  function getCouponById(id) {
    if (!id) return null;
    const key = String(id).trim();
    return HOKKAIDO_COUPONS.find((c) => c.id === key) || null;
  }

  function getCouponExpiry(coupon) {
    if (!coupon || !coupon.expires) {
      return { state: 'unknown', text: '官方頁未標示效期，出發前再確認' };
    }
    const label = coupon.expires.replace(/-/g, '/');
    return coupon.expires < TRIP_END
      ? { state: 'renew', text: `現行券只到 ${label}，出發前要換新券` }
      : { state: 'ok', text: `效期至 ${label}` };
  }

  function renewHint(list) {
    const count = list.filter((c) => getCouponExpiry(c).state === 'renew').length;
    return count ? `其中 ${count} 間的券在旅程前到期。` : '';
  }

  function getCouponIdsForShop(shopId) {
    if (!shopId) return [];
    const key = String(shopId).trim();
    if (SHOP_COUPON_MAP[key]) return SHOP_COUPON_MAP[key].slice();
    if (/^alpen/i.test(key)) return ['alpen'];
    return [];
  }

  function getCouponIdsForDay(dayIndex) {
    if (dayIndex === undefined || dayIndex === null) return [];
    const key = String(dayIndex);
    return HOKKAIDO_COUPONS.filter((c) => Array.isArray(c.days) && c.days.includes(key)).map((c) => c.id);
  }

  function getActiveDayIndex() {
    const active = document.querySelector('.day-nav.active[data-day]');
    if (!active) return null;
    const raw = active.getAttribute('data-day');
    return raw !== null && raw !== '' ? String(raw) : null;
  }

  function esc(val) {
    return String(val ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function isDarkText(hex) {
    return String(hex || '').toUpperCase() === '#1A1A1A' || String(hex || '').toUpperCase() === '#000000';
  }

  let dialogEl = null;
  let lastOpener = null;
  let activeCategory = 'all';
  let scopedIds = null;
  let highlightedId = null;

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function clearHighlights() {
    highlightedId = null;
    if (!dialogEl) return;
    dialogEl.querySelectorAll('.coupon-card.is-highlighted').forEach((el) => {
      el.classList.remove('is-highlighted');
    });
  }

  function ensureDialog() {
    if (dialogEl && document.body.contains(dialogEl)) return dialogEl;
    const existing = document.getElementById('couponDialog');
    if (existing) {
      dialogEl = existing;
      return dialogEl;
    }

    const dlg = document.createElement('dialog');
    dlg.id = 'couponDialog';
    dlg.setAttribute('aria-labelledby', 'couponDialogTitle');
    dlg.innerHTML = [
      '<header class="coupon-dlg-header">',
      '  <div>',
      '    <p class="coupon-dlg-kicker">HOKKAIDO 2027 · COUPON WALLET</p>',
      '    <h2 class="coupon-dlg-title" id="couponDialogTitle">隨身優惠券夾</h2>',
      '    <p class="coupon-dlg-sub" id="couponDialogSub">北海道商店優惠，點卡片開啟官方頁（須連網）。</p>',
      '  </div>',
      '  <button type="button" class="coupon-dlg-close" id="couponDialogClose" aria-label="關閉優惠券夾">×</button>',
      '</header>',
      '<nav class="coupon-dlg-filters" id="couponDialogFilters" aria-label="優惠券分類篩選"></nav>',
      '<div class="coupon-dlg-body" id="couponDialogBody">',
      '  <p class="coupon-tax-banner"><strong>退稅提醒：</strong>' + esc(TAX_REFUND_NOTE) + '</p>',
      '  <div class="coupon-grid" id="couponGrid"></div>',
      '</div>',
      '<div class="coupon-zoom-overlay" id="couponZoomOverlay" role="dialog" aria-modal="true" aria-label="條碼放大檢視" hidden>',
      '  <p class="coupon-zoom-title" id="couponZoomTitle"></p>',
      '  <img class="coupon-zoom-img" id="couponZoomImg" alt="放大條碼圖片">',
      '  <p class="coupon-zoom-hint">請將螢幕亮度調至最高後給店員掃描</p>',
      '  <button type="button" class="coupon-zoom-close" id="couponZoomClose">關閉放大</button>',
      '</div>'
    ].join('');

    document.body.appendChild(dlg);
    dialogEl = dlg;

    const closeBtn = dlg.querySelector('#couponDialogClose');
    const zoomOverlay = dlg.querySelector('#couponZoomOverlay');
    const zoomClose = dlg.querySelector('#couponZoomClose');

    closeBtn.addEventListener('click', () => dlg.close());

    zoomClose.addEventListener('click', () => closeZoom());
    zoomOverlay.addEventListener('click', (e) => {
      if (e.target === zoomOverlay) closeZoom();
    });

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });

    dlg.addEventListener('cancel', (e) => {
      if (!zoomOverlay.hidden) {
        e.preventDefault();
        closeZoom();
      }
    });

    dlg.addEventListener('close', () => {
      closeZoom();
      clearHighlights();
      if (lastOpener && typeof lastOpener.focus === 'function' && document.contains(lastOpener)) {
        lastOpener.focus();
      }
      lastOpener = null;
    });

    return dlg;
  }

  function openZoom(coupon) {
    const dlg = ensureDialog();
    if (!coupon || !coupon.image) return;
    const overlay = dlg.querySelector('#couponZoomOverlay');
    const title = dlg.querySelector('#couponZoomTitle');
    const img = dlg.querySelector('#couponZoomImg');
    title.textContent = coupon.name + ' · 離線條碼';
    img.src = coupon.image;
    img.alt = coupon.name + ' 優惠券條碼';
    overlay.hidden = false;
    const closeBtn = dlg.querySelector('#couponZoomClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeZoom() {
    if (!dialogEl) return;
    const overlay = dialogEl.querySelector('#couponZoomOverlay');
    const img = dialogEl.querySelector('#couponZoomImg');
    if (overlay && !overlay.hidden) {
      overlay.hidden = true;
      if (img) img.removeAttribute('src');
    }
  }

  function getFilteredCoupons() {
    let list = HOKKAIDO_COUPONS.slice();
    if (Array.isArray(scopedIds) && scopedIds.length > 0) {
      const idSet = new Set(scopedIds);
      list = list.filter((c) => idSet.has(c.id));
      return list;
    }

    if (activeCategory === 'today') {
      const dayIdx = getActiveDayIndex();
      if (dayIdx === null) return [];
      return list.filter((c) => Array.isArray(c.days) && c.days.includes(dayIdx));
    }
    if (activeCategory === 'drugstore' || activeCategory === 'dept') {
      return list.filter((c) => c.category === activeCategory);
    }
    return list;
  }

  function renderFilters() {
    const dlg = ensureDialog();
    const nav = dlg.querySelector('#couponDialogFilters');
    const dayIdx = getActiveDayIndex();
    const isScoped = Array.isArray(scopedIds) && scopedIds.length > 0;
    const visibleFilters = isScoped
      ? CATEGORY_FILTERS.filter((f) => f.id !== 'today')
      : CATEGORY_FILTERS;

    const pills = visibleFilters.map((f) => {
      const isActive = !scopedIds && activeCategory === f.id;
      const label = f.id === 'today' && dayIdx !== null
        ? `${f.label}（D${Number(dayIdx) + 1}）`
        : f.label;
      return `<button type="button" class="coupon-filter-pill${isActive ? ' active' : ''}" data-cat="${esc(f.id)}" aria-pressed="${isActive ? 'true' : 'false'}">${esc(label)}</button>`;
    }).join('');

    const resetBtn = scopedIds
      ? `<button type="button" class="coupon-scope-reset" data-action="reset-scope">查看全部 ${HOKKAIDO_COUPONS.length} 間</button>`
      : '';

    nav.innerHTML = pills + resetBtn;

    nav.querySelectorAll('.coupon-filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        scopedIds = null;
        clearHighlights();
        activeCategory = btn.getAttribute('data-cat') || 'all';
        renderDialog();
      });
    });

    const resetEl = nav.querySelector('[data-action="reset-scope"]');
    if (resetEl) {
      resetEl.addEventListener('click', () => {
        scopedIds = null;
        clearHighlights();
        activeCategory = 'all';
        renderDialog();
      });
    }
  }

  function renderCard(c) {
    const isOfflineReady = c.mode === 'offline' && Boolean(c.image);
    const hasLogo = Boolean(c.logo);
    const iconCls = [
      'coupon-brand-icon',
      isDarkText(c.textColor) ? 'is-dark-text' : '',
      hasLogo ? 'has-logo' : ''
    ].filter(Boolean).join(' ');
    const iconHtml = hasLogo
      ? `<img class="coupon-brand-logo" src="${esc(c.logo)}" alt="${esc(c.name)} 商標" loading="lazy" decoding="async">`
      : esc(c.icon);

    const barcodeHtml = isOfflineReady
      ? `<div class="coupon-barcode-box">
          <img src="${esc(c.image)}" alt="${esc(c.name)} 官方優惠券條碼" loading="lazy" decoding="async">
          <button type="button" class="coupon-zoom-btn" data-zoom-id="${esc(c.id)}">放大條碼</button>
        </div>`
      : '';

    const expiry = getCouponExpiry(c);
    const cardCls = highlightedId && c.id === highlightedId ? 'coupon-card is-highlighted' : 'coupon-card';

    return `<article id="coupon-card-${esc(c.id)}" class="${cardCls}" data-coupon-id="${esc(c.id)}" data-category="${esc(c.category)}">
      <div class="coupon-card-header" style="background-color: ${esc(c.color)}; color: ${esc(c.textColor)};">
        <span class="${iconCls}"${hasLogo ? '' : ' aria-hidden="true"'}>${iconHtml}</span>
        <div class="coupon-header-text">
          <h3 class="coupon-card-title">${esc(c.name)}</h3>
          <p class="coupon-card-en">${esc(c.en)}</p>
        </div>
      </div>
      <div class="coupon-card-body">
        <p class="coupon-discount">${esc(c.discount)}</p>
        <p class="coupon-until is-${expiry.state}">${esc(expiry.text)}</p>
        <p class="coupon-desc">${esc(c.desc)}</p>
        <p class="coupon-tips">${esc(c.tip)}</p>
        ${barcodeHtml}
        <a class="coupon-btn" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${expiry.state === 'renew' ? '查看有無新券' : '領取優惠券'} ↗</a>
      </div>
    </article>`;
  }

  function renderDialog() {
    const dlg = ensureDialog();
    renderFilters();

    const list = getFilteredCoupons();
    const grid = dlg.querySelector('#couponGrid');
    const sub = dlg.querySelector('#couponDialogSub');

    if (scopedIds && scopedIds.length > 0) {
      sub.textContent = `已篩選 ${list.length} 間對應商店，點卡片開啟官方頁（須連網）。${renewHint(list)}`;
    } else if (activeCategory === 'today') {
      const dayIdx = getActiveDayIndex();
      sub.textContent = dayIdx !== null
        ? `第 ${Number(dayIdx) + 1} 天順路商店共 ${list.length} 間，須連網開啟。${renewHint(list)}`
        : '請先於行程表選擇日期，或改看「全部」。';
    } else {
      sub.textContent = `目前顯示 ${list.length} 間北海道商店，點卡片開啟官方頁（須連網）。${renewHint(list)}`;
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="coupon-card is-empty"><p>此日暫無對應的優惠券商店，可點上方「全部」瀏覽全部 ${HOKKAIDO_COUPONS.length} 間。</p></div>`;
      return;
    }

    grid.innerHTML = list.map(renderCard).join('');

    grid.querySelectorAll('.coupon-card[data-coupon-id]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        const id = card.getAttribute('data-coupon-id');
        const found = getCouponById(id);
        if (!found) return;
        if (found.mode === 'offline' && found.image) {
          openZoom(found);
        } else if (found.url) {
          window.open(found.url, '_blank', 'noopener,noreferrer');
        }
      });
    });

    grid.querySelectorAll('[data-zoom-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-zoom-id');
        const found = getCouponById(id);
        if (found) openZoom(found);
      });
    });
  }

  function resolveCouponIds(targetIdOrIds) {
    if (typeof targetIdOrIds === 'string' && targetIdOrIds.trim()) {
      const key = targetIdOrIds.trim();
      if (getCouponById(key)) return [key];
      const mapped = getCouponIdsForShop(key);
      return mapped.length > 0 ? mapped : [];
    }
    if (Array.isArray(targetIdOrIds) && targetIdOrIds.length > 0) {
      const cleaned = [...new Set(targetIdOrIds.map((x) => String(x || '').trim()).filter(Boolean))];
      return cleaned.filter((id) => Boolean(getCouponById(id)));
    }
    return [];
  }

  function focusHighlightedCard(id) {
    if (!dialogEl || !id) return;
    const card = dialogEl.querySelector(`#coupon-card-${id}`);
    if (!card) return;
    card.classList.add('is-highlighted');
    if (typeof card.scrollIntoView === 'function') {
      card.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center'
      });
    }
  }

  function openCouponDialog(targetIdOrIds) {
    lastOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dlg = ensureDialog();

    const resolved = resolveCouponIds(targetIdOrIds);
    const singleTargetId = resolved.length === 1 ? resolved[0] : null;
    const singleCoupon = singleTargetId ? getCouponById(singleTargetId) : null;

    if (singleTargetId) {
      scopedIds = null;
      activeCategory = 'all';
      highlightedId = singleTargetId;
    } else if (resolved.length > 1) {
      scopedIds = resolved;
      activeCategory = 'all';
      highlightedId = null;
    } else {
      scopedIds = null;
      activeCategory = 'all';
      highlightedId = null;
    }

    renderDialog();
    closeZoom();

    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }

    const body = dlg.querySelector('#couponDialogBody');
    if (!singleTargetId && body) {
      body.scrollTop = 0;
    }

    const closeBtn = dlg.querySelector('#couponDialogClose');
    if (closeBtn) closeBtn.focus();

    if (singleTargetId) {
      const schedule = typeof window.requestAnimationFrame === 'function'
        ? (fn) => window.requestAnimationFrame(fn)
        : (fn) => setTimeout(fn, 0);
      schedule(() => {
        focusHighlightedCard(singleTargetId);
        if (singleCoupon && singleCoupon.mode === 'offline' && singleCoupon.image) {
          openZoom(singleCoupon);
        }
      });
    }
  }

  function openCouponAction(targetIdOrIds) {
    openCouponDialog(targetIdOrIds);
  }

  window.HOKKAIDO_COUPONS = HOKKAIDO_COUPONS;
  window.getCouponById = getCouponById;
  window.getCouponExpiry = getCouponExpiry;
  window.getCouponIdsForShop = getCouponIdsForShop;
  window.getCouponIdsForDay = getCouponIdsForDay;
  window.openCouponDialog = openCouponDialog;
  window.openCouponAction = openCouponAction;
})();

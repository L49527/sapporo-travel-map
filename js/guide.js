// Progressive enhancements for the trip overview and the planning tools.
(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];

  function disclosure(label, children, open = false) {
    const block = document.createElement('details');
    block.className = 'guide-details';
    block.open = open;
    const title = document.createElement('summary');
    title.textContent = label;
    block.append(title, ...children);
    return block;
  }

  function payments() {
    // Keep the wallet reachable from every payment tab. The wallet owns expiry information.
    const wallet = one('#openCouponWalletBtn');
    one('#menuWallet').addEventListener('click', () => {
      one('#mainLinks').classList.remove('open');
      one('#menuBtn').setAttribute('aria-expanded','false');
      one('#menuBtn').focus({preventScroll:true});
    });
    one('#pay-tabs').before(wallet);
    for (const card of all('.pay-coupon[data-open-coupon]')) {
      const coupon = window.getCouponById?.(card.dataset.openCoupon);
      if (!coupon) continue;
      card.querySelector('.pay-until').textContent = window.getCouponExpiry(coupon).text;
      card.querySelector('h4').textContent = coupon.name;
      const anchor = card.querySelector('a');
      if (anchor && coupon.url) anchor.href = coupon.url;
    }
    for (const card of all('.pay-card')) {
      const rate = card.querySelector('.pay-rate');
      if (!rate) continue;
      const title = card.querySelector('h4');
      const items = [...card.children].filter(el => !el.matches('header,h4'));
      const block = disclosure('', items);
      const summary = block.querySelector('summary');
      const name = document.createElement('span');
      name.textContent = title.textContent;
      const value = document.createElement('strong');
      value.textContent = rate.querySelector('b')?.textContent || '查看';
      summary.append(name, value);
      title.replaceWith(block);
    }
    const offers = one('#pay-panel-card .pay-coupon-grid');
    const caption = offers.previousElementSibling;
    const note = offers.nextElementSibling;
    caption.replaceWith(disclosure(caption.textContent.trim(), [offers, note]));
    const table = one('#pay-panel-card .pay-table-wrap');
    const heading = table.previousElementSibling;
    heading.replaceWith(disclosure(heading.textContent, [table, table.nextElementSibling]));
    const legend = one('.pay-legend');
    wallet.after(disclosure('優惠效期與查核說明', [legend]));
  }

  function budget() {
    const tools = one('.budget-export');
    document.addEventListener('click', event => {
      if (tools.open && !tools.contains(event.target)) tools.open = false;
    });
    tools.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        tools.open = false;
        tools.querySelector('summary').focus();
      }
    });
    const form = one('.budget-form');
    const groups = [
      ['機票與交通', ['flight', 'rail', 'car']],
      ['住宿費用・全房金額', ['roomBooked', 'roomBooked2', 'roomBooked5', 'roomBooked3', 'roomBooked4']]
    ];
    for (const [label, ids] of groups) {
      const fields = document.createElement('div');
      fields.className = 'guide-fields';
      for (const id of ids) fields.append(document.getElementById(id).closest('.budget-field'));
      const heading = document.createElement('h3');
      heading.textContent = label;
      form.append(heading, fields);
    }
  }

  function preparation() {
    const refund = one('#tax-refund-2027');
    const guide = disclosure('退稅圖解與新千歲機場購物攻略', [refund]);
    one('#checklistCategories').after(guide);
    const review = one('#dataReview .prep-grid');
    one('#dataReview .wrap').append(disclosure('查看各項查核日期', [review]));
    const dates = review.querySelectorAll('time');
    ['#dd-panel-food', '#refund-readable', '#weatherPanel .weather-body'].forEach((selector, i) => {
      const target = one(selector);
      if (!target || !dates[i]) return;
      const note = document.createElement('small');
      note.className = 'review-line';
      note.textContent = dates[i].parentElement.previousElementSibling.textContent + ' · 查核 ' + dates[i].textContent;
      target.append(note);
    });

    // A bookmark must reveal the actual diagram, even on a fresh offline reload.
    function reveal(hash) {
      if (!hash || !hash.startsWith('#')) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      for (let parent = target.parentElement; parent; parent = parent.parentElement) {
        if (parent.matches('details')) parent.open = true;
      }
      if (guide.contains(target)) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
    }
    document.addEventListener('click', e => reveal(e.target.closest('a[href^="#"]')?.hash));
    window.addEventListener('hashchange', () => reveal(location.hash));
    reveal(location.hash);
  }

  function setup() {
    one('#dd-map-panel').before(one('#weatherPanel'));
    const phases = one('.mobility-phases');
    one('.mobility-scale').after(disclosure('三段交通與自駕里程', [phases]));
    payments();
    budget();
    preparation();
    // Native browser printing should include folded reference material too.
    const opened = new Set();
    window.addEventListener('beforeprint', () => {
      for (const d of all('.guide-details:not([open]),.shop-info:not([open]),.stay-card-more:not([open])')) {
        d.open = true;
        opened.add(d);
      }
    });
    window.addEventListener('afterprint', () => {
      opened.forEach(d => { d.open = false; });
      opened.clear();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();

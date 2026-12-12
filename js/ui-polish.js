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

    // 5. Daily numbered shopping cards + Interactive Sapporo Shopping Walking Map
    const SHOP_CATALOG = {
      daimaru: {
        id: 'daimaru',
        name: '大丸札幌店',
        tag: '百貨',
        tier: 'must',
        pin: '1',
        lat: 43.0683,
        lng: 141.3497,
        walk: '飯店步行 4 分',
        hours: '10:00–20:00（餐飲至 22:00）',
        desc: '1F 專櫃美妝與精品最齊；B1「Hoppe Town」一次買齊六花亭、北菓樓、LeTAO 等甜點禮盒。',
        floor: 'https://www.daimaru.co.jp/sapporo/floor/',
        query: '大丸札幌店'
      },
      stellar: {
        id: 'stellar',
        name: 'JR Tower Stellar Place',
        tag: '百貨',
        tier: 'must',
        pin: '2',
        lat: 43.0682,
        lng: 141.3517,
        walk: '札幌站直結',
        hours: '10:00–21:00（6F 餐飲至 23:00）',
        desc: '與大丸連通，超過 200 間日系男女裝（BEAMS、URBAN RESEARCH 等）、MUJI 與 6F 根室花丸。',
        floor: 'https://www.stellarplace.net/floor',
        query: 'JR Tower Stellar Place Sapporo'
      },
      tokyu: {
        id: 'tokyu',
        name: '札幌東急百貨（BicCamera／UNIQLO）',
        tag: '電器・服飾',
        tier: 'must',
        pin: '3',
        lat: 43.0666,
        lng: 141.3527,
        walk: '飯店步行 5 分',
        hours: '10:00–20:00',
        desc: '5–6F BicCamera 電器、7F UNIQLO 與 GU、8F HANDS 雜貨、B1 超市，買完重物先提回飯店最順。',
        floor: 'https://www.tokyu-dept.co.jp/sapporo/floor/',
        query: 'さっぽろ東急百貨店'
      },
      parco: {
        id: 'parco',
        name: '札幌 PARCO',
        tag: '潮流・雜貨',
        tier: 'target',
        pin: '4',
        lat: 43.0588,
        lng: 141.3532,
        walk: '地下街步行 9 分',
        hours: '10:00–20:00',
        desc: 'CHIIKAWA LAND、JUMP SHOP 等角色專門店與年輕日系潮牌集中地，目標明確直衝指定樓層。',
        floor: 'https://sapporo.parco.jp/floor/',
        query: '札幌パルコ'
      },
      moyuk: {
        id: 'moyuk',
        name: 'moyuk SAPPORO（3F LOFT）',
        tag: '潮流・雜貨',
        tier: 'target',
        pin: '5',
        lat: 43.0576,
        lng: 141.3533,
        walk: '狸小路 3 丁目直通',
        hours: '10:00–21:00',
        desc: '3F 大型 LOFT 文具與開架美妝超好買，4–6F 為都市型水族館 AOAO SAPPORO。',
        floor: 'https://moyuk.jp/floor/',
        query: 'moyuk SAPPORO'
      },
      mitsukoshi: {
        id: 'mitsukoshi',
        name: '札幌三越・丸井今井本店',
        tag: '百貨',
        tier: 'target',
        pin: '6',
        lat: 43.0593,
        lng: 141.3527,
        walk: '大通站直結',
        hours: '10:00–19:30／20:00',
        desc: '大通老牌雙百貨，人潮較札幌站清幽，地下食品街適合挑送長輩的北海道老舖禮盒。',
        floor: 'https://www.mitsukoshi.mistore.jp/sapporo/shops.html',
        query: '札幌三越'
      },
      tanukikoji: {
        id: 'tanukikoji',
        name: '狸小路商店街（1–6 丁目）',
        tag: '藥妝・超市',
        tier: 'target',
        pin: '7',
        lat: 43.0571,
        lng: 141.3526,
        walk: '全遮雨拱廊街',
        hours: '藥妝多至 21:30–23:00（唐吉訶德 24H）',
        desc: 'Satudora（サツドラ）、松本清、大國藥妝與 MEGA 唐吉訶德集中，20:00 百貨打烊後再來掃貨。',
        query: '狸小路商店街 札幌'
      },
      cocono: {
        id: 'cocono',
        name: 'COCONO SUSUKINO',
        tag: '藥妝・超市',
        tier: 'optional',
        pin: '8',
        lat: 43.0555,
        lng: 141.3531,
        walk: '薄野站直結',
        hours: '10:00–21:00（餐飲至 23:00）',
        desc: '薄野新地標，B1 超市 DAIICHI 適合晚餐後順路買北海道鮮奶、草莓與宵夜熟食。',
        floor: 'https://cocono-susukino.jp/floor',
        query: 'COCONO SUSUKINO'
      },
      apia: {
        id: 'apia',
        name: 'APIA 地下街',
        tag: '地下街',
        tier: 'optional',
        pin: '9',
        lat: 43.0674,
        lng: 141.3508,
        walk: '地下通道必經',
        hours: '10:00–21:00',
        desc: '連接飯店與 JR 札幌站的地下商店街，平價服飾、雜貨與輕食齊全，經過順手逛即可。',
        floor: 'http://www.apia.jp/floor',
        query: 'APIA Sapporo Station'
      },
      redbrick: {
        id: 'redbrick',
        name: '赤れんが テラス・大通 BISSE',
        tag: '百貨',
        tier: 'optional',
        pin: '10',
        lat: 43.0641,
        lng: 141.3506,
        walk: '飯店斜對面',
        hours: '10:00–20:00（餐飲至 22:00）',
        desc: '挑高景觀中庭、咖啡廳與北海道甜點集合區（BISSE SWEETS），適合逛累歇腳喝下午茶。',
        query: '赤れんが テラス 札幌'
      },
      sakaimachi: {
        id: 'sakaimachi',
        name: '小樽堺町通商店街',
        tag: '老街・市集',
        lat: 43.1932,
        lng: 141.0068,
        walk: '小樽運河旁',
        hours: '09:00–18:00（多數傍晚打烊）',
        desc: '北一硝子、小樽音樂盒堂、LeTAO 本店與六花亭／北菓樓石造倉庫集中，注意多數店家 18:00 收店。',
        query: '小樽堺町通り商店街'
      },
      asahikawaAeon: {
        id: 'asahikawaAeon',
        name: 'AEON Mall 旭川站前',
        tag: '百貨',
        lat: 43.7636,
        lng: 142.3578,
        walk: 'JR 旭川站直結',
        hours: '09:00–21:00（1F 超市 08:00 起）',
        desc: '旭川站直通大型商場，1F 超市與北海道土產櫃位補給自駕零食、飲料與水果最方便。',
        floor: 'https://asahikawaekimae-aeonmall.com/floorguide/',
        query: 'イオンモール旭川駅前'
      },
      bieiSenka: {
        id: 'bieiSenka',
        name: '美瑛選果（Biei Senka）',
        tag: '老街・市集',
        lat: 43.5882,
        lng: 142.4675,
        walk: '美瑛市區・附停車場',
        hours: '10:00–17:00',
        desc: '美瑛農會直營選物館，必看新鮮農產、玉米麵包與限定果醬／餅乾禮盒。',
        query: '美瑛選果 本店'
      },
      ningle: {
        id: 'ningle',
        name: '森林精靈露台（ニングルテラス）',
        tag: '老街・市集',
        lat: 43.3189,
        lng: 142.3578,
        walk: '新富良野王子飯店旁',
        hours: '12:00–20:45（依季節調整）',
        desc: '森林木屋職人手作聚落，販售木雕、玻璃、紙藝與森林香氛等獨一無二紀念品。',
        query: 'ニングルテラス 富良野'
      },
      furanoMarche: {
        id: 'furanoMarche',
        name: 'Furano Marche（富良野マルシェ）',
        tag: '老街・市集',
        lat: 43.3446,
        lng: 142.3855,
        walk: '富良野市區・免費停車',
        hours: '10:00–19:00',
        desc: '富良野農特產與伴手禮市集，起司、哈密瓜果凍、富良野葡萄酒與輕食一次買齊。',
        query: 'フラノマルシェ'
      },
      onsenStreet: {
        id: 'onsenStreet',
        name: '登別極樂通・洞爺湖溫泉街土產店',
        tag: '老街・市集',
        lat: 42.5653,
        lng: 140.8220,
        walk: '溫泉街步行',
        hours: '09:00–21:00（依店家異動）',
        desc: '以溫泉入浴劑、熊牧場／鬼怪小物、洞爺湖越後屋木刀與わかさいも本舗為主；大宗免稅留回札幌買。',
        query: 'わかさいも本舗 洞爺湖本店'
      },
      nisekoMilk: {
        id: 'nisekoMilk',
        name: '二世谷高橋牧場（Milk Kobo）',
        tag: '老街・市集',
        lat: 42.8384,
        lng: 140.6422,
        walk: '附免費停車場',
        hours: '09:30–18:00',
        desc: '羊蹄山景牧場選物聚落，除現吃泡芙／霜淇淋外，也有年輪蛋糕與牧場起司餅乾禮盒。',
        query: 'ニセコミルク工房 高橋牧場'
      },
      yoichiShop: {
        id: 'yoichiShop',
        name: '余市蒸餾所 威士忌賣店（ノースランド）',
        tag: '老街・市集',
        lat: 43.1867,
        lng: 140.7918,
        walk: 'JR 余市站前',
        hours: '09:15–16:15',
        desc: '無須預約導覽亦可進入賣店選購余市限定威士忌、酒香巧克力與蘋果酒（注意自駕駕駛嚴禁試飲）。',
        query: 'ニッカウヰスキー 余市蒸溜所 ディスティラリーショップ'
      },
      ctsDomestic: {
        id: 'ctsDomestic',
        name: '新千歲機場｜國內線 2F 伴手禮主戰場',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '報到前先買 70%',
        hours: '08:00–20:00（部分店鋪 07:30 起）',
        desc: '全日本最強機場土產街！美瑛選果玉米麵包、札幌農學校現烤餅乾、六花亭、北菓樓、海產全在國內線 2F。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/',
        query: '新千歳空港 国内線ターミナル 2F ショッピング'
      },
      ctsDutyFree: {
        id: 'ctsDutyFree',
        name: '新千歲機場｜國際線 3F 出境後免稅店',
        tag: '國際線免稅',
        lat: 42.7878,
        lng: 141.6758,
        walk: '過安檢出境後',
        hours: '依國際線航班時段開放',
        desc: '出境審查後補齊 ROYCE’ 生巧克力（附保冷袋）、白色戀人、薯條三兄弟、專櫃美妝與北海道清酒／威士忌。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/duty-free/',
        query: '新千歳空港 国際線 免税店'
      }
    };

    const DAY_SHOPS = {
      '0': {
        hint: '抵達首晚以熟悉飯店地下通道、大通祭典散步與薄野／超市補給為主；點選卡片可直接定位到下方當日地圖。',
        ids: ['stellar', 'cocono', 'tanukikoji']
      },
      '1A': {
        hint: '白天順逛飯店步行 5 分鐘內的札幌站核心百貨，傍晚看索朗祭；點選任一卡片即可在下方地圖定位。',
        ids: ['daimaru', 'stellar', 'tokyu', 'apia', 'tanukikoji']
      },
      '1B': {
        hint: '白天逛小樽堺町通玻璃與甜點（注意 18:00 打烊），傍晚搭 JR 回札幌站可順逛營業至 21:00 的 Stellar Place。',
        ids: ['sakaimachi', 'stellar', 'tokyu', 'cocono']
      },
      '2A': {
        hint: '自駕首日以美瑛農產選物與富良野市集補給為主，車廂空間優先留給行李。',
        ids: ['bieiSenka', 'furanoMarche']
      },
      '2B': {
        hint: '白天逛美瑛選果，傍晚回旭川站前可在直結的 AEON Mall 輕鬆買水果、零食與隔天車上補給。',
        ids: ['bieiSenka', 'asahikawaAeon']
      },
      '3A': {
        hint: '上午逛富田農場薰衣草小物與精靈露台木屋手作，下午前往支笏湖（湖畔幾乎無商店，請先在千歲／超商買齊飲料零食）。',
        ids: ['ningle', 'furanoMarche']
      },
      '3B': {
        hint: '午後在富良野慢逛森林精靈露台手作木屋與 Furano Marche 農產市集。',
        ids: ['ningle', 'furanoMarche']
      },
      '4A': {
        hint: '溫泉移動日以登別、洞爺湖在地溫泉土產散步為主，輕巧好帶即可。',
        ids: ['onsenStreet']
      },
      '4B': {
        hint: '旭川還車與札幌轉乘空檔可在車站快速補給，傍晚抵達洞爺湖逛溫泉街老舖。',
        ids: ['asahikawaAeon', 'stellar', 'onsenStreet']
      },
      '5A': {
        hint: '途經二世谷牧場選物，下午進駐小樽：堺町通商店多在 18:00 關門，請趁入住後先逛老街、晚上再看運河夜景。',
        ids: ['nisekoMilk', 'sakaimachi']
      },
      '5B': {
        hint: '洞爺湖連住慢遊日，悠閒逛湖畔雕刻公園與溫泉街老舖名菓。',
        ids: ['onsenStreet']
      },
      '6A': {
        hint: '回程經余市可順逛威士忌賣店；傍晚札幌還車後，晚上可先去薄野 COCONO 或狸小路暖身。',
        ids: ['yoichiShop', 'cocono', 'tanukikoji']
      },
      '6B': {
        hint: '下午回到札幌即可開逛飯店旁 3 大百貨暖身，先把電器或服飾看好，明天 6/18 一次集中採買打包。',
        ids: ['daimaru', 'stellar', 'tokyu', 'parco']
      },
      '7': {
        hint: '完整購物日核心策略：上午先掃「札幌站 3 大主力」買完走 5 分鐘提回飯店放；下午輕裝南下大通，晚餐後再掃狸小路藥妝！（點選卡片可跳轉地圖）',
        ids: ['daimaru', 'stellar', 'tokyu', 'parco', 'moyuk', 'mitsukoshi', 'tanukikoji', 'cocono', 'apia']
      },
      '8': {
        hint: '新千歲機場黃金法則：先在「國內線 2F」買齊 70% 北海道限定甜點與海產放入託運，過安檢後再去「國際線免稅店」補生巧克力與酒類！',
        ids: ['ctsDomestic', 'ctsDutyFree', 'daimaru']
      }
    };

    const escapeHtml = (val) => String(val ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

    const shopHintEl = document.getElementById('dd-shopping-hint');
    const shopTagsEl = document.getElementById('dd-shopping-tags');
    const shopListEl = document.getElementById('dd-shopping-list');
    let activeShopTag = 'all';
    let focusedDayShopId = '';

    const resolveDayShops = () => {
      const dayIdx = (typeof window.state !== 'undefined' && Number.isInteger(window.state.day)) ? window.state.day : 0;
      const planKey = (typeof window.state !== 'undefined' && window.state.plan === 'B') ? 'B' : 'A';
      const entry = DAY_SHOPS[`${dayIdx}${planKey}`] || DAY_SHOPS[String(dayIdx)] || DAY_SHOPS['0'];
      let ids = entry.ids.slice();
      if (dayIdx === 8 && typeof window.state !== 'undefined' && window.state.flight !== 'late') {
        ids = ids.filter((id) => id !== 'daimaru');
      }
      const items = ids.map((id) => SHOP_CATALOG[id]).filter(Boolean);
      return { hint: entry.hint, items };
    };

    const renderDailyShopping = () => {
      if (!shopListEl) return;
      const { hint, items } = resolveDayShops();
      if (shopHintEl) shopHintEl.textContent = hint;

      const uniqueTags = Array.from(new Set(items.map((item) => item.tag)));
      if (activeShopTag !== 'all' && !uniqueTags.includes(activeShopTag)) {
        activeShopTag = 'all';
      }

      if (shopTagsEl) {
        if (uniqueTags.length >= 2) {
          const allTags = ['all', ...uniqueTags];
          shopTagsEl.hidden = false;
          shopTagsEl.innerHTML = allTags.map((tag) => {
            const isCurrent = tag === activeShopTag;
            const label = tag === 'all' ? `全部（${items.length}）` : tag;
            return `<button type="button" class="dd-shop-tag${isCurrent ? ' active' : ''}" data-shop-tag="${escapeHtml(tag)}" aria-pressed="${isCurrent}">${escapeHtml(label)}</button>`;
          }).join('');
        } else {
          shopTagsEl.hidden = true;
          shopTagsEl.innerHTML = '';
        }
      }

      const filtered = activeShopTag === 'all'
        ? items
        : items.filter((item) => item.tag === activeShopTag);

      shopListEl.innerHTML = filtered.map((item, idx) => {
        const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`;
        const floorLink = item.floor
          ? `<a href="${escapeHtml(item.floor)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.name)} 樓層指南">樓層指南 ↗</a>`
          : '';
        const isFocused = focusedDayShopId === item.id;
        return `<li class="dd-shop-card${isFocused ? ' is-map-focused' : ''}" data-day-shop="${escapeHtml(item.id)}">` +
          `<div class="dd-shop-head">` +
            `<div class="dd-shop-title"><span class="dd-shop-num">${idx + 1}</span><span>${escapeHtml(item.name)}</span></div>` +
            `<span class="dd-shop-pill">${escapeHtml(item.tag)}</span>` +
          `</div>` +
          `<div class="dd-shop-hours">營業時間｜${escapeHtml(item.hours)}</div>` +
          `<p class="dd-shop-desc">${escapeHtml(item.desc)}</p>` +
          `<div class="dd-shop-foot">` +
            `<span>${escapeHtml(item.walk)}</span>` +
            `<div class="dd-shop-actions">` +
              `<button type="button" class="dd-shop-locate" data-shop-locate="${escapeHtml(item.id)}" aria-label="在當日地圖定位 ${escapeHtml(item.name)}">地圖定位 ↓</button>` +
              `${floorLink}` +
              `<a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer" aria-label="在 Google Maps 查看 ${escapeHtml(item.name)}">Google Maps ↗</a>` +
            `</div>` +
          `</div>` +
        `</li>`;
      }).join('');
    };

    if (shopTagsEl) {
      shopTagsEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-shop-tag]');
        if (!btn) return;
        activeShopTag = btn.dataset.shopTag || 'all';
        renderDailyShopping();
      });
    }

    if (shopListEl) {
      shopListEl.addEventListener('click', (event) => {
        if (event.target.closest('a')) return;
        const cardOrBtn = event.target.closest('[data-shop-locate], [data-day-shop]');
        if (!cardOrBtn) return;
        const shopId = cardOrBtn.dataset.shopLocate || cardOrBtn.dataset.dayShop;
        const spot = SHOP_CATALOG[shopId];
        if (!spot) return;
        focusedDayShopId = shopId;
        shopListEl.querySelectorAll('.dd-shop-card').forEach((el) => {
          el.classList.toggle('is-map-focused', el.dataset.dayShop === shopId);
        });
        if (typeof window.hokkaidoFocusDayMap === 'function') {
          window.hokkaidoFocusDayMap(spot);
        }
      });
    }

    window.addEventListener('hokkaido:daychange', () => {
      activeShopTag = 'all';
      focusedDayShopId = '';
      renderDailyShopping();
    });
    renderDailyShopping();

    // 6. Interactive Sapporo Downtown Department Store Walking Map (#dept-walk-map)
    const deptSection = document.getElementById('sapporo-shopping');
    const deptMapEl = document.getElementById('dept-walk-map');
    const deptMapCard = document.getElementById('dept-map-card');
    const deptMapStatus = document.getElementById('deptMapStatus');
    const deptMapReset = document.getElementById('deptMapReset');
    const SAPPORO_DEPT_IDS = ['daimaru', 'stellar', 'tokyu', 'parco', 'moyuk', 'mitsukoshi', 'tanukikoji', 'cocono', 'apia', 'redbrick'];
    const GATE_HOTEL = { name: 'THE GATE HOTEL 札幌 by HULIC（已選定飯店起點）', lat: 43.0653, lng: 141.3518 };

    let deptMap = null;
    let deptMarkers = {};
    let deptBounds = null;
    let deptMapLoading = null;
    let pendingDeptId = null;

    const ensureLeafletLib = () => {
      if (window.L) return Promise.resolve(window.L);
      if (!document.querySelector('link[data-fg-leaflet]')) {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.dataset.fgLeaflet = 'yes';
        css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(css);
      }
      const urls = [
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js'
      ];
      const tryLoad = (idx) => {
        if (idx >= urls.length) return Promise.reject(new Error('Leaflet 載入失敗'));
        return new Promise((resolve, reject) => {
          const existing = Array.from(document.scripts).find((s) => s.src === urls[idx]);
          if (existing && window.L) {
            resolve(window.L);
            return;
          }
          const script = document.createElement('script');
          script.src = urls[idx];
          script.async = true;
          script.onload = () => (window.L ? resolve(window.L) : reject(new Error('Leaflet 未就緒')));
          script.onerror = () => reject(new Error('Leaflet 下載失敗'));
          document.head.appendChild(script);
        }).catch(() => tryLoad(idx + 1));
      };
      return tryLoad(0);
    };

    const initDeptMap = () => {
      if (deptMap) return Promise.resolve(deptMap);
      if (deptMapLoading) return deptMapLoading;
      if (!deptMapEl) return Promise.resolve(null);

      deptMapLoading = ensureLeafletLib().then((L) => {
        deptMap = L.map(deptMapEl, {
          scrollWheelZoom: false,
          zoomControl: true,
          attributionControl: true
        });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18
        }).addTo(deptMap);

        // Underground walkway corridor polyline (Sapporo Sta -> Gate Hotel -> Odori -> Tanukikoji -> Susukino)
        L.polyline([
          [43.0683, 141.3508],
          [43.0653, 141.3518],
          [43.0593, 141.3529],
          [43.0571, 141.3531],
          [43.0555, 141.3531]
        ], {
          color: '#253f35',
          weight: 4,
          opacity: 0.65,
          dashArray: '8 6'
        }).addTo(deptMap).bindPopup('<strong>地下連通軸線</strong><p>APIA → Chi-Ka-Ho → POLE TOWN，雨天免撐傘直通札幌站、飯店、大通與薄野。</p>');

        const points = [[GATE_HOTEL.lat, GATE_HOTEL.lng]];
        const hotelMarker = L.marker([GATE_HOTEL.lat, GATE_HOTEL.lng], {
          icon: L.divIcon({
            className: 'dept-pin-wrap',
            html: '<span class="dept-pin is-hotel" title="THE GATE HOTEL 札幌">★</span>',
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })
        }).addTo(deptMap);
        hotelMarker.bindPopup('<strong>★ THE GATE HOTEL 札幌 by HULIC</strong><p>6/11–6/13 已選定住宿｜B1 直結地下步行空間（Chi-Ka-Ho），往北 4 分鐘到大丸、往南 8 分鐘到大通。</p>');

        for (const id of SAPPORO_DEPT_IDS) {
          const item = SHOP_CATALOG[id];
          if (!item) continue;
          const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`;
          const marker = L.marker([item.lat, item.lng], {
            icon: L.divIcon({
              className: 'dept-pin-wrap',
              html: `<span class="dept-pin is-${escapeHtml(item.tier)}">${escapeHtml(item.pin)}</span>`,
              iconSize: [28, 28],
              iconAnchor: [14, 14]
            })
          }).addTo(deptMap);
          marker.bindPopup(
            `<strong>${escapeHtml(item.pin)}. ${escapeHtml(item.name)}</strong>` +
            `<p>${escapeHtml(item.walk)} · ${escapeHtml(item.hours)}<br>${escapeHtml(item.desc)}<br>` +
            `<a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer">開啟 Google Maps 導航 ↗</a></p>`
          );
          marker.on('click', () => {
            if (deptSection) {
              deptSection.querySelectorAll('.dept-shop-item').forEach((el) => {
                el.classList.toggle('is-map-focused', el.dataset.deptSpot === id);
              });
            }
            if (deptMapStatus) {
              deptMapStatus.textContent = `已選取：${item.name}（${item.walk}｜${item.hours}）`;
            }
          });
          deptMarkers[id] = marker;
          points.push([item.lat, item.lng]);
        }

        deptBounds = L.latLngBounds(points);
        deptMap.fitBounds(deptBounds, { padding: [26, 26], animate: false });
        window.requestAnimationFrame(() => deptMap?.invalidateSize());

        if (pendingDeptId) {
          const idToFocus = pendingDeptId;
          pendingDeptId = null;
          focusDeptOnMap(idToFocus, false);
        }
        return deptMap;
      }).catch(() => {
        if (deptMapStatus) {
          deptMapStatus.textContent = '互動地圖需連網載入；您仍可點選各卡片的「Google Maps ↗」查看位置。';
        }
        return null;
      });
      return deptMapLoading;
    };

    const focusDeptOnMap = (id, scrollToMap = true) => {
      const item = SHOP_CATALOG[id];
      if (!item) return;

      if (deptSection) {
        deptSection.querySelectorAll('.dept-shop-item').forEach((el) => {
          el.classList.toggle('is-map-focused', el.dataset.deptSpot === id);
        });
      }

      if (scrollToMap && deptMapCard) {
        deptMapCard.scrollIntoView({
          behavior: reducedMotion.matches ? 'auto' : 'smooth',
          block: 'center'
        });
      }

      if (!deptMap) {
        pendingDeptId = id;
        if (deptMapStatus) deptMapStatus.textContent = `正在載入地圖並定位至 ${item.name}…`;
        initDeptMap();
        return;
      }

      deptMap.invalidateSize();
      const targetLatLng = [item.lat, item.lng];
      if (reducedMotion.matches) {
        deptMap.setView(targetLatLng, 16, { animate: false });
      } else {
        deptMap.flyTo(targetLatLng, 16, { duration: 0.65 });
      }
      if (deptMarkers[id]) {
        deptMarkers[id].openPopup();
      }
      if (deptMapStatus) {
        deptMapStatus.textContent = `已定位：${item.name}（${item.walk}｜${item.hours}）`;
      }
    };

    if (deptSection) {
      deptSection.addEventListener('click', (event) => {
        if (event.target.closest('a')) return;
        const trigger = event.target.closest('[data-dept-focus], .dept-shop-item[data-dept-spot]');
        if (!trigger) return;
        const id = trigger.dataset.deptFocus || trigger.dataset.deptSpot;
        if (id) focusDeptOnMap(id, true);
      });
    }

    if (deptMapReset) {
      deptMapReset.addEventListener('click', () => {
        if (deptSection) {
          deptSection.querySelectorAll('.dept-shop-item.is-map-focused').forEach((el) => {
            el.classList.remove('is-map-focused');
          });
        }
        if (!deptMap) {
          initDeptMap();
          return;
        }
        deptMap.closePopup();
        if (deptBounds) {
          deptMap.fitBounds(deptBounds, {
            padding: [26, 26],
            animate: !reducedMotion.matches
          });
        }
        if (deptMapStatus) {
          deptMapStatus.textContent = '已顯示全區：札幌站 → THE GATE HOTEL 札幌 → 大通 → 狸小路 → 薄野地下連通軸線。';
        }
      });
    }

    if (deptMapEl) {
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting) && !deptSection?.hidden) {
            obs.disconnect();
            initDeptMap();
          }
        }, { rootMargin: '350px 0px' });
        obs.observe(deptMapEl);
      } else if (!deptSection?.hidden) {
        initDeptMap();
      }
    }

    // 7. Accessible ARIA tab controllers (Daily Food/Shopping, Meal sub-tabs, and Discover Hub)
    const wireTablist = (tablistEl, onSelect) => {
      if (!tablistEl) return null;
      const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
      if (!tabs.length) return null;

      const activate = (targetTab, moveFocus = false) => {
        for (const tab of tabs) {
          const isSelected = tab === targetTab;
          tab.classList.toggle('is-active', isSelected);
          tab.setAttribute('aria-selected', String(isSelected));
          tab.tabIndex = isSelected ? 0 : -1;
          const panelId = tab.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;
          if (panel) panel.hidden = !isSelected;
        }
        if (moveFocus) targetTab.focus();
        if (typeof onSelect === 'function') onSelect(targetTab);
      };

      tablistEl.addEventListener('click', (event) => {
        const tab = event.target.closest('[role="tab"]');
        if (tab && tabs.includes(tab)) activate(tab, false);
      });

      tablistEl.addEventListener('keydown', (event) => {
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;
        let nextIndex = -1;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== -1) {
          event.preventDefault();
          activate(tabs[nextIndex], true);
        }
      });

      return {
        activateById: (id) => {
          const match = tabs.find((t) => t.id === id || t.getAttribute('aria-controls') === id);
          if (match) activate(match, false);
        }
      };
    };

    const ddPrimaryCtrl = wireTablist(document.getElementById('dd-primary-tabs'));
    const ddMealCtrl = wireTablist(document.getElementById('dd-meal-tabs'));
    const hubCtrl = wireTablist(document.getElementById('hub-tabs'), (tab) => {
      if (tab.getAttribute('aria-controls') === 'sapporo-shopping') {
        if (!deptMap) {
          initDeptMap();
        } else {
          window.requestAnimationFrame(() => {
            deptMap.invalidateSize();
            if (deptBounds) deptMap.fitBounds(deptBounds, { padding: [26, 26], animate: false });
          });
        }
      }
    });

    // Keep top navigation links (#food-guide / #sapporo-shopping) synced with #discover-hub tabs
    const syncHubFromHash = (hash, shouldScroll = false) => {
      if (!hubCtrl) return;
      if (hash === '#food-guide' || hash === '#sapporo-shopping') {
        const panelId = hash.slice(1);
        hubCtrl.activateById(panelId);
        if (shouldScroll) {
          const hub = document.getElementById('discover-hub');
          if (hub) {
            hub.scrollIntoView({
              behavior: reducedMotion.matches ? 'auto' : 'smooth',
              block: 'start'
            });
          }
        }
      }
    };

    for (const link of navLinks) {
      const href = link.getAttribute('href');
      if (href === '#food-guide' || href === '#sapporo-shopping') {
        link.addEventListener('click', (event) => {
          event.preventDefault();
          syncHubFromHash(href, true);
        });
      }
    }
    window.addEventListener('hashchange', () => syncHubFromHash(window.location.hash, false));
    syncHubFromHash(window.location.hash, false);

    // Sync meal sub-tab counts & reset to breakfast when day changes
    const syncMealTabLabels = () => {
      const map = [
        ['dd-meal-tab-breakfast', '早餐', 'dd-count-breakfast'],
        ['dd-meal-tab-lunch', '午餐', 'dd-count-lunch'],
        ['dd-meal-tab-dinner', '晚餐', 'dd-count-dinner']
      ];
      for (const [tabId, label, countId] of map) {
        const tab = document.getElementById(tabId);
        const countEl = document.getElementById(countId);
        if (!tab) continue;
        const countText = countEl ? countEl.textContent.trim() : '';
        tab.textContent = countText ? `${label} ${countText}` : label;
      }
    };
    window.addEventListener('hokkaido:daychange', () => {
      if (ddMealCtrl) ddMealCtrl.activateById('dd-meal-tab-breakfast');
      window.requestAnimationFrame(syncMealTabLabels);
    });
    window.requestAnimationFrame(syncMealTabLabels);

    const bindDayJump = (id, dayIndex, targetTabId) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (typeof window.selectDay === 'function') {
          window.selectDay(dayIndex);
        }
        if (targetTabId && ddPrimaryCtrl) {
          ddPrimaryCtrl.activateById(targetTabId);
        }
        const daysSection = document.getElementById('days');
        if (daysSection) {
          daysSection.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      });
    };
    bindDayJump('jumpCityDay', 1, 'dd-tab-food');
    bindDayJump('jumpShoppingDay', 7, 'dd-tab-shopping');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();

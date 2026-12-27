/* UI/UX Pro Max enhancements: reading progress, scroll spy, back-to-top,
   staggered day transitions, and budget feedback. */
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

    if (backToTop) backToTop.hidden = false;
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

      if (window.innerWidth > 767 && window.innerWidth <= 859) {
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

    // 4. Never write animation frames into the amount read by print.js.
    const perCost = document.getElementById('perCost');
    if (perCost?.animate && 'MutationObserver' in window) {
      let highlight;
      const observer = new MutationObserver(() => {
        highlight?.cancel();
        if (!reducedMotion.matches) {
          highlight = perCost.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 240 });
        }
      });
      observer.observe(perCost, { childList: true });
      window.addEventListener('beforeprint', () => highlight?.cancel());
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
        desc: '1F 專櫃美妝與精品最齊，3F 有 ANTEPRIMA/WIREBAG 專櫃；B1「Hoppe Town」一次買齊六花亭、北菓樓、LeTAO 等甜點禮盒。',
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
        hours: '10:00–20:00（6F 餐飲 11:00–23:00）',
        desc: '與大丸連通，超過 200 間日系男女裝（BEAMS、URBAN RESEARCH 等）、MUJI 與 6F 根室花丸。',
        floor: 'https://www.stellarplace.net/',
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
        desc: '大通老牌雙百貨，人潮較札幌站清幽，有 ANTEPRIMA 專櫃可與大丸比款，地下食品街適合挑送長輩的北海道老舖禮盒。',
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
        desc: '薄野新地標，1F「ESPRESSO D WORKS」可外帶極上布丁，B1 超市 DAIICHI 適合晚餐後順路買北海道鮮奶、草莓與宵夜熟食。',
        floor: 'https://cocono-susukino.jp/shop/floor',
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
        hours: '10:00–20:00（餐飲 11:00–21:30）',
        desc: '連接飯店與 JR 札幌站的地下商店街，平價服飾、雜貨與輕食齊全，經過順手逛即可。',
        floor: 'https://www.apiadome.com/',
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
        walk: '飯店斜對面・地下街直通',
        hours: '10:00–20:00（mont-bell 10:00–21:00／餐飲至 22:00）',
        desc: '地下街直通免吹風，挑高景觀中庭與北海道甜點集合區（BISSE SWEETS）；B1–1F 為札幌市內最大 mont-bell（283 坪，可辦退稅），避雷提醒：週四／六晚間擁擠易缺碼、B1 與 1F 需分開結帳、往 B1 電梯在店外、退稅採 PIE VAT 須現場等驗證碼（平日下午較好逛）。3F 有「YAKINIKU BAR TAMURA」和牛燒肉。',
        query: '赤れんが テラス 札幌'
      },
      sapporoFactory: {
        id: 'sapporoFactory',
        name: '札幌工廠（サッポロファクトリー・mont-bell）',
        tag: '百貨',
        tier: 'optional',
        pin: '11',
        lat: 43.0653,
        lng: 141.3712,
        walk: 'バスセンター前站步行約 3 分',
        hours: '10:00–20:00（餐飲 11:00–22:00）',
        desc: '紅磚酒廠改建的複合商場，館內同樣有 mont-bell 門市；據 Threads 網友實訪推薦，人潮比赤れんが テラス少、尺寸與庫存通常較齊全。',
        floor: 'https://sapporofactory.jp/shop/floor',
        query: 'サッポロファクトリー モンベル'
      },
      sakaimachi: {
        id: 'sakaimachi',
        name: '小樽堺町通商店街',
        tag: '老街・市集',
        lat: 43.1932,
        lng: 141.0068,
        walk: '小樽運河旁',
        hours: '09:00–18:00（多數傍晚打烊）',
        desc: '北一硝子、小樽音樂盒堂、LeTAO 本店、六花亭／北菓樓與銀の鐘 1号館（可帶走 Hello Kitty 杯）集中於此，注意多數店家 18:00 收店（銀の鐘 2F 喫茶 L.O. 17:00）。',
        query: '小樽堺町通り商店街'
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
        hours: '10:00–18:00（6/20–8/31 延長至 19:00）',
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
        lat: 42.8376,
        lng: 140.6761,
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
      alpenOtaru: {
        id: 'alpenOtaru',
        name: 'アルペン小樽店',
        tag: 'Alpen 戶外',
        lat: 43.188,
        lng: 141.012,
        walk: '離 OMO5 約 2 km・開車 5–7 分',
        hours: '出發前確認',
        desc: '小樽市信香町3-8，南小樽一帶。隔天要去積丹神威岬步道，可先補防風外套或健走鞋。',
        query: 'アルペン 小樽店'
      },
      alpenMiyanosawa: {
        id: 'alpenMiyanosawa',
        name: 'スポーツデポ宮の沢店',
        tag: 'Alpen 戶外',
        lat: 43.090,
        lng: 141.275,
        walk: '回札幌 Route 5 旁・繞路約 1–2 km',
        hours: '出發前確認',
        desc: '札幌市手稲区西宮の沢4条2丁目1-8。積丹回札幌還車前順路，運動鞋與戶外用品齊。',
        query: 'スポーツデポ 宮の沢店'
      },
      alpenKosei: {
        id: 'alpenKosei',
        name: 'スポーツデポ光星店',
        tag: 'Alpen 戶外',
        lat: 43.072,
        lng: 141.360,
        walk: '飯店步行約 15–20 分（JR 札幌站北口）',
        hours: '出發前確認',
        desc: '札幌市東区北9条東4丁目1-10。離 THE GATE HOTEL 最近的 Alpen 系門市，購物日可走路來回。',
        query: 'スポーツデポ 光星店'
      },
      alpenTsukisamu: {
        id: 'alpenTsukisamu',
        name: 'スポーツデポ＋Alpen Outdoors 札幌月寒旗艦店',
        tag: 'Alpen 戶外',
        lat: 43.043,
        lng: 141.385,
        walk: '東豊線月寒中央站步行約 10 分',
        hours: '10:00–21:00',
        desc: '札幌市豊平区月寒中央通2丁目1-1。2026/3 開幕、北海道最大的 Alpen 旗艦店，戶外品牌最齊；從さっぽろ站搭東豊線約 10 分。',
        query: 'スポーツデポ アルペンアウトドアーズ 札幌月寒店'
      },
      ctsDomestic: {
        id: 'ctsDomestic',
        name: '新千歲機場｜國內線 2F 伴手禮主戰場',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '報到前先買 70%',
        hours: '08:00–20:00（部分店鋪 07:30 起）',
        desc: '全日本最強機場土產街！美瑛選果玉米麵包、札幌農學校現烤餅乾、六花亭、北菓樓、雨は、やさしく No.2 料理包與海產全在國內線 2F。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/',
        query: '新千歳空港 国内線ターミナル 2F ショッピング'
      },
      ctsKitakaro: {
        id: 'ctsKitakaro',
        name: '北菓楼 新千歲機場店',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '國內線 2F・安檢前',
        hours: '08:00–20:00（12/31・1/1 09:00–19:00）',
        desc: '招牌「開拓おかき」米果與年輪蛋糕「妖精の森」；國內線安檢前。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/71/',
        query: '北菓楼 新千歳空港店'
      },
      ctsLetao: {
        id: 'ctsLetao',
        name: 'LeTAO（小樽洋菓子舗ルタオ／ヌーベルバーグ ショコラティエ）',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '國內線 2F・安檢前',
        hours: '08:00–20:00',
        desc: '2F 有兩間：起司蛋糕「ドゥーブルフロマージュ」（需冷藏，請問保冷袋）與機場限定巧克力。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/70/',
        query: 'ルタオ 新千歳空港'
      },
      ctsKinotoya: {
        id: 'ctsKinotoya',
        name: 'きのとや 新千歲機場店',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '國內線 2F・安檢前',
        hours: '08:00–20:00',
        desc: '現烤起司塔與「札幌農學校」牛奶餅乾；同層另有「札幌農学校 新千歳空港ファクトリー店」（09:00–20:00）。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/special/airport-icecream/',
        query: 'きのとや 新千歳空港店'
      },
      ctsBieiSenka: {
        id: 'ctsBieiSenka',
        name: '美瑛選果 新千歲機場店',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '國內線 2F・安檢前',
        hours: '08:00–19:00',
        desc: '空港限定「びえいのコーンぱん」：一天出爐 4–5 次，每人每天限 2 盒，出爐前 30 分開始排隊。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/61/',
        query: '美瑛選果 新千歳空港店'
      },
      ctsCalbee: {
        id: 'ctsCalbee',
        name: 'Calbee+ 新千歲機場店',
        tag: '國內線 2F',
        lat: 42.7875,
        lng: 141.6813,
        walk: '國內線 2F・安檢前',
        hours: '08:00–20:00（現炸洋芋片約 10:00–17:00）',
        desc: '薯條三兄弟、じゃがポックル等 Calbee 北海道限定零食；現炸洋芋片只外帶。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/83',
        query: 'カルビープラス 新千歳空港店'
      },
      ctsRoyceWorld: {
        id: 'ctsRoyceWorld',
        name: 'ROYCE’ Chocolate World',
        tag: '連絡施設 3F',
        lat: 42.7877,
        lng: 141.679,
        walk: '連絡施設 3F・往國際線途中',
        hours: '08:00–19:00（麵包 09:00 起；工廠參觀 08:30–17:30）',
        desc: '國內線往國際線的連絡通道上：ROYCE’ 全品項、機場限定巧克力與現烤麵包，可隔窗看工廠。',
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/170/',
        query: 'ロイズチョコレートワールド 新千歳空港'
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
        floor: 'https://www.hokkaido-airports.com/ja/new-chitose/spend/dutyfree/',
        query: '新千歳空港 国際線 免税店'
      }
    };

    const DAY_SHOPS = {
      '0': {
        hint: '首晚熟悉地下通道、大通祭典散步與超市補給。',
        ids: ['stellar', 'cocono', 'tanukikoji']
      },
      '1A': {
        hint: '上午參拜北海道神宮（可買神宮の梅）、中午円山教授。，下午大通看 YOSAKOI 索朗祭；大型購物與退稅集中至 6/18（免帶免稅品跑 5 天自駕）。',
        ids: ['daimaru', 'stellar', 'tokyu', 'apia', 'tanukikoji']
      },
      '2A': {
        hint: '自駕首日：富田農場選物與 Furano Marche（6/20 前 18:00 打烊，順便買隔天早餐）；大行李箱可先寄放 THE GATE HOTEL 札幌。',
        ids: ['furanoMarche']
      },
      '3A': {
        hint: '美瑛日：中午逛美瑛選果農產；回富良野可順路逛精靈露台木屋手作（備選）。',
        ids: ['bieiSenka', 'ningle']
      },
      '4A': {
        hint: '溫泉移動日以洞爺湖溫泉街土產為主；順路去登別再逛極樂通，輕巧好帶即可。',
        ids: ['onsenStreet']
      },
      '5A': {
        hint: '途經二世谷牧場選物，下午進駐小樽：堺町通商店多在 18:00 關門，請趁入住後先逛老街、晚上再看運河夜景。',
        ids: ['nisekoMilk', 'sakaimachi', 'alpenOtaru']
      },
      '6A': {
        hint: '回程經余市可順逛威士忌賣店；傍晚札幌還車後，晚上可先去薄野 COCONO 或狸小路暖身。',
        ids: ['yoichiShop', 'alpenMiyanosawa', 'cocono', 'tanukikoji']
      },
      '7': {
        hint: '上午掃札幌站 3 大主力回飯店卸貨，下午輕裝逛大通，晚餐後狸小路掃藥妝。',
        ids: ['daimaru', 'stellar', 'tokyu', 'parco', 'moyuk', 'mitsukoshi', 'tanukikoji', 'cocono', 'apia', 'redbrick', 'sapporoFactory', 'alpenKosei', 'alpenTsukisamu']
      },
      '8': {
        hint: '先在國內線 2F 買齊 70% 伴手禮託運，出境後再赴國際線免稅店補生巧與酒類。',
        guide: { href: '#cts-duty-free-guide', label: '查看新千歲購物＆免稅攻略圖 →' },
        ids: ['ctsDomestic', 'ctsKitakaro', 'ctsLetao', 'ctsKinotoya', 'ctsBieiSenka', 'ctsCalbee', 'ctsRoyceWorld', 'ctsDutyFree', 'daimaru']
      }
    };

    const escapeHtml = (val) => String(val ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

    const EXTERIOR_PHOTOS = {
      // Shopping & department stores (26)
      daimaru: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/001_Daimaru_Sapporo.jpg/960px-001_Daimaru_Sapporo.jpg', credit: 'https://commons.wikimedia.org/wiki/File:001_Daimaru_Sapporo.jpg', author: 'Braveheart', license: 'CC BY-SA 4.0', label: '大丸札幌店外觀' },
      stellar: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Stellar_Place_Sapporo_exterior.jpg/960px-Stellar_Place_Sapporo_exterior.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Stellar_Place_Sapporo_exterior.jpg', author: 'Braveheart', license: 'CC BY-SA 4.0', label: 'JR Tower Stellar Place 外觀' },
      tokyu: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Sapporo-Tokyu-Department-Store01.JPG/960px-Sapporo-Tokyu-Department-Store01.JPG', credit: 'https://commons.wikimedia.org/wiki/File:Sapporo-Tokyu-Department-Store01.JPG', author: 'RJD', license: 'CC BY 3.0', label: '札幌東急百貨外觀' },
      parco: { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Sapporo_PARCO_01.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Sapporo_PARCO_01.jpg', author: '逃亡者', license: '公眾領域', label: '札幌 PARCO 外觀' },
      moyuk: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/MOYUK_SAPPORO.jpg/960px-MOYUK_SAPPORO.jpg', credit: 'https://commons.wikimedia.org/wiki/File:MOYUK_SAPPORO.jpg', author: '禁樹なずな', license: 'CC BY-SA 4.0', label: 'moyuk SAPPORO 外觀' },
      mitsukoshi: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Sapporo_Mitsukoshi_Building_02.jpg/960px-Sapporo_Mitsukoshi_Building_02.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Sapporo_Mitsukoshi_Building_02.jpg', author: 'Braveheart', license: 'CC BY-SA 4.0', label: '札幌三越本館外觀' },
      tanukikoji: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Tanukikoji_-_the_150th_Anniversary.jpg/960px-Tanukikoji_-_the_150th_Anniversary.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Tanukikoji_-_the_150th_Anniversary.jpg', author: '禁樹なずな', license: 'CC BY-SA 4.0', label: '狸小路拱廊街外觀' },
      cocono: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/COCONO_SUSUKINO.jpg/960px-COCONO_SUSUKINO.jpg', credit: 'https://commons.wikimedia.org/wiki/File:COCONO_SUSUKINO.jpg', author: '禁樹なずな', license: 'CC BY-SA 4.0', label: 'COCONO SUSUKINO 外觀' },
      apia: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/APIA_Main_access_to_JR_Sapporo_station_2014.jpg/960px-APIA_Main_access_to_JR_Sapporo_station_2014.jpg', credit: 'https://commons.wikimedia.org/wiki/File:APIA_Main_access_to_JR_Sapporo_station_2014.jpg', author: 'Wpcpey', license: 'CC BY-SA 4.0', label: 'APIA 地下街連通口' },
      redbrick: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/%E8%B5%A4%E3%82%8C%E3%82%93%E3%81%8C%E3%83%86%E3%83%A9%E3%82%B9%EF%BC%88Akarenga_terrace%EF%BC%89_-_panoramio.jpg/960px-%E8%B5%A4%E3%82%8C%E3%82%93%E3%81%8C%E3%83%86%E3%83%A9%E3%82%B9%EF%BC%88Akarenga_terrace%EF%BC%89_-_panoramio.jpg', credit: 'https://commons.wikimedia.org/wiki/File:%E8%B5%A4%E3%82%8C%E3%82%93%E3%81%8C%E3%83%86%E3%83%A9%E3%82%B9%EF%BC%88Akarenga_terrace%EF%BC%89_-_panoramio.jpg', author: 't-konno', license: 'CC BY-SA 3.0', label: '赤れんが テラス外觀' },
      sapporoFactory: { src: 'https://upload.wikimedia.org/wikipedia/commons/8/88/SapporoFactory04.jpg', credit: 'https://commons.wikimedia.org/wiki/File:SapporoFactory04.jpg', author: 'モンモン', license: '公眾領域', label: 'サッポロファクトリー外觀' },
      sakaimachi: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Otaru_Sakaimachi_Dori_Shopping_Street%2C_Otaru%2C_Hokkaido%2C_Japan%2C_%E5%B0%8F%E6%A8%BD%E5%A0%BA%E7%94%BA%E9%80%9A%E5%95%86%E5%BA%97%E8%A1%97%2C_%E5%B0%8F%E6%A8%BD%2C_%E5%8C%97%E6%B5%B7%E9%81%93%2C_%E6%97%A5%E6%9C%AC%2C_%E5%B0%8F%E6%A8%BD%E5%A0%BA%E7%94%BA%E9%80%9A%E3%82%8A%E5%95%86%E5%BA%97%E8%A1%97%2C_%E3%81%8A%E3%81%9F%E3%82%8B%E3%81%97%2C_%E3%81%BB%E3%81%A3%E3%81%8B%E3%81%84%E3%81%A9%E3%81%86%2C_%E3%81%AB%E3%81%A3%E3%81%BD%E3%82%93%2C_%E3%81%AB%E3%81%BB%E3%82%93_%2816145496863%29.jpg/960px-thumbnail.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Otaru_Sakaimachi_Dori_Shopping_Street,_Otaru,_Hokkaido,_Japan,_%E5%B0%8F%E6%A8%BD%E5%A0%BA%E7%94%BA%E9%80%9A%E5%95%86%E5%BA%97%E8%A1%97,_%E5%B0%8F%E6%A8%BD,_%E5%8C%97%E6%B5%B7%E9%81%93,_%E6%97%A5%E6%9C%AC,_%E5%B0%8F%E6%A8%BD%E5%A0%BA%E7%94%BA%E9%80%9A%E3%82%8A%E5%95%86%E5%BA%97%E8%A1%97,_%E3%81%8A%E3%81%9F%E3%82%8B%E3%81%97,_%E3%81%BB%E3%81%A3%E3%81%8B%E3%81%84%E3%81%A9%E3%81%86,_%E3%81%AB%E3%81%A3%E3%81%BD%E3%82%93,_%E3%81%AB%E3%81%BB%E3%82%93_(16145496863).jpg', author: 'bryan...', license: 'CC BY-SA 2.0', label: '小樽堺町通商店街外觀' },
      bieiSenka: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Vegitable_Shop_%5E_Restaurant_JA%E3%81%B3%E3%81%88%E3%81%84%E7%BE%8E%E7%91%9B%E9%81%B8%E6%9E%9C_-_panoramio.jpg/960px-Vegitable_Shop_%5E_Restaurant_JA%E3%81%B3%E3%81%88%E3%81%84%E7%BE%8E%E7%91%9B%E9%81%B8%E6%9E%9C_-_panoramio.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Vegitable_Shop_%5E_Restaurant_JA%E3%81%B3%E3%81%88%E3%81%84%E7%BE%8E%E7%91%9B%E9%81%B8%E6%9E%9C_-_panoramio.jpg', author: 'MNRNSD', license: 'CC BY-SA 3.0', label: 'JA びえい美瑛選果外觀' },
      ningle: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/130503_Ningle_Terrace_Furano_Hokkaido_Japan03s.jpg/960px-130503_Ningle_Terrace_Furano_Hokkaido_Japan03s.jpg', credit: 'https://commons.wikimedia.org/wiki/File:130503_Ningle_Terrace_Furano_Hokkaido_Japan03s.jpg', author: '663highland', license: 'CC BY-SA 4.0', label: '森林精靈露台木屋群外觀' },
      furanoMarche: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/%E3%83%95%E3%83%A9%E3%83%8E%E3%83%9E%E3%83%AB%E3%82%B7%E3%82%A7%E5%A4%96%E8%A6%B3.jpg/960px-%E3%83%95%E3%83%A9%E3%83%8E%E3%83%9E%E3%83%AB%E3%82%B7%E3%82%A7%E5%A4%96%E8%A6%B3.jpg', credit: 'https://commons.wikimedia.org/wiki/File:%E3%83%95%E3%83%A9%E3%83%8E%E3%83%9E%E3%83%AB%E3%82%B7%E3%82%A7%E5%A4%96%E8%A6%B3.jpg', author: '西本伸顕', license: 'CC BY-SA 4.0', label: 'フラノマルシェ外觀' },
      onsenStreet: { src: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Wakasaimo-honpo.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Wakasaimo-honpo.jpg', author: '橄欖岩', license: 'CC BY-SA 3.0', label: 'わかさいも本舗洞爺湖本店外觀' },
      nisekoMilk: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/%E3%83%8B%E3%82%BB%E3%82%B3%E9%AB%99%E6%A9%8B%E7%89%A7%E5%A0%B4%E3%81%8B%E3%82%89%E3%81%AE%E7%BE%8A%E8%B9%84%E5%B1%B1.jpg/960px-%E3%83%8B%E3%82%BB%E3%82%B3%E9%AB%99%E6%A9%8B%E7%89%A7%E5%A0%B4%E3%81%8B%E3%82%89%E3%81%AE%E7%BE%8A%E8%B9%84%E5%B1%B1.jpg', credit: 'https://commons.wikimedia.org/wiki/File:%E3%83%8B%E3%82%BB%E3%82%B3%E9%AB%99%E6%A9%8B%E7%89%A7%E5%A0%B4%E3%81%8B%E3%82%89%E3%81%AE%E7%BE%8A%E8%B9%84%E5%B1%B1.jpg', author: 'Koda6029', license: 'CC BY-SA 4.0', label: '二世谷高橋牧場園區與羊蹄山' },
      yoichiShop: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/130823Nikka_Wisky_Yoichi_Distillery_Hokkaido_Japan02s3.jpg/960px-130823Nikka_Wisky_Yoichi_Distillery_Hokkaido_Japan02s3.jpg', credit: 'https://commons.wikimedia.org/wiki/File:130823Nikka_Wisky_Yoichi_Distillery_Hokkaido_Japan02s3.jpg', author: '663highland', license: 'CC BY 2.5', label: '余市蒸餾所建築外觀' },
      alpenOtaru: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Alpen_Tokyo_Sporting_Goods_Store%2C_Shinjuku_%2853416989724%29.jpg/960px-Alpen_Tokyo_Sporting_Goods_Store%2C_Shinjuku_%2853416989724%29.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Alpen_Tokyo_Sporting_Goods_Store,_Shinjuku_(53416989724).jpg', author: 'Stephen Kelly', license: 'CC BY 2.0', label: 'Alpen 門市外觀（非指定分店）' },
      alpenMiyanosawa: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/SPORTS_DEPO_Akita.jpg/960px-SPORTS_DEPO_Akita.jpg', credit: 'https://commons.wikimedia.org/wiki/File:SPORTS_DEPO_Akita.jpg', author: '掬茶', license: 'CC BY-SA 3.0', label: 'SPORTS DEPO 門市外觀（非指定分店）' },
      alpenKosei: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/SPORTS_DEPO_in_the_Port_of_Sendai.JPG/960px-SPORTS_DEPO_in_the_Port_of_Sendai.JPG', credit: 'https://commons.wikimedia.org/wiki/File:SPORTS_DEPO_in_the_Port_of_Sendai.JPG', author: '広瀬川', license: '公眾領域', label: 'SPORTS DEPO 門市外觀（非指定分店）' },
      alpenTsukisamu: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Sports_Depo_Barajima_20260607.jpg/960px-Sports_Depo_Barajima_20260607.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Sports_Depo_Barajima_20260607.jpg', author: '掬茶', license: 'CC BY-SA 4.0', label: 'SPORTS DEPO 門市外觀（非指定分店）' },
      ctsDomestic: { src: './assets/photos/specialties/ctsDomesticTop10.jpg', credit: '', author: '使用者提供', license: '旅伴整理', label: '新千歲機場必買 TOP 10 伴手禮圖卡' },
      ctsKitakaro: { src: './assets/photos/restaurants/kitakaroNewChitose.jpg', credit: '', author: '使用者提供', license: '門市實拍', label: '北菓楼 新千歲機場店 門市實景' },
      ctsLetao: { src: './assets/photos/specialties/ctsLetaoNouvelleVague.jpg', credit: '', author: '使用者提供', license: '官方商品照', label: 'LeTAO ヌーベルバーグ ショコラティエ 新千歲機場店' },
      ctsKinotoya: { src: './assets/photos/restaurants/kinotoyaNewChitose.jpg', credit: '', author: '使用者提供', license: '門市實拍', label: 'きのとや 新千歲機場店 門市實景' },
      ctsBieiSenka: { src: './assets/photos/specialties/ctsBieiSenka.jpg', credit: '', author: '使用者提供', license: '門市實拍', label: '美瑛選果 新千歲機場店 門市實景' },
      ctsCalbee: { src: './assets/photos/restaurants/calbeePlusNewChitose.jpg', credit: '', author: '使用者提供', license: '門市實拍', label: 'Calbee+ 新千歲機場店 門市實景' },
      ctsRoyceWorld: { src: './assets/photos/restaurants/royceChocolateWorld.jpg', credit: '', author: '使用者提供', license: '門市實拍', label: 'ROYCE’ Chocolate World 門市實景' },
      ctsDutyFree: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/New_Chitose_Airport_outside_%28International%29.jpg/960px-New_Chitose_Airport_outside_%28International%29.jpg', credit: 'https://commons.wikimedia.org/wiki/File:New_Chitose_Airport_outside_(International).jpg', author: '欅 (Keyaki)', license: 'CC BY-SA 3.0', label: '新千歲機場國際線航廈外觀' },
      // Supermarkets & convenience stores (17)
      gateSeicoNissei: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Nissay_Sapporo_Building_202507.jpg/960px-Nissay_Sapporo_Building_202507.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Nissay_Sapporo_Building_202507.jpg', author: '掬茶', license: 'CC BY-SA 4.0', label: '日本生命札幌ビル外觀（1F 門市）' },
      gateSeicoKita3: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Seicomart._%2851898080052%29.jpg/960px-Seicomart._%2851898080052%29.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Seicomart._(51898080052).jpg', author: 'MIKI Yoshihito', license: 'CC BY 2.0', label: 'Seicomart 札幌門市外觀（非指定分店）' },
      gateTokyuFood: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Tokyu_Dept_Store_Sapporo_20070603-001.jpg/960px-Tokyu_Dept_Store_Sapporo_20070603-001.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Tokyu_Dept_Store_Sapporo_20070603-001.jpg', author: 'J o', license: 'CC BY-SA 3.0', label: '東急百貨さっぽろ店外觀' },
      gateDaimaruFood: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Daimaru_JR_Sapporo_station.jpg/960px-Daimaru_JR_Sapporo_station.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Daimaru_JR_Sapporo_station.jpg', author: 'Sengoku40', license: 'CC BY-SA 3.0', label: '大丸札幌店外觀' },
      gateMaxvalu: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Iias_Max_Valu.jpg/960px-Iias_Max_Valu.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Iias_Max_Valu.jpg', author: 'Ninosan', license: 'CC0', label: 'MaxValu 札幌門市外觀（非指定分店）' },
      furanoSeico: { src: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Seicomart_in_Hokkaido.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Seicomart_in_Hokkaido.jpg', author: 'Sgroey', license: 'CC BY-SA 4.0', label: 'Seicomart 北海道門市外觀（非指定分店）' },
      furanoLawson: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/LAWSON-dekitate3.jpg/960px-LAWSON-dekitate3.jpg', credit: 'https://commons.wikimedia.org/wiki/File:LAWSON-dekitate3.jpg', author: 'ノースマン5614', license: 'CC BY-SA 3.0', label: 'Lawson 北海道門市外觀（非指定分店）' },
      furanoRalse: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Ralse_Plaza_Ralse_Mart_Ashibetsu.jpg/960px-Ralse_Plaza_Ralse_Mart_Ashibetsu.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Ralse_Plaza_Ralse_Mart_Ashibetsu.jpg', author: 'Sinryow', license: 'CC BY-SA 4.0', label: 'ラルズマート門市外觀（非指定分店）' },
      furanoCoop: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/COOP-Sapporo-Shinhassamu01.JPG/960px-COOP-Sapporo-Shinhassamu01.JPG', credit: 'https://commons.wikimedia.org/wiki/File:COOP-Sapporo-Shinhassamu01.JPG', author: 'RJD', license: 'CC BY 3.0', label: 'コープさっぽろ門市外觀（非指定分店）' },
      furanoHokuren: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Hokuren-Shop.Maeda02.JPG/960px-Hokuren-Shop.Maeda02.JPG', credit: 'https://commons.wikimedia.org/wiki/File:Hokuren-Shop.Maeda02.JPG', author: 'RJD', license: 'CC BY 3.0', label: 'ホクレンショップ門市外觀（非指定分店）' },
      toyaSeico: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Seicomart_S%C5%8Dunky%C5%8D.JPG/960px-Seicomart_S%C5%8Dunky%C5%8D.JPG', credit: 'https://commons.wikimedia.org/wiki/File:Seicomart_S%C5%8Dunky%C5%8D.JPG', author: '221.20', license: '公眾領域', label: 'Seicomart 溫泉街門市外觀（非指定分店）' },
      toyaSeven: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Eniwa_711_Aioi.jpg/960px-Eniwa_711_Aioi.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Eniwa_711_Aioi.jpg', author: 'Prosperosity', license: 'CC BY-SA 3.0', label: '7-Eleven 北海道門市外觀（非指定分店）' },
      toyaAmart: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/A-Coop_Nanporo_Store.jpg/960px-A-Coop_Nanporo_Store.jpg', credit: 'https://commons.wikimedia.org/wiki/File:A-Coop_Nanporo_Store.jpg', author: '禁樹なずな', license: 'CC BY-SA 4.0', label: '北海道農協系超市外觀（非指定分店）' },
      yuniPA: { src: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Yuni_PA%2C_for_Obihiro_%2C_Doto_Expwy.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Yuni_PA,_for_Obihiro_,_Doto_Expwy.jpg', author: 'Him56', license: 'CC BY-SA 3.0', label: '道東自動車道 由仁PA 外觀' },
      otaruFamima: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/FamilyMart_Sapporo_Kita_6_jo_Nishi_7_chome_Shop_-_Jan_20%2C_2026.jpg/960px-FamilyMart_Sapporo_Kita_6_jo_Nishi_7_chome_Shop_-_Jan_20%2C_2026.jpg', credit: 'https://commons.wikimedia.org/wiki/File:FamilyMart_Sapporo_Kita_6_jo_Nishi_7_chome_Shop_-_Jan_20,_2026.jpg', author: 'Keiichi Yasu', license: 'CC BY-SA 4.0', label: 'FamilyMart 北海道門市外觀（非指定分店）' },
      otaruLawson: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Lawson_Hakodate_Ishikawach%C5%8D_Store_20240901.jpg/960px-Lawson_Hakodate_Ishikawach%C5%8D_Store_20240901.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Lawson_Hakodate_Ishikawach%C5%8D_Store_20240901.jpg', author: 'Ryo FUKAsawa', license: 'CC BY 2.0', label: 'Lawson 北海道門市外觀（非指定分店）' },
      otaruRalse: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Ralse_Store_Oasa.jpg/960px-Ralse_Store_Oasa.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Ralse_Store_Oasa.jpg', author: 'Sinryow', license: 'CC BY-SA 4.0', label: 'ラルズ系超市外觀（非指定分店）' }
    };

    const renderExteriorPhoto = (item) => {
      if (!item) return '';
      if (item.photo) {
        return `<figure class="dd-photo dd-photo-verified dd-photo-user dd-exterior-photo"><img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.name)} 外觀" loading="lazy" decoding="async"><figcaption><span>${escapeHtml(item.name)}</span></figcaption></figure>`;
      }
      const ext = EXTERIOR_PHOTOS[item.id];
      if (!ext) return '';
      return `<figure class="dd-photo dd-exterior-photo" data-exterior-photo="${escapeHtml(item.id)}">` +
        `<img src="${escapeHtml(ext.src)}" alt="${escapeHtml(item.name + '｜' + ext.label)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
        `<figcaption><span>${escapeHtml(ext.label)}</span></figcaption></figure>`;
    };

    const SAPPORO_DEPT_IDS = ['daimaru', 'stellar', 'tokyu', 'parco', 'moyuk', 'mitsukoshi', 'tanukikoji', 'cocono', 'apia', 'redbrick'];
    const extraTags = {
      tokyu: ['百貨', '文具雜貨'], parco: ['百貨'], stellar: ['電器・服飾'], moyuk: ['文具雜貨'],
      daimaru: ['美妝・精品', '鋼絲包', '伴手禮'], mitsukoshi: ['美妝・精品', '鋼絲包', '伴手禮']
    };
    const tagsFor = item => [item.tag, ...(extraTags[item.id] || [])];
    const tiers = { must: '必逛', target: '目標買', optional: '順路' };
    const shopHintEl = document.getElementById('dd-shopping-hint');
    const shopTagsEl = document.getElementById('dd-shopping-tags');
    const shopListEl = document.getElementById('dd-shopping-list');
    let activeShopTag = 'all';
    let focusedDayShopId = '';

    const resolveDayShops = () => {
      const dayIdx = (typeof window.state !== 'undefined' && Number.isInteger(window.state.day)) ? window.state.day : 0;
      const planKey = (typeof window.state !== 'undefined' && window.state.plan === 'B') ? 'B' : 'A';
      const entry = DAY_SHOPS[`${dayIdx}${planKey}`] || DAY_SHOPS[String(dayIdx)] || DAY_SHOPS['0'];
      const ids = entry.ids.slice();
      const items = ids.map((id) => SHOP_CATALOG[id]).filter(Boolean);
      return { hint: entry.hint, guide: entry.guide || null, items };
    };

    const renderDailyShopping = () => {
      if (!shopListEl) return;
      const { hint, guide, items } = resolveDayShops();
      if (shopHintEl) {
        shopHintEl.textContent = hint;
        if (guide) {
          const link = document.createElement('a');
          link.className = 'dd-hint-guide-link';
          link.href = guide.href;
          link.textContent = guide.label;
          shopHintEl.append(' ', link);
        }
      }

      const uniqueTags = [...new Set([...items.map(item => item.tag), ...items.flatMap(tagsFor)])];
      document.getElementById('shopPlan').hidden = window.state?.day !== 7;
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
        : items.filter((item) => tagsFor(item).includes(activeShopTag));

      shopListEl.innerHTML = filtered.map(shopCard).join('');
    };

    function shopCard(item, idx) {
        const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`;
        const floorLink = item.floor
          ? `<a href="${escapeHtml(item.floor)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.name)} 樓層指南">樓層指南 ↗</a>`
          : '';
        const couponIds = typeof window.getCouponIdsForShop === 'function'
          ? window.getCouponIdsForShop(item.id)
          : [];
        const couponLabel = couponIds.length > 1
          ? `優惠券（${couponIds.length} 家）`
          : '優惠券';
        const couponBtn = couponIds.length
          ? `<button type="button" class="coupon-inline-btn" data-shop-coupon="${escapeHtml(couponIds.join(','))}" aria-label="查看 ${escapeHtml(item.name)} 優惠券">${escapeHtml(couponLabel)}</button>`
          : '';
        const walk = SAPPORO_DEPT_IDS.includes(item.id);
        const label = walk ? tiers[item.tier] || '順路' : item.tag;
        const isFocused = focusedDayShopId === item.id;
        const photoMarkup = renderExteriorPhoto(item);
        return `<li class="dd-shop-card${isFocused ? ' is-map-focused' : ''}" data-day-shop="${escapeHtml(item.id)}">` +
          `${photoMarkup}` +
          `<div class="dd-shop-head">` +
            `<div class="dd-shop-title"><span class="dd-shop-num">${idx + 1}</span><span>${escapeHtml(item.name)}</span></div>` +
            `<span class="dd-shop-pill">${escapeHtml(label)}</span>` +
          `</div>` +
          `<div class="dd-shop-hours">${escapeHtml(item.hours)}</div>` +
          `<details class="shop-info"><summary>樓層與店家資訊</summary><p class="dd-shop-desc">${escapeHtml(item.desc)}</p>` +
          `${floorLink}</details>` +
          `<div class="dd-shop-foot">` +
            `<span>${escapeHtml(item.walk)}</span>` +
            (walk ? `<button type="button" class="walk-pin" data-walk-pin="${item.id}">步行圖 ↗</button>` : '') +
            `<div class="dd-shop-actions">` +
              `${couponBtn}` +
              `<button type="button" class="dd-shop-locate" data-shop-locate="${escapeHtml(item.id)}" aria-label="在當日地圖定位 ${escapeHtml(item.name)}">當日地圖</button>` +
              `<a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer" aria-label="在 Google Maps 查看 ${escapeHtml(item.name)}">Google Maps ↗</a>` +
            `</div>` +
          `</div>` +
        `</li>`;
    }


    if (shopTagsEl) {
      shopTagsEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-shop-tag]');
        if (!btn) return;
        activeShopTag = btn.dataset.shopTag || 'all';
        renderDailyShopping();
        const active = shopTagsEl.querySelector('[aria-pressed=true]');
        active?.focus({ preventScroll: true });
        active?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      });
    }

    const dayCouponsBtn = document.getElementById('dd-day-coupons-btn');
    const syncDayCouponsButton = () => {
      if (!dayCouponsBtn) return;
      const dayIdx = (typeof window.state !== 'undefined' && Number.isInteger(window.state.day))
        ? String(window.state.day)
        : '0';
      const ids = typeof window.getCouponIdsForDay === 'function'
        ? window.getCouponIdsForDay(dayIdx)
        : [];
      if (!ids.length) {
        dayCouponsBtn.hidden = true;
        return;
      }
      dayCouponsBtn.hidden = false;
      dayCouponsBtn.textContent = ids.length === 1
        ? '當日順路優惠券'
        : `當日順路優惠券（${ids.length} 家）`;
    };

    if (shopListEl) {
      shopListEl.addEventListener('click', (event) => {
        if (event.target.closest('a,details')) return;
        const pin = event.target.closest('[data-walk-pin]');
        if (pin) { focusDeptOnMap(pin.dataset.walkPin); return; }
        const couponBtn = event.target.closest('[data-shop-coupon]');
        if (couponBtn) {
          event.stopPropagation();
          const ids = (couponBtn.dataset.shopCoupon || '').split(',').filter(Boolean);
          if (!ids.length) return;
          if (typeof window.openCouponAction === 'function') {
            window.openCouponAction(ids);
          } else if (typeof window.openCouponDialog === 'function') {
            window.openCouponDialog(ids);
          }
          return;
        }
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

    // Delegated coupon wallet triggers (payment-2027, sapporo-shopping, dd-shopping-collection)
    document.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      const dayTrigger = event.target.closest('[data-open-day-coupons]');
      if (dayTrigger) {
        const dayIdx = (typeof window.state !== 'undefined' && Number.isInteger(window.state.day))
          ? String(window.state.day)
          : '0';
        const ids = typeof window.getCouponIdsForDay === 'function'
          ? window.getCouponIdsForDay(dayIdx)
          : [];
        if (!ids.length) return;
        if (typeof window.openCouponAction === 'function') {
          window.openCouponAction(ids);
        } else if (typeof window.openCouponDialog === 'function') {
          window.openCouponDialog(ids);
        }
        return;
      }
      const trigger = event.target.closest('[data-open-coupon]');
      if (!trigger) return;
      const raw = (trigger.dataset.openCoupon || '').trim();
      if (!raw) {
        if (typeof window.openCouponDialog === 'function') window.openCouponDialog();
        return;
      }
      const target = raw.includes(',')
        ? raw.split(',').map((s) => s.trim()).filter(Boolean)
        : raw;
      if (typeof window.openCouponAction === 'function') {
        window.openCouponAction(target);
      } else if (typeof window.openCouponDialog === 'function') {
        window.openCouponDialog(target);
      }
    });

    window.addEventListener('hokkaido:daychange', () => {
      document.getElementById('discover-hub').hidden = true;
      if (shopTagsEl) shopTagsEl.scrollLeft = 0;
      activeShopTag = 'all';
      focusedDayShopId = '';
      renderDailyShopping();
      syncDayCouponsButton();
    });
    renderDailyShopping();
    syncDayCouponsButton();

    // 5b. Grocery & convenience stores near tonight's stay (kept out of the photo-led food cards)
    const GROCERY_CATALOG = {
      gateSeicoNissei: {"id": "gateSeicoNissei", "name": "セイコーマート ニッセイ札幌ビル店", "tag": "便利商店", "near": "stay", "lat": 43.0653, "lng": 141.3518, "walk": "今晚住宿旁・步行約 2 分", "hours": "06:00–24:00", "address": "札幌市中央区北3条西4-1-1 日本生命札幌ビル1F", "desc": "北海道在地超商，HOT CHEF 現做飯糰與便當；早餐、宵夜最近的一間。", "query": "セイコーマート ニッセイ札幌ビル店", "source": "https://tokubai.co.jp/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88"},
      gateSeicoKita3: {"id": "gateSeicoKita3", "name": "セイコーマート 北3条店", "tag": "便利商店", "near": "stay", "lat": 43.0648, "lng": 141.3565, "walk": "今晚住宿旁・步行約 4 分", "hours": "24 小時", "address": "札幌市中央区北3条西1-2-9", "desc": "24 小時營業，深夜回飯店也買得到水與早餐。", "query": "セイコーマート 北3条店", "source": "https://tokubai.co.jp/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88"},
      gateTokyuFood: {"id": "gateTokyuFood", "name": "東急百貨店さっぽろ店 B1 東急フードショー", "tag": "百貨食品館", "near": "stay", "lat": 43.0672, "lng": 141.354, "walk": "今晚住宿旁・步行約 3 分", "hours": "10:00–20:00", "address": "札幌市中央区北4条西2-1", "desc": "生鮮、水果與熟食；傍晚可買哈密瓜切片、壽司當宵夜。", "query": "東急百貨店 さっぽろ店", "source": "https://www.tokyu-dept.co.jp/sapporo/"},
      gateDaimaruFood: {"id": "gateDaimaruFood", "name": "大丸札幌店 B1 食品館", "tag": "百貨食品館", "near": "stay", "lat": 43.0681, "lng": 141.3512, "walk": "今晚住宿旁・步行約 5 分", "hours": "10:00–20:00", "address": "札幌市中央区北5条西4-7", "desc": "熟食、便當與北海道甜點最齊，適合買房內晚餐或隔天早餐麵包。", "query": "大丸札幌店", "source": "https://www.daimaru.co.jp/sapporo/hours.html"},
      gateMaxvalu: {"id": "gateMaxvalu", "name": "マックスバリュ 北1条東店", "tag": "超市", "near": "stay", "lat": 43.0625, "lng": 141.366, "walk": "今晚住宿旁・步行約 18–20 分", "hours": "09:00–23:00", "address": "札幌市中央区北1条東6-10-9", "desc": "飯店步行範圍內最近的一般超市，價格比百貨食品館便宜；要買大量飲料、零食再來。", "query": "マックスバリュ 北1条東店", "source": "https://tokubai.co.jp/%E3%83%9E%E3%83%83%E3%82%AF%E3%82%B9%E3%83%90%E3%83%AA%E3%83%A5/188071"},
      furanoSeico: {"id": "furanoSeico", "name": "セイコーマート 富良野北の峰店", "tag": "便利商店", "near": "stay", "lat": 43.336, "lng": 142.369, "walk": "今晚住宿旁・車程約 2–3 分", "hours": "06:00–24:00", "address": "富良野市北の峰町30-19", "desc": "離 HITOHANA 最近；06:00 開門，HOT CHEF 熱飯糰適合早出發。", "query": "セイコーマート 富良野北の峰店", "source": "https://tokubai.co.jp/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88/91410"},
      furanoLawson: {"id": "furanoLawson", "name": "ローソン 富良野北の峰店", "tag": "便利商店", "near": "stay", "lat": 43.338, "lng": 142.373, "walk": "今晚住宿旁・車程約 3 分", "hours": "24 小時", "address": "富良野市北の峰町1-26", "desc": "24 小時營業；深夜補水、冰品。", "query": "ローソン 富良野北の峰店", "source": "https://tokubai.co.jp/%E3%83%AD%E3%83%BC%E3%82%BD%E3%83%B3/188293"},
      furanoRalse: {"id": "furanoRalse", "name": "ラルズマート 富良野店", "tag": "超市", "near": "stay", "lat": 43.343, "lng": 142.386, "walk": "今晚住宿旁・車程約 6 分", "hours": "09:00–20:30", "address": "富良野市幸町12-12", "desc": "富良野市區超市；富良野牛奶、起司、哈密瓜與熟食，買房內晚餐或隔天早餐。", "query": "ラルズマート 富良野店", "source": "https://tokubai.co.jp/%E9%81%93%E5%8C%97%E3%82%A2%E3%83%BC%E3%82%AF%E3%82%B9/309"},
      furanoCoop: {"id": "furanoCoop", "name": "コープさっぽろ 富良野店", "tag": "超市", "near": "stay", "lat": 43.347, "lng": 142.381, "walk": "今晚住宿旁・車程約 6–7 分", "hours": "09:00–20:00（部分資料寫至 21:00）", "address": "富良野市若葉町13-1", "desc": "北海道生協；熟食與在地蔬果多，傍晚常有折扣。", "query": "コープさっぽろ 富良野店", "source": "https://tokubai.co.jp/%E3%82%B3%E3%83%BC%E3%83%97%E3%81%95%E3%81%A3%E3%81%BD%E3%82%8D/13302"},
      furanoHokuren: {"id": "furanoHokuren", "name": "ホクレンショップ フードファーム ふらのフォーレスト店", "tag": "超市", "near": "stay", "lat": 43.341, "lng": 142.39, "walk": "今晚住宿旁・車程約 7 分", "hours": "09:30–21:00（部分日子不同）", "address": "富良野市新富町2-5", "desc": "農協系超市，北海道產蔬果、乳製品齊；營業到 21:00，晚歸也來得及。", "query": "ホクレンショップ ふらのフォーレスト店", "source": "https://tokubai.co.jp/%E3%83%9B%E3%82%AF%E3%83%AC%E3%83%B3%E3%82%B7%E3%83%A7%E3%83%83%E3%83%97%E3%83%95%E3%83%BC%E3%83%89%E3%83%95%E3%82%A1%E3%83%BC%E3%83%A0/71523"},
      toyaSeico: {"id": "toyaSeico", "name": "セイコーマート 洞爺たなか店", "tag": "便利商店", "near": "stay", "lat": 42.567, "lng": 140.821, "walk": "今晚住宿旁・步行約 5 分", "hours": "06:00–24:00", "address": "虻田郡洞爺湖町洞爺湖温泉38-1", "desc": "溫泉街內的北海道超商；看完湖上煙火可來買宵夜。", "query": "セイコーマート 洞爺たなか店", "source": "https://tokubai.co.jp/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88/90441"},
      toyaSeven: {"id": "toyaSeven", "name": "セブン-イレブン 洞爺湖温泉店", "tag": "便利商店", "near": "stay", "lat": 42.565, "lng": 140.823, "walk": "今晚住宿旁・步行約 6 分", "hours": "24 小時", "address": "虻田郡洞爺湖町洞爺湖温泉13-6", "desc": "24 小時營業；溫泉街沒有超市，補給以兩間超商為主。", "query": "セブンイレブン 洞爺湖温泉店", "source": "https://tokubai.co.jp/%E3%82%BB%E3%83%96%E3%83%B3%E3%82%A4%E3%83%AC%E3%83%96%E3%83%B3/193791"},
      toyaAmart: {"id": "toyaAmart", "name": "Aマート とうや湖店", "tag": "超市", "near": "stay", "lat": 42.552, "lng": 140.77, "walk": "今晚住宿旁・車程約 10–12 分", "hours": "10:00–19:00", "address": "虻田郡洞爺湖町旭町30-3（JR 洞爺站旁）", "desc": "離洞爺湖溫泉最近的超市，溫泉街內沒有超市。比上限 10 分稍遠，且 10:00 才開，適合入住前順路採買晚餐、水果與飲料。", "query": "Aマート とうや湖店", "source": "https://tokubai.co.jp/A%E3%83%9E%E3%83%BC%E3%83%88/257869", "farException": true},
      yuniPA: {"id": "yuniPA", "name": "道東道 由仁PA（札幌方向）特設攤位", "tag": "休息站", "near": "route", "lat": 43.0, "lng": 141.85, "walk": "沿途補給・富良野出發約 1 小時 15 分", "hours": "10:00–17:00（2026 年 4/22–11/3；2027 年待公布）", "address": "夕張郡由仁町（道東自動車道 往千歳恵庭JCT 方向）", "desc": "6/15 南下洞爺湖途中休息；霜淇淋、和菓子、在地蔬果與伴手禮。", "query": "由仁PA 道東自動車道", "source": "https://www.driveplaza.com/trip/area/hokkaido/specialbooth/"},
      otaruFamima: {"id": "otaruFamima", "name": "ファミリーマート 小樽色内1丁目店", "tag": "便利商店", "near": "stay", "lat": 43.1958, "lng": 140.9965, "walk": "今晚住宿旁・步行約 2 分", "hours": "出發前確認", "address": "小樽市色内1-3-13", "desc": "離 OMO5 最近，運河散步順路。", "query": "ファミリーマート 小樽色内1丁目店", "source": "https://tokubai.co.jp/%E3%83%95%E3%82%A1%E3%83%9F%E3%83%AA%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88/94507"},
      otaruLawson: {"id": "otaruLawson", "name": "ローソン 小樽色内店", "tag": "便利商店", "near": "stay", "lat": 43.198, "lng": 140.995, "walk": "今晚住宿旁・步行約 5–7 分", "hours": "24 小時", "address": "小樽市色内1-15-13", "desc": "24 小時營業；隔天早出發積丹前可先買早餐與飲料。", "query": "ローソン 小樽色内店", "source": "https://tokubai.co.jp/%E3%83%AD%E3%83%BC%E3%82%BD%E3%83%B3/59256"},
      otaruRalse: {"id": "otaruRalse", "name": "ラルズマート 手宮店", "tag": "超市", "near": "stay", "lat": 43.205, "lng": 140.993, "walk": "今晚住宿旁・步行約 13–15 分", "hours": "09:00–21:00", "address": "小樽市錦町2-16", "desc": "最近的一般超市（開車約 4 分）；積丹自駕前補水、水果與零食。", "query": "ラルズマート 手宮店", "source": "https://tokubai.co.jp/%E3%83%A9%E3%83%AB%E3%82%BA%E3%83%9E%E3%83%BC%E3%83%88/193215"}
    };
    const DAY_GROCERY = {
      '0': { hint: "今晚住 THE GATE HOTEL 札幌：Seicomart 就在斜對面，百貨 B1 食品館營業到 20:00。", ids: ["gateSeicoNissei", "gateSeicoKita3", "gateTokyuFood", "gateDaimaruFood", "gateMaxvalu"] },
      '1': { hint: "索朗祭回飯店前，可在大丸或東急 B1 買熟食回房間吃；深夜用 Seicomart。", ids: ["gateSeicoNissei", "gateSeicoKita3", "gateTokyuFood", "gateDaimaruFood", "gateMaxvalu"] },
      '2': { hint: "今晚住 HITOHANA（富良野北之峰）：超商車程 3 分內；市區超市 20:30–21:00 打烊，晚餐後要買請趁早。", ids: ["furanoSeico", "furanoLawson", "furanoRalse", "furanoCoop", "furanoHokuren"] },
      '3': { hint: "明天 09:00 退房長途南下：今晚先在超市或 Seicomart 買好隔天早餐、飲料與車上零食。", ids: ["furanoSeico", "furanoLawson", "furanoRalse", "furanoCoop", "furanoHokuren"] },
      '4': { hint: "洞爺湖溫泉街沒有超市，只有兩間超商（步行 5–6 分）；最近的超市在洞爺站旁（車程 10–12 分，10:00–19:00），入住前順路先買。南下途中可在由仁 PA 休息補給。", ids: ["toyaSeico", "toyaSeven", "toyaAmart", "yuniPA"] },
      '5': { hint: "今晚住 OMO5 小樽：FamilyMart 步行 2 分；隔天積丹自駕的水與零食可在超市一次買齊。", ids: ["otaruFamima", "otaruLawson", "otaruRalse"] },
      '6': { hint: "還車回札幌後：Seicomart 最近；百貨 B1 食品館 20:00 打烊，趕不上就改用超商。", ids: ["gateSeicoNissei", "gateSeicoKita3", "gateTokyuFood", "gateDaimaruFood", "gateMaxvalu"] },
      '7': { hint: "購物日：B1 食品館順路買宵夜；大量零食與飲料去マックスバリュ比較便宜。", ids: ["gateSeicoNissei", "gateSeicoKita3", "gateTokyuFood", "gateDaimaruFood", "gateMaxvalu"] },
      '8': { hint: "返台早上：退房前在 Seicomart 買早餐；機場國內線也有便利商店。", ids: ["gateSeicoNissei", "gateSeicoKita3"] }
    };
    const groceryListEl = document.getElementById('dd-grocery-list');
    const groceryHintEl = document.getElementById('dd-grocery-hint');
    const resolveDayGrocery = () => {
      const dayIdx = (typeof window.state !== 'undefined' && Number.isInteger(window.state.day)) ? window.state.day : 0;
      const entry = DAY_GROCERY[String(dayIdx)] || DAY_GROCERY['0'];
      return { hint: entry.hint, items: entry.ids.map((id) => GROCERY_CATALOG[id]).filter(Boolean) };
    };
    const renderDailyGrocery = () => {
      if (!groceryListEl) return;
      const { hint, items } = resolveDayGrocery();
      if (groceryHintEl) groceryHintEl.textContent = hint;
      groceryListEl.innerHTML = items.map((item, idx) => {
        const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`;
        const source = item.source
          ? `<a href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.name)} 店舖資訊">店舖資訊 ↗</a>`
          : '';
        const photoMarkup = renderExteriorPhoto(item);
        return `<li class="dd-shop-card${item.near === 'route' ? ' is-route' : ''}" data-grocery="${escapeHtml(item.id)}">` +
          `${photoMarkup}` +
          `<div class="dd-shop-head">` +
            `<div class="dd-shop-title"><span class="dd-shop-num">${idx + 1}</span><span>${escapeHtml(item.name)}</span></div>` +
            `<span class="dd-shop-pill">${escapeHtml(item.tag)}</span>` +
          `</div>` +
          `<span class="dd-grocery-dist">${escapeHtml(item.walk)}</span>` +
          `<div class="dd-shop-hours">營業時間｜${escapeHtml(item.hours)}</div>` +
          `<p class="dd-shop-desc">${escapeHtml(item.address)}。${escapeHtml(item.desc)}</p>` +
          `<div class="dd-shop-foot">` +
            `<span>${item.near === 'route' ? '沿途補給' : '今晚住宿旁'}</span>` +
            `<div class="dd-shop-actions">` +
              `<button type="button" class="dd-shop-locate" data-grocery-locate="${escapeHtml(item.id)}" aria-label="在當日地圖定位 ${escapeHtml(item.name)}">地圖定位 ↓</button>` +
              `${source}` +
              `<a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer" aria-label="在 Google Maps 查看 ${escapeHtml(item.name)}">Google Maps ↗</a>` +
            `</div>` +
          `</div>` +
        `</li>`;
      }).join('') || '<li class="dd-empty">當日以移動為主，無住宿旁補給點。</li>';
    };
    if (groceryListEl) {
      groceryListEl.addEventListener('click', (event) => {
        if (event.target.closest('a,details')) return;
        const el = event.target.closest('[data-grocery-locate], [data-grocery]');
        if (!el) return;
        const spot = GROCERY_CATALOG[el.dataset.groceryLocate || el.dataset.grocery];
        if (!spot) return;
        groceryListEl.querySelectorAll('.dd-shop-card').forEach((card) => {
          card.classList.toggle('is-map-focused', card.dataset.grocery === spot.id);
        });
        if (typeof window.hokkaidoFocusDayMap === 'function') window.hokkaidoFocusDayMap(spot);
      });
    }
    window.addEventListener('hokkaido:daychange', renderDailyGrocery);
    renderDailyGrocery();

    // 6. Interactive Sapporo Downtown Department Store Walking Map (#dept-walk-map)
    const deptSection = document.getElementById('sapporo-shopping');
    const deptMapEl = document.getElementById('dept-walk-map');
    const deptMapCard = document.getElementById('dept-map-card');
    const deptMapStatus = document.getElementById('deptMapStatus');
    const deptMapReset = document.getElementById('deptMapReset');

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
          script.onload = () => (window.L ? resolve(window.L) : (script.remove(), reject(new Error('Leaflet 未就緒'))));
          script.onerror = () => { script.remove(); reject(new Error('Leaflet 下載失敗')); };
          document.head.appendChild(script);
        }).catch(() => tryLoad(idx + 1));
      };
      return tryLoad(0);
    };

    const initDeptMap = () => {
      if (deptMap) return Promise.resolve(deptMap);
      if (deptMapLoading) return deptMapLoading;
      if (!deptMapEl) return Promise.resolve(null);

      deptMapCard.classList.remove('map-failed');
      deptMapReset.textContent = '顯示全區';
      deptMapLoading = ensureLeafletLib().then((L) => {
        deptMap = L.map(deptMapEl, {
          scrollWheelZoom: false,
          zoomControl: false,
          attributionControl: true
        });
        L.control.zoom({position:'bottomright'}).addTo(deptMap);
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
        hotelMarker.bindPopup('<strong>★ THE GATE HOTEL 札幌 by HULIC</strong><p>6/11–6/13、6/17–6/19 住宿｜B1 直結地下步行空間（Chi-Ka-Ho），往北 4 分鐘到大丸、往南 8 分鐘到大通。</p>');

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
            `<a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer">開啟 Google Maps 導航 ↗</a></p>`,
            { maxWidth: Math.min(270, Math.max(165, deptMapEl.clientWidth - 68)), maxHeight: 180 }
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
        deptMapLoading = null;
        deptMapCard.classList.add('map-failed');
        deptMapReset.textContent = '重新載入地圖';
        if (deptMapStatus) {
          deptMapStatus.textContent = '地圖需連網載入，可先點「Google Maps ↗」。';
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
        showWalkMap(true);
        panel.dispatchEvent(new Event('guide:open-map'));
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

    // Both Leaflet views share the map panel. Keep their bounds and markers independent.
    const panel = document.getElementById('dd-map-panel');
    const views = document.getElementById('mapViews');
    views.after(deptMapCard);
    deptMapCard.hidden = true;
    function showWalkMap(walk) {
      const wasWalking = !deptMapCard.hidden;
      deptMapCard.hidden = !walk;
      panel.classList.toggle('is-walking', walk);
      views.querySelectorAll('button').forEach(btn => {
        btn.setAttribute('aria-pressed', String((btn.dataset.view === 'walk') === walk));
      });
      if (walk) {
        initDeptMap().then(map => map?.invalidateSize());
      } else if (wasWalking) {
        window.hokkaidoRefreshDayMap?.();
      }
    }
    views.addEventListener('click', event => {
      const btn = event.target.closest('[data-view]');
      if (btn) showWalkMap(btn.dataset.view === 'walk');
    });
    panel.addEventListener('guide:day-map', () => showWalkMap(false));
    window.addEventListener('hokkaido:daychange', () => showWalkMap(false));
    document.getElementById('walkMapLink').onclick = () => {
      showWalkMap(true);
      panel.dispatchEvent(new Event('guide:open-map'));
    };
    if (deptSection) {
      // Use the same departure times as the D8 timeline, retaining the shopping tips.
      const stops = getDay(7).stops;
      deptSection.querySelectorAll('.dept-time-cell > strong').forEach((time, index) => {
        if (stops[index]) time.textContent = stops[index][0].split('–')[0];
      });
      for (const card of deptSection.querySelectorAll('.dept-shop-item[data-dept-spot]')) {
        const spot = SHOP_CATALOG[card.dataset.deptSpot];
        if (!spot) continue;
        // Keep the route's editorial notes; the directory owns hours, name and links.
        const details = document.createElement('details');
        details.className = 'shop-info';
        const summary = document.createElement('summary');
        summary.textContent = '樓層與店家資訊';
        details.append(summary, card.querySelector('p'));
        card.querySelector('.dept-shop-top h4').textContent = spot.name;
        card.querySelector('.dept-shop-hours').textContent = spot.hours;
        const coupon = card.querySelector('[data-open-coupon]');
        const ids = window.getCouponIdsForShop?.(spot.id) || [];
        if (coupon && ids.length) coupon.dataset.openCoupon = ids.join(',');
        const floor = card.querySelector('a[aria-label*="樓層"]');
        if (floor && spot.floor) floor.href = spot.floor;
        card.querySelector('.dept-shop-links').before(details);
        card.insertAdjacentHTML('afterbegin', renderExteriorPhoto(spot));
      }
      deptSection.addEventListener('error', (event) => {
        const image = event.target;
        if (!(image instanceof HTMLImageElement) || !image.closest('.dd-photo')) return;
        const figure = image.closest('.dd-photo');
        figure.classList.add('dd-photo-unavailable');
        image.remove();
        if (!figure.querySelector('.dd-photo-placeholder')) {
          const placeholder = document.createElement('div');
          placeholder.className = 'dd-photo-placeholder';
          const label = document.createElement('span');
          label.textContent = 'HOKKAIDO / EXTERIOR';
          const msg = document.createElement('small');
          msg.textContent = '照片載入失敗，請點來源查看';
          placeholder.append(label, msg);
          figure.prepend(placeholder);
        }
      }, true);
      deptSection.addEventListener('click', (event) => {
        if (event.target.closest('a, details, [data-open-coupon]')) return;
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
          deptMapStatus.textContent = '全區：札幌站 → 飯店 → 大通 → 狸小路 → 薄野。';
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
        if (moveFocus) {
          targetTab.focus();
          targetTab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
        }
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
    wireTablist(document.getElementById('pay-tabs'));

    // Resolve old deep links after activating the panel that contains the destination.
    const hub = document.getElementById('discover-hub');
    const routeButton = document.getElementById('previewRoute');
    function visit(hash) {
      const route = hash === '#sapporo-shopping' || hash === '#discover-hub';
      const gifts = hash === '#food-guide' || hash === '#dd-gifts-collection';
      const food = hash === '#day-discover';
      if (!route && !gifts && !food) return;
      ddPrimaryCtrl.activateById(food ? 'dd-tab-food' : 'dd-tab-shopping');
      hub.hidden = !route;
      const target = route ? document.getElementById('leaveRoute') :
        gifts ? document.getElementById('dd-gifts-collection') : document.getElementById('dd-tab-food');
      if (gifts) target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start', behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    routeButton.onclick = () => visit('#sapporo-shopping');
    document.getElementById('leaveRoute').onclick = () => {
      hub.hidden = true;
      routeButton.focus({preventScroll:true});
      routeButton.scrollIntoView({block:'center'});
    };
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || link.hasAttribute('data-goto-meal')) return;
      const hash = link.getAttribute('href');
      if (['#sapporo-shopping','#discover-hub','#food-guide','#dd-gifts-collection','#day-discover'].includes(hash)) {
        event.preventDefault();
        visit(hash);
      }
    });
    window.addEventListener('hashchange', () => visit(location.hash));
    if (location.hash) requestAnimationFrame(() => visit(location.hash));

    // Sync meal counts and refresh the selected tab on date changes.
    const syncMealTabLabels = () => {
      const map = [
        ['dd-meal-tab-breakfast', '早餐', 'dd-count-breakfast'],
        ['dd-meal-tab-lunch', '午餐', 'dd-count-lunch'],
        ['dd-meal-tab-dinner', '晚餐', 'dd-count-dinner'],
        ['dd-meal-tab-sweets', '點心', 'dd-count-sweets'],
        ['dd-meal-tab-latenight', '宵夜', 'dd-count-latenight']
      ];
      for (const [tabId, label, countId] of map) {
        const tab = document.getElementById(tabId);
        const countEl = document.getElementById(countId);
        if (!tab) continue;
        const countText = countEl ? countEl.textContent.trim() : '';
        const n = (countText.match(/\d+/) || [''])[0];
        // Desktop reads "早餐 · 3 選"; phones hide " · " and " 選" so all five tabs fit one row.
        tab.innerHTML = n
          ? `${label}<span class="dd-meal-count"><span class="dd-meal-count-sep"> · </span>${n}<span class="dd-meal-count-unit"> 選</span></span>`
          : label;
        if (n) tab.setAttribute('aria-label', `${label} ${n} 選`);
        else tab.removeAttribute('aria-label');
      }
    };
    window.addEventListener('hokkaido:daychange', () => {
      window.requestAnimationFrame(() => {
        // food-guide.js owns the time and arrival-day defaults.
        const meal = typeof window.hokkaidoDefaultMeal === 'function' ? window.hokkaidoDefaultMeal() : 'breakfast';
        if (ddMealCtrl) ddMealCtrl.activateById('dd-meal-tab-' + meal);
        syncMealTabLabels();
      });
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
        const daysSection = document.getElementById('dd-primary-tabs');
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

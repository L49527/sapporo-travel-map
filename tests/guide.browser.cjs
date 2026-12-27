// Run manually with Playwright on NODE_PATH and Chromium installed:
// node tests/guide.browser.cjs   (optional CHROMIUM_PATH, GUIDE_SCREENSHOTS)
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const types = {html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', svg:'image/svg+xml', webp:'image/webp', png:'image/png', jpg:'image/jpeg', webmanifest:'application/manifest+json'};
const server = http.createServer((req,res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1) || 'index.html';
  const file = path.resolve(root,rel);
  const mime = types[path.extname(rel).slice(1)];
  if (!mime || !file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200,{'Content-Type':mime});
  fs.createReadStream(file).pipe(res);
});

async function run() {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    page.setDefaultTimeout(5000);
    await page.context().route('**/*',route => route.request().url().startsWith(url) ? route.continue() : route.abort());
    const el = selector => page.locator(selector).first();
    const click = selector => el(selector).click();
    const visible = selector => el(selector).waitFor({state:'visible'});
    const day = async i => {
      await click('.bnav-day');
      await click('[data-sheet-day="'+(i-1)+'"]');
      await page.waitForFunction(n => window.state.day === n-1, i);
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
    };
    const shot = async name => {
      if (!process.env.GUIDE_SCREENSHOTS) return;
      await page.screenshot({path:path.join(process.env.GUIDE_SCREENSHOTS,name+'.jpg')});
    };
    await page.goto(url);
    await visible('.quick-day');
    await page.waitForFunction(()=>navigator.serviceWorker.controller !== null);
    await click('#menuBtn');
    await click('#menuWallet');
    await visible('#couponDialog[open]');
    await click('#couponDialogClose');
    await click('.stay-list li:nth-child(2) button');
    assert.equal(await page.evaluate(()=>state.day),2);
    await visible('#dayStayCard');
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await page.waitForFunction(()=>!document.body.classList.contains('header-hidden'));
    await click('.quick-day');
    assert.equal(await page.locator('[data-sheet-day]').count(),9);
    await click('[data-sheet-day="7"]');
    await click('[data-bnav=shop]');
    assert.equal(await page.locator('[data-day-shop]').count(),13);
    await shot('shopping');
    await click('[data-shop-tag="百貨"]');
    await visible('[data-day-shop="tokyu"]');
    await click('[data-shop-tag="電器・服飾"]');
    await visible('[data-day-shop="tokyu"]');
    await click('#dd-day-coupons-btn');
    await visible('#couponDialog[open]');
    await click('#couponDialogClose');
    await day(3);
    await click('#previewRoute');
    await visible('#sapporo-shopping');
    assert.equal(await page.evaluate(()=>state.day),2);
    await shot('route');
    await click('#leaveRoute');
    await visible('[data-day-shop=furanoMarche]');
    await page.mouse.wheel(0,-400);
    await page.waitForFunction(()=>!document.body.classList.contains('header-hidden'));
    await click('#menuBtn');
    await click('#mainLinks a[href="#day-discover"]');
    await visible('#dd-tab-food[aria-selected=true]');
    console.log('PASS: menu, dual date pickers, multi-category filtering, coupon wallet and route preview');
    for (const part of ['shop','plan','food','map']) {
      await click('[data-bnav='+part+']');
      for(let i=1;i<=9;i++) {
        await day(i);
        await visible('[data-bnav='+part+'][aria-current=true]');
        if(part==='shop') assert.equal(await el('#dd-day-coupons-btn').isVisible(),[1,2,6,7,8].includes(i),'D'+i+' coupon visibility');
        assert.ok((await el('.quick-day').innerText()).startsWith('D'+i+'　'));
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
      }
      console.log('PASS: D1–9',part);
    }
    await click('[data-bnav=shop]');
    await visible('a[href="#cts-duty-free-guide"].dd-hint-guide-link');
    await click('a[href="#cts-duty-free-guide"].dd-hint-guide-link');
    await visible('#cts-duty-free-guide');
    await click('#openCouponWalletBtn');
    await visible('#couponDialog[open]');
    await click('#couponDialogClose');
    for(const key of ['mobile','plan','card']){
      await click('#pay-tab-'+key);
      await visible('#pay-panel-'+key);
    }
    await click('#pay-panel-card .pay-card summary');
    await visible('#pay-panel-card .pay-meta');
    const progress=()=>el('#checklistCount').textContent();
    assert.equal(await progress(),'0%');
    await click('label[for="prep-task-festival"]');
    assert.equal(await progress(),'3%');
    await page.reload();
    assert.equal(await progress(),'3%');
    await click('#prep-task-festival');
    assert.equal(await progress(),'0%');
    await click('[aria-controls="prep-group-taxrefund"]');
    await visible('#prep-group-taxrefund .prep-article');
    await click('.ed-transit-disclosure summary');
    await click('#mobTabTimetable');
    await visible('#mobPanelTimetable');
    const amount = () => el('#perCost').innerText();
    const checkTotal = async () => {
      const total = await el('#allCost').textContent();
      const expected = Math.round(Number(total.split('NT$').pop().replaceAll(',', '')) / 3);
      assert.equal(await amount(),'NT$'+expected.toLocaleString('en-US'));
    };
    await checkTotal();
    assert.equal(await amount(),'NT$59,838');
    assert.match(await el('#allCost').textContent(),/NT\$179,515/);
    assert.doesNotMatch(await el('#budget').textContent(),/餐飲|景點與溫泉體驗|預備費/);
    assert.equal(await el('#flight').isVisible(),false);
    assert.equal(await el('#budgetParts').isVisible(),false);
    await click('#budgetDetails summary');
    await visible('#budgetParts');
    await click('#budgetDetails summary');
    await click('#budgetEdit summary');
    await visible('#roomBooked');
    await el('#flight').fill('25000');
    await checkTotal();
    await page.emulateMedia({reducedMotion:'no-preference'});
    await el('#flight').fill('24900');
    await el('#flight').fill('25000');
    await page.waitForTimeout(550);
    await checkTotal();
    await page.emulateMedia({reducedMotion:'reduce'});
    await click('#budgetEdit summary');
    await click('.budget-export summary');
    const download = page.waitForEvent('download');
    await click('#downloadJson');
    assert.equal(JSON.parse(fs.readFileSync(await (await download).path(),'utf8')).days.length,9);
    await page.evaluate(()=>{window.print=()=>{};});
    for(const [id,n] of [['printPage',1],['printAllPage',9]]) {
      await click('#'+id);
      assert.equal(await page.locator('#printDocument .print-day').count(),n);
      if(n===9) assert.equal(await el('.print-budget-total strong').innerText(),await amount());
      if(n===9) assert.doesNotMatch(await el('.print-budget').textContent(),/餐飲|景點與溫泉體驗|預備費/);
      const pdf = await page.pdf({format:'A4',printBackground:true});
      assert.ok(pdf.length>10000);
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    }
    console.log('PASS: D9 airport link, payments, preparation, transit, budget, JSON and both print layouts');
    await page.context().setOffline(true);
    await page.reload({waitUntil:'domcontentloaded'});
    await visible('.quick-day');
    assert.equal(await el('#flight').inputValue(),'25000');
    assert.equal(await page.evaluate(()=>state.day),8);
    await day(8);
    await click('[data-bnav=shop]');
    await visible('#previewRoute');
    await click('#previewRoute');
    await visible('#sapporo-shopping');
    await click('#walkMapLink');
    await visible('#deptMapStatus');
    console.log('PASS: offline reload with cached shell, saved budget, date, shops and walking guide');
    await page.context().setOffline(false);
    for(const width of [320,390,600,768,1024,1440]){
      await page.setViewportSize({width,height:844});
      await page.goto(url+'?day=8');
      if(width<768)await click('[data-bnav=shop]');
      else await click('#dd-tab-shopping');
      for (const tab of ['shopping','grocery','drinks','food']){
        await click('#dd-tab-'+tab);
        await visible('#dd-panel-'+tab);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,width+' / '+tab);
      }
      console.log('PASS: responsive tabs',width);
    }
    await page.goto(url+'?day=3#sapporo-shopping');
    await visible('#sapporo-shopping');
    assert.equal(await page.evaluate(()=>state.day),2);
    await click('#jumpShoppingDay');
    await visible('#shopPlan');
    assert.equal(await page.evaluate(()=>state.day),7);
    await page.goto(url+'?day=9#cts-duty-free-guide');
    await visible('#cts-duty-free-guide');
    await page.goto(url+'?today=2027-06-15');
    assert.equal(await page.evaluate(()=>state.day),4);
    await click('#shareDay');
    await page.waitForFunction(()=>document.querySelector('#shareDayStatus').textContent.length>0);
    const share = await page.evaluate(()=>tripShareUrl().toString());
    assert.equal(new URL(share).searchParams.get('day'),'5');
    assert.equal(new URL(share).hash,'#days');
    console.log('PASS: legacy deep links, explicit D8 jump, trip date and share URL');
    assert.deepEqual(errors,[]);
  } finally {
    await browser.close();
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());

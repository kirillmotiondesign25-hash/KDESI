import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { pages } from './generate.mjs';
const base = new URL((process.env.QA_URL || 'http://127.0.0.1:4173').replace(/\/?$/, '/'));
const browser = await chromium.launch({channel:'chrome'});
const errors = [];
try {
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await page.addInitScript(()=>{
    window.blankFrames = 0;
    function inspect(){
      const app=document.querySelector('#app');
      if(app?.querySelector('main')){
        const style=getComputedStyle(app);
        if(!app.offsetHeight || style.visibility==='hidden' || +style.opacity===0) window.blankFrames++;
      }
      requestAnimationFrame(inspect);
    }
    requestAnimationFrame(inspect);
  });
  async function check(label){
    await page.waitForTimeout(300);
    const state=await page.evaluate(()=>({
      blank:window.blankFrames, pins:document.querySelectorAll('.pin-spacer').length,
      main:document.querySelector('main')?.offsetHeight || 0,
      header:document.querySelector('header')?.offsetHeight || 0
    }));
    assert(state.main && state.header && state.blank===0 && state.pins<=1,label+' '+JSON.stringify(state));
  }
  await page.goto(base.href);
  await page.waitForTimeout(1200);
  await page.evaluate(()=>{document.documentElement.lang='ru'});
  await check('Translated document');
  await page.locator('[data-lang=ru]').click();
  await page.waitForSelector('#app[lang=ru] .is-pinned');
  for(let i=0;i<6;i++){
    await page.locator(i%2?'[data-lang=ru]':'[data-lang=en]').click();
    await page.waitForSelector('.is-pinned');
    await check('Language switch '+i);
  }
  for(let i=0;i<8;i++){
    await page.reload();
    await page.waitForSelector('.is-pinned');
    await check('Reload '+i);
  }
  console.log('Cold loads, translation, 6 language switches and 8 reloads passed');
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:180,downloadThroughput:180000,uploadThroughput:80000});
  await page.goto(new URL('index.html?lang=en',base).href);
  await check('Slow load');
  for(const file of ['contact.html','about.html','services.html','work.html']){
    await page.locator('.desktop-nav a[href*="'+file+'"]').click();
    await page.waitForLoadState('load');
    await check(file);
  }
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  for(const [file,type] of pages){
    if(type!=='project') continue;
    await page.locator('a[href*="'+file.split('/')[1]+'"]').first().click();
    await page.waitForURL('**/'+file);
    await check(file);
  }
  await page.goto(new URL('404.html',base).href);
  await check('404');
  await page.locator('.not-found a').click();
  await check('Return home');
  assert.deepEqual(errors,[]);
  console.log('Slow navigation, all projects, 404 and browser errors passed');
  const fallback=await browser.newPage();
  await fallback.route('**/animations-*.js',route=>route.abort());
  await fallback.goto(base.href);
  assert.equal(await fallback.locator('.showcase-panel:visible').count(),4);
  await fallback.locator('.desktop-nav a[href*="work.html"]').click();
  assert.equal(await fallback.locator('.work-card:visible').count(),7);
  console.log('Blocked animation chunk: content and navigation passed');
} finally {await browser.close()}


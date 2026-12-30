import {chromium,webkit} from '@playwright/test';
import {pages} from './generate.mjs';
import assert from 'node:assert/strict';
const safariEngine=process.argv.includes('--webkit');
const browser=safariEngine?await webkit.launch():await chromium.launch({channel:'chrome'});
const base=(process.env.QA_URL||'http://127.0.0.1:4201/KDESI/').replace(/\/?$/,'/');
const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
page.setDefaultTimeout(6000);
const wait=ms=>page.waitForTimeout(ms);
const el=s=>page.locator(s).first();
async function center(s){
  await el(s).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await wait(800);
}
try{
  await page.goto(base+'?lang=ru');
  await el('.touch-hint').waitFor();
  assert(await el('.art-spark').evaluate(e=>getComputedStyle(e).backgroundImage.includes('svg')));
  if(process.env.SNAPS)await page.screenshot({path:'.qa/hero.png'});
  if(!safariEngine&&!process.argv.includes('--layouts')){
    const cdp=await page.context().newCDPSession(page);
    async function swipe(s,vertical=false,check){
      await center(s);
      const b=await el(s).boundingBox();
      const send=(type,i)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{
        x:b.x+b.width*(vertical ? .5 : .82-.64*i/15),
        y:b.y+b.height*.5+(vertical?100-200*i/15:0),id:1
      }]});
      await send('touchStart',0);
      for(let i=1;i<=15;i++){await send('touchMove',i);await wait(20)}
      if(check)await check();
      await send('touchEnd',15);
      await wait(850);
    }
    for(const [width,height] of [[390,844],[820,1180],[1024,768]]){
      await page.setViewportSize({width,height});
      await wait(450);
      const x=()=>el('.hero-art [data-depth]').evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).m41);
      const start=await x();
      await swipe('.hero-art',false,async()=>assert(Math.abs(await x()-start)>.1,'parallax'));
      assert(Math.abs(await x()-start)<.1,'reset');
      const count=()=>page.evaluate(()=>[...document.querySelectorAll('.trail-image')].filter(e=>e.naturalWidth&&Number(getComputedStyle(e).opacity)>.05).length);
      await swipe('[data-trail]',false,async()=>{
        const n=await count();
        assert(n>=2&&n<=5,'trail '+n);
      });
      assert.equal(await count(),0);
      await center('[data-trail]');
      const top=await page.evaluate(()=>scrollY);
      await swipe('[data-trail]',true);
      assert(await page.evaluate(()=>scrollY)>top+80,'vertical scroll');
      await center('.showcase');
      if(process.env.SNAPS)await page.screenshot({path:'.qa/gallery'+width+'.png'});
      const output=el('.swipe-controls output');
      await swipe('.showcase');
      assert.match(await output.innerText(),/^[234]/);
      await el('.swipe-controls button').tap();
      await wait(750);
      assert.equal(await output.innerText(),'1 / 4');
      if(width===390){
        for(let i=2;i<=4;i++){
          await swipe('.showcase');
          assert.equal(await output.innerText(),i+' / 4');
        }
        await page.setViewportSize({width:844,height:390});
        await wait(600);
        assert.equal(await output.innerText(),'4 / 4');
        await page.goto(base);
        await el('.touch-hint').waitFor();
      }
      console.log('Gestures passed',width);
    }
    await page.goto(base+'projects/night-rain.html');
    await el('[data-gallery-index]').tap();
    const src=await el('#lightbox-image').getAttribute('src');
    await swipe('#lightbox-image');
    assert.notEqual(await el('#lightbox-image').getAttribute('src'),src);
    await el('[data-close]').tap();
  }
  await page.goto(base);
  await el('.menu-toggle').tap();
  await el('#mobile-nav a[href*="work.html"]').tap();
  await page.waitForURL('**/work.html*');
  for(const file of ['services','about','contact','work']){
    await el('.menu-toggle').tap();
    await el('#mobile-nav a[href*="'+file+'.html"]').tap();
    await page.waitForURL('**/'+file+'.html*');
  }
  for(const [file] of pages.filter(([file])=>file.startsWith('projects/'))){
    await el('.work-card a[href*="'+file+'"]').tap();
    await page.waitForURL('**/'+file+'*');
    await page.goBack();
    await page.waitForURL('**/work.html*');
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const [file] of pages)for(const lang of ['ru','en']){
    await page.goto(base+file+'?lang='+lang);
    await page.evaluate(()=>document.fonts.ready);
    for(const [w,h] of [[320,568],[375,667],[390,844],[430,932],[768,1024],[820,1180],[1024,1366]]){
      for(const [width,height] of [[w,h],[h,w]]){
        await page.setViewportSize({width,height});
        await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
        const issue=await page.evaluate(()=> {
          const main=document.querySelector('main');
          if(document.documentElement.scrollWidth>innerWidth+1||!main?.offsetHeight||getComputedStyle(main).opacity==='0'||innerWidth>screen.width+1)return [innerWidth,document.documentElement.scrollWidth];
          return [...document.querySelectorAll('h1,h2,h3,.showcase-copy')].filter(e=>e.clientWidth&&e.scrollWidth+e.getBoundingClientRect().left>innerWidth+1&&!e.closest('.showcase')).map(e=>e.textContent.slice(0,20)).join(',');
        });
        if(issue)errors.push([file,lang,width,issue]);
      }
    }
    if(file==='index.html')assert.equal(await page.locator('.touch-hint').count(),0);
  }
  console.log('Touch layouts checked',pages.length,'pages x 2 languages x 14 viewports',errors.length,'errors');
  assert.deepEqual(errors.slice(0,12),[]);
}finally{await browser.close()}

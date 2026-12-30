import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { pages } from './generate.mjs';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();
const failures=[],errors=[];
page.on('pageerror',error=>errors.push(error.message));
const base=(process.env.QA_URL || 'http://127.0.0.1:5173').replace(/\/$/,'');
await mkdir('.qa',{recursive:true});
for(const width of [320,375,390,430,768,1024,1440,1920]) {
  await page.setViewportSize({width,height:1000});
  for(const [filename] of pages) {
    await page.goto(`${base}/${filename}`,{waitUntil:'load'});
    await page.evaluate(()=>document.fonts.ready);
    const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,broken:[...document.images].filter(img=>img.complete&&img.naturalWidth===0&&img.hasAttribute('src')).map(img=>img.src)}));
    if(result.overflow||result.broken.length)failures.push({width,filename,...result});
  }
  console.log(`Checked all pages at ${width}px`);
}
await page.setViewportSize({width:1440,height:1000});
await page.goto(base+'/',{waitUntil:'load'});
await page.screenshot({path:'.qa/home-desktop.png',fullPage:true});
await page.getByRole('button',{name:'RU',exact:true}).click();
await page.screenshot({path:'.qa/home-ru.png',fullPage:true});
await page.reload({waitUntil:'load'});
if(await page.locator('html').getAttribute('lang')!=='ru')failures.push('Language did not persist');
await page.getByRole('button',{name:'EN',exact:true}).click();
await page.goto(`${base}/work.html`,{waitUntil:'load'});
await page.locator('[data-filter="typography"]').click();
if(await page.locator('.work-card:visible').count()!==3)failures.push('Typography filter incorrect');
await page.locator('[data-filter="web"]').click();
if(!await page.locator('.empty-filter').isVisible())failures.push('Web filter empty state missing');
await page.locator('[data-filter="all"]').click();
if(await page.locator('.work-card:visible').count()!==7)failures.push('All filter incorrect');
await page.goto(`${base}/projects/night-rain.html`,{waitUntil:'load'});
await page.locator('.project-cover .gallery-open').click();
if(!await page.locator('#lightbox').isVisible())failures.push('Lightbox failed');
await page.keyboard.press('ArrowRight');
if(await page.locator('#lightbox-count').textContent()!=='2 / 3')failures.push('Lightbox next failed');
await page.keyboard.press('Escape');
if(await page.locator('#lightbox').isVisible())failures.push('Lightbox Escape failed');
if(!await page.locator('.project-cover .gallery-open').evaluate(el=>el===document.activeElement))failures.push('Lightbox focus restoration failed');
await page.goto(`${base}/contact.html?service=social`,{waitUntil:'load'});
if(await page.locator('[name=service]').inputValue()!=='social')failures.push('Service preselection failed');
await page.locator('[name=name]').fill('Alex');await page.locator('[name=brief]').fill('A set of stories for a small creative studio.');
await page.locator('[type=submit]').click();
if(!(await page.locator('#message-output').inputValue()).includes('Alex'))failures.push('Contact message failed');
await page.locator('[name=brief]').fill('An updated project description for the studio.');
if(await page.locator('.message-result').isVisible())failures.push('Stale message remains visible');
await page.setViewportSize({width:390,height:844});await page.goto(base+'/',{waitUntil:'load'});
await page.screenshot({path:'.qa/home-mobile.png',fullPage:true});
await page.locator('.menu-toggle').click();
if(await page.locator('.menu-toggle').getAttribute('aria-expanded')!=='true')failures.push('Mobile menu failed');
await page.keyboard.press('Escape');
if(await page.locator('.menu-toggle').getAttribute('aria-expanded')!=='false')failures.push('Mobile menu Escape failed');
await page.getByRole('button',{name:'RU',exact:true}).click();
for(const width of [320,375,390,430,768,1024,1440,1920]) {
  await page.setViewportSize({width,height:1000});
  for(const [filename] of pages) {
    await page.goto(`${base}/${filename}?lang=ru`,{waitUntil:'load'}); await page.evaluate(()=>document.fonts.ready);
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))failures.push({width,filename,lang:'ru',overflow:true});
  }
  console.log(`Checked Russian pages at ${width}px`);
}
const motionContext=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'});
const motionPage=await motionContext.newPage();motionPage.on('pageerror',error=>errors.push(error.message));
await motionPage.goto(base+'/',{waitUntil:'load'});await motionPage.waitForTimeout(1200);
await motionPage.screenshot({path:'.qa/home-motion.png'});
if(!await motionPage.locator('.showcase').evaluate(el=>el.classList.contains('is-pinned')))failures.push('Pinned showcase absent');
await motionPage.locator('.showcase').scrollIntoViewIfNeeded();await motionPage.mouse.wheel(0,800);await motionPage.waitForTimeout(1100);
await motionPage.screenshot({path:'.qa/showcase.png'});
await motionPage.locator('.skip-showcase').click();
await motionPage.locator('[data-trail]').scrollIntoViewIfNeeded();
const box=await motionPage.locator('[data-trail]').boundingBox();
await motionPage.mouse.move(box.x+70,box.y+100);await motionPage.mouse.move(box.x+700,box.y+200,{steps:30});
if(await motionPage.locator('.trail-image').count()!==8)failures.push('Trail pool unbounded');
await motionPage.getByRole('button',{name:'RU',exact:true}).click();
await motionPage.setViewportSize({width:390,height:844});await motionPage.waitForTimeout(600);
if(await motionPage.locator('.showcase').evaluate(el=>el.classList.contains('is-pinned')))failures.push('Pinned showcase remains on mobile');
const nojs=await browser.newContext({javaScriptEnabled:false});const nojsPage=await nojs.newPage();await nojsPage.goto(base+'/');
if(await nojsPage.locator('h1').count()!==1||await nojsPage.locator('.work-card').count()<2)failures.push('Static fallback failed');
const report={failures,errors:[...new Set(errors)],checkedWidths:[320,375,390,430,768,1024,1440,1920],pages:pages.length,languages:2};
await writeFile('.qa/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
await browser.close();
if(failures.length||errors.length)process.exitCode=1;

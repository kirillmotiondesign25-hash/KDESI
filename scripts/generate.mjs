import { mkdir, writeFile } from 'node:fs/promises';
import { render, escape } from '../src/templates.js';
import { socials } from '../src/data/contacts.js';
import { projects } from '../src/data/projects.js';
export const pages=[['index.html','home'],['work.html','work'],['services.html','services'],['about.html','about'],['contact.html','contact'],['404.html','404'],...projects.map(p=>[`projects/${p.slug}.html`,'project',p.slug])];
export async function generate() {
  await mkdir('projects',{recursive:true});
  await mkdir('public',{recursive:true});
  for(const [filename,page,slug=''] of pages) {
    const prefix=filename.startsWith('projects/')?'../':'./';
    const result=render(page,'en',slug,prefix);
    const russian=render(page,'ru',slug,prefix);
    const html=`<!doctype html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${prefix}src/styles.css">
<link rel="stylesheet" href="${prefix}src/mobile.css">
<style>@view-transition{navigation:auto}</style>
<link rel="preload" as="font" type="font/woff2" crossorigin href="${prefix}node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2">
<script>
  const langParam = new URLSearchParams(location.search).get('lang');
  let preferred = langParam;
  if (!['ru','en'].includes(preferred)) {
    try { preferred = localStorage.getItem('kdesi-language'); } catch {}
  }
  document.documentElement.dataset.uiLang = preferred === 'ru' ? 'ru' : 'en';
</script>
<meta name="theme-color" content="#f1efe8"><title>${escape(result.title)}</title><meta name="description" content="${escape(result.description)}"><meta property="og:type" content="website"><meta property="og:site_name" content="KDESI"><meta property="og:locale" content="en_US"><meta property="og:title" content="${escape(result.title)}"><meta property="og:description" content="${escape(result.description)}"><meta property="og:image" content="${prefix}og-image.png"><meta name="twitter:card" content="summary_large_image">${page==='404'?'<meta name="robots" content="noindex">':''}<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml"></head><body id="top" data-page="${page}" data-slug="${slug}" data-prefix="${prefix}"><template id="ru-content">${russian.html}</template>
<div id="app" lang="en">${result.html}</div>
<script>
  {
    const app = document.getElementById('app');
    const ru = document.getElementById('ru-content');
    if (document.documentElement.dataset.uiLang === 'ru' && ru?.content.querySelector('main')) {
      app.replaceChildren(ru.content);
      document.documentElement.lang = app.lang = 'ru';
      document.title = ${JSON.stringify(russian.title).replaceAll('<','\\u003c')};
    }
    ru?.remove();
  }
</script><noscript><style>.site-header{flex-wrap:wrap}.desktop-nav{display:flex;flex-wrap:wrap;order:3;width:100%;margin:0;gap:18px}.menu-toggle,#contact-form,.filter-bar,.trail-instruction{display:none}</style><div class="section-pad" style="padding-block:20px">JavaScript is off. Browse the portfolio and contact <a href="${socials.Telegram}">KDESI on Telegram</a>. / JavaScript отключён. Посмотрите работы и напишите <a href="${socials.Telegram}">KDESI в Telegram</a>.</div></noscript><script type="module" src="${prefix}src/main.js"></script></body></html>`;
    await writeFile(filename,html);
  }
  console.log(`Generated ${pages.length} static HTML pages.`);
}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/generate.mjs'))await generate();

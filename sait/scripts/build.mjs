import { build } from 'vite';
import { writeFile, readFile } from 'node:fs/promises';
import { generate, pages } from './generate.mjs';
await generate();
await build();
const site=process.env.SITE_URL?.replace(/\/$/,'');
if(site) {
  const parsed=new URL(site);
  if(!['https:','http:'].includes(parsed.protocol))throw new Error('SITE_URL must be an HTTP(S) URL.');
  const escapeXML=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(([,p])=>p!=='404').map(([file])=>`<url><loc>${escapeXML(site+'/'+(file==='index.html'?'':file))}</loc></url>`).join('')}</urlset>`);
  await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
  for(const [file] of pages) {
    let html=await readFile(`dist/${file}`,'utf8');
    if(file==='404.html')html=html.replace('<head>',`<head><base href="${escapeXML(site)}/">`);
    html=html.replace('</head>',`<link rel="canonical" href="${escapeXML(site+'/'+(file==='index.html'?'':file))}"><meta property="og:url" content="${escapeXML(site+'/'+file)}"></head>`).replace(/content="\.\.?\/og-image.png"/,`content="${escapeXML(site)}/og-image.png"`);
    await writeFile(`dist/${file}`,html);
  }
}
await writeFile('dist/.nojekyll','');
console.log(site?`Sitemap and canonical URLs generated for ${site}`:'No SITE_URL supplied: sitemap and canonical URLs intentionally deferred.');

import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { render } from '../src/templates.js';
import { projects } from '../src/data/projects.js';
import { pages } from './generate.mjs';
import { publicContacts, socials } from '../src/data/contacts.js';
assert(!publicContacts({...socials,Fiverr:'https://www.fiverr.com/seller_dashboard'}).some(([name])=>name==='Fiverr'));
assert(publicContacts({...socials,Fiverr:'https://www.fiverr.com/example_user'}).some(([name])=>name==='Fiverr'));
const slugs=new Set();
for(const project of projects) {
  assert(!slugs.has(project.slug),`Duplicate slug ${project.slug}`);slugs.add(project.slug);
  assert(project.images.includes(project.cover),`Cover absent from gallery: ${project.slug}`);
  for(const image of project.images)for(const size of [480,960,1600])assert((await stat(`public/images/${image}-${size}.webp`)).size>0);
  for(const field of ['title','summary','task','concept','design'])for(const lang of ['en','ru'])assert(project[field][lang]);
}
for(const [filename,page,slug] of pages)for(const lang of ['en','ru']) {
  const rendered=render(page,lang,slug,filename.startsWith('projects/')?'../':'./');
  assert.equal((rendered.html.match(/<h1[ >]/g)||[]).length,1,`${filename}/${lang}: exactly one H1`);
  assert(!rendered.html.includes('undefined'),`${filename}/${lang}: undefined content`);
  assert(rendered.title && rendered.description);
  const html=await readFile(`dist/${filename}`,'utf8');
  assert(!/github\.com|>GitHub<|\/src\/main\.js|node_modules\//i.test(html),filename);
  assert(/<link rel="stylesheet"[^>]*assets\/[^>]+\.css"/.test(html.split('</head>')[0]),filename);
  for(const [name,href] of publicContacts())assert(rendered.html.includes(`href="${href}"`),name);
  assert(html.includes('<main'),`${filename}: static main content`);
  for(const [,href] of rendered.html.matchAll(/href="([^"]+)"/g)) {
    const link=new URL(href.replaceAll('&amp;','&'),`https://local.test/repo/${filename}`);
    if(link.origin!=='https://local.test')continue;
    assert(link.pathname.startsWith('/repo/'),`${filename}: link escapes repository: ${href}`);
    const target=link.pathname.slice('/repo/'.length)||'index.html';
    assert((await stat(`dist/${target}`)).isFile(),`${filename}: broken internal link: ${href}`);
    if(link.hash) {
      const targetHTML=await readFile(`dist/${target}`,'utf8');
      assert(targetHTML.includes(`id="${link.hash.slice(1)}"`),`${filename}: missing anchor: ${href}`);
    }
  }
}
console.log(`PASS: ${pages.length} pages × 2 languages; ${projects.length} project records; all local images present.`);

import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { projects } from './src/data/projects.js';
export default defineConfig({
  base:'./',
  appType:'mpa',
  plugins:[{
    name:'pages-preview-404',
    configurePreviewServer(server) {
      server.middlewares.use((req,res,next) => {
        if (req.url.split('?')[0] === server.config.base) {
          req.url = req.url.replace(server.config.base, server.config.base + 'index.html');
        }
        next();
      });
      return () => server.middlewares.use((req,res,next) => {
        if (!req.headers.accept?.includes('text/html')) return next();
        res.writeHead(404, {'Content-Type':'text/html; charset=utf-8'});
        res.end(readFileSync('dist/404.html'));
      });
    },
  }],
  build:{rollupOptions:{input:Object.fromEntries(['index','work','services','about','contact','404'].map(p=>[p,resolve(`${p}.html`)]).concat(projects.map(p=>[p.slug,resolve(`projects/${p.slug}.html`)])))}},
});

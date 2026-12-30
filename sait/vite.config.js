import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { projects } from './src/data/projects.js';
export default defineConfig({
  base:'./',
  build:{rollupOptions:{input:Object.fromEntries(['index','work','services','about','contact','404'].map(p=>[p,resolve(`${p}.html`)]).concat(projects.map(p=>[p.slug,resolve(`projects/${p.slug}.html`)])))}},
});

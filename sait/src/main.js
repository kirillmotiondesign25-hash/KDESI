import './styles.css';
import { initLanguage } from './modules/language.js';
import { initNavigation } from './modules/navigation.js';
import { initFilters } from './modules/filters.js';
import { initGallery } from './modules/gallery.js';
import { initContact } from './modules/contact.js';
const { page, slug = '', prefix } = document.body.dataset;
let cleanup = () => {};
let animationGeneration = 0;
function mount() {
  cleanup();
  const disposers = [initNavigation(), initFilters(), initGallery(slug, prefix), initContact()];
  const generation = ++animationGeneration;
  import('./modules/animations.js').then(({ initAnimations }) => {
    if (generation === animationGeneration) disposers.push(initAnimations());
  }).catch(() => { /* Content and navigation remain usable without animation. */ });
  cleanup = () => disposers.forEach(fn => fn?.());
}
initLanguage(page, slug, prefix, mount);
window.addEventListener('pagehide', () => { ++animationGeneration; cleanup(); });
window.addEventListener('pageshow', event => { if (event.persisted) mount(); });

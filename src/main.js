import { initLanguage } from './modules/language.js';
import { initNavigation } from './modules/navigation.js';
import { initFilters } from './modules/filters.js';
import { initGallery } from './modules/gallery.js';
import { initContact } from './modules/contact.js';
import { initSwipeGallery } from './modules/mobile.js';
const { page, slug = '', prefix } = document.body.dataset;
let cleanup = () => {};
let animationGeneration = 0;
function mount() {
  cleanup();
  const disposers = [initNavigation(), initFilters(), initGallery(slug, prefix), initContact(), initSwipeGallery()];
  const generation = ++animationGeneration;
  import('./modules/animations.js').then(({ initAnimations }) => {
    if (generation === animationGeneration) disposers.push(initAnimations());
  }).catch(error => console.warn('Optional animation module unavailable', error));
  cleanup = () => disposers.forEach(fn => fn?.());
}
initLanguage(page, slug, prefix, mount);
// Leave the outgoing page intact for view transitions and the back/forward cache.
window.addEventListener('pageshow', event => {
  if (event.persisted) window.dispatchEvent(new Event('portfolio:layout'));
});

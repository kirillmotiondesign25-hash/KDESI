import { render } from '../templates.js';
export function initLanguage(page, slug, prefix, mount) {
  const requested = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem('kdesi-language'); } catch { /* Storage may be unavailable. */ }
  const firstLanguage = ['en','ru'].includes(requested) ? requested : ['en','ru'].includes(saved) ? saved : 'en';
  function apply(lang, persist = false) {
    const scroll = window.scrollY;
    const result = render(page, lang, slug, prefix);
    const app = document.getElementById('app');
    if (document.documentElement.dataset.uiLang !== lang || app.lang !== lang) {
      app.innerHTML = result.html;
    }
    document.documentElement.dataset.uiLang = lang;
    document.documentElement.lang = app.lang = lang;
    document.title = result.title;
    document.querySelector('meta[name="description"]').content = result.description;
    document.querySelector('meta[property="og:title"]').content = result.title;
    document.querySelector('meta[property="og:description"]').content = result.description;
    document.querySelector('meta[property="og:locale"]').content = lang === 'ru' ? 'ru_RU' : 'en_US';
    if (persist || requested) {
      try { localStorage.setItem('kdesi-language',lang); } catch { /* No storage required. */ }
    }
    mount();
    if (persist) {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(null,'',url);
      document.querySelector(`[data-lang="${lang}"]`)?.focus({ preventScroll:true });
      window.scrollTo({ top:scroll, behavior:'instant' });
    }
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-lang]');
    if (button && button.dataset.lang !== document.documentElement.dataset.uiLang) apply(button.dataset.lang,true);
  });
  apply(firstLanguage);
}

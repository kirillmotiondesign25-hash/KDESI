export function initNavigation() {
  const controller = new AbortController();
  const options = { signal:controller.signal };
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('mobile-nav');
  let open = false;
  const setOpen = value => {
    open = value;
    toggle.setAttribute('aria-expanded',String(open));
    nav.classList.toggle('is-open',open);
    nav.inert = !open;
    document.body.classList.toggle('menu-open',open);
    toggle.querySelector('span').textContent = open ? '−' : '+';
  };
  toggle.addEventListener('click',() => setOpen(!open),options);
  document.addEventListener('keydown',event => {
    if (!open) return;
    if (event.key === 'Escape') { setOpen(false); toggle.focus(); }
    if (event.key === 'Tab') {
      const items = [toggle,...nav.querySelectorAll('a')];
      const index = items.indexOf(document.activeElement);
      if (event.shiftKey && index === 0) { event.preventDefault(); items.at(-1).focus(); }
      else if (!event.shiftKey && index === items.length-1) { event.preventDefault(); toggle.focus(); }
    }
  },options);
  document.addEventListener('click',event => { if (open && !event.target.closest('.site-header')) setOpen(false); },options);
  window.addEventListener('resize',() => { if (open && getComputedStyle(toggle).display==='none') setOpen(false); },options);
  nav.addEventListener('click',event => { if (event.target.closest('a')) setOpen(false); },options);
  return () => { controller.abort(); document.body.classList.remove('menu-open'); };
}

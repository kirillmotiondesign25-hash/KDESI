export function initFilters() {
  const bar = document.querySelector('.filter-bar');
  if (!bar) return;
  const controller = new AbortController();
  const cards = [...document.querySelectorAll('.work-grid .work-card')];
  const grid = document.querySelector('.work-grid');
  const empty = document.querySelector('.empty-filter');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animations = [];
  bar.addEventListener('click',event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    animations.forEach(a=>a.cancel());
    const before = new Map(cards.filter(c=>!c.hidden).map(c=>[c,c.getBoundingClientRect()]));
    const category = button.dataset.filter;
    bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    grid.classList.toggle('is-filtered',category!=='all');
    cards.forEach(card=> { card.hidden = category!=='all' && !card.dataset.category.split(' ').includes(category); });
    const visible = cards.filter(c=>!c.hidden);
    empty.hidden = visible.length > 0;
    document.querySelector('.filter-status').textContent = document.documentElement.dataset.uiLang === 'ru' ? `Показано проектов: ${visible.length}` : `${visible.length} projects shown`;
    if (!reduced.matches) animations = visible.map(card=> {
      const old=before.get(card), current=card.getBoundingClientRect();
      return card.animate([{ transform:old?`translate(${old.left-current.left}px,${old.top-current.top}px)`:'translateY(24px)', opacity:old?1:0 },{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'});
    });
    window.dispatchEvent(new Event('portfolio:layout'));
  },{signal:controller.signal});
  return () => { controller.abort(); animations.forEach(a=>a.cancel()); };
}

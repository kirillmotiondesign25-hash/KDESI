import { projects } from '../data/projects.js';
export function initGallery(slug,prefix) {
  const dialog=document.getElementById('lightbox'),project=projects.find(p=>p.slug===slug);
  if (!dialog || !project) return;
  const controller=new AbortController(), options={signal:controller.signal};
  const image=document.getElementById('lightbox-image');
  let index=0,opener;
  let start;
  image.addEventListener('pointerdown',event=>{
    start=event.isPrimary && event.pointerType!=='mouse' ? event : null;
  },options);
  image.addEventListener('pointercancel',()=>{start=null;},options);
  image.addEventListener('pointerup',event=>{
    if(!start || event.pointerId!==start.pointerId)return;
    const dx=event.clientX-start.clientX,dy=event.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>45 && Math.abs(dx)>1.4*Math.abs(dy))show(index+(dx<0?1:-1));
  },options);
  function show(value) {
    index=(value+project.images.length)%project.images.length;
    image.src=`${prefix}images/${project.images[index]}-1600.webp`;
    image.alt=`${project.title[document.documentElement.dataset.uiLang]} — ${index+1}`;
    document.getElementById('lightbox-count').textContent=`${index+1} / ${project.images.length}`;
  }
  document.querySelectorAll('[data-gallery-index]').forEach(button=>button.addEventListener('click',()=> {
    opener=button; show(Number(button.dataset.galleryIndex)); dialog.showModal(); document.body.classList.add('modal-open'); dialog.querySelector('[data-close]').focus();
  },options));
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close(),options);
  dialog.querySelector('[data-prev]').addEventListener('click',()=>show(index-1),options);
  dialog.querySelector('[data-next]').addEventListener('click',()=>show(index+1),options);
  dialog.addEventListener('click',event=> { if(event.target===dialog) dialog.close(); },options);
  dialog.addEventListener('close',()=> { document.body.classList.remove('modal-open'); opener?.focus({preventScroll:true}); },options);
  dialog.addEventListener('keydown',event=> { if(event.key==='ArrowLeft') { event.preventDefault();show(index-1); } if(event.key==='ArrowRight') { event.preventDefault();show(index+1); } },options);
  if(project.images.length===1) dialog.querySelectorAll('[data-prev],[data-next]').forEach(button=>button.disabled=true);
  return ()=> { controller.abort();if(dialog.open)dialog.close();document.body.classList.remove('modal-open'); };
}

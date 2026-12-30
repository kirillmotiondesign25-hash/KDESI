export const compact = '(max-width:1000px), (pointer:coarse), (hover:none)';
const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const light = () => navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
const clamp = (v,min,max) => Math.min(max,Math.max(min,v));

export function initSwipeGallery(){
  const track=document.querySelector('.showcase');
  if(!track)return;
  const cards=[...track.querySelectorAll('.showcase-panel')];
  const ru=document.documentElement.dataset.uiLang==='ru';
  const media=matchMedia(compact);
  const controls=document.createElement('div');
  controls.className='swipe-controls';
  controls.innerHTML='<span>'+(ru?'Листайте вбок':'Swipe to explore')+'</span><output></output>';
  const count=controls.querySelector('output');
  const buttons=[-1,1].map(direction=>{
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',direction<0?(ru?'Предыдущий проект':'Previous project'):(ru?'Следующий проект':'Next project'));
    button.textContent=direction<0?'‹':'›';
    button.onclick=()=>go(active+direction);
    controls.append(button);
    return button;
  });
  let active=0,step=1,frame=0;
  function go(index){
    track.scrollTo({left:step*clamp(index,0,cards.length-1),behavior:reduced()?'instant':'smooth'});
  }
  function draw(){
    frame=0;
    const position=track.scrollLeft/step;
    const next=clamp(Math.round(position),0,cards.length-1);
    if(next!==active || !count.value){
      active=next;
      count.value=(active+1)+' / '+cards.length;
      buttons[0].disabled=!active;
      buttons[1].disabled=active===cards.length-1;
    }
    cards.forEach((card,i)=>{
      const d=clamp(i-position,-1,1);
      card.style.setProperty('--offset',d);
      card.style.setProperty('--distance',Math.abs(d));
      card.classList.toggle('current-slide',i===active);
    });
  }
  function scroll(){if(!frame)frame=requestAnimationFrame(draw)}
  function measure(){
    if(!media.matches)return;
    step=cards[1]?.offsetLeft-cards[0].offsetLeft || track.clientWidth;
    track.scrollLeft=active*step;
    draw();
  }
  const resize=new ResizeObserver(measure);
  function key(event){
    if(!['ArrowRight','ArrowLeft'].includes(event.key))return;
    event.preventDefault();
    go(active+(event.key==='ArrowRight'?1:-1));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    resize.disconnect();controls.remove();
    track.removeEventListener('scroll',scroll);
    track.removeEventListener('keydown',key);
    track.removeAttribute('tabindex');track.removeAttribute('role');track.removeAttribute('aria-label');
    cards.forEach(c=>{c.style.removeProperty('--distance');c.style.removeProperty('--offset');c.classList.remove('current-slide')});
  }
  function configure(){
    stop();
    if(!media.matches)return;
    track.after(controls);track.tabIndex=0;
    track.setAttribute('role','region');
    track.setAttribute('aria-label',ru?'Избранные проекты':'Selected projects');
    resize.observe(track);
    track.addEventListener('scroll',scroll,{passive:true});
    track.addEventListener('keydown',key);
    measure();
  }
  media.addEventListener('change',configure);configure();
  return ()=>{media.removeEventListener('change',configure);stop()};
}

// Browser owns vertical pans and pinch zoom. Horizontal drags stay in these zones.
export function initTouch(gsap){
  const controller=new AbortController();
  const options={signal:controller.signal,passive:true};
  const effects=[];
  function drag(zone,start,move,end){
    let id=null,frame=0,last;
    function reset(){
      if(id===null)return;
      id=null;cancelAnimationFrame(frame);frame=0;end();
    }
    zone.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse')return;
      if(!e.isPrimary){reset();return}
      id=e.pointerId;start(e,zone.getBoundingClientRect());
    },options);
    zone.addEventListener('pointermove',e=>{
      if(e.pointerId!==id)return;
      last=e;
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;move(last)});
    },options);
    for(const type of ['pointerup','pointercancel','lostpointercapture'])
      zone.addEventListener(type,e=>{if(e.pointerId===id)reset()},options);
    window.addEventListener('blur',reset,options);
    effects.push(reset);
  }
  document.querySelectorAll('.hero-art,.brand-art').forEach(zone=>{
    const layers=[...zone.querySelectorAll('[data-depth]')].map(el=>{
      const tween=prop=>gsap.quickTo(el,prop,{duration:.48,ease:'power3.out'});
      return {depth:+el.dataset.depth,x:tween('x'),y:tween('y'),turn:tween('rotationY')};
    });
    let rect;
    function shift(x,y){
      for(const layer of layers){
        const amount=layer.depth*(light()?8:15);
        layer.x(x*amount);layer.y(y*amount*.8);layer.turn(x*amount*.32);
      }
    }
    const move=e=>shift(clamp(2*(e.clientX-rect.left)/rect.width-1,-1,1),clamp(2*(e.clientY-rect.top)/rect.height-1,-1,1));
    drag(zone,(e,box)=>{rect=box;move(e)},move,()=>shift(0,0));
  });
  const zone=document.querySelector('[data-trail]');
  let observer;
  if(zone){
    const pool=[...zone.querySelectorAll('.trail-image')];
    const limit=light()?3:5;
    let rect,prev,seq=0;
    const running=new Map();
    function clear(){
      running.forEach(t=>t.kill());running.clear();
      pool.forEach(img=>img.style.opacity='0');
    }
    function stamp(e,first=false){
      const dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY;
      if(!first && (Math.hypot(dx,dy)<Math.min(65,rect.width*.13)||e.timeStamp-prev.timeStamp<48))return;
      const item=pool[seq++%pool.length];
      if(running.size>=limit){
        const oldest=running.keys().next().value;
        running.get(oldest).kill();oldest.style.opacity='0';running.delete(oldest);
      }
      const x=e.clientX-rect.left,y=e.clientY-rect.top;
      const sign=seq%2?1:-1;
      gsap.set(item,{xPercent:-50,yPercent:-65,x,y,scale:.52,rotation:sign*9,opacity:0,zIndex:seq});
      const t=gsap.timeline({onComplete:()=>running.delete(item)});
      running.set(item,t);
      t.to(item,{opacity:1,scale:1,duration:.19,ease:'power2.out'})
       .to(item,{x:x+clamp(dx*.36,-32,32),y:y-22,rotation:sign*13+clamp(dx*.1,-8,8),duration:.73,ease:'power2.out'},0)
       .to(item,{opacity:0,scale:.83,duration:.41},.37);
      prev=e;
    }
    zone.classList.add('touch-ready');
    const hint=document.createElement('span');
    hint.className='touch-hint';
    hint.textContent=document.documentElement.dataset.uiLang==='ru'?'Проведите пальцем вбок':'Swipe across to reveal the artwork';
    zone.append(hint);
    drag(zone,(e,box)=>{rect=box;prev=e;stamp(e,true)},stamp,()=>{});
    observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)clear()});
    observer.observe(zone);
    effects.push(()=>{clear();hint.remove();zone.classList.remove('touch-ready')});
  }
  return ()=>{controller.abort();observer?.disconnect();effects.forEach(fn=>fn())};
}

export function initScrollMotion(gsap,refresh){
  const controller=new AbortController();
  const signal=controller.signal;
  let width=innerWidth;
  window.addEventListener('resize',()=>{
    if(width!==innerWidth){width=innerWidth;refresh()}
  },{signal,passive:true});
  window.addEventListener('orientationchange',refresh,{signal});
  const motion=gsap.matchMedia();
  motion.add('(prefers-reduced-motion:no-preference)',()=>{
    for(const el of document.querySelectorAll('.section-heading,.service-row,.project-story>div,.about-biography,.skills-columns,.contact-layout form,.social-package,.project-meta')){
      if(el.getBoundingClientRect().top<innerHeight*.92)continue;
      gsap.from(el,{immediateRender:false,opacity:0,y:20,duration:.58,clearProps:'opacity,transform',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
    }
    if(light())return;
    for(const el of document.querySelectorAll('.work-image,.project-cover img,.showcase,.playground-text,.art-spark,.contact-star')){
      const star=el.matches('.art-spark,.contact-star');
      gsap.fromTo(el,star?{rotation:-12}:{y:24,scale:.955,rotationX:4},
        {...(star?{rotation:26}:{y:0,scale:1,rotationX:0}),ease:'none',
        scrollTrigger:{trigger:el,start:'top bottom',end:star?'bottom top':'center 55%',scrub:.35,invalidateOnRefresh:true}});
    }
  });
  return ()=>{controller.abort();motion.revert()};
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { compact, initTouch, initScrollMotion } from './mobile.js';
gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const controller=new AbortController();
  const options={signal:controller.signal};
  const media=gsap.matchMedia();
  let refreshTimer;
  function dispose() {
    controller.abort();
    clearTimeout(refreshTimer);
    media.revert();
  }
  const refresh=()=> {
    clearTimeout(refreshTimer);
    refreshTimer=setTimeout(()=>{
      try { ScrollTrigger.refresh(); }
      catch (error) { dispose(); console.warn('Scroll effects disabled',error); }
    },100);
  };
  try {
  media.add('(prefers-reduced-motion: no-preference)',()=> {
    document.querySelectorAll('[data-reveal]').forEach(element=> {
      if (element.getBoundingClientRect().top < innerHeight) return;
      gsap.from(element,{immediateRender:false,y:32,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 95%',once:true},clearProps:'all'});
    });
    // Image masks are confined to the gallery; content never depends on animation loading.
    document.querySelectorAll('.project-gallery .gallery-open').forEach(element=> {
      gsap.from(element,{clipPath:'inset(8% 0 8% 0)',duration:1,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 90%',once:true},clearProps:'clipPath'});
    });
  });
  media.add('(any-pointer: coarse) and (prefers-reduced-motion: no-preference)',()=>initTouch(gsap));
  media.add(compact,()=>initScrollMotion(gsap,refresh));
  media.add('(min-width: 1001px) and (pointer:fine) and (hover:hover) and (prefers-reduced-motion: no-preference)',()=> {
    const showcase=document.querySelector('.showcase');
    if (showcase) {
      const panels=[...showcase.querySelectorAll('.showcase-panel')];
      showcase.classList.add('is-pinned');
      panels.forEach((panel,i)=> {gsap.set(panel,{zIndex:i+1}); if(i) gsap.set(panel,{autoAlpha:0,yPercent:100});});
      const timeline=gsap.timeline({scrollTrigger:{trigger:showcase,start:'top 6%',end:()=>`+=${Math.min(innerHeight*2.3,2000)}`,scrub:.65,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
      panels.slice(1).forEach((panel,i)=> {
        const position=i+0.3;
        timeline.to(panels[i].querySelector('.showcase-art'),{scale:.85,rotateY:-10,opacity:0,duration:.65},position)
          .to(panels[i].querySelector('.showcase-copy'),{y:-30,opacity:0,duration:.4},position)
          .to(panel,{autoAlpha:1,yPercent:0,duration:.8,ease:'power2.inOut'},position)
          .from(panel.querySelector('.showcase-art'),{scale:.82,rotateY:15,rotateZ:7,y:60,duration:.9},position+.1)
          .from(panel.querySelector('.showcase-copy'),{y:30,opacity:0,duration:.5},position+.35);
      });
      // Inactive panels cannot capture keyboard focus under the current panel.
      timeline.eventCallback('onUpdate',()=> {
        const time=timeline.time();
        const active=Math.min(panels.length-1,Math.max(0,Math.floor(time+.25)));
        panels.forEach((panel,i)=> { panel.inert=i!==active; });
      });
      panels.forEach((panel,i)=> {panel.inert=i!==0;});
      const skip=showcase.querySelector('.skip-showcase');
      const onSkip=event=> { event.preventDefault(); const target=document.getElementById('services-preview');target.setAttribute('tabindex','-1');target.focus({preventScroll:true});window.scrollTo({top:target.getBoundingClientRect().top+scrollY,behavior:'instant'}); };
      skip.addEventListener('click',onSkip);
      // Keep keyboard navigation from trapping the visitor in a pinned section.
      const onFocus=event=> {const panel=event.target.closest('.showcase-panel');if(panel) gsap.set(panel,{autoAlpha:1});};
      showcase.addEventListener('focusin',onFocus);
      const cleanupShowcase=()=> { showcase.classList.remove('is-pinned');panels.forEach(p=>{p.inert=false;});skip.removeEventListener('click',onSkip);showcase.removeEventListener('focusin',onFocus); };
      // Return cleanup together with the spatial gallery below.
      showcase._cleanupMotion=cleanupShowcase;
    }
    document.querySelectorAll('.work-grid .work-image,.secondary-selected .work-image').forEach((element,i)=> {
      gsap.fromTo(element,{rotateY:i%2?6:-6,rotateX:5,y:40},{rotateY:0,rotateX:0,y:0,ease:'none',scrollTrigger:{trigger:element,start:'top bottom',end:'center center',scrub:.7}});
    });
    return ()=> { showcase?._cleanupMotion?.(); };
  });
  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=> {
    const local=new AbortController(),eventOptions={signal:local.signal};
    document.querySelectorAll('[data-parallax]').forEach(area=> {
      const layers=[...area.querySelectorAll('[data-depth]')].map(element=>({element,depth:Number(element.dataset.depth),x:gsap.quickTo(element,'x',{duration:.85,ease:'power3.out'}),y:gsap.quickTo(element,'y',{duration:.85,ease:'power3.out'}),rx:gsap.quickTo(element,'rotationY',{duration:.85,ease:'power3.out'})}));
      let rect;
      area.addEventListener('pointerenter',()=>{rect=area.getBoundingClientRect();},eventOptions);
      area.addEventListener('pointermove',event=> {
        if(event.pointerType==='touch')return;
        if(!rect)rect=area.getBoundingClientRect();
        const x=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
        const y=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
        layers.forEach(layer=> {layer.x(x*18*layer.depth);layer.y(y*15*layer.depth);layer.rx(x*3*layer.depth);});
      },eventOptions);
      area.addEventListener('pointerleave',()=>layers.forEach(layer=>{layer.x(0);layer.y(0);layer.rx(0);}),eventOptions);
    });
    document.querySelectorAll('[data-magnetic]').forEach(button=> {
      let rect;
      const x=gsap.quickTo(button,'x',{duration:.45,ease:'power3.out'}),y=gsap.quickTo(button,'y',{duration:.45,ease:'power3.out'});
      button.addEventListener('pointerenter',()=>rect=button.getBoundingClientRect(),eventOptions);
      button.addEventListener('pointermove',event=> {if(rect){x((event.clientX-rect.left-rect.width/2)*.12);y((event.clientY-rect.top-rect.height/2)*.12);}},eventOptions);
      button.addEventListener('pointerleave',()=>{x(0);y(0);},eventOptions);
    });
    const area=document.querySelector('[data-trail]');
    let observer;
    if(area) {
      const pool=[...area.querySelectorAll('.trail-image')];
      let previous={x:0,y:0,time:0},index=0,rect,visible=false;
      observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)pool.forEach(node=>gsap.set(node,{opacity:0}));});
      observer.observe(area);
      area.addEventListener('pointerenter',event=>{rect=area.getBoundingClientRect();previous={x:event.clientX,y:event.clientY,time:performance.now()};},eventOptions);
      area.addEventListener('pointermove',event=> {
        if(event.pointerType==='touch' || !visible || !rect)return;
        const now=performance.now(),dx=event.clientX-previous.x,dy=event.clientY-previous.y;
        const distance=Math.hypot(dx,dy),elapsed=now-previous.time;
        if(distance<65 || elapsed<65)return;
        const item=pool[index++%pool.length];
        const x=event.clientX-rect.left-85,y=event.clientY-rect.top-95;
        gsap.killTweensOf(item);
        gsap.set(item,{x,y,scale:.65,rotation:Math.max(-16,Math.min(16,dx*.1)),opacity:0,zIndex:index});
        gsap.timeline().to(item,{opacity:1,scale:1,duration:.25,ease:'power2.out'}).to(item,{x:x+Math.max(-35,Math.min(35,dx*.3)),y:y+20,opacity:0,scale:.88,duration:.65,ease:'power2.in'},.4);
        previous={x:event.clientX,y:event.clientY,time:now};
      },eventOptions);
      area.addEventListener('pointerleave',()=>pool.forEach(item=>gsap.to(item,{opacity:0,duration:.3,overwrite:true})),eventOptions);
    }
    return ()=>{local.abort();observer?.disconnect();};
  });
  document.querySelectorAll('img').forEach(img=> {if(!img.complete)img.addEventListener('load',refresh,{...options,once:true});});
  window.addEventListener('portfolio:layout',refresh,options);
  document.fonts.ready.then(()=>{if(!controller.signal.aborted)refresh();});
  refresh();
  return dispose;
  } catch (error) {
    dispose();
    document.querySelector('.showcase')?.classList.remove('is-pinned');
    document.querySelectorAll('.showcase-panel').forEach(panel=>{panel.inert=false;});
    throw error;
  }
}

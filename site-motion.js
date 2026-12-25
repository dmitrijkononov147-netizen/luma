"use strict";
(() => {
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  const reduced=()=>preference.matches;
  const running=new Map();
  let observer=null,menuEpoch=0,dialog=null,dialogEpoch=0,opener=null,navRef=null,navFrame=0;
  const settle="cubic-bezier(.2,.76,.3,1)";
  const enterFrames=(distance=14,scale=.985)=>[
    {opacity:.72,transform:"translate3d(0,"+distance+"px,0) scale("+scale+")",offset:0,easing:"cubic-bezier(.16,.85,.25,1)"},
    {opacity:1,transform:"translate3d(0,-1.5px,0) scale(1.0015)",offset:.72,easing:settle},
    {opacity:1,transform:"none",offset:1}
  ];
  function stop(element){
    const old=running.get(element);if(old){running.delete(element);old.cancel();}
  }
  function play(element,frames,duration=360,delay=0){
    if(!element||reduced()||typeof element.animate!=="function")return null;
    stop(element);
    const animation=element.animate(frames,{duration,delay,fill:"backwards",easing:"linear"});
    running.set(element,animation);
    animation.finished.then(()=>{if(running.get(element)===animation)running.delete(element);},()=>{if(running.get(element)===animation)running.delete(element);});
    return animation;
  }
  function cancelEntrances(){
    observer?.disconnect();observer=null;
    for(const [element,animation] of running){if(element!==dialog&&element!==navRef){animation.cancel();running.delete(element);}}
  }
  function enter(root){
    cancelEntrances();
    if(!root||reduced())return;
    // A new route is already rendered. Every element remains in its final
    // layout; only its visual transform and opacity start in motion.
    const primary=root.querySelector(".home-hero")?
      root.querySelectorAll(".hero-copy,.hero-product"):
      root.querySelector(".page-hero")?
      root.querySelectorAll(".page-hero h1,.page-hero p,.search-form,.quick-search"):
      root.querySelectorAll(".article-page .breadcrumb,.article-page h1,.article-lede,.article-meta,.toc,.kb-sidebar");
    [...primary].forEach((el,i)=>play(el,enterFrames(i===0?16:12,i===0?.985:.992),420,Math.min(i*45,120)));
    const targets=root.querySelectorAll(".feature-line,.story-image,.kb-preview,.popular-card,.category,.help-band,.feature-detail,.gallery-item,.release,.guide-section,.download-card,.setup-card,.luma-demo__header");
    if(!("IntersectionObserver" in window)){[...targets].slice(0,12).forEach((el,i)=>play(el,enterFrames(9,.993),340,Math.min(i*30,120)));return;}
    const current=new IntersectionObserver(entries=>{
      if(observer!==current)return;let i=0;
      for(const entry of entries)if(entry.isIntersecting){current.unobserve(entry.target);play(entry.target,enterFrames(10,.992),370,Math.min(i++*40,120));}
    },{rootMargin:"0px 0px 48px 0px",threshold:.01});
    observer=current;for(const target of targets)current.observe(target);
  }
  function searchSwap(element){
    // The search input stays focused and results are available immediately.
    // Animate only switching between default and result views, not each key.
    play(element,[{opacity:.82,transform:"translate3d(0,5px,0)"},{opacity:1,transform:"none"}],180);
  }
  function updateNav(nav,reset=false){
    if(!nav)return;navRef=nav;
    let indicator=nav.querySelector(".nav-motion-indicator");
    if(!indicator){indicator=document.createElement("span");indicator.className="nav-motion-indicator";indicator.setAttribute("aria-hidden","true");nav.append(indicator);reset=true;}
    nav.classList.add("has-motion-indicator");
    const active=nav.querySelector('a[aria-current="page"]');
    const visible=window.innerWidth>850&&active&&active.getClientRects().length>0;
    if(reset){indicator.classList.remove("ready");}
    if(visible){
      const parent=nav.getBoundingClientRect(),item=active.getBoundingClientRect();
      indicator.style.setProperty("--nav-x",String(item.left-parent.left)+"px");
      indicator.style.setProperty("--nav-w",String(item.width));
      indicator.classList.add("visible");
    }else indicator.classList.remove("visible");
    if(reset)requestAnimationFrame(()=>indicator.isConnected&&indicator.classList.add("ready"));
  }
  window.addEventListener("resize",()=>{if(navFrame)return;navFrame=requestAnimationFrame(()=>{navFrame=0;updateNav(navRef,true);})},{passive:true});
  function menu(nav,open,animate=true){
    const epoch=++menuEpoch,wasOpen=nav.classList.contains("open");
    stop(nav);nav.classList.remove("closing");nav.inert=false;
    if(open){nav.classList.add("open");if(animate)play(nav,enterFrames(8,.99),260);return;}
    nav.classList.remove("open");
    if(!wasOpen||!animate||reduced()||window.innerWidth>850)return;
    nav.classList.add("closing");nav.inert=true;
    const finish=()=>{if(menuEpoch===epoch){nav.classList.remove("closing");nav.inert=false;}};
    const motion=play(nav,[{opacity:1,transform:"none"},{opacity:0,transform:"translate3d(0,-8px,0) scale(.99)"}],160);
    if(motion)motion.finished.then(finish,finish);else finish();
  }
  function getDialog(){
    if(dialog)return dialog;
    dialog=document.createElement("dialog");dialog.className="luma-lightbox";dialog.setAttribute("aria-labelledby","luma-lightbox-title");
    dialog.innerHTML='<div class="lightbox-inner"><div class="lightbox-top"><p class="lightbox-title" id="luma-lightbox-title"></p><button type="button" class="icon-button lightbox-close" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><img class="lightbox-picture" alt=""></div>';
    dialog.querySelector("button").addEventListener("click",()=>closeLightbox());
    dialog.addEventListener("cancel",event=>{event.preventDefault();closeLightbox()});
    dialog.addEventListener("click",event=>{if(event.target===dialog)closeLightbox()});
    document.body.append(dialog);return dialog;
  }
  function openLightbox(trigger,lang){
    const source=trigger?.dataset.screenshot;if(!/^assets\/[\w.-]+\.png$/i.test(source||""))return;
    const panel=getDialog();
    if(typeof panel.showModal!=="function"){window.open(source,"_blank","noopener,noreferrer");return;}
    ++dialogEpoch;stop(panel);opener=trigger;panel.classList.toggle("motion-reduced",reduced());
    const caption=trigger.dataset.caption||"Luma";
    panel.querySelector(".lightbox-title").textContent=caption;
    const pic=panel.querySelector("img");pic.src=source;pic.alt=caption;
    const close=panel.querySelector("button");close.setAttribute("aria-label",lang==="ru"?"Закрыть скриншот":"Close screenshot");
    if(!panel.open)panel.showModal();
    close.focus({preventScroll:true});
    play(panel,enterFrames(15,.96),350);
  }
  function closeLightbox(immediate=false,restoreFocus=true){
    if(!dialog?.open)return;const epoch=++dialogEpoch;
    stop(dialog);
    const finish=()=>{if(epoch!==dialogEpoch)return;dialog.close();if(restoreFocus&&opener?.isConnected)opener.focus({preventScroll:true});opener=null;};
    if(immediate||reduced()){finish();return;}
    const motion=play(dialog,[{opacity:1,transform:"none"},{opacity:0,transform:"translate3d(0,12px,0) scale(.975)"}],165);
    if(motion)motion.finished.then(finish,finish);else finish();
  }
  function beforeRender(){cancelEntrances();closeLightbox(true,false);}
  preference.addEventListener?.("change",()=>{
    if(reduced()){
      cancelEntrances();
      for(const [element,animation] of running){animation.cancel();running.delete(element);}
      if(navRef){navRef.classList.remove("closing");navRef.inert=false;}
      if(dialog)dialog.classList.add("motion-reduced");
    }else if(dialog)dialog.classList.remove("motion-reduced");
  });
  window.LUMA_MOTION=Object.freeze({enter,beforeRender,searchSwap,updateNav,menu,openLightbox,closeLightbox,reduced});
})();

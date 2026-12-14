(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('global-nav');
  const media = matchMedia('(max-width: 970px)');
  function close(refocus=false) {
    if(!toggle || !nav) return;
    toggle.setAttribute('aria-expanded','false');
    nav.classList.remove('is-open');
    if(refocus) toggle.focus();
  }
  if(toggle && nav) {
    toggle.addEventListener('click',()=>{
      const opened=toggle.getAttribute('aria-expanded')==='true';
      if(opened) close();
      else {
        toggle.setAttribute('aria-expanded','true');
        nav.classList.add('is-open');
      }
    });
    nav.addEventListener('click',e=>{if(e.target.closest('a')) close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('is-open'))close(true)});
    document.addEventListener('click',e=>{if(e.target instanceof Element && !e.target.closest('.site-head'))close()});
    media.addEventListener('change',()=>close());
  }
  const mobile=document.getElementById('mobile-consult'), hero=document.getElementById('hero-cta'), foot=document.querySelector('.site-foot');
  const pricing=document.body.dataset.page==='/plans/'?document.getElementById('comparison'):null;
  if(!mobile) return;
  let queued=false;
  function update() {
    queued=false;
    const panel=pricing?.getBoundingClientRect();
    const readingPlans=panel && panel.top<innerHeight-120 && panel.bottom>85;
    const show=(hero ? hero.getBoundingClientRect().bottom<67 : window.scrollY>250) &&
      (!foot || foot.getBoundingClientRect().top>innerHeight-55) && !readingPlans;
    if(show===mobile.hasAttribute('inert')) {
      mobile.toggleAttribute('inert',!show);
      mobile.setAttribute('aria-hidden',String(!show));
      mobile.classList.toggle('is-visible',show);
    }
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue,{passive:true});
  addEventListener('pageshow',queue);
  if(pricing && 'ResizeObserver' in window)new ResizeObserver(queue).observe(pricing);
  queue();
})();

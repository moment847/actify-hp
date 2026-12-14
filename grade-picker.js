(() => {
 for (const root of document.querySelectorAll('[data-grade-picker]')) {
  const tabs=[...root.querySelectorAll('[data-grade-tab]')];
  const panels=[...root.querySelectorAll('[data-grade-panel]')];
  if(tabs.length!==3||panels.length!==3) continue;
  const course=root.dataset.name==='course-grade';
  root.querySelector('.pick-tabs').setAttribute('role','tablist');
  let current=0;
  const readHash=()=>Math.max(0,tabs.findIndex(t=>'#'+t.dataset.gradeTab===location.hash));
  const select=(i,{focus=false,sync=false}={})=>{
   current=i;
   tabs.forEach((t,n)=>{
    t.setAttribute('role','tab');
    t.setAttribute('aria-selected',String(i===n));
    t.setAttribute('aria-controls',panels[n].id);
    t.tabIndex=i===n?0:-1;
    t.toggleAttribute('data-active',i===n);
    panels[n].setAttribute('role','tabpanel');
    panels[n].setAttribute('aria-labelledby',t.id);
    panels[n].tabIndex=0;
    panels[n].hidden=i!==n;
   });
   if(focus) tabs[i].focus();
   if(sync && course){try{history.replaceState(null,'','#'+tabs[i].dataset.gradeTab)}catch{}}
  };
  tabs.forEach((t,i)=>{
   t.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();select(i,{sync:true});});
   t.addEventListener('keydown',e=>{
    const next={ArrowRight:(current+1)%tabs.length,ArrowLeft:(current-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1,Enter:i,' ':i}[e.key];
    if(next===undefined)return;
    e.preventDefault();select(next,{focus:true,sync:true});
   });
  });
  select(course?readHash():0);
  root.dataset.enhanced='true';
  if(course)window.addEventListener('hashchange',()=>select(readHash()));
 }
})();

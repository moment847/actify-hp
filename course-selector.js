(() => {
  const root=document.querySelector('[data-course-selector]');
  if(!root)return;
  const tabs=[...root.querySelectorAll('[data-course-tab]')];
  const panels=[...root.querySelectorAll('[data-course-panel]')];
  const radios=[...root.querySelectorAll('input[type=radio]')];
  if(!tabs.length||tabs.length!==panels.length)return;
  const bar=root.querySelector('.course-tabs');
  bar.setAttribute('role','tablist');
  const selectTab=(i, focus=false)=>{
    tabs.forEach((t,j)=>{
      t.setAttribute('role','tab');
      t.setAttribute('aria-selected',String(j===i));
      t.setAttribute('aria-controls',panels[j].id);
      t.tabIndex=j===i?0:-1;
      t.toggleAttribute('data-active',j===i);
      panels[j].setAttribute('role','tabpanel');
      panels[j].setAttribute('aria-labelledby',t.id);
      panels[j].hidden=j!==i;
    });
    if(focus)tabs[i].focus();
  };
  const selectOption=(form)=>{
    const selected=form.querySelector('input[type=radio]:checked');
    if(!selected)return;
    const panel=form.closest('[data-course-panel]');
    panel.querySelectorAll('[data-course-option]').forEach(o=>o.hidden=o.dataset.courseOption!==selected.value);
    const active=panel.querySelector('[data-course-option]:not([hidden])');
    const live=panel.querySelector('[data-course-live]');
    if(live&&active)live.textContent=[active.querySelector('h3').textContent,active.querySelector('.course-price').textContent].join('、');
  };
  tabs.forEach((t,i)=>{
    t.addEventListener('click',e=>{if(e.shiftKey||e.altKey||e.ctrlKey||e.metaKey||e.button!==0)return;e.preventDefault();selectTab(i);});
    t.addEventListener('keydown',e=>{
      const key={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1,Enter:i,' ':i}[e.key];
      if(key===undefined)return;e.preventDefault();selectTab(key,true);
    });
  });
  const hashTab=()=>Math.max(0,panels.findIndex(p=>'#'+p.id===location.hash));
  selectTab(hashTab());
  window.addEventListener('hashchange',()=>{if(panels.some(p=>'#'+p.id===location.hash))selectTab(hashTab());});
  [...new Set(radios.map(r=>r.form))].filter(Boolean).forEach(form=>{
    form.addEventListener('change',()=>selectOption(form));selectOption(form);
  });
  const details=document.querySelector('#full-comparison');
  if(details && location.hash==='#full-comparison') details.open=true;
  root.dataset.enhanced='true';
})();

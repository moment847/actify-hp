(() => {
  'use strict';
  const norm = (value) => String(value || '').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0)-0x60)).trim();
  const aliases = new Map([
    ['高二','高2'],['高一','高1'],['高三','高3'],['慶応','慶應'],['共テ','共通テスト'],
    ['ライティング','英作文'],['単語帳','英単語']
  ].map(([a,b])=>[norm(a),norm(b)]));
  function tokens(value) {
    return norm(value).split(/[\s、,，]+/).filter(Boolean).slice(0,12).map(t=>aliases.get(t)||t);
  }
  function count(root, shown) {
    const label = root.querySelector('[data-media-count]');
    const empty = root.querySelector('[data-media-empty]');
    if (label) label.textContent = shown+'件';
    if (empty) empty.hidden = shown!==0;
  }
  const finder = document.querySelector('[data-media-search]');
  if (finder) {
    const params = new URLSearchParams(location.search);
    const txt = (params.get('q') || '').slice(0,100).trim();
    const query = tokens(txt);
    const input = finder.querySelector('input[name="q"]');
    const select = finder.querySelector('select[name="category"]');
    const cat = params.get('category') || '';
    const knownCategory = cat && Array.from(select?.options || []).some(o=>o.value===cat) ? cat : '';
    if (input) input.value=txt;
    if (select) select.value=knownCategory;
    let shown = 0;
    finder.querySelectorAll('[data-media-card]').forEach(card => {
      const index = norm(card.dataset.keywords);
      const visible = (!knownCategory || card.dataset.category===knownCategory || (knownCategory==='subjects' && card.dataset.subject)) && query.every(t=>index.includes(t));
      card.hidden = !visible;
      if (visible) shown++;
    });
    const hint = finder.querySelector('[data-media-query-hint]');
    if (hint) {
      const label = select?.selectedOptions?.[0]?.textContent;
      hint.textContent = [txt ? 'キーワード「'+txt+'」' : '',knownCategory && label ? 'カテゴリ「'+label+'」' : ''].filter(Boolean).join('　') || 'すべての記事';
    }
    count(finder, shown);
  }
  const subjects = document.querySelector('[data-media-category="subjects"]');
  if (subjects) {
    const buttons = [...subjects.querySelectorAll('[data-media-subject]')];
    const cards = [...subjects.querySelectorAll('[data-media-card]')];
    const reset = [...subjects.querySelectorAll('[data-media-reset]')];
    const grade = subjects.querySelector('[data-media-grade]');
    const params = new URLSearchParams(location.search);
    const initial = params.get('subject') || '';
    let active = buttons.some(b=>b.dataset.mediaSubject===initial)?initial:'';
    const incomingGrade = params.get('grade') || '';
    if (grade && Array.from(grade.options).some(option=>option.value===incomingGrade)) grade.value=incomingGrade;
    function filter(persist=false) {
      const learnerGrade = grade?.value || '';
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mediaSubject===active)));
      const amount = cards.filter(c=>{
        c.hidden = (!!active && c.dataset.subject!==active) || (!!learnerGrade && !String(c.dataset.grade || '').includes(learnerGrade));
        return !c.hidden;
      }).length;
      count(subjects,amount);
      if (persist) {
        const url = new URL(location.href);
        if (active) url.searchParams.set('subject',active);
        else url.searchParams.delete('subject');
        if (learnerGrade) url.searchParams.set('grade',learnerGrade);
        else url.searchParams.delete('grade');
        history.replaceState(null,'',url);
      }
    }
    filter();
    buttons.forEach(b=>b.addEventListener('click',()=>{active=active===b.dataset.mediaSubject?'':b.dataset.mediaSubject;filter(true);}));
    grade?.addEventListener('change',()=>filter(true));
    reset.forEach(b=>b.addEventListener('click',()=>{active='';if (grade) grade.value='';filter(true); if (!b.isConnected||b.closest('[data-media-empty]')) buttons[0]?.focus();}));
  }
})();

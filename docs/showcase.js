(() => {
  const one = (sel, el=document) => el.querySelector(sel);
  const all = (sel, el=document) => [...el.querySelectorAll(sel)];
  const press = (sel, val) => all(sel).forEach(b=>b.setAttribute('aria-pressed',String(val(b))));
  const act = (name, fn) => one(`[data-act="${name}"]`)?.addEventListener('click',fn);
  const home = document.body.classList.contains('home');
  const pick = one('#pick');

  function language(lang) {
    const zh = lang==='zh-CN';
    document.documentElement.lang = zh?'zh-CN':'en';
    press('[data-lang]',b=>b.dataset.lang===document.documentElement.lang);
    if (pick) [...pick.options].forEach((option,i)=>{
      option.textContent = String(i+1).padStart(2,'0')+'   '+option.dataset[zh?'zh':'en'];
    });
    try { localStorage.setItem('tombsdf-lang',document.documentElement.lang); } catch {}
  }
  let preferred = 'en';
  try { preferred=localStorage.getItem('tombsdf-lang') || preferred; } catch {}
  language(new URLSearchParams(location.search).get('lang') || preferred);
  all('[data-lang]').forEach(b=>b.onclick=()=>language(b.dataset.lang));
  const menu=one('.toggle'), bar=one('.bar');
  function expand(open){
    menu.setAttribute('aria-expanded',String(open));
    bar.classList.toggle('expanded',open);
  }
  menu.onclick=()=>expand(!bar.classList.contains('expanded'));
  document.addEventListener('click',event=>{
    if (!menu.contains(event.target)) expand(false);
  });
  window.addEventListener('keydown',e=>{ if(e.key==='Escape') expand(false); });
  const scroll=()=>bar.classList.toggle('solid',scrollY>30);
  scroll();
  addEventListener('scroll',scroll,{passive:true});

  if(home){
    const plates=all('.plate'), titles=all('.frame-meta>div');
    let frame=0;
    function show(n){
      frame=(n+plates.length)%plates.length;
      plates.forEach((p,i)=>{p.hidden=titles[i].hidden=i!==frame;});
      press('[data-frame]',b=>Number(b.dataset.frame)===frame);
    }
    all('[data-frame]').forEach(b=>b.onclick=()=>show(Number(b.dataset.frame)));
    act('next-frame',()=>show(frame+1));
    act('prev-frame',()=>show(frame-1));
    const iris=one('.wipe'), slider=one('input',iris), labels=all('.tag',iris);
    const split=()=>{
      iris.style.setProperty('--split',slider.value+'%');
      labels[0].hidden=slider.valueAsNumber<15;
      labels[1].hidden=slider.valueAsNumber>85;
    };
    slider.oninput=split;
    split();
    let view='low',arm='base';
    const [after,before]=all('img',iris);
    function compare(){
      press('[data-view]',b=>b.dataset.view===view);
      press('[data-arm]',b=>b.dataset.arm===arm);
      after.src=`rainline/${view}-both.webp`;
      before.src=`rainline/${view}-${arm}.webp`;
      before.alt=arm==='base'?'Probes and sky':'SSR and probes';
      const label=one('#baseline');
      label.firstChild.textContent=arm==='base'?'0.1.1 · ':'';
      one('[lang=en]',label).textContent=arm==='base'?'Probes':'SSR only';
      one('[lang=zh-CN]',label).textContent=arm==='base'?'探针':'仅 SSR';
    }
    all('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;compare();});
    all('[data-arm]').forEach(b=>b.onclick=()=>{arm=b.dataset.arm;compare();});
    compare();
  }
  if(!pick)return;
  const groups=all('[data-set]'), cards=all('figure[data-sphere]');
  let index=0;
  const dial=one('dialog');
  const preview=one('.preview-pic img'), info=one('.preview-notes');
  let current=0;
  function select(indexToShow,anchor=false) {
    index=(indexToShow+groups.length)%groups.length;
    pick.value=String(index);
    if(home)groups.forEach((s,i)=>s.hidden=i!==index);
    if(anchor){
      if (location.hash!=='#'+groups[index].id) history.replaceState(null,'','#'+groups[index].id);
      if(!home) groups[index].scrollIntoView({block:'start'});
    }
  }
  function restore(){
    const dest=groups.findIndex(s=>s.id===location.hash.slice(1));
    if(dest<0){if(home)select(index);return;}
    select(dest);
    requestAnimationFrame(()=>(home?one('#materials'):groups[dest]).scrollIntoView({behavior:'instant',block:'start'}));
  }
  restore();
  addEventListener('hashchange',restore);
  pick.onchange=()=>select(+pick.value,true);
  act('previous-set',()=>select(index-1,true));
  act('next-set',()=>select(index+1,true));
  function viewSample(i) {
    current=(i+cards.length)%cards.length;
    const card=cards[current], pic=one('img',card);
    preview.src=pic.src;
    preview.alt=pic.alt;
    one('.raw',dial).href=pic.src;
    const title=document.createElement('h2');
    title.append(...[...one('figcaption b',card).children].map(n=>n.cloneNode(true)));
    const params=one('details',card).cloneNode(true);
    one('summary',params).remove();
    info.replaceChildren(title,one('.shader-name',card).cloneNode(true),...params.children);
    info.scrollTop=0;
    if(!dial.open)dial.showModal();
    document.body.classList.add('reading');
  }
  cards.forEach((card,i)=>one('a',card).onclick=e=>{
    if(!dial.showModal||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();viewSample(i);
  });
  act('prev-sphere',()=>viewSample(current-1));
  act('next-sphere',()=>viewSample(current+1));
  act('close',()=>dial.close());
  dial.addEventListener('close',()=>document.body.classList.remove('reading'));
  dial.onclick=e=>{if(e.target===dial)dial.close();};
  dial.onkeydown=e=>{
    if(e.key==='ArrowLeft')viewSample(current-1);
    if(e.key==='ArrowRight')viewSample(current+1);
  };
})();

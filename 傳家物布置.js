(()=>{
  'use strict';
  const $=id=>document.getElementById(id),KEY='ancestor-decor-v1';
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')||fallback}catch{return fallback}},save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  let state={theme:'default',...read(KEY,{})};
  const items=[
    {id:'watch',icon:'⌚',name:'阿公的舊手錶',hint:'累積供奉 10 次',ok:(c,p)=>total(c)>=10},
    {id:'recipe',icon:'📜',name:'阿嬤的家傳食譜',hint:'解鎖暖心阿嬤',ok:c=>unlocked(c,'grandma')},
    {id:'sword',icon:'🗡️',name:'將軍的木刀',hint:'解鎖開路將軍',ok:c=>unlocked(c,'general')},
    {id:'drive',icon:'💾',name:'祖師的舊硬碟',hint:'解鎖雲端祖師',ok:c=>unlocked(c,'cyber')},
    {id:'abacus',icon:'🧮',name:'商祖的算盤',hint:'解鎖聚寶商祖',ok:c=>unlocked(c,'merchant')},
    {id:'seal',icon:'🔖',name:'翰林的印章',hint:'解鎖翰林先祖',ok:c=>unlocked(c,'scholar')},
    {id:'herbs',icon:'🌿',name:'姑婆的藥草包',hint:'解鎖養生姑婆',ok:c=>unlocked(c,'healer')},
    {id:'charm',icon:'🧿',name:'護法平安符',hint:'解鎖鎮宅護法',ok:c=>unlocked(c,'guardian')}
  ];
  function total(c){return Object.values(c.counts||{}).reduce((n,v)=>n+(Number(v)||0),0)}function unlocked(c,id){return(c.unlocked||[]).includes(id)}
  function insert(){const altar=$('altar');if(altar&&!altar.querySelector('.sceneLighting'))altar.insertAdjacentHTML('beforeend','<div class="sceneLighting" aria-hidden="true"></div>');const sw=document.querySelector('.collectionSwitch');sw.insertAdjacentHTML('beforeend','<button data-collection="decor">傳家物</button>');const anchor=document.querySelector('[data-collection-pane="recipes"]')||$('achievementList');anchor.insertAdjacentHTML('afterend','<div class="collectionPane" data-collection-pane="decor"><div class="expansionHead"><b>🏺 傳家物收藏</b><small>隨祖先與遊玩進度解鎖</small></div><div class="decorGrid" id="decorGrid"></div></div>');const settings=document.querySelector('.settingsGrid');settings?.insertAdjacentHTML('afterend','<div class="sceneSetting"><div class="expansionHead"><b>場景風格</b><small>不影響遊戲數值</small></div><div class="slotPicker" id="themePicker"></div></div>');sw.querySelector('[data-collection="decor"]').onclick=e=>{sw.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===e.currentTarget));document.querySelectorAll('[data-collection-pane]').forEach(x=>x.classList.toggle('active',x.dataset.collectionPane==='decor'));render()};render();apply()}
  function render(){const core=read('ancestor-features-v1',{});$('decorGrid').innerHTML='';items.forEach(item=>{const ok=item.ok(core,read('ancestor-premium-v2',{})),card=document.createElement('div');card.className=`decorItem ${ok?'unlocked':'locked'}`;card.innerHTML=`<b>${item.icon} ${item.name}</b><small>${ok?'已收入家族收藏':item.hint}</small>`;$('decorGrid').appendChild(card)});$('themePicker').innerHTML='';[['default','青煙'],['moon','月夜'],['dawn','晨曦']].forEach(([id,label])=>{const b=document.createElement('button');b.className=state.theme===id?'on':'';b.textContent=label;b.onclick=()=>{state.theme=id;save();render();apply()};$('themePicker').appendChild(b)})}
  function apply(){$('altar').classList.toggle('theme-moon',state.theme==='moon');$('altar').classList.toggle('theme-dawn',state.theme==='dawn')}
  insert();
})();

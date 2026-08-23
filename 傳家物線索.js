(()=>{
  'use strict';

  const $=id=>document.getElementById(id);
  const KEY='ancestor-heirloom-clues-v1';
  const read=(key,fallback={})=>{try{return JSON.parse(localStorage.getItem(key)||'null')||fallback}catch{return fallback}};
  let state={readChapters:[],...read(KEY)};
  const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  const relics=[
    {id:'watch',icon:'⌚',name:'阿公的舊手錶',clue:'錶停在凌晨四點十七分，背蓋刻著：「不是走失，是去接人。」'},
    {id:'recipe',icon:'📜',name:'阿嬤的家傳食譜',clue:'最後一頁不是食譜，而是八人份宵夜；旁邊又補了一行：「第九份不加蔥。」'},
    {id:'sword',icon:'🗡️',name:'將軍的木刀',clue:'刀柄內藏著半張舊車票，日期正是手錶停止的那一天。'},
    {id:'drive',icon:'💾',name:'祖師的舊硬碟',clue:'硬碟裡有一張修復過的家族合照，最右側曾被人刻意裁掉。'},
    {id:'abacus',icon:'🧮',name:'商祖的算盤',clue:'算盤底部夾著一筆沒有收回的借款，收款人只寫了一個「滿」字。'},
    {id:'seal',icon:'🔖',name:'翰林的印章',clue:'印章底座藏著未寄出的入學證明，姓名欄是「林阿滿」。'},
    {id:'herbs',icon:'🌿',name:'姑婆的藥草包',clue:'藥包內留著外地診所的地址，以及一句：「她救過的人，比族譜記得的多。」'},
    {id:'charm',icon:'🧿',name:'護法平安符',clue:'平安符背面不是鎮煞文，而是回家的路線；終點正是祖墳所在地。'}
  ];

  const chapters=[
    {id:'night',title:'第一章・凌晨四點十七分',requires:['watch','recipe'],teaser:'一只停住的錶，和一份從未端上桌的宵夜。',story:'那晚阿公不是獨自出門。阿嬤準備九人份宵夜，等著一位多年沒有回家的家人。天亮以前，桌上的第九碗仍是溫的。'},
    {id:'ticket',title:'第二章・沒有名字的車票',requires:['sword','abacus'],teaser:'木刀裡的車票，對上算盤底下沒有結清的帳。',story:'車票的終點在外縣市。商祖留下的帳不是欠款，而是偷偷湊出的學費；家族裡有人曾違背安排，離家去學自己真正想做的事。'},
    {id:'photo',title:'第三章・被裁掉的第九人',requires:['drive','seal'],teaser:'數位修復的照片，讓族譜遺漏的人重新出現。',story:'照片裡的第九人叫阿滿。她取得入學資格，卻因當時的家族觀念不能把名字寫進族譜。翰林留下證明，雲端祖師則把照片保存了下來。'},
    {id:'return',title:'第四章・平安符上的回家路',requires:['herbs','charm','watch'],teaser:'外地診所、回家路線，以及那只停住的手錶終於連在一起。',story:'阿滿後來成為醫護人員。多年後家鄉遭逢疫病，她匿名返鄉協助。凌晨四點十七分，阿公去車站接她；護法畫下路線，是怕她再次找不到回家的門。'},
    {id:'truth',title:'最終章・族譜空白的那一頁',requires:['watch','recipe','sword','drive','abacus','seal','herbs','charm'],teaser:'八件傳家物都指向同一個被遺漏的名字。',story:'家族刻意不談阿滿，不是因為她做錯事，而是長輩羞於承認當年的偏見。八位祖先各自保存一小段證據，等後人把她重新帶回家。從今天起，收藏裡多的不是英雄傳說，而是一個終於被記住的人。'}
  ];

  function unlockedRelics(){
    const core=read('ancestor-features-v1',{}),premium=read('ancestor-premium-v2',{});
    const count=Object.values(core.counts||{}).reduce((sum,n)=>sum+(Number(n)||0),0);
    const unlocked=core.unlocked||[];
    return new Set([
      ...(count>=10?['watch']:[]),
      ...[['recipe','grandma'],['sword','general'],['drive','cyber'],['abacus','merchant'],['seal','scholar'],['herbs','healer'],['charm','guardian']].filter(([,ancestor])=>unlocked.includes(ancestor)).map(([id])=>id)
    ]);
  }

  function evaluate(ids){
    const owned=ids instanceof Set?ids:new Set(ids||[]);
    return chapters.map(chapter=>({...chapter,unlocked:chapter.requires.every(id=>owned.has(id)),found:chapter.requires.filter(id=>owned.has(id)).length}));
  }

  function render(){
    const root=$('heirloomClues');if(!root)return;
    const owned=unlockedRelics(),cases=evaluate(owned),solved=cases.filter(x=>x.unlocked).length;
    root.innerHTML=`
      <div class="clueSummary"><div><b>家族謎團</b><span>族譜上消失的第九人</span></div><strong>${solved} / ${chapters.length}</strong></div>
      <div class="clueProgress"><i style="width:${solved/chapters.length*100}%"></i></div>
      <div class="relicEvidence">${relics.map(item=>`<div class="evidenceCard ${owned.has(item.id)?'found':'locked'}"><b>${owned.has(item.id)?item.icon:'？'} ${escapeHTML(item.name)}</b><small>${owned.has(item.id)?escapeHTML(item.clue):'尚未取得這件傳家物'}</small></div>`).join('')}</div>
      <div class="clueChapters">${cases.map(chapter=>{
        const hasRead=state.readChapters.includes(chapter.id);
        return `<button class="clueChapter ${chapter.unlocked?'unlocked':'locked'} ${hasRead?'read':''}" data-chapter="${chapter.id}" ${chapter.unlocked?'':'disabled'}><span>${chapter.unlocked?(hasRead?'✓':'新'):`${chapter.found}/${chapter.requires.length}`}</span><div><b>${escapeHTML(chapter.unlocked?chapter.title:'尚未拼合的線索')}</b><small>${escapeHTML(chapter.unlocked?chapter.teaser:'取得相關傳家物後解鎖')}</small></div></button>`;
      }).join('')}</div>
      <div class="clueStory" id="clueStory"><div class="empty">點選已解鎖章節，查看家族事件。</div></div>`;
    root.querySelectorAll('.clueChapter.unlocked').forEach(button=>button.onclick=()=>openChapter(button.dataset.chapter));
  }

  function openChapter(id){
    const chapter=chapters.find(x=>x.id===id),root=$('clueStory');if(!chapter||!root)return;
    if(!state.readChapters.includes(id)){state.readChapters.push(id);save()}
    root.innerHTML=`<b>${escapeHTML(chapter.title)}</b><p>${escapeHTML(chapter.story)}</p>`;
    root.scrollIntoView({behavior:'smooth',block:'nearest'});
    root.closest('#heirloomClues')?.querySelector(`[data-chapter="${id}"]`)?.classList.add('read');
  }

  function insert(){
    const grid=$('decorGrid');if(!grid||$('heirloomClues'))return;
    const anchor=grid;
    anchor.insertAdjacentHTML('afterend','<div class="heirloomClues" id="heirloomClues"></div>');
    render();
  }

  window.AncestorHeirloomClues=Object.freeze({evaluate,render});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',insert,{once:true});else insert();
})();

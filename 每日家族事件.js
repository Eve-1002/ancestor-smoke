(()=>{
  'use strict';
  const $=id=>document.getElementById(id),KEY='ancestor-daily-events-v1',OLD_KEY='ancestor-weekly-events-v1';
  const parse=key=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return{}}};
  const today=()=>{const d=new Date(),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return`${y}-${m}-${day}`};
  const events=[
    {id:'woodbox',icon:'🧰',title:'阿公留下的木箱',steps:[{text:'倉庫角落出現一只上鎖木箱，鎖孔旁刻著「先商量」。',choices:[['問務實阿公','阿公說鑰匙不一定是金屬做的。'],['找翰林先祖','翰林認為箱上的刮痕像一行舊字。']]},{text:'箱底找到一張褪色的火車票，以及一封沒有寄出的信。',choices:[['先讀信','信裡寫著阿公年輕時曾想離鄉工作。'],['先問阿嬤','阿嬤笑說，有些往事不是秘密，只是一直沒人問。']]},{text:'木箱最後打開了，裡面沒有財寶，只有家人往返故鄉的票根。',choices:[['收入家族事件簿','你保存了「回家的票根」。'],['放回原處','你保留了木箱原本的樣子。']]}]},
    {id:'recipe',icon:'🥣',title:'阿嬤失傳的菜譜',steps:[{text:'阿嬤記得味道，卻忘了最後一味材料。',choices:[['準備水果與清茶','清爽的香氣讓她想起夏天。'],['請姑婆一起回想','姑婆說那不是藥材，是一句叮嚀。']]},{text:'食譜上的污漬遮住兩行字，只剩「慢慢」二字。',choices:[['慢慢試味道','你發現關鍵不是材料份量。'],['翻查家族舊信','信中寫著：鹽慢慢加，話好好說。']]},{text:'失傳的不是一道菜，而是讓一家人坐下來談話的方法。',choices:[['一起開飯','獲得「家傳湯匙」紀念。'],['抄寫食譜','獲得「阿嬤手抄食譜」紀念。']]}]},
    {id:'wifi',icon:'📶',title:'家族群組管理員',steps:[{text:'祖先們為了誰管理家族群組爭論不休。',choices:[['交給雲端祖師','他立刻要求所有人開啟雙重驗證。'],['交給務實阿公','阿公先把凌晨轉傳訊息的人禁言。']]},{text:'新的群組規則需要大家表決。',choices:[['重要事情才通知','祖先們一致同意少一點貼圖轟炸。'],['每天報一次平安','阿嬤對這條特別滿意。']]},{text:'家族群組終於恢復平靜。',choices:[['保存群組公告','獲得「家族群組守則」。'],['讓祖先輪值','解鎖「今日管理員」結局。']]}]}
  ];
  const old=parse(OLD_KEY),stored=parse(KEY);
  let state={day:'',event:'',step:0,choices:[],completed:[...(old.completed||[])],...stored};
  const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  function current(){
    const day=today(),seed=Number(day.replaceAll('-','')),event=events[seed%events.length];
    if(state.day!==day){state={...state,day,event:event.id,step:0,choices:[]};save()}
    return events.find(x=>x.id===state.event)||event;
  }
  function insert(){
    const prayer=$('pray');if(!prayer||$('dailyFamilyEvent'))return;
    prayer.insertAdjacentHTML('afterend','<div class="box expansionBox active" data-panel="worship" id="dailyFamilyEvent"><div class="expansionHead"><b id="dailyEventTitle"></b><small>每日一篇・午夜依本地日期更新</small></div><div class="weeklyProgress"><i id="dailyEventBar"></i></div><div class="eventStory" id="dailyEventStory"></div><div class="eventChoices" id="dailyEventChoices"></div></div>');render();
  }
  function render(){
    const event=current(),done=state.step>=event.steps.length;
    $('dailyEventTitle').textContent=`${event.icon} 今日事件・${event.title}`;
    $('dailyEventBar').style.width=`${Math.min(100,state.step/event.steps.length*100)}%`;
    $('dailyEventStory').textContent=done?'今日事件已完成，明天會出現新的篇章。':event.steps[state.step].text;
    $('dailyEventChoices').innerHTML='';
    if(done){const end=document.createElement('div');end.className='eventEnding';end.textContent=state.choices.at(-1)?.result||'這段回憶已收入家族事件簿。';$('dailyEventChoices').appendChild(end);return}
    event.steps[state.step].choices.forEach(([label,result],index)=>{const button=document.createElement('button');button.className='eventChoice';button.textContent=label;button.onclick=()=>choose(index,label,result,event);$('dailyEventChoices').appendChild(button)});
  }
  function choose(index,label,result,event){
    state.choices.push({step:state.step,index,label,result});state.step++;
    const completion=`${state.day}:${event.id}`;
    if(state.step>=event.steps.length&&!state.completed.includes(completion)){state.completed.push(completion);window.addAncestorXP?.(8);window.ancestorEconomy?.announce('今日事件完成・祖德＋8')}
    save();render();
  }
  insert();
})();

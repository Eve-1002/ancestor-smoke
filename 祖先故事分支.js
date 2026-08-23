(()=>{
  'use strict';
  const $=id=>document.getElementById(id),KEY='ancestor-story-branches-v1';
  let state={paths:{},completed:[]};try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  const stories={
    elder:{title:'那張沒有使用的車票',intro:'阿公年輕時得到外地工作機會，但家裡正需要人手。你想先聽哪一段？',choices:[['離鄉的可能','阿公收下車票，在外地學會新技術，最後仍選擇把經驗帶回故鄉。'],['留下的理由','阿公留下照顧家人，也把錯過的遠方變成後來鼓勵子孫出發的勇氣。']]},
    grandma:{title:'沒有招牌的小麵攤',intro:'有人欠下飯錢，也有人勸阿嬤別再賒帳。',choices:[['保留賒帳簿','阿嬤繼續記帳，最後一頁卻寫著：平安就算還了。'],['改成分享桌','沒錢的人幫忙洗碗，麵攤成了大家互相照顧的地方。']]},
    general:{title:'沒有必要的一戰',intro:'將軍收到進攻命令，卻發現前方村落仍有百姓。',choices:[['延後出兵','他承擔責罰，先讓百姓撤離，後來得到部下真正的敬重。'],['尋找另一條路','他繞過村落化解衝突，明白勝利有時是不必開戰。']]},
    cyber:{title:'遺失的那張照片',intro:'祖師救回全村照片，唯獨自己的資料損壞。',choices:[['重建照片','家人用各自保存的副本，拼回一張不完美但完整的合照。'],['留下空白','祖師決定保留空白，提醒所有人重要回憶要放在兩個地方。']]},
    merchant:{title:'不能漲價的那袋米',intro:'市場缺糧，有人勸商祖趁機提高價格。',choices:[['維持原價','他少賺了銀子，卻得到全街坊多年不變的信用。'],['設下購買上限','每戶都能買到一些，商祖第一次懂得公平也是生意。']]},
    scholar:{title:'總在課堂睡覺的學生',intro:'翰林發現學生夜夜替家裡工作。',choices:[['留下補眠椅','他在教室旁留一張椅子，先讓學生睡飽再讀書。'],['調整上課時間','全班一起改到午後上課，學問第一次配合了人的生活。']]},
    healer:{title:'空的藥箱',intro:'姑婆要留下最後一只藥箱，你認為裡面該放什麼？',choices:[['診所電話','她留下尋求專業協助的方式，不讓偏方耽誤治療。'],['散步地圖','她畫出村裡最舒服的路，提醒大家預防也需要被安排。']]},
    guardian:{title:'安心之處',intro:'護法問：真正需要守住的是門，還是住在裡面的人？',choices:[['守住家門','他加固門鎖，也教大家辨認詐騙與危險。'],['守住界線','他教後人清楚拒絕，讓家成為不用勉強自己的地方。']]}
  };
  function selected(){return document.querySelector('.ancestorCard.selected')?.dataset.ancestor||'elder'}
  function attach(){const panel=$('storyPanel');if(!panel)return;const id=selected(),story=stories[id];if(!story||panel.querySelector(`.branchStory[data-ancestor="${id}"]`))return;const root=document.createElement('section');root.className='branchStory';root.dataset.ancestor=id;panel.appendChild(root);render(root,id)}
  function render(root,id){const story=stories[id],path=state.paths[id];root.innerHTML='';const title=document.createElement('b');title.textContent=`🌿 分支故事・${story.title}`;root.appendChild(title);if(path){const ending=document.createElement('div');ending.className='branchEnding';ending.textContent=story.choices[path.choice][1];const memory=document.createElement('div');memory.className='branchMemory';memory.textContent=`你的選擇：${story.choices[path.choice][0]}`;const replay=document.createElement('button');replay.className='expansionBtn';replay.textContent='追憶另一種可能';replay.onclick=()=>{delete state.paths[id];save();render(root,id)};root.append(ending,memory,replay);return}const intro=document.createElement('p');intro.textContent=story.intro;const choices=document.createElement('div');choices.className='branchChoices';story.choices.forEach(([label],choice)=>{const b=document.createElement('button');b.className='branchChoice';b.textContent=label;b.onclick=()=>choose(root,id,choice);choices.appendChild(b)});root.append(intro,choices)}
  function choose(root,id,choice){state.paths[id]={choice,date:Date.now()};if(!state.completed.includes(id)){state.completed.push(id);window.addAncestorXP?.(10);window.ancestorEconomy?.announce('完成祖先分支故事・祖德＋10')}save();render(root,id)}
  const panel=$('storyPanel');if(panel){new MutationObserver(()=>queueMicrotask(attach)).observe(panel,{childList:true});$('ancestorBook')?.addEventListener('click',()=>setTimeout(attach,30));attach()}
})();

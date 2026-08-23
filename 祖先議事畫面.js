(()=>{
  'use strict';

  const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  function renderSuggestions(root,kind,onChoose){
    if(!root) return;
    const questions=window.AncestorCouncilData?.commonQuestions?.[kind]||[];
    root.innerHTML='';
    questions.forEach(question=>{
      const button=document.createElement('button');
      button.type='button';button.className='councilSuggestion';button.textContent=question;
      button.onclick=()=>onChoose(question);
      root.appendChild(button);
    });
  }

  function details(title,content,{open=false,important=false}={}){
    const node=document.createElement('details');
    node.className=`councilSection${important?' important':''}`;
    node.open=open;
    node.innerHTML=`<summary>${escapeHTML(title)}</summary><div class="councilSectionBody"></div>`;
    const body=node.querySelector('.councilSectionBody');
    if(content instanceof Node) body.appendChild(content); else body.innerHTML=String(content||'');
    return node;
  }

  function isCompact(){return matchMedia('(max-width: 560px)').matches}

  window.AncestorCouncilView=Object.freeze({renderSuggestions,details,isCompact,escapeHTML});
})();

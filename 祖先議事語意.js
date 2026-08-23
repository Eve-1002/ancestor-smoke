(()=>{
  'use strict';

  const domainRules={
    財運:/錢|收入|支出|存款|投資|股票|基金|貸款|債|房貸|預算|保險|退休|遺產|扣款|樂透|買房/gi,
    工作:/工作|公司|主管|同事|離職|轉職|加薪|績效|面試|職涯|創業|加班|資遣|待業|團隊/gi,
    感情:/感情|伴侶|男友|女友|另一半|對方|交往|在一起|分手|復合|結婚|同居|家人|朋友|信任/gi,
    健康:/健康|身體|症狀|疼痛|睡眠|失眠|壓力|焦慮|醫生|就醫|藥|手術|懷孕|牙痛|慢性病/gi
  };
  const negation=/((?:不是|並非|沒有要|沒打算|不打算|不想|不是要)[^，。；!?！？]{1,24})(?=[，。；!?！？]|$)/g;
  const role=/男友|女友|伴侶|另一半|丈夫|太太|老公|老婆|主管|老闆|同事|朋友|家人|父母|爸爸|媽媽|醫生|老師|客戶|房東|小孩|孩子/;
  const vagueReference=/(?:^|[^其])(?:他|她)|對方|那個人|這件事|那件事|這樣|那樣|另一個/;

  const unique=arr=>[...new Set(arr.filter(Boolean))];
  const hits=(text,re)=>{re.lastIndex=0;return (text.match(re)||[]).length};

  function extractOptions(text){
    const normalized=text.replace(/[？?]/g,'').trim();
    const match=normalized.match(/([^，。；]{1,30}?)(?:還是|或是|或者|抑或)([^，。；]{1,30})/);
    if(!match) return [];
    return unique([match[1],match[2]].map(x=>x.replace(/^.*?(?:我該|要|應該|選擇)/,'').trim())).slice(0,3);
  }

  function analyze(question){
    const text=String(question||'').trim().replace(/\s+/g,' ');
    const negated=[...text.matchAll(negation)].map(x=>x[1]);
    const classificationText=text.replace(negation,' ');
    const domains=Object.entries(domainRules)
      .map(([kind,re])=>({kind,score:hits(classificationText,re)}))
      .filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
    const options=extractOptions(classificationText);
    const timeline=unique([...classificationText.matchAll(/之前|原本|一開始|後來|之後|最近|現在|又開始|已經|持續|每次|一直/g)].map(x=>x[0]));
    const questionCount=Math.max(1,(classificationText.match(/[？?]|要不要|該不該|怎麼|如何|會不會/g)||[]).length);
    const hasUnresolvedReference=vagueReference.test(classificationText)&&!role.test(classificationText);
    const needsClarification=[];
    if(hasUnresolvedReference) needsClarification.push('「他／她／對方／那件事」具體指誰或哪件事');
    if(domains.length>1&&domains[0].score===domains[1].score) needsClarification.push(`這次最想優先處理「${domains[0].kind}」還是「${domains[1].kind}」`);
    if(options.length>1&&options.some(x=>x.length<2)) needsClarification.push('每個選項的完整內容');
    return {
      classificationText:classificationText.trim()||text,
      domains:domains.map(x=>x.kind),
      negated,
      options,
      timeline,
      questionCount,
      hasUnresolvedReference,
      needsClarification:unique(needsClarification).slice(0,2)
    };
  }

  window.AncestorCouncilSemantics=Object.freeze({analyze});
})();

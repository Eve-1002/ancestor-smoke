(()=>{
  'use strict';

  const data=()=>window.AncestorCouncilData||{commonQuestions:{},riskRules:[]};
  const normalize=s=>String(s||'').trim().replace(/\s+/g,' ');

  function assess(question,intent={}){
    const text=normalize(question);
    const semantic=intent.semantic||window.AncestorCouncilSemantics?.analyze(text)||{};
    const details=[];
    if(/明天|今天|何時|什麼時候|最近/.test(text)) details.push('時間');
    if(/\d|萬|w|W|億|元|塊|比例|幾成/.test(text)) details.push('數量');
    if(/因為|但是|目前|已經|持續|如果|希望|最在意/.test(text)) details.push('背景');
    if(/要不要|該不該|如何|怎麼|能不能|適合|會不會|哪個/.test(text)) details.push('目標');
    const missing=[...(semantic.needsClarification||[])];
    if(text.length<12) missing.push('多說一點事情經過');
    if(!details.includes('背景')) missing.push('目前發生了什麼，以及你已經試過什麼');
    if(!details.includes('目標')) missing.push('你最希望議事廳幫你判斷什麼');
    if(intent?.topic?.id==='invest'&&!/(股票|基金|ETF|etf|債券|房|幣|標的)/.test(text)) missing.push('投資標的、期限，以及這筆錢占可用資金的比例');
    if(['pain','medical','medication','surgery','checkup'].includes(intent?.topic?.id)&&!/(多久|天|週|月|年|嚴重|程度|影響)/.test(text)) missing.push('持續時間、嚴重程度與是否影響日常');
    const base=intent?.confidence==='high'?3:intent?.confidence==='medium'?2:1;
    const score=Math.min(3,base+(text.length>=24?1:0)-(missing.length>=2?1:0));
    const confidence=semantic.hasUnresolvedReference?'low':score>=3?'high':score===2?'medium':'low';
    const labels={high:'判讀清楚',medium:'可判讀，仍可補充',low:'需要更多線索'};
    const risks=data().riskRules.filter(rule=>{rule.re.lastIndex=0;return rule.re.test(text)});
    return {confidence,label:labels[confidence],missing:[...new Set(missing)].slice(0,2),risks,details,semantic};
  }

  function clarificationText(assessment){
    if(!assessment?.missing?.length) return '';
    return `再補充：${assessment.missing.join('；')}。`;
  }

  window.AncestorCouncilAnalysis=Object.freeze({assess,clarificationText});
})();

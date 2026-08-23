(()=>{
  'use strict';

  const banks={
    財運:['我想拿100萬投資ETF，會影響預備金嗎？','朋友想向我借錢，我該答應嗎？','最近常衝動購物怎麼改善？','這個保證獲利的群組可信嗎？','明天買樂透會中獎嗎？','收入不固定該如何安排支出？','我該怎麼規劃退休金？','訂閱自動扣款太多怎麼整理？','家人要分遺產該注意什麼？','想設定財務自由目標怎麼開始？'],
    工作:['我想離職但還沒有下一份工作','主管長期要求我加班怎麼談？','兩個工作機會該怎麼比較？','面試一直沒錄取要調整什麼？','我想創業但資金有限','遠端工作和回辦公室怎麼選？','績效被打低分該怎麼處理？','剛開始帶團隊該怎麼授權？','工作成果一直沒被看見','待業很久要怎麼重返職場？'],
    感情:['這段關係一直冷戰該繼續嗎？','我想告白但怕被拒絕','對方說謊後還能重建信任嗎？','遠距離聯絡變少怎麼辦？','家人反對我們結婚','價值觀差很多還適合繼續嗎？','同居前有哪些事情一定要談？','親密需求不同該怎麼溝通？','社群媒體互動讓我沒有安全感','分手後一直走不出來'],
    健康:['最近失眠兩週並影響工作','胸悶而且越來越嚴重','醫生開的藥讓我不舒服怎麼辦？','壓力大到吃不下也睡不好','我想建立每週運動習慣','我需要去看心理師嗎？','慢性病追蹤總是無法持續','牙痛好幾天應該怎麼辦？','月經異常需要注意什麼？','想戒酒但擔心戒斷反應']
  };
  const contexts=['目前已經持續一個月。','我最在意長期風險。','家人一直催我明天決定。','我試過溝通但沒有改善。','這件事已影響日常生活。'];
  const cases=Object.entries(banks).flatMap(([expectedKind,questions])=>questions.flatMap(question=>contexts.map(context=>({expectedKind,question:`${question} ${context}`}))));

  function run(){
    const api=window.AncestorCouncilTestAPI;
    if(!api) throw new Error('請先載入祖先議事廳.js');
    const results=cases.map(test=>{
      const actual=api.analyzeQuestion(test.expectedKind,test.question);
      return {...test,actualKind:actual.kind,topic:actual.topic?.id,pass:actual.kind===test.expectedKind};
    });
    const failed=results.filter(x=>!x.pass);
    console.table(failed.length?failed:results.slice(0,10));
    console.info(`祖先議事回歸測試：${results.length-failed.length}/${results.length} 通過`);
    return {total:results.length,passed:results.length-failed.length,failed};
  }

  window.runAncestorCouncilRegression=run;
  window.AncestorCouncilRegressionCases=cases;
})();

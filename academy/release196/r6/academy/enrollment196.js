'use strict'
const academyInfo66=(()=>{
const facts={
 L1:{label:'L1 材料通識班',where:'l1-intro',pic:'l1-work-mosaic',alt:'馬賽克杯墊',lead:'在家完成四件循環材料作品',rows:[['適合誰','零基礎、想自己安排進度的人'],['上課方式','線上 4 小時，10 支影片可重看'],['學費','請洽學院確認當期學費、寄送與舊生折抵']],cta:'詢問學費與寄送'},
 L2:{label:'L2 體驗設計培訓',where:'l2-program',pic:'real-scene-101-yushan',alt:'Wishlite 企業工作坊紀錄',lead:'帶著自己的專長，設計永續體驗方案',rows:[['成果','一份經回饋修訂的體驗提案與學習紀錄'],['時間','35 小時，含兩天實體工作坊及場域學習'],['參加資格','已含材料通識。直接報讀前請確認當梯條件'],['下一梯','日期、地點與名額待確認']],cta:'詢問下一梯與資格'},
 '直播':{label:'60 分鐘線上公開課',where:'live',pic:'application-brand-workshop',alt:'Wishlite 品牌手作體驗現場',lead:'你喜歡的事，值得走得更遠。',rows:[['方式','線上 60 分鐘，免費參加'],['內容','從手作與永續出發，探索職涯方向'],['下一場','日期規劃中，歡迎先詢問']],cta:'詢問開課日期'}
}

 const baseURL=new URL('../../assets/',document.currentScript.src)
 function render(k,view){
  const f=facts[k]
  const nav=['直播','L1','L2'].map(key=>'<button type="button" data-info="'+key+'" aria-pressed="'+(key===k)+'">'+({L1:'L1 通識',L2:'L2 培訓','直播':'直播'})[key]+'</button>').join('')
  const rows=f.rows.map(r=>'<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('')
  const ship=k==='L1'?'<details class="delivery66"><summary>材料包寄送與運費</summary><p>收到款項後五個工作天內寄出。台灣本島免運，離島運費另計。</p></details>':''
  const note=k==='L2'?'<p class="quiet">合作與講師授權另行評估，完訓不保證派案。</p>':''
  const preview=k==='L1'?'<a class="text" href="https://academy.wishlite.com.tw/preview" target="_blank" rel="noopener noreferrer" aria-label="試看 1 分 47 秒，另開正式試看頁">試看 1 分 47 秒 ↗</a>':''
  const intro=f.where===view?'':'<a class="text" href="#'+f.where+'">看課程介紹</a>'
  return '<div class="quick6 info66"><div class="picker6" role="group" aria-label="切換課程">'+nav+'</div><div aria-live="polite"><div class="picture6"><img src="'+baseURL+f.pic+'.webp" alt="'+f.alt+'"><div><small>'+f.label+'</small><h3>'+f.lead+'</h3></div></div><dl>'+rows+'</dl>'+ship+note+'</div><div class="buttons"><button class="act" data-ask="'+k+'">'+f.cta+'</button>'+preview+intro+'</div></div>'
 }
 return render
})()

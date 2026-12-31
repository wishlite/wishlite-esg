(()=>{
const options=[
['我還在探索','直播','先聽公開課，看看哪一種學習方式適合你。','我還在探索，請問下一場公開課的時間和參加方式？'],
['我想從零開始做作品','L1','L1 可在家跟著影片練習，完成四件作品。','我是初學者，想在家做作品。請問 L1 的材料包、學費和學習時間如何安排？'],
['我是老師，想設計一堂課','L2','建議看 L2，練習把材料故事發展成適合學生的活動。','我想把循環材料帶進課堂，請問 L2 能以自己的學生為對象發展提案嗎？'],
['我是創作者，想發展第二專長','L2','L2 讓你練習把個人創作發展成別人也能參與的體驗。','我有自己的創作專長，想學習設計團體體驗。請問 L2 直接報讀的條件與費用？'],
['我想規劃企業永續活動','L2','L2 適合想自己設計團隊活動的人。','我想學習規劃企業永續體驗。請問 L2 工作坊日期、場域安排及學費？']]
document.addEventListener('click',e=>{
if(!e.target.closest('[data-ask="方向"]')||document.querySelector('#home').hidden)return
const topic=document.querySelector('#topic'), draft=document.querySelector('#draft')
if(!topic||topic.closest('dialog').querySelector('#goal93'))return
const group=document.createElement('div')
group.innerHTML='<label>我目前的想法<select id="goal93"><option value="">選一個起點，或直接選課程</option>'+options.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label><p role="status"></p>'
topic.parentElement.before(group)
const hint=group.querySelector('p'),goal=group.querySelector('select')
goal.onchange=()=>{
 const item=options[goal.value]
 pickGoal()
 function pickGoal(){
   if(item){topic.dataset.goal=goal.value;topic.dataset.prompt='您好，'+item[3]}
   else{delete topic.dataset.goal;delete topic.dataset.prompt}
 }
 topic.value=item?item[1]:'方向';topic.dispatchEvent(new Event('change'))
 if(item){
  const link=document.createElement('a')
  link.className='text'
  const [target,label]=[['live','看公開課內容'],['l1-outcomes67','看 L1 材料作品'],['portfolio67','看校園提案'],['l2-module-05','看個人創作模組'],['caseproof67','看企業案例']][Number(goal.value)]
  link.href='#'+target
  link.textContent=label+' →'
  hint.replaceChildren(item[2],document.createElement('br'),link)
}
}
topic.addEventListener('change',e=>{if(e.isTrusted)goal.value='';hint.textContent=''})
})
function team(){if(location.hash==='#partner-stories')document.querySelector('#partner-stories').open=true}
team();window.addEventListener('hashchange',team)
})()

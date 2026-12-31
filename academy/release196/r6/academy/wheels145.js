/* The four-direction dial supplies the academy's central emblem. */
function academyDial145(host,items,group,controls,onSelect){
 const n=items.length, step=360/n, half=Math.PI/n, R=181
 const pt=(r,a)=>[200+r*Math.sin(a),200-r*Math.cos(a)].join(' ')
 const a=half-0.125
 const side='M200 200 L'+pt(158,-half)+' Q'+pt(182,-half)+' '+pt(R,-a)+' A181 181 0 0 1 '+pt(R,a)+' Q'+pt(182,half)+' '+pt(158,half)+' Z'
 host.className='dial145'
 host.setAttribute('role','group')
 host.setAttribute('aria-label',group)
 const angle=i=>items[i].slot*step
 host.innerHTML='<svg class="face145" viewBox="0 0 400 400" aria-hidden="true">'+
 '<circle cx="200" cy="200" r="195" fill="none" stroke="#cfbc8a" stroke-dasharray="1 6" stroke-width="2"/>'+
 items.map((v,i)=>'<path class="slice145" transform="rotate('+angle(i)+' 200 200)" d="'+side+'"/>').join('')+
 '<g class="arc145"><path d="M'+pt(195,-half)+' A195 195 0 0 1 '+pt(195,half)+'" fill="none" stroke="#bc8b30" stroke-width="3"/><circle cx="'+(200+195*Math.sin(half))+'" cy="'+(200-195*Math.cos(half))+'" r="5" fill="#bc8b30"/></g></svg>'
 const core=document.querySelector('#specializations74 .core113').cloneNode(true)
 core.className='center145'
 const slices=[...host.querySelectorAll('.slice145')], arc=host.querySelector('.arc145')
 let rotation=0
 const buttons=items.map(({label,icon},i)=>{
  const b=document.createElement('button'),rad=angle(i)*Math.PI/180
  b.type='button'
  b.style.left=50+30.6*Math.sin(rad)+'%'
  b.style.top=50-30.6*Math.cos(rad)+'%'
  b.setAttribute('aria-controls',controls)
  b.innerHTML=icon+'<span>'+label+'</span>'
  host.append(b)
  b.onclick=()=>{
   buttons.forEach((button,j)=>{
    button.setAttribute('aria-pressed',String(j===i))
    slices[j].classList.toggle('on145',j===i)
   })
   rotation+=((angle(i)-rotation)%360+540)%360-180
   arc.style.transform='rotate('+rotation+'deg)'
   onSelect(i)
  }
  slices[i].onclick=()=>b.click()
  b.onfocus=()=>slices[i].classList.add('focus145')
  b.onblur=()=>slices[i].classList.remove('focus145')
  return b
 })
 host.append(core)
 buttons[0].click()
}
;(()=>{
 const host=document.querySelector('#method134 .bloom134')
 const line=document.createElement('p')
 line.id='axis145'
 line.setAttribute('aria-live','polite')
 host.after(line)
 const paths=[
 ['M24 42C18 37 5 28 5 17C5 6 17 4 24 14C31 4 43 6 43 17C43 28 30 37 24 42Z','M12 23H19L22 18L26 28L29 23H36'],
 ['M4 9H29Q32 9 32 12V23H15L8 29V23H4Z M19 27V34H33L40 40V34H44V18H36','M11 15H25M11 19H19'],
 ['M10 36Q4 7 42 6Q44 41 15 37M5 43L33 15','M18 30V20M24 24H33']]
 const items=[...host.querySelectorAll('div')].map((el,i)=>({
  label:el.querySelector('b').textContent,slot:[0,2,1][i],
  note:el.childNodes[1].textContent+'，'+el.lastChild.textContent+'。',
  icon:'<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path stroke="#284f41" d="'+paths[i][0]+'"/><path stroke="#ac7728" d="'+paths[i][1]+'"/></svg>'
 }))
 academyDial145(host,items,'三大教育主軸','axis145',i=>line.textContent=items[i].note)
})()

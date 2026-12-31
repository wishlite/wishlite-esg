(()=>{
 const plate=document.querySelector('#pbook3 .plate')
 const img=plate.querySelector('img')
 const group=document.createElement('div')
 plate.before(group)
 group.className='art146'
 group.append(plate)
 const picker=document.createElement('div')
 picker.setAttribute('role','group')
 picker.setAttribute('aria-label','名畫款作品示例')
 group.append(picker)
 const pics=[['星空',img.src],['向日葵','release196/assets/showcase/art-sunflowers146.png'],['戴珍珠耳環的少女','release196/assets/showcase/art-pearl146.png']]
 const buttons=pics.map(([label,src])=>{
  const b=document.createElement('button')
  b.type='button'
  b.textContent=label
  b.onclick=()=>{
   img.src=src
   img.alt='名畫馬賽克杯墊示例《'+label+'》'
   plate.setAttribute('aria-label','放大'+img.alt)
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  }
  picker.append(b)
  return b
 })
 buttons[0].click()
})()

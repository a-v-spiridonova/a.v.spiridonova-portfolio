const main=document.querySelector('main')
const bank=document.querySelector('.bank')
const entry=bank.querySelector('.cookie')
const asset=id=>'assets/matinee/'+id+'.webp'
const done=new Set(), gifts=new Set()
const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
let current=0, homeY=0, timer, isHome=false
function button(parent,label,x,y,w,h,action){
  const b=document.createElement('button')
  b.ariaLabel=label
  b.style.cssText=`left:${x}%;top:${y}cqw;width:${w}%;height:${h}cqw`
  b.onclick=action
  parent.append(b)
  return b
}
function reset(){
  clearTimeout(timer)
  main.replaceChildren()
  main.classList.remove('enter')
  scrollTo(0,0)
}
function closeView(){
  reset()
  bank.hidden=false
  entry.focus({preventScroll:true})
  scrollTo(0,0)
}
function start(homeScreen){
  if(isHome&&!homeScreen) homeY=scrollY/main.clientWidth
  isHome=homeScreen
  reset()
  const top=document.createElement('div')
  top.className='webtop'
  main.append(top)
  button(top,'Закрыть',0,14,32,14,closeView)
}
function frame(parent,id,label){
  const el=document.createElement('section')
  const pic=new Image()
  pic.width=655
  pic.height=id==='17-0'?5845:1172
  pic.alt=label
  pic.onerror=()=>{
    if(!el.isConnected)return
    const retry=button(el,'Обновить',8,60,84,17,()=>{
      retry.remove()
      pic.src=asset(id)
    })
    retry.className='retry'
    retry.textContent='Не удалось загрузить. Обновить'
  }
  pic.src=asset(id)
  el.append(pic)
  parent.append(el)
  return el
}
function notice(message){
  const note=document.createElement('div')
  note.className='notice'
  note.role='status'
  note.textContent=message
  main.querySelector('.notice')?.remove()
  main.append(note)
  setTimeout(()=>note.remove(),2100)
}
function page(id,title){
  start(false)
  const el=frame(main,id,title)
  button(el,'Назад',0,28,21,19,()=>home())
  return el
}
function bottom(el,label,action){return button(el,label,6,159,88,19,action)}
function completeGroup(group){
  return [0,1,2].every(j=>done.has(group*3+j))
}
function enableBagScroll(bags,items){
  const dots=document.createElement('div')
  dots.className='bag-dots'
  bags.after(dots)
  const stride=()=>bags.firstElementChild.getBoundingClientRect().width
  const index=()=>Math.max(0,Math.min(items.length-1,Math.round(bags.scrollLeft/stride())))
  const slide=i=>bags.scrollTo({left:i*stride(),behavior})
  const controls=items.map(([,label],i)=>button(dots,label+' · '+(i+1),31+i*9.5,0,9.5,11,()=>slide(i)))
  function sync(){
    if(!bags.clientWidth)return
    const visible=index()
    controls.forEach((b,i)=>b.setAttribute('aria-current',i===visible))
    current=visible
  }
  bags.addEventListener('scroll',sync)
  bags.scrollLeft=current*stride()
  sync()
  bags.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const i=index()+(e.key==='ArrowRight'?1:-1)
    bags.children[i]?.querySelector('button').focus({preventScroll:true})
    slide(i)
  }
  // Native swipe and trackpad scrolling. Mouse dragging needs explicit handling.
  let drag, blockClick=false
  bags.onpointerdown=e=>{
    blockClick=false
    if(e.pointerType!=='mouse'||e.button!==0)return
    drag={x:e.clientX,left:bags.scrollLeft,from:index()}
  }
  bags.onpointermove=e=>{
    if(!drag||e.pointerType!=='mouse')return
    const dx=e.clientX-drag.x
    if(!blockClick){
      if(Math.abs(dx)<5)return
      blockClick=true
      bags.setPointerCapture(e.pointerId)
      bags.classList.add('dragging')
    }
    bags.scrollLeft=drag.left-dx
  }
  function finish(e){
    if(!drag)return
    const {x,from}=drag
    drag=null
    if(!blockClick)return
    const dx=x-e.clientX
    const target=e.type==='pointerup'&&Math.abs(dx)>bags.clientWidth*.13?from+Math.sign(dx):from
    bags.classList.remove('dragging')
    slide(target)
  }
  bags.onpointerleave=e=>{if(!blockClick)drag=null}
  bags.onpointerup=bags.onpointercancel=bags.onlostpointercapture=finish
  bags.addEventListener('click',e=>{
    if(blockClick&&e.detail){e.preventDefault();e.stopPropagation()}
    blockClick=false
  },true)
  return {slide,index}
}
function home(position=homeY){
  start(true)
  const bags=document.createElement('div')
  bags.className='bags'
  main.append(bags)
  const items=[
   ['0-0','Открыть мешок',()=>choose(false)],
   ['0-1','Секретный мешок',secret],
   ['2-1','Открыть мешок Pro',()=>choose(true)],
   ['0-4','Розыгрыш',draw]
  ]
  bags.setAttribute('aria-label','Мешки с подарками')
  bags.setAttribute('role','region')
  items.forEach(([id,label,open],i)=>{
    const claimed=gifts.has(i)
    const el=frame(bags,claimed?'1-0':id,claimed?'Полученный подарок':label)
    button(el,claimed?'Что я получил':label,0,0,100,71,()=>{
      if(i!==carousel.index())return carousel.slide(i)
      current=i
      claimed?reward():open()
    })
  })
  const carousel=enableBagScroll(bags,items)
  const tasks=frame(main,'17-0','Поздравьте друзей и выполните комбо заданий')
  tasks.className='tasks'
  // Coordinates below are relative to the portion of the long artboard below the carousel.
  for(let i=0;i<2;i++){
    const key='friend'+i
    const b=button(tasks,'Поздравить друга '+(i+1),8,122+i*34,84,31,()=>{
      done.add(key)
      mark(b,'Поздравить друга')
      notice('Друг принял приглашение. Секретный мешок открыт!')
    })
    if(done.has(key))mark(b,'Поздравить друга')
  }
  button(tasks,'Обновить статус',20,189,60,13,()=>notice(unlocked()?'Секретный мешок открыт':'Поздравьте друга или выполните три задания'))
  const taskIds=['22-2','22-1','23-0','23-0','23-1','23-2','24-0','24-1','24-2']
  ;[300,445,616].forEach((y,group)=>{
    let count=0
    for(let i=0;i<3;i++){
      const index=3*group+i
      const b=button(tasks,'Задание '+(index+1),8,y+23.4*i,84,21,()=>task(index,taskIds[index]))
      if(done.has(index)){count++;mark(b,'Совершить новогоднее чудо')}
    }
    const progress=button(tasks,'Прогресс '+(group+1),24,y+70,52,10,()=>count===3?secret():notice('Выполнено '+count+' из 3'))
    progress.className='progress'
    progress.textContent=count===3?'Открыть мешок →':count+' / 3 выполнено'
  })
  scrollTo(0,position*main.clientWidth)
}
function mark(b,title){
  b.className='done'
  b.textContent=title
  b.ariaLabel=title+' — выполнено'
}
function unlocked(){return done.has('friend0')||done.has('friend1')||[0,1,2].some(completeGroup)}
function task(index,id){
  const el=page(id,'Совершите новогоднее чудо')
  const finish=()=>{
    done.add(index)
    home()
    notice(completeGroup(Math.floor(index/3))?'Все три задания выполнены. Мешок открыт!':'Задание выполнено в демо')
  }
  if(done.has(index)){
    mark(button(el,'Выполнено',7,157,86,20,()=>home()),'На главную')
  }else bottom(el,'Перейти в приложение',finish)
}
function choose(pro){
  const el=page(pro?'16-0':'10-1','Вытягивайте подарок')
  let selectedGift=false
  const claim=bottom(el,'Забрать подарок',()=>grant('10-3'))
  claim.disabled=true
  button(el,'Выбрать подарок',8,103,84,56,()=>{
    if(selectedGift)return
    selectedGift=true
    if(pro){
      const selected=new Image()
      selected.src=asset('10-2')
      selected.style='position:absolute;inset:0;clip-path:inset(48% 0 0)'
      selected.alt=''
      el.append(selected)
    }else el.firstChild.src=asset('10-2')
    claim.disabled=false
  })
}
function grant(id){
  gifts.add(current)
  page(id,'Получение подарка')
  timer=setTimeout(reward,650)
}
function reward(){
  const el=page('14-1','Подарок активен')
  bottom(el,'Перейти в продукт',()=>{home(0);notice('Подарок получен. Переход в продукт доступен в банке')})
}
function secret(){
  current=1
  if(gifts.has(1))return reward()
  const available=unlocked()
  const el=page(available?'13-1':'13-0','Секретный мешок')
  if(available)bottom(el,'Вытянуть секретный подарок',()=>grant('13-4'))
  else bottom(el,'Пойду выполнять задания',()=>home(1.46))
}
function draw(){
  const el=page(unlocked()?'15-1':'15-0','Розыгрыш')
  bottom(el,unlocked()?'Вернуться на главную':'Пойду выполнять задания',()=>home(unlocked()?0:1.46))
}
entry.onclick=e=>{
  done.clear();gifts.clear();current=0;homeY=0
  bank.hidden=true
  home(0)
  main.classList.add('enter')
  if(!e.detail)main.querySelector('button').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&bank.hidden)closeView()
})

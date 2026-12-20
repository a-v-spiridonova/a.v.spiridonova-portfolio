const main=document.querySelector('main')
const heights={intro:2602,tower:4023,locked:4023,stats:5692,whole:2390,split:2390,reveal:2390,offers:3101,single:2338,reward:2292,done:1964}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let claimed=''
function clear(){
  main.classList.remove('enter')
  main.replaceChildren()
  scrollTo(0,0)
}
function frame(name,label){
  const el=document.createElement('section')
  el.innerHTML=`<img width="1080" height="${heights[name]}" src="assets/sweets/${name}.webp" alt="${label}">`
  const cached=cards.get(name)
  if(cached?.naturalWidth){
    cached.alt=label
    el.firstChild.replaceWith(cached)
  }
  main.append(el)
  return el
}
// Hotspots use the same 270-unit grid as the scaled export.
function hit(el,label,x,y,w,h,fn){
  const b=document.createElement('button')
  b.ariaLabel=label
  b.style.cssText=`left:${x/2.7}%;top:${y/2.7}cqw;width:${w/2.7}%;height:${h/2.7}cqw`
  b.onclick=fn
  el.append(b)
  return b
}
function bar(el){
  const top=document.createElement('div')
  top.className='webtop'
  main.append(top)
  hit(top,'Закрыть',4,35,75,32,closeBankView)
  hit(el,'Бонусы',180,72,31,34,()=>claimed?result(claimed):home('tower'))
  hit(el,'Статистика',211,72,27,34,()=>home('stats'))
}
function home(anchor){
  clear()
  const intro=frame('intro','Секрет конфет. Ваши траты за год в новогоднем подарке от Т-Банка')
  const tower=frame(claimed?'locked':'tower','Выберите конфету')
  const stats=frame('stats','Одинокая карамелька. Ваша статистика')
  bar(intro)
  const jump=el=>scrollTo({top:el.offsetTop-intro.clientWidth*.25+(el===stats?stats.clientWidth*1.65:0),behavior:reduced.matches?'instant':'smooth'})
  hit(intro,'Выбрать конфету',54,415,162,63,()=>jump(tower))
  hit(tower,'Крабовые спинки',22,317,226,88,()=>claimed?result(claimed):unwrap('offers'))
  if(!claimed){
    hit(tower,'Конфета с готовым подарком',0,209,270,108,()=>unwrap('single'))
    hit(tower,'Конфета с готовым подарком',0,405,270,537,()=>unwrap('single'))
  }
  hit(stats,'Крабовые спинки',10,668,250,284,()=>result(claimed||'single'))
  if(anchor)jump(anchor==='stats'?stats:tower)
}
// Keep the decoded cards ready before the first tap.
const cards=new Map()
function prepareCards(){
  for(const name of ['offers','single','reward','done']){
    if(cards.has(name))continue
    const img=new Image()
    cards.set(name,img)
    img.src='assets/sweets/'+name+'.webp'
    img.decode().catch(()=>cards.delete(name))
  }
}
function unwrap(branch){
  if(reduced.matches)return result(branch)
  const box=main.querySelector('section:nth-child(2)')
  if(!box||box.inert)return
  box.inert=true
  const stage=document.createElement('div')
  stage.className='unwrapping'
  stage.innerHTML='<i></i><i></i>'
  main.append(stage)
  const card=cards.get(branch)
  const ready=card?card.decode().catch(()=>{}):Promise.resolve()
  const finish=stage.animate([{opacity:1},{opacity:1}],{duration:380}).finished
  Promise.all([ready,finish]).then(()=>{
    if(!stage.isConnected)return
    result(branch)
    main.querySelector('section').classList.add('unfold')
    main.append(stage)
    stage.classList.add('tearing')
    stage.addEventListener('animationend',e=>{if(e.target===stage)stage.remove()})
  }).catch(()=>{if(stage.isConnected)result(branch)})
}
function result(branch){
  clear()
  const el=frame(branch,'Крабовые спинки. 888 888 ₽. '+(branch==='offers'?'Выберите подарок':'Для вас подарок'))
  bar(el)
  if(branch!=='offers'){
    hit(el,'В бонусы',72,branch==='single'?467:444,126,49,()=>{
      claimed=branch
      clear()
      const done=frame('done','Бонус получен')
      done.insertAdjacentHTML("beforeend", '<div class="bonus-art" role="img" aria-label="Крабовые спинки"></div>')
      bar(done)
      hit(done,'На главную',6,74,90,36,()=>home('tower'))
      hit(done,'К бонусам',70,417,130,62,()=>result(claimed))
    })
    return
  }
  const actions=document.createElement('div')
  actions.className='actions'
  actions.innerHTML='<button aria-label="Забрать подарок" disabled></button>'
  const claim=actions.firstChild
  const mark=document.createElement('span')
  mark.className='mark'
  const choices=[435.5,542.5,649.5].map((center,j)=>{
    const choice=hit(el,'Выбрать подарок '+(j+1),22,center-71,226,101,()=>{
      choices.forEach(b=>b.ariaPressed=String(b===choice))
      mark.style.top=(center-10.2)/2.7+'cqw'
      el.append(mark)
      claim.disabled=false
    })
    choice.ariaPressed='false'
    return choice
  })
  claim.onclick=()=>{claimed='reward';result(claimed)}
  main.append(actions)
}
const bank=document.querySelector('.bank')
const entry=bank.querySelector('.cookie')
function closeBankView(){
  claimed=''
  clear()
  bank.hidden=false
  entry.focus({preventScroll:true})
}
entry.onclick=()=>{
  bank.hidden=true
  home()
  prepareCards()
  main.classList.add('enter')
  main.querySelector('.webtop button').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&bank.hidden)closeBankView()
})

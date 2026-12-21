const main=document.querySelector('main'), bank=document.querySelector('.bank')
const base='assets/pushkin/quest/'
const src=name=>base+name+'.webp'
const image=(name,alt='')=>'<img src="'+src(name)+'" alt="'+alt+'">'
const tile=bank.querySelector('.cookie')
tile.className='cookie'
tile.innerHTML='Пушкин-<br>квест'+image('fish')
tile.ariaLabel='Пушкин-квест'
const dialog=document.createElement('dialog')
document.body.append(dialog)
const done=new Set()
function button(parent,label,action,style=''){
  const b=document.createElement('button')
  b.textContent=label
  b.className=style
  b.onclick=action
  parent.append(b)
  return b
}
function hit(parent,label,x,y,w,h,action){
  const b=button(parent,'',action,'hot')
  b.ariaLabel=label
  b.style.cssText=`left:${x}%;top:${y}cqw;width:${w}%;height:${h}cqw`
}
function modal(content,label,action){
  dialog.innerHTML=content
  const close=button(dialog,'×',()=>dialog.close(),'close')
  close.ariaLabel='Закрыть окно'
  if(label)button(dialog,label,()=>{dialog.close();action?.()},'primary')
  dialog.setAttribute('aria-label',dialog.querySelector('h2')?.textContent||dialog.querySelector('img')?.alt||'Квест')
  dialog.showModal()
  dialog.scrollTop=0
}
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()}
function reset(mode){
  bank.hidden=mode!=='bank-mode'
  main.replaceChildren()
  main.className=mode
  scrollTo(0,0)
}
function showBank(){
  reset('bank-mode')
  if(document.activeElement.matches(':focus-visible'))tile.focus({preventScroll:true})
}
function landing(){
  reset('public')
  main.innerHTML='<section>'+image('home','Пушкин — для всех, Т-Банк — для каждого. Главная до входа в банк')+'</section>'+image('sticker','Платёжные стикеры Т-Pay')
  const s=main.firstChild
  hit(s,'Участвовать',22,123,56,17,showBank)
  hit(s,'Стать клиентом',22,141,56,17,()=>modal('<h2>Стать клиентом</h2><p>Оформление карты в демо недоступно. Продолжите с демонстрационным профилем.</p>','Войти в банк',showBank))
  hit(s,'Послушать советы',22,307,56,18,showBank)
  hit(s,'Участвовать в квесте',22,511,56,18,showBank)
  hit(s,'Открыть коллекцию',18,675,64,18,()=>window.open('https://www.tbank.ru/shop/catalog/collections/pushkin/','_blank','noopener'))
  hit(s,'Купить билеты',18,822,64,18,()=>modal('<h2>Выходной с Пушкиным</h2><p>Продажа билетов завершена. В демо можно продолжить путешествие в приложении.</p>','К квесту',showBank))
  hit(s,'Видео о проекте',8,920,84,55,()=>modal('<h2>Платежи в новом веке</h2><p>В макете доступен только кадр ролика.</p>','К квесту',showBank))
  hit(main,'Заказать стикер',15,1188,70,20,()=>modal('<h2>Стикеры Т-Pay</h2>'+image('stamps','Варианты платёжных стикеров'),'Посмотреть квест',showBank))
  button(main,'Участвовать',showBank,'go')
}
button(bank,'Вернуться на сайт проекта',landing,'return')
tile.onclick=quest
// Source rectangles on the supplied 539 px and 412 px task boards, in pixels.
const tasks=[
 ['Найти в Пушкине себя',100,990,1672],
 ['Пригласите в игру друга',25,1693,1980],
 ['Сделайте доброе дело',25,2002,2243],
 ['Красиво жить не запретишь',25,2264,2482],
 ['Билет в первый ряд',100,2503,2990],
 ['+1 подписчик',25,3011,3198],
 ['Легальное чтиво',25,3220,3484],
 ['Закупитесь продуктами',25,3505,3723],
 ['Оценка покупок',100,3744,4208],
 ['Играйте в «Магию отпуска»',25,0,277],
 ['В кафе и ресторанах',25,301,506]
]
const stops=[
 [100,'chest','Сундук с подарком','gift'],
 [125,'letter','Письмо Пушкина','fact'],
 [150,'key','Ключ'],
 [500,'prize','Розыгрыш','ticket']
]
const distance=()=>[...done].reduce((n,i)=>n+tasks[i][1],0)
let completed=false
function openStop(i){
  const [at,,name,art]=stops[i]
  if(at>distance())return modal('<h2>'+name+'</h2><p>До открытия осталось пройти '+(at-distance())+' вёрст.</p>','К заданиям',scrollTasks)
  modal(art?image(art,name):'<h2>Ключ получен</h2><p>Вы прошли 150 вёрст. Продолжайте выполнять задания, чтобы добраться до розыгрыша.</p>', 'К маршруту')
}
function scrollTasks(){
  scrollTo(0,main.querySelector('.tabs').offsetTop-main.querySelector('header').offsetHeight)
}
function openTask(i){
  const [name,points]=tasks[i]
  const note=i===0?'В прототипе показан результат прослушивания без звука.':i===1?'В демо друг присоединится к игре без отправки приглашения.':'Демо без покупок, платежей и перехода в другие сервисы.'
  modal('<h2>'+name+'</h2><p>'+note+'</p>','Завершить · +'+points+' вёрст',()=>{
    done.add(i)
    refresh(true)
    scrollTo(0,main.querySelector('.distance').offsetTop-main.querySelector('header').offsetHeight-14)
  })
}
function refresh(animate=false){
  const value=distance()
  main.querySelector('.distance span').textContent='Пройдено вёрст — '+value
  main.querySelector('.road').style.setProperty('--p',value/5+'%')
  const route=main.querySelector('.route')
  stops.forEach(([at],i)=>route.children[i].classList.toggle('locked',at>value))
  const stop=route.children[stops.findLastIndex(([at])=>value>=at)]||route.firstChild
  route.scrollTo({left:stop.offsetLeft+(stop.offsetWidth-route.clientWidth)/2,behavior:animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
  const tabs=main.querySelector('.tabs')
  tabs.innerHTML=image('list','Задания')
  for(const [key,title,n] of [[false,'осталось',tasks.length-done.size],[true,'выполнено',done.size]]){
    const b=button(tabs,title,()=>{completed=key;refresh()})
    b.innerHTML+=' <sup>'+n+'</sup>'
    b.setAttribute('aria-pressed',key===completed)
  }
  const cards=main.querySelector('.cards')
  cards.replaceChildren()
  if(value===500&&!completed){
    cards.innerHTML=image('finish','Все задания выполнены')
    button(cards,'Мой билет',()=>openStop(3),'primary')
  }else if(!done.size&&completed)cards.innerHTML='<p class="empty">Здесь появятся выполненные задания</p>'
  tasks.forEach(([name,points,y,end],i)=>{
    if(done.has(i)!==completed)return
    const extra=i>=9
    const b=button(cards,'',()=>completed?modal('<h2>'+name+'</h2><p>Выполнено · '+points+' вёрст</p>','Понятно'):openTask(i),completed?'task completed':'task')
    b.ariaLabel=name+' · '+points+' вёрст'
    b.style.aspectRatio=(extra?370:491)+'/'+(end-y)
    b.style.setProperty('--shift',-100*(extra?y/506:(y-988)/3484)+'%')
    b.innerHTML=image(extra?'extra':'tasks')
  })
}
function quest(){
  reset('quest')
  completed=false
  main.innerHTML='<header></header><section class="intro">'+image('head','Пушкин-квест. Преодолейте 500 вёрст')+'</section><div class="distance"><span aria-live="polite"></span></div><div class="route"></div><div class="road">'+image('coach')+'</div><div class="tabs"></div><div class="cards"></div>'
  button(main.querySelector('header'),'Закрыть',showBank)
  const intro=main.querySelector('.intro')
  hit(intro,'Призы',59,34,11,19,()=>openStop(0))
  hit(intro,'Правила',70,34,12,19,()=>modal('<h2>Пушкин-квест</h2><p>Выполняйте задания и открывайте остановки на маршруте. На отметке 500 вёрст вы получите билет.</p>','К заданиям',scrollTasks))
  hit(intro,'Уведомления',82,34,14,19,()=>modal('<h2>Моё путешествие</h2><p>Выполнено заданий — '+done.size+' из '+tasks.length+'.</p>','Понятно'))
  const track=main.querySelector('.route')
  for(const [dir,arrow,label] of [[-1,'←','Назад по маршруту'],[1,'→','Вперёд по маршруту']]){
    button(main.querySelector('.distance'),arrow,()=>track.scrollBy({left:dir*track.clientWidth*.53,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})).ariaLabel=label
  }
  stops.forEach(([at,key,label],i)=>{
    const b=button(main.querySelector('.route'),'',()=>openStop(i),'stop '+key)
    b.ariaLabel=label+' · '+at+' вёрст'
    b.innerHTML=image(key)+'<b>'+at+'</b>'
  })
  refresh()
}
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||dialog.open)return
  if(!bank.hidden)landing()
  else if(main.classList.contains('quest'))showBank()
})
if(new URLSearchParams(location.search).has('bank'))showBank()
else landing()

customElements.define('city-guide',class extends HTMLElement {
 connectedCallback(){
  if(this.shadowRoot)return
  const root=this.attachShadow({mode:'open'})
  const $=s=>root.querySelector(s)
  const places=[
   ['ABC Coffee Roasters','abc','Кофе своей обжарки и столики для работы.',45,56],
   ['Bambule','bambule','Бар в старом особняке. Загляните на ужин с друзьями.',32,42],
   ['J’Pan','jpan','Японское кафе с рисовыми боулами и десертами.',60,49],
   ['Flâner','flaner','Кухня Тель-Авива и музыка на виниле. Кривоколенный пер., 11, стр. 1.',53,31],
   ['Maestrella','pizza','Пицца из печи и летняя веранда.',68,63],
   ['Surf Coffee','cafe','Место для позднего завтрака и чашки кофе.',37,69]
  ]
  const img=n=>'<img alt="" src="assets/city/'+n+'.jpg">'
  const btn=(a,t,c='')=>'<button class="'+c+'" data-a="'+a+'">'+t+'</button>'
  const row=s=>'<div class="strip">'+s.repeat(3)+'</div>'
  const groups=[
   ['Рекомендуем сходить',[0,1,2,3]],['Повышенный кэшбэк тут',[3,1,2,0]],
   ['Комплимент при посещении тут',[4,5,0]],['Подборки по настроению тут',[]],
   ['Летняя веранда тут',[4,1,3]],['Поздний завтрак тут',[5,2,0]],
   ['Поесть в 3 ночи тут',[1,3]],['Все заведения тут',[0,1,2,3,4,5]]
  ]
  const moods=['Посидеть и поработать','Гастрооткрытия','Пятница и суббота']
  const extra=[
   ['Доска для пиццы','Ладо × Тинькофф Город','Мерч в Tinkoff Shop'],
   ['Жёлтый бокал','Ладо × Тинькофф Город','Мерч в Tinkoff Shop'],
   ['Новый мерч каждую неделю','Следующий выпуск 8 августа','Анонс коллекции'],
   ['Вечеринка в Botafogo','Музыка в подземельях Китай-города.','Афиша','party'],
   ['Вечеринки в Veladora','25 и 26 августа встречаемся в секретном дворике.','Афиша','club']
  ]
  const offer=(i,g)=>btn('place:'+i,img(places[i][1])+'<strong>'+places[i][0]+'</strong><span>'+(g===2?'Комплимент от заведения':places[i][2])+'</span>','offer')
  root.innerHTML=`<link rel="stylesheet" href="city.css?v=city2"><div class="phone">
   <div class="home"><header>${img('logo')}${btn('map','Карта ↗')}</header>
   <div class="feed" tabindex="0" aria-label="Гид по Китай-городу">
    <div class="track"><div class="pin"><button class="hero" data-a="advance" aria-label="Прокрутить гид">
     ${row(img('green')+'<b>2023</b>'+img('cowboy')+'<i>%<small>КЭШБЭК</small></i>'+img('pizza'))}
     ${row(img('woman')+'<b>ГОРОД</b>'+img('chef')+'<b>ТУТ</b>'+img('green'))}
     <div class="scene"><div class="cube"><div>Китай<br>город</div><div>Тинькофф<br>город</div></div></div>
    </button>
    <div class="intro"><h2>Тинькофф Город — тут!</h2>Мы сделали любимые места<br>в районе Китай-города ещё выгоднее и интереснее!
    ${btn('list','Все заведения →')}Повышенный кэшбэк на рестораны, бары, театры, массажи и услуги
    ${btn('card','Для клиентов Тинькофф →')}</div></div></div>
    <main>${groups.map(([title,ids],g)=>`<section><h2>${title}${ids.length?btn('next','→'):''}</h2><div class="rail">${ids.length?ids.map(i=>offer(i,g)).join(''):moods.map((m,i)=>btn('mood:'+i,m+'<br>↗')).join('')}</div></section>`).join('')}</main>
    <footer><h2>Мерч от Тинькофф Города тут</h2>${extra.map(([name,desc,label,art],i)=>(i===3?'<h2>Мероприятия тут</h2>':'')+btn('extra:'+i,(art?img(art):'')+'<small>'+label+'</small><strong>'+name+' ↗</strong>','extra')).join('')}
    <h2 id="black">Карта Тинькофф Black</h2>${img('black')}<p>Предложения доступны клиентам Тинькофф. Попробуйте оформить карту в деморежиме.</p>
    ${btn('apply','Заполнить анкету','pill')}<details><summary>Как получить кэшбэк?</summary>Выберите предложение и оплатите заказ картой банка. В прототипе условия приведены для примера.</details>${btn('top','↑ В начало')}</footer>
   </div>${btn('map','◩　Карта','pill float')}</div>
   <div class="browse" hidden></div><div class="shade" hidden><div role="dialog" aria-modal="true" class="sheet"></div></div></div>`
  const feed=$('.feed'), browse=$('.browse'), shade=$('.shade'), home=$('.home')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const strips=root.querySelectorAll('.strip'),rails=root.querySelectorAll('main .rail')
  const clamp=x=>Math.min(1,Math.max(0,x))
  let frame=0
  function paint(){
   frame=0
   const w=feed.clientWidth
   if(!w)return
   const p=clamp(feed.scrollTop/(w*.85))
   $('.cube').style.transform='translateZ(-14.75cqw) rotateX('+(reduced.matches?90:p*90)+'deg)'
   strips.forEach((s,i)=>s.style.transform='translate3d('+((i?-15:-125)+(reduced.matches?0:p*(i?-80:80)))+'cqw,0,0)')
   const box=feed.getBoundingClientRect()
   $(".float").hidden=$("main").getBoundingClientRect().top>box.bottom-w*.2
   for(const rail of rails){
    const r=rail.getBoundingClientRect()
    if(r.bottom<box.top||r.top>box.bottom)continue
    for(const card of rail.querySelectorAll('.offer')){
     const focus=clamp(1-Math.abs(card.offsetLeft-rail.scrollLeft-w*.045)/card.offsetWidth)
     const reveal=clamp((box.bottom-r.top)/(w*.73))
     card.style.transform='scale('+(reduced.matches?1:.8+.1*reveal+.1*focus*reveal)+')'
    }
   }
  }
  function queue(){if(!frame)frame=requestAnimationFrame(paint)}
  feed.addEventListener('scroll',queue,true)
  this.observer=new ResizeObserver(queue)
  this.observer.observe(feed)
  $('link').onload=queue
  let zoom=1,selected=0,returnTo,opener
  function show(content){
   if(shade.hidden)opener=root.activeElement
   shade.hidden=false
   home.inert=browse.inert=true
   $('.sheet').innerHTML=btn('close','×','close')+content
   $('.sheet').scrollTop=0
   $('.close').focus({preventScroll:true})
  }
  function close(){
   shade.hidden=true
   home.inert=!browse.hidden
   browse.inert=false
   opener?.focus({preventScroll:true})
  }
  const motion=()=>reduced.matches?'instant':'smooth'
  function align(rail,card){
   rail.scrollTo({left:card.offsetLeft-rail.firstElementChild.offsetLeft,behavior:motion()})
  }
  function explore(list,title='Все заведения',ids=groups[7][1]){
   if(browse.hidden){
    returnTo=root.activeElement
    if(!reduced.matches)browse.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:320,easing:'ease-out'})
   }
   browse.hidden=false
   home.inert=true
   browse.innerHTML='<nav>'+btn('back','← Назад')+btn(list?'map':'list',list?'Карта':'Список')+'</nav>'+(list?
    '<div class="list"><h2>'+title+'</h2>'+ids.map(i=>offer(i)).join('')+'</div>':
    '<div class="streets">'+places.map(([name,,,x,y],i)=>'<button aria-label="'+name+'" data-a="pin:'+i+'" style="left:'+x+'%;top:'+y+'%"></button>').join('')+'</div><aside>'+btn('in','+')+btn('out','−')+'</aside><div class="rail">'+places.map(([name],i)=>btn('place:'+i,'<small>Кэшбэк '+(i===3?45:15)+'%</small>'+name)).join('')+'</div>')
   $('nav button').focus({preventScroll:true})
   if(!list){
    const rail=$('.browse .rail')
    function mark(){
     selected=Math.round(rail.scrollLeft/(rail.children[1].offsetLeft-rail.children[0].offsetLeft))
     for(const set of [rail.children,$('.streets').children])Array.from(set).forEach((el,i)=>el.classList.toggle('on',i===selected))
    }
    rail.onscroll=mark
    rail.scrollLeft=rail.children[selected].offsetLeft-rail.children[0].offsetLeft
    mark()
    scale()
   }
  }
  function scale(){$('.streets').style.transform='scale('+zoom+')'}
  function back(){
   if(!shade.hidden)return close()
   browse.hidden=true
   home.inert=false
   returnTo?.focus({preventScroll:true})
  }
  root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&(!shade.hidden||!browse.hidden)){e.stopPropagation();back()}
  })
  root.addEventListener('click',e=>{
   if(e.target===shade)return close()
   const b=e.target.closest('button')
   if(!b)return
   const [a,k]=b.dataset.a.split(':'),i=Number(k)
   switch(a){
    case 'advance':
     feed.scrollTo({top:feed.scrollTop<feed.clientWidth*.84?feed.clientWidth*.85:$('main').offsetTop,behavior:motion()})
     break
    case 'locate':
     close()
     selected=i
     zoom=1
     explore(false)
     break
    case 'next':{
     const r=b.parentNode.nextElementSibling
     r.scrollTo({left:r.scrollLeft+r.clientWidth>=r.scrollWidth-2?0:r.scrollLeft+r.children[1].offsetLeft-r.children[0].offsetLeft,behavior:reduced.matches?'instant':'smooth'})
     break
    }
    case 'top':feed.scrollTop=0;break
    case 'card':feed.scrollTop=$('#black').offsetTop;break
    case 'list':case 'map':explore(a==='list');break
    case 'mood':explore(true,moods[i],[[0,5],[2,4,3],[1,3]][i]);break
    case 'pin':{
     const rail=$('.browse .rail')
     if(selected===i)return detail(i)
     align(rail,rail.children[i])
     break
    }
    case 'in':case 'out':zoom=Math.max(1,Math.min(1.7,zoom+(a==='in' ? .35 : -.35)));scale();break
    case 'back':case 'close':back();break
    case 'place':{
     const rail=b.closest('.rail')
     if(rail&&Math.abs(b.offsetLeft-rail.firstElementChild.offsetLeft-rail.scrollLeft)>2)align(rail,b)
     else detail(i)
     break
    }
    case 'book':show('<h2>'+places[i][0]+'</h2><p>Бронирование · Демо</p><label>Гостей <select><option>2</option><option>3</option><option>4</option></select></label> <label>Время <select><option>18:00</option><option>19:00</option></select></label>'+btn('done','Подтвердить','pill'));break
    case 'extra':{
     const [name,desc,label,art]=extra[i]
     show((art?img(art):'')+'<h2>'+name+'</h2><p>'+desc+'</p>'+btn(i===2?'close':'done',art?'Записаться':i===2?'Понятно':'В Tinkoff Shop','pill'));break
    }
    case 'apply':show('<h2>Демоанкета</h2><p>Используем тестовые данные</p>Иван Петров<br>ivan@example.com<br>01.01.1990<p>Валюта карты <select><option>Рубли</option><option>Доллары</option></select></p>'+btn('done','Оформить','pill'));break
    case 'done':show('<h2>Демонстрация завершена</h2><p>Данные никуда не отправлены.</p>'+btn('close','Вернуться в гид','pill'))
   }
  })
  function detail(i){
   const [name,art,desc]=places[i]
   show(img(art)+'<h2>'+name+'</h2><p>'+desc+'</p><strong>Кэшбэк '+(i===3?45:15)+'%</strong>'+btn('book:'+i,'Забронировать','pill')+(browse.hidden||$('.list')?btn('locate:'+i,'На карте ↗','locate'):''))
  }
 }
 disconnectedCallback(){this.observer?.disconnect()}
})

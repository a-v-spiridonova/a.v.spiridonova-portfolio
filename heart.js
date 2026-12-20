class HeartDemo extends HTMLElement {
 connectedCallback(){
  if(this.shadowRoot)return;
  const root=this.attachShadow({mode:'open'});
  const themes=['Животные и экология','Дети','Взрослые'];
  const colors=['#94bff5','#f7cce1','#ed7567'];
  const titles=['Помогать редким животным','Поддержать детей в спорте','Помогать взрослым'];
  const data=[
   ['Заповедный край','Сохраняет места обитания редких животных и поддерживает работу заповедников.','Зоомагазины','Покупаете товары для питомцев? Возможно, вам близка и защита диких животных.'],
   ['Первый старт','Оплачивает спортивные занятия и инвентарь для детей из семей, которым нужна поддержка.','Спорттовары','Покупаете спортивный инвентарь? Помогите детям попасть в свою первую секцию.'],
   ['Второе дыхание','Помогает взрослым восстановиться после болезни и собирает книги для реабилитационных центров.','Книги','Любите читать? Помогите собрать библиотеку для взрослых в центре реабилитации.'],
   ['Лапа рядом','Оплачивает лечение и передержку животных до встречи с новой семьёй.'],
   ['Мастерская детства','Создаёт бесплатные творческие студии для детей в небольших городах.'],
   ['Открытый город','Помогает сделать городские культурные площадки доступнее для взрослых с инвалидностью.']
  ];
  const btn=(action,text,cls='')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+text+'</button>';
  const main=(action,text)=>btn(action,text,'primary');
  const spot=(action,text,top,height)=>'<button type="button" data-act="'+action+'" class="spot" aria-label="'+text+'" style="top:'+top+'%;height:'+height+'%"></button>';
  const mark=i=>'<span class="mark" style="background:'+colors[i%3]+'">♥</span>';
  const shape='<svg class="shape" viewBox="0 0 160 160" aria-hidden="true"><path fill="currentColor" d="M66 14Q76 -6 85 11L98 33Q101 40 112 32L135 21Q151 16 145 33L136 61Q135 69 143 73L155 84Q165 96 148 100L129 105Q120 107 124 120L129 143Q129 159 113 150L89 134Q82 131 75 140L63 154Q51 167 47 147L42 117Q40 108 29 109L9 108Q-8 106 5 92L23 77Q29 71 22 62L10 41Q5 26 21 29L44 36Q53 39 56 31Z"/></svg>';
  root.innerHTML='<link rel="stylesheet" href="heart.css?v=heart1"><div class="phone" lang="ru"><div class="screen" tabindex="-1"></div><div class="overlay" hidden></div></div>';
  const view=root.querySelector('.screen'),overlay=root.querySelector('.overlay');
  let page='home',profile=0,index=0,category=0,filter=0,chosen=0,amount=300,monthly=true,origin;
  // Fictional monthly purchase counts by category, local to this demo.
  const samples=[[8,3,1],[2,7,4],[4,2,9]];
  const order=()=>[0,1,2].sort((a,b)=>samples[profile][b]-samples[profile][a]);
  const spend=i=>data[i][2]+' · '+samples[profile][i]+' '+(samples[profile][i]===1?'покупка':samples[profile][i]<5?'покупки':'покупок');
  function top(){
   return '<header><img src="assets/heart/brand.png" alt="Тинькофф">'+btn(page==='home'?'find':'home',page==='home'?'Войти':'Выйти')+'</header>';
  }
  function home(){
   return '<div class="sheet"><img src="assets/heart/home.png" alt="Близко к сердцу. Подбор фондов по покупкам и интересам.">'+spot('find','Найти пару',78.8,8.7)+'</div><img class="story" src="assets/heart/story.png" alt="Как это работает. Сравните три рекомендации, выберите фонд и настройте регулярную помощь."><img class="story" src="assets/heart/card.png" alt="Карта в помощь. Регулярные пожертвования в приложении.">'+main('card','Карта · демоанкета')+btn('find','Найти пару','text')+btn('catalog','Все направления','text');
  }
  function choices(){
   return '<div class="question">Благотворительность для вас — это…</div><div class="rail" tabindex="0" aria-label="Три рекомендации">'+order().map((i,j)=>
    '<article style="background:'+colors[i]+';color:'+colors[(i+1)%3]+'">'+shape+'<h2>'+titles[i]+'</h2><p><b>'+spend(i)+'</b><br>'+data[i][3]+'</p><div class="fund"><strong>'+data[i][0]+mark(i)+'</strong>'+main('match:'+i,'Выбрать фонд')+btn('info:'+i,'Подробнее о фонде','text')+'</div></article>').join('')+
    '</div><div class="controls">'+btn('prev','←')+'<span aria-live="polite"></span>'+btn('next','→')+'</div>'+btn('catalog','Все направления','text')+btn('profile','Пример покупок · '+data[profile][2]+' ↗','text profile');
  }
  function categories(){
   return '<div class="sheet"><img src="assets/heart/categories.png" alt="Хочу помочь">'+spot('find','Назад к подборкам',0,8)+themes.map((n,i)=>spot('group:'+i,n,18.5+26.2*i,24.7)).join('')+'</div>';
  }
  const filters=['Все','Адресная помощь','Системная помощь'];
  function list(){
   const funds=[category,category+3].filter(i=>!filter||filter===(i===0||i>3?2:1));
   return '<div class="paper">'+btn('catalog','← Назад')+'<h2>'+themes[category]+'</h2><div class="filters">'+filters.map((n,i)=>btn('filter:'+i,n,filter===i?'on':'')).join('')+'</div>'+
    funds.map(i=>btn('info:'+i,mark(i)+'<b>'+data[i][0]+'</b><span>'+data[i][1]+'</span>','row')).join('')+'</div>';
  }
  function show(next){
   close();page=next;
   view.innerHTML=top()+({home,find:choices,catalog:categories,list}[page])();
   view.scrollTop=0;
   const rail=view.querySelector('.rail');
   if(!rail)return;
   function update(){
    view.querySelector('.controls span').textContent=(index+1)+' / 3';
    ['prev','next'].forEach((a,i)=>{const b=view.querySelector('[data-act="'+a+'"]');b.disabled=index===i*2;b.setAttribute('aria-label',i?'Следующий фонд':'Предыдущий фонд')});
   }
   function sync(){
    const w=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
    if(w>0)index=Math.max(0,Math.min(2,Math.round(rail.scrollLeft/w)));
    update();
   }
   rail.onscroll=sync;
   rail.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
   };
   rail.ondragstart=e=>e.preventDefault();
   let start=null;
   rail.onpointerdown=e=>{if(e.pointerType==='mouse')start=e.clientX};
   rail.onpointerup=e=>{if(start!==null&&Math.abs(e.clientX-start)>36){
     move(start>e.clientX?1:-1);
     if(e.target.closest('button')){const cancel=ev=>{ev.stopPropagation()};rail.addEventListener('click',cancel,{once:true,capture:true});setTimeout(()=>rail.removeEventListener('click',cancel,true),200)}
    }start=null};
   update();
   if(index)requestAnimationFrame(()=>{if(view.contains(rail))move(0,true)});
  }
  function move(delta,instant=false){
   const rail=view.querySelector('.rail');if(!rail)return;
   const i=Math.max(0,Math.min(2,index+delta));
   rail.scrollTo({left:rail.children[i].offsetLeft-rail.children[0].offsetLeft,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  function close(){
   overlay.hidden=true;overlay.innerHTML='';view.inert=false;
   origin?.focus({preventScroll:true});origin=null;
  }
  function modal(title,body){
   if(overlay.hidden)origin=root.activeElement;
   overlay.hidden=false;view.inert=true;
   overlay.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+title+'">'+btn('close','Закрыть','dismiss')+'<h3>'+title+'</h3>'+body+'</div>';
   overlay.querySelector('button').focus({preventScroll:true});
  }
  function match(){
   modal('Это мэтч!',mark(chosen)+'<h4>'+data[chosen][0]+'</h4><p>'+data[chosen][1]+'</p>'+main('give','Пожертвовать')+btn('close','Продолжить выбор','text'));
  }
  function give(){
   modal('Помочь фонду «'+data[chosen][0]+'»','<div class="filters">'+[100,300,500].map(a=>btn('amount:'+a,a+' ₽',amount===a?'on':'')).join('')+'</div><div class="filters">'+btn('once','Разово',monthly?'':'on')+btn('monthly','Ежемесячно',monthly?'on':'')+'</div><p>Демонстрация без списания денег.</p>'+main('done','Подтвердить · '+amount+' ₽')+btn('match:'+chosen,'Назад','text'));
  }
  root.addEventListener('keydown',e=>{
   if(overlay.hidden)return;
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
   if(e.key==='Tab'){
    const buttons=overlay.querySelectorAll('button'),first=buttons[0],last=buttons[buttons.length-1];
    if(e.shiftKey&&root.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&root.activeElement===last){e.preventDefault();first.focus()}
   }
  });
  root.addEventListener('click',e=>{
   if(e.target===overlay)return close();
   const b=e.target.closest('button');if(!b)return;
   const [action,value]=b.dataset.act.split(':'),n=Number(value);
   switch(action){
    case 'card':modal('Карта в помощь','<p>Пример анкеты. Все сведения вымышлены. Заявка в банк не отправляется.</p><div class="fields">Имя<br><b>Демо-пользователь</b><br>Телефон<br><b>+7 ••• ••• •• ••</b><br>Валюта<br><b>Рубли</b></div>'+main('cardDone','Завершить демо'));break;
    case 'cardDone':modal('Анкета заполнена','<p>Это пример. Карта не оформлена. Теперь можно перейти к подбору фонда.</p>'+main('find','Найти пару')+btn('home','На главную','text'));break;
    case 'home':index=profile=0;monthly=true;amount=300;show('home');break;
    case 'find':case 'catalog':show(action);break;
    case 'prev':move(-1);break;
    case 'next':move(1);break;
    case 'group':category=n;filter=0;show('list');break;
    case 'filter':filter=n;show('list');break;
    case 'profile':modal('Пример покупок','<p>Выберите, какие покупки встречаются чаще за месяц. Подходящий фонд появится первым.</p>'+data.slice(0,3).map((d,i)=>btn('set:'+i,d[2]+(profile===i?' ✓':''),'option')).join(''));break;
    case 'set':profile=n;index=0;show('find');break;
    case 'info':modal(data[n][0],mark(n)+'<p>'+data[n][1]+'</p>'+main('match:'+n,'Выбрать фонд')+btn('close','Понятно','text'));break;
    case 'match':chosen=n;match();break;
    case 'give':give();break;
    case 'amount':amount=n;give();break;
    case 'once':case 'monthly':monthly=action==='monthly';give();break;
    case 'done':modal('Готово','<p>«'+data[chosen][0]+'» · '+amount+' ₽ '+(monthly?'ежемесячно':'один раз')+'</p><p>Демо завершено. Платёж не создан.</p>'+main('home','На главную')+btn('find','К подборкам','text'));break;
    case 'close':close();
   }
  });
  show('home');
 }
}
customElements.define('heart-demo',HeartDemo);

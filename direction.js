// Short editorial descriptions for the project index and individual credits.
const projectNotes={
 4:['Как истории о детстве помогли собрать заявки на гранты для дворовых проектов|A neighbourhood grant campaign built on childhood memories','Арт-дирекшн и продюсирование|Art direction and production','Сайт, фотосъёмка, четыре ролика|Website, photography and four films'],
 13:['Как 23 персонажа связали уличные афиши с гидом по району|How 23 characters connected street posters to a neighbourhood guide','Координация городской кампании|Campaign coordination','Уличные афиши, метро и гид в приложении|Posters, metro ads and an in-app guide'],
 7:['Как собрали сервисы банка, иллюстрации и коллекцию Т‑Шопа вокруг одного квеста|A single quest across banking services, illustration and a T-Shop collection','Руководство запуском квеста|Quest launch lead','Квест, сайт, стикеры и коллекция|Quest, website, stickers and merchandise'],
 5:['Как объединили предложения разных команд в 25 подарков с личными итогами года|How teams across the bank turned a personal year in review into 25 gifts','Руководство запуском|Launch lead','Адвент-календарь в приложении и офлайн-кампания|In-app calendar and offline campaign'],
 14:['Как покупки за год подсказали костюм для новогоднего утренника|How a year of purchases inspired a costume for a New Year’s party','Персонализация и сценарий участия|Personalisation and participant journey','Сториз, приглашения и подарки|Stories, invitations and gifts'],
 16:['Как категории покупок помогают выбрать благотворительный фонд|How spending categories can guide charity recommendations','Разработка механики подбора с командой|Co-designed the matching logic','Рекомендации и каталог фондов|Recommendations and charity directory'],
 8:['Как менялся календарь еженедельных взносов в Инвесткопилку|The evolution of a weekly savings calendar','Запуск программы накоплений|Savings challenge launch','Лендинг и календарь в мобильном банке|Landing page and in-app calendar'],
 10:['Как связали задания Т‑Инвестиций с моментом, когда игроку нужна награда|Timing investment missions to the moment a player needs a reward','Руководство запуском игры|Game launch lead','Игра и задания сервисов|Game and product missions'],
 9:['Как проверяли интерес к командной игре у аудитории старше 50 лет|Testing team play with customers over 50','Запуск командного режима и приглашений|Team mode and invitations','Судоку в мобильном банке|In-app Sudoku'],
 0:['Как поместили задания партнёров на одно игровое поле|Bringing partner missions together on one board','Координация запуска сезона|Season launch coordination','Карта, лиги и задания|Map, leagues and missions'],
 3:['Что изменили во втором сезоне, когда почти половина игроков ушла на обучении|Redesigning the second season after losing nearly half the players during the tutorial','Работа со студией «Юность» и партнёрами|Agency and partner coordination','Два сезона игры Т‑Путешествий|Two T-Travel game seasons']
};
function credits(p){
 const [,role,format]=projectNotes[p.id];
 const rows=[['Роль|Role',role],['Форматы|Deliverables',format]];
 return '<dl class="case-meta">'+rows.map(([k,v])=>'<div><dt>'+tr(k)+'</dt><dd>'+tr(v)+'</dd></div>').join('')+'</dl>';
}
function studioLink(){
 return '<a class="studio-link" href="#/experience/studio">'+t('Как устроена креативная студия','Inside the creative studio')+' <span>↗</span></a>';
}
function readingMenu(blocks,back,label){
 return '<nav><a href="'+back+'" aria-label="'+label+'">←<span>'+label+'</span></a>'+blocks.map(([name],i)=>'<button data-jump="'+i+'">'+tr(name)+'</button>').join('')+'</nav>';
}
function chapters(blocks){
 return blocks.map(([name,body],i)=>'<section id="part-'+i+'"><small>'+tr(name)+'</small><div>'+body+'</div></section>').join('');
}
function projectLink(id){
 const p=projects.find(item=>item.id===id);
 return '<a class="related" href="#/cases/'+id+'">'+tr(p.title)+' ↗</a>';
}
function studioStory(){
 const roles=[
  ['Студия|Studio','До 10 человек в прямом подчинении. Нанимаю дизайнеров и менеджеров проектов, распределяю задачи. С тимлидами провожу ревью и обсуждаю, кому можно доверить следующий запуск.|Up to 10 direct reports. I hire designers and project managers, assign work and review projects with team leads to decide who can lead the next launch.'],
  ['Продуктовые команды|Product teams','В распределённых командах бывает до 100 специалистов. С продуктом договариваемся, что должен сделать клиент. С разработкой проверяем, как это будет работать в приложении, а с маркетингом выбираем точки входа.|Distributed project teams include up to 100 people. Product defines the customer action with us, engineering checks how it will work in the app, and marketing helps choose entry points.'],
  ['Подрядчики|Partners','К отдельным задачам подключаю внешние команды до 10 человек. На старте согласую с ними направление и этапы работы. На ревью проверяю, как концепция переносится в иллюстрацию, съёмку или игровой экран.|I bring in external teams of up to 10 for specific work. We agree on the creative direction and milestones, then review how the concept translates into illustration, film or gameplay.']
 ];
 const map='<fieldset class="team-map"><legend>'+t('Как распределяю работу','How I divide the work')+'</legend>'+roles.map(([name,desc],i)=>`<input type="radio" name="teams" id="team${i}" ${i?'':'checked'}><label for="team${i}"><strong>${t('до','up to')} ${i===1?100:10}</strong>${tr(name)}</label><p>${tr(desc)}</p>`).join('')+'</fieldset>';
 const examples=[
  [4,'Одна кампания, четыре режиссёрских приёма|One campaign, four visual treatments','Для «Скиньте мяч» разработала план производства, курировала подрядчиков и работала со съёмочной группой на площадке. Общим для четырёх роликов стал первый кадр. Герои смотрят в камеру, словно зритель стоит вместе с ними во дворе. Дальше у каждой истории свой язык — от семейного альбома до рисованной анимации.|For Pass the Ball I planned production, directed partners and worked on set. Each film starts with a direct look into the lens, placing viewers in the courtyard. Then the stories diverge into different media, from a family album to hand-drawn animation.'],
  [5,'Как связать предложения разных команд|A shared format for different teams','В «Секрете конфет» нужно было совместить предложения банка и партнёров. Для всех 25 конфет договорились об одном сценарии. Человек выбирает обёртку, узнаёт что-то о своём годе и получает связанный с этой историей подарок.|In Secret of Sweets, we brought bank and partner offers together in one journey. For each of the 25 sweets, people pick a wrapper, discover something about their year and receive a related gift.'],
  [3,'Что проверить перед перезапуском|What to check before a relaunch','В первом сезоне обучение прошли около 55% игроков. При разборе второго сезона мы снова посмотрели на этот шаг — до конца обучения дошли 82%. В работе со студией «Юность» представляла банк, согласовывала локации и проверяла, как задания партнёров вписаны в маршрут.|Around 55% of players finished the first tutorial. In the second season we checked the same step again and saw 82% completion. I represented the bank with Yunost studio, reviewed locations and checked how partner missions fitted into the route.']
 ];
 const visuals={
  4:['yard/Kruzhki-story.jpg','Кадр из ролика с командой «Кружка»|A frame from the film with Kruzhok'],
  5:['projects/ny-wrappers.webp','Обёртки конфет для новогодней кампании|Sweet wrappers for the New Year campaign'],
  3:['projects/runner-game-before-after.webp','Игровые экраны до и после перезапуска|Gameplay before and after the relaunch']
 };
 const material=id=>{
  const [file,label]=visuals[id];
  return '<figure><button class="frame"><img src="assets/'+file+'" loading="lazy" alt="'+tr(label)+'"></button><figcaption>'+tr(label)+'</figcaption></figure>';
 };
 const blocks=[
  ['Масштаб|Scale',facts(leadership)],
  ['Распределение ответственности|Responsibilities',map],
  ['От брифа до запуска|From brief to launch',productionSteps()],
  ['Решения в проектах|Project decisions',examples.map(([id,h,copy])=>'<div class="studio-example">'+material(id)+'<h2>'+tr(h)+'</h2><p>'+tr(copy)+'</p>'+projectLink(id)+'</div>').join('')],
  ['Рост команды|Developing talent',intro('Описала роли и навыки для каждого уровня. Вместе с тимлидами составляю индивидуальные планы развития. Если дизайнеру нужно научиться защищать концепцию, он сам проводит встречу. После разбираем, какие вопросы возникли и где не хватило аргументов.|I mapped roles and skills by level and build individual development plans with team leads. When a designer needs practice presenting a concept, they lead the meeting. We then review the questions and identify gaps in the argument.')+
  intro('Три дизайнера прошли путь от junior до senior через аттестации. О переходе к управлению рассказывала на Dprofile в докладе «Как становятся тимлидами».|Three designers progressed from junior to senior through formal reviews. I discussed the move into management in my Dprofile talk on becoming a team lead.')+'<a class="related" href="#/community">'+t('Выступления','Talks')+' ↗</a>']
 ];
 return '<div class="reading">'+readingMenu(blocks,'#/experience',t('Опыт','Experience'))+'<article><small>'+t('Управление · с 2020 года','Leadership · since 2020')+'</small>'+heading(t('Креативная студия Т‑Банка','T-Bank Creative Studio'))+intro('Веду студию с 2020 года. Нанимаю дизайнеров и менеджеров проектов, развиваю тимлидов. Для каждого запуска определяю, что сделаем внутри студии и где подключим подрядчиков. Сейчас также отвечаю за арт-дирекшн и развитие главной страницы tbank.ru.|I have led the studio since 2020. I hire designers and project managers and develop team leads. For each launch I decide what to produce in-house and when to involve partners. I also oversee art direction and product development for the tbank.ru homepage.')+chapters(blocks)+'<a href="#/cases" class="studio-link">'+t('Избранные проекты','Selected projects')+' →</a></article></div>';
}
function seasonComparison(id){
 const choices=[
  [14,2023,'Траты подсказывали костюм. Участник узнавал себя в одном из 23 персонажей и приглашал друзей на утренник. Подарок получали оба.|Spending suggested one of 23 costumes. Guests invited a friend to the party and both received a gift.','782 976 друзей пришли по приглашению|782,976 friends joined by invitation'],
  [5,2024,'Персональная история открывалась под каждой обёрткой. Вместо одного образа на год у человека появилось 25 поводов вернуться за новой конфетой.|Each wrapper revealed a personal story. One character for the year became 25 reasons to come back for another sweet.','402 470 участников открыли все 25 конфет|402,470 participants opened all 25 sweets']
 ];
 return ['Два Новых года|Two New Year campaigns',
 '<div class="years">'+choices.map(([key,year,copy,result])=>{
  const p=projects.find(item=>item.id===key);
  return `<div>${cover(p)}<small>${year}</small><h2>${tr(p.title)}</h2><p>${tr(copy)}</p><strong>${tr(result)}</strong></div>`
 }).join('')+'</div>'+(id===14?projectLink(5):'')];
}
function trackReading(){
 const article=document.querySelector('.reading>article');
 if(!article)return;
 const scroller=article.closest('.window');
 const line=document.createElement('i');
 line.className='reading-progress';
 scroller.querySelector('.bar').append(line);
 const targets=[...article.querySelectorAll(':scope>section')];
 const buttons=scroller.querySelectorAll('[data-jump]');
 let active=-2;
 function refresh(){
  const max=scroller.scrollHeight-scroller.clientHeight;
  const fraction=max?Math.min(1,Math.max(0,scroller.scrollTop/max)):0;
  line.style.transform='scaleX('+fraction+')';
  const limit=scroller.getBoundingClientRect().top+scroller.clientHeight*.28;
  const current=fraction>.99?targets.length-1:targets.findLastIndex(el=>el.getBoundingClientRect().top<=limit);
  if(current!==active){
   buttons[active]?.removeAttribute('aria-current');
   buttons[current]?.setAttribute('aria-current','location');
   active=current;
  }
 }
 scroller.addEventListener('scroll',refresh,{passive:true});
 const observer=new ResizeObserver(refresh);
 observer.observe(article);
 observer.observe(scroller);
 refresh();
 return ()=>{observer.disconnect();scroller.removeEventListener('scroll',refresh)};
}

const projectInsights={
 5:'По числу участников немного не дошли до цели в 2,5 млн. При этом каждый шестой открыл все 25 конфет. Для следующего сезона это два разных вопроса — как привлечь новых людей и как сохранить интерес тех, кто уже начал.|Participation fell just short of 2.5 million. One in six participants opened all 25 sweets. That leaves two distinct questions for the next season — how to bring people in and how to keep them engaged.',
 16:'Регулярную помощь подключили 2 763 человека. Для фондов это отдельный результат — он показывает, сколько людей решили продолжить поддержку после первого знакомства.|2,763 people set up recurring donations. For charities, this captures the number of people who chose to keep supporting a cause.',
 9:'5 010 приглашённых друзей показывают, что участники воспользовались командной механикой. Чтобы оценить, как она повлияла на возвращаемость, нужно отдельно сравнить тех, кто играл с друзьями и в одиночку.|5,010 invited friends show that players used the invitation feature. Assessing retention would require comparing solo players with those who played with friends.',
 3:'После перезапуска доля игроков, которые прошли обучение, выросла примерно на 27 процентных пунктов. Одновременно изменились карта и сам маршрут, поэтому отделить вклад одного изменения по итогам двух сезонов нельзя.|Tutorial completion rose by about 27 percentage points after the relaunch. Several elements changed together, so the two seasons cannot isolate the effect of any single change.'
};

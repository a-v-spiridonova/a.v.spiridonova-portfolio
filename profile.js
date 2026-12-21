const cvPdf = 'assets/cv.pdf?v=44eb58f0';
const cvLink = 'href="'+cvPdf+'" target="_blank" rel="noopener"';
const cvUrl = 'https://docs.google.com/document/d/1QNUUdDIkSBXgEdl2vl0OySdIHCtMvagBYzh45O6pVVw/edit?tab=t.0';
const tr = pair => pair.includes('|') ? t(...pair.split('|')) : pair;
const intro = text => '<p class="preface">'+tr(text)+'</p>';
const group = (name,body)=>'<section class="chapter"><h2>'+tr(name)+'</h2>'+body+'</section>';
const cards = rows=>'<div class="panels">'+rows.map(([name,copy])=>'<div><h3>'+tr(name)+'</h3><p>'+tr(copy)+'</p></div>').join('')+'</div>';
const contactLink='<a href="mailto:spiridonova.sasha@gmail.com">spiridonova.sasha@gmail.com ↗</a>';
const rowList=rows=>rows.map(([date,title,copy])=>'<div class="career"><small>'+tr(date)+'</small><h2>'+tr(title)+'</h2><p>'+tr(copy)+'</p></div>').join('');
const facts=items=>'<div class="facts">'+items.map(([number,label])=>'<div><strong>'+tr(number)+'</strong><span>'+tr(label)+'</span></div>').join('')+'</div>';
const career=[
 ['2020 — сейчас|2020 — present','Т-Банк|T-Bank','Руковожу креативной студией. Нанимаю дизайнеров и менеджеров проектов, развиваю тимлидов. Сейчас отвечаю за арт-дирекшн и продуктовое развитие главной страницы tbank.ru.|I lead the creative studio, hire designers and project managers, and develop team leads. I currently oversee art direction and product development for the tbank.ru homepage.'],
 ['2018 — 2020','СберЗдоровье|SberHealth','Менеджер спецпроектов. Вела редизайн иллюстраций и шаблонов, отвечала за арт-дирекшн коммуникационных проектов и мерч.|Special projects manager. I led an illustration and template redesign and directed campaigns and merchandise.'],
 ['2017 — 2018','Nectarin Digital','Веб-дизайн|Web design'],
 ['2015 — 2017','Red Keds','Коммуникационный дизайн|Communication design'],
 ['2013 — 2015','СТС|STS','Коммуникационный дизайн|Communication design'],
 ['2012 — 2013','Enter Связной|Enter Svyaznoy','Коммуникационный дизайн|Communication design'],
 ['2011 — 2012','МегаФон Ритейл|MegaFon Retail','Коммуникационный дизайн|Communication design']
];
const leadership=[
 ['до 10|Up to 10','человек в прямом подчинении|direct reports'],
 ['до 100|Up to 100','специалистов в проектных командах|people across project teams'],
 ['3','дизайнера выросли от junior до senior|designers grew from junior to senior']
];
const talks=[
 ['2026','Dprofile','Как становятся тимлидами|How designers become team leads'],
 ['2025 · Москва|2025 · Moscow','Dprofile','Кто такой продуктовый дизайнер игр? Как спецпроекты помогают клиентам возвращаться в приложение банка.|What does a game product designer do? How campaigns encourage customers to return to a banking app.'],
 ['2025 · Казань|2025 · Kazan','Д—В','TypeType × Т-Банк. Как шрифт становится частью игрового опыта.|TypeType × T-Bank. How typography becomes part of the game experience.'],
 ['2025','Merge Baltic','Как команда Т-Банка проходит путь от концепции игры до интерфейса в мобильном банке.|How T-Bank takes an idea for a game through to an interface in its mobile app.'],
 ['2024 · Москва|2024 · Moscow','FFDD2D','Роль шрифта в айдентике и коммуникациях спецпроектов Т-Банка.|How typography shapes the identity and communications of T-Bank campaigns.'],
 ['2024 · Москва|2024 · Moscow','Boost','Как отбирать, обучать и сопровождать начинающих дизайнеров в большой компании.|How to select, teach and mentor junior designers in a large company.'],
 ['2022 · Казань|2022 · Kazan','Merge','Креативное мышление в продуктовых командах. Как проводить сессии и превращать идеи в рабочие решения.|Creative thinking in product teams. How to facilitate workshops and turn ideas into practical solutions.']
];
function interiors(id){
 if(id==='approach')return approachPage();
 if(id==='community')return heading(t('Выступления и образование','Speaking and education'))+
 intro('На конференциях разбираю, как дизайнеры растут в компании, как меняется работа тимлида и что студия может дать продуктовой команде.|I speak about growing as a designer, moving into leadership and the role of an in-house studio in product teams.')+
 group('Доклады|Talks',rowList(talks)+'<a href="https://baltic2025.mergeconf.ru/speakers/trends/design/spiridonova">'+t('Профиль на Merge Baltic ↗','Merge Baltic speaker page ↗')+'</a>')+
 group('Образовательные программы|Education programmes',cards([['Финтех-школа|Fintech School','Курировала трёхмесячный курс коммуникационного дизайна для 30–35 студентов. Приглашала преподавателей из разных подразделений банка.|I curated a three-month communication design course for 30–35 students, recruiting instructors across the bank.'],['Внутри банка|Inside the bank','С методологом запустила платформу для обучения дизайнеров. В программе «Апгрейд» развивала курс по креативным методологиям.|I launched a learning platform with a curriculum specialist and developed the creative methods course for Upgrade.']]))+
 '<img class="event-photo" src="assets/community-event.jpg" alt="">'+contactLink;
 if(id==='about')return heading(t('Саша Спиридонова','Sasha Spiridonova'))+
 '<div class="bio"><img src="assets/portrait.jpg" alt=""><div>'+intro('Я пришла в управление из коммуникационного дизайна. В СберЗдоровье вела спецпроекты, а с 2020 года руковожу креативной студией Т-Банка.|I started in communication design and managed special projects at SberHealth. I have led T-Bank’s creative studio since 2020.')+
 intro('Моя работа начинается с двух вопросов. Что должно измениться для клиента? И кому в команде я могу доверить это решение? Так у проекта появляется ответственный, а у дизайнера — возможность вырасти.|I start with two questions. What should change for the customer? And who on the team is ready to own that decision? That gives the project a lead and the designer room to grow.')+
 intro('Сейчас отвечаю за арт-дирекшн и продуктовое развитие главной страницы tbank.ru. Открыта к ролям руководителя креативной студии и направления спецпроектов в продуктовых компаниях.|I currently lead art direction and product development for the tbank.ru homepage. I am open to Head of Creative Studio and Head of Special Projects roles at product companies.')+contactLink+'</div></div>'+
 group('Подробнее|Explore','<a href="#/experience">'+t('Опыт','Experience')+' →</a>　<a href="#/community">'+t('Выступления','Talks')+' →</a>　<a '+cvLink+'>CV ↗</a>');
 if(id==='experience')return heading(t('Управление студией','Studio leadership'))+
 intro('Больше пяти лет руковожу внутренними креативными командами. Вместе с продуктом, разработкой и маркетингом запускаю проекты для частных клиентов и бизнеса.|I have led in-house creative teams for over five years. I bring product, engineering and marketing together to deliver work for consumers and businesses.')+facts(leadership)+studioLink()+
 group('За что отвечаю|Responsibilities',cards([
 ['Команда|People','Определяю, каких компетенций не хватает студии, нанимаю специалистов и согласую с тимлидами индивидуальные планы развития.|I identify skills gaps, hire specialists and agree individual development plans with team leads.'],
 ['Портфель проектов|Project portfolio','Распределяю работу между студией и подрядчиками. На одном конце спектра — грантовый конкурс для соседских сообществ, на другом — развитие главной страницы банка.|I assign work to in-house and external teams, from a neighbourhood grant programme to the bank’s homepage.'],
 ['Защита решений|Executive reviews','Вместе с командой готовлю варианты, объясняю руководителям, как каждый повлияет на сроки, ресурсы и результат.|I prepare options with the team and explain their implications for timelines, staffing and results to senior leadership.']]))+
 group('Карьерный путь|Career',rowList(career))+'<a href="#/approach">'+t('Как я работаю →','How I work →')+'</a>';
 return heading(t('Александра Спиридонова','Alexandra Spiridonova'))+intro('Руководитель креативной студии в Т-Банке. Москва, английский C1.|Head of Creative Studio at T-Bank. Based in Moscow. English C1.')+
 '<p class="cv-links"><a href="'+cvUrl+'">'+t('Резюме в Google Docs ↗','CV on Google Docs ↗')+'</a>'+contactLink+'<a href="https://t.me/my_sasha">Telegram ↗</a></p>'+facts(leadership)+
 group('Опыт работы|Experience',rowList(career))+
 group('Образование|Education',rowList([['2026','Product Heroes','Юнит-экономика|Unit economics'],['2025','WANNABE','Продуктовый менеджмент|Product management'],['2022 — 2026','Т-Банк|T-Bank','Стратегия, T-Mind, четыре ступени T-Camp, ADKAR|Strategy, T-Mind, four stages of T-Camp, ADKAR'],['2021','ИКРА|IKRA','Фасилитация и кураторство креативных методологий|Facilitation and creative methods'],['2005 — 2011','Институт современного искусства|Institute of Contemporary Art','Графический дизайн|Graphic design']]))+'<a href="#/cases">'+t('Результаты студии →','Studio results →')+'</a>';
}

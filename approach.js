function approachPage(){
  const title=(ru,eng)=>'<h2>'+t(ru,eng)+'</h2>';
  const items=(pairs,fn)=>pairs.map((pair,i)=>fn(pair.map(tr),i)).join('');
  const number=i=>'<small>'+String(i+1).padStart(2,'0')+'</small>';
  const principles=items([
    ['Общая цель|Shared goal','Вместе с командой определяю, как будем оценивать результат. Для конкурса грантов важны заявки, для образовательной программы — чему научатся участники.|My team and I agree on how to measure success. For grants I look at applications. For a course I ask what participants will learn.'],
    ['Право решать|Ownership','Вместе с тимлидом определяю, какие решения дизайнер примет сам и в каких точках ему понадобится помощь.|The team lead and I agree on which decisions the designer will make and when support will be useful.'],
    ['Рост через практику|Learning through practice','Связываю план развития с реальной задачей. Например, дизайнер сам проводит защиту концепции, а после мы разбираем встречу.|I connect development plans to real work. A designer might present a concept independently and review the meeting with me afterwards.']
  ],([h,p],i)=>'<div>'+number(i)+'<h3>'+h+'</h3><p>'+p+'</p></div>');
  const columns=pairs=>items(pairs,([h,p])=>'<div><h3>'+h+'</h3><p>'+p+'</p></div>');
  const responsibilities=columns([
    ['Развитие команды|Team development','С тимлидами смотрю, как распределена нагрузка и каких специалистов не хватает. Планируем найм и подбираем каждому дизайнеру задачи, на которых он сможет вырасти.|With team leads, I review workloads and identify gaps in the team. We plan hiring and choose assignments that help each designer grow.'],
    ['Запуск спецпроектов|Project launches','Объединяю продуктовую команду, маркетинг и разработку вокруг общей задачи. Договариваемся, кто принимает решения на каждом этапе и когда нужно подключить партнёров.|I bring product, marketing and engineering together around a shared goal. We agree on who makes decisions at each stage and when to involve partners.'],
    ['Арт-дирекшн|Art direction','Задаю визуальное направление проекта. На ревью с дизайнерами студии и подрядчиками проверяю, как одна идея работает на разных носителях — от экрана приложения до съёмочной площадки.|I set the visual direction. In reviews with our designers and production partners, I look at how the same idea works across formats, from an app screen to a film set.']
  ]);
  const stages=items([
    ['Контекст|Context','Разбираем, кто открывает приложение и зачем. Вместе с продуктом смотрим на ограничения сервиса и предыдущие запуски.|We look at who opens the app and why, then review service constraints and previous launches.','Аудит · Аналитика|Audit · Analytics','Карта задачи|Problem map'],
    ['Бриф|Brief','Формулируем действие пользователя и договариваемся, каким показателем оценим запуск.|We define the user action and agree on a measure of success.','Цель · Метрики|Goal · Metrics','Бриф проекта|Project brief'],
    ['Состав команды|Staffing','Определяю, что сделаем внутри студии и где нужен подрядчик. Согласую с руководителями ресурсы и сроки.|I decide what to do in-house and where we need a partner. I agree on resources and timelines with leadership.','Роли · Сроки|Roles · Timeline','План работ|Delivery plan'],
    ['Защита концепции|Concept review','Сравниваем варианты по задаче, стоимости и срокам. Представляю концепцию руководителям направлений и согласую с ними ключевые этапы работы.|We compare concepts against the brief, cost and timing. I present the concept to department leads and agree on milestones with them.','Арт-дирекшн · Ревью|Art direction · Review','Утверждённая концепция|Approved concept'],
    ['Запуск и разбор|Launch and review','После запуска смотрим на участие, повторные сессии и действия в сервисе. Выбираем, что развивать дальше.|After release, we review participation, return visits and service use to choose the next iteration.','Запуск · Аналитика|Release · Analytics','Итоги и следующие шаги|Findings and next steps']
  ],([h,p,tags,out],i)=>'<div>'+number(i)+'<article><h3>'+h+'</h3><p>'+p+'</p>'+tags.split(' · ').map(x=>'<em>'+x+'</em>').join('')+'</article><aside><small>'+t('Результат','Output')+'</small>'+out+'</aside></div>');
  return '<div class="workpage">'+heading(t('Как я работаю','How I work'))+intro('Руковожу креативной студией внутри Т-Банка. Вместе с руководителями направлений определяю приоритеты, а с тимлидами решаю, кому доверить запуск и где команде понадобится поддержка.|I lead T-Bank’s in-house creative studio. I set priorities with department heads and work with team leads to decide who will lead each launch and where the team needs support.')+
    '<section class="wp-dark">'+title('Принципы','Principles')+'<div class="wp-three">'+principles+'</div></section>'+
    '<section>'+title('За что отвечаю в студии','My responsibilities in the studio')+'<div class="wp-three wp-responsibilities">'+responsibilities+'</div></section>'+
    '<section>'+title('Как идёт проект','How a project runs')+'<div class="wp-stages">'+stages+'</div></section>'+
    '<section>'+title('Рабочий ритм','Working rhythm')+'<div class="wp-three wp-rhythm">'+columns([['Старт|Start','Общий бриф с продуктом.|Shared product brief.'],['Ревью|Review','Разбор решений с тимлидами.|Design reviews with leads.'],['Демо|Demo','Проверка собранного сценария.|Walkthrough of the built experience.']])+'</div></section></div>';
}

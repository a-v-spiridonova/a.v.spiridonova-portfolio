// Text coordinates are in the original UI's design space. The same viewBox
// scales the artwork and the copy in the grid, reader and enlarged preview.
function screenCopy(key) {
 const yellow='#ffdd2d', ink='#07060c', purple='#17142c', night='#010114', lilac='#d8cfff';
 let html='';
 const box=(x,y,w,h,fill,r=0)=>{html+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'};
 const text=(x,y,size,copy,color='#fff',weight=400,left=false)=>{
   copy.split('/').forEach((line,i)=>{
     html+='<text x="'+x+'" y="'+(y+i*size*1.17)+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+(left?'start':'middle')+'">'+line+'</text>';
   });
 };
 const label=(x,y,w,h,bg,size,str,fg='#fff',weight=500,r=4)=>{
   box(x,y,w,h,bg,r);
   text(x+w/2,y+h/2+size*(.32-(str.split('/').length-1)*.585),size,str,fg,weight);
 };
 const width=key.startsWith('kitay')?1050:['newyear17','newyear23'].includes(key)?295:301;
 const height=width===1050?503:620;
 switch(key){
 case 'party':
   label(97,121,108,24,'#17111e',13,'Ловкий кот');
   box(25,168,250,120,'#0c0809',15);
   text(150,198,20,'НОВОГОДНЯЯ/ВЕЧЕРИНКА','#fff',700);
   text(150,251,13,'Выполняйте задания Деда Мороза/и получайте подарки','#e2dcea');
   label(97,486,118,36,lilac,13,'Открыть мешок',ink,500,18);
   box(260,486,27,36,'#443669',8);
   break;
 case 'gifts':
   box(19,61,263,146,'#2c124a',14);
   text(30,90,19,'НОВОГОДНЯЯ/ВЕЧЕРИНКА ТИНЬКОФФ','#fff',700,true);
   text(30,145,12,'Помните костюмы на детских/утренниках? В этом году наряжаются/и взрослые. Узнайте, какой образ/достался вам.','#eee2ff',400,true);
   label(25,542,252,42,'#514058',13,'Узнать, кто я','#fff',500,12);
   break;
 case 'newyear8':
   label(58,62,185,43,'#281344',12,'Ваш персонаж/на вечеринке','#fff',600,12);
   box(33,389,235,147,'#221130',14);
   text(150,428,32,'ЛОВКИЙ/КОТ','#fff',700);
   text(150,501,10.6,'В этом году вы много тратили на спорт./Оставайтесь в форме и в год Дракона!');
   label(25,542,252,42,'#514058',13,'Забрать подарок','#fff',500,12);
   break;
 case 'newyear9':
   label(54,232,193,39,purple,16,'ВЫБЕРИТЕ ПОДАРОК','#fff',700);
   label(62,271,177,22,purple,12,'Любой из списка','#c8c3da');
   for(const [y,title] of [[321,'Скидка 50% на первое/пополнение в Инвестициях'],[457,'Скидка 90% на курс']]){
     box(96,y,158,39,'#241f3b');text(99,y+14,11,title,'#eeeaf9',400,true);
     label(54,y+64,62,20,'#1e1933',10,'Выбрать');
   }
   label(34,546,234,38,lilac,13,'Забрать подарок',ink,600,19);
   box(67,592,146,12,purple);
   break;
 case 'newyear17':
   label(64,84,167,35,'#1b1536',15,'СЕРИЯ ЗАДАНИЙ','#fff',700);
   label(95,242,108,25,'#101022',8.5,'+1 подарок за серию','#fff',500,13);
   ['Сотворить новогоднее чудо','Сделать покупку','Сделать перевод'].forEach((item,i)=>{
     const y=290+67*i;
     box(36,y,195,40,purple);text(42,y+16,11,item,'#eeeaf9',500,true);
     text(42,y+33,9,'Не выполнено','#afa9c7',400,true);
   });
   label(137,487,84,24,night,9,'Готово 1 из 3');
   break;
 case 'newyear23':
   label(34,222,227,29,night,14,'ПОДАРОК ДЛЯ ДРУГА','#fff',700);
   label(45,253,206,35,night,11,'Ваш подарок откроется, когда/друг присоединится');
   for(const y of [313,409]){
     label(41,y,110,20,night,8.5,'+1 подарок за друга','#fff',500,10);
     box(40,y+23,177,40,'#17132c');
     text(42,y+40,11,'Отправить подарок','#fff',500,true);
     text(42,y+57,9,'Не выполнено','#bbb6cc',400,true);
   }
   label(139,497,49,21,night,9,'Обновить');
   break;
 case 'prizopoly12':
   box(65,326,139,39,yellow);box(65,365,176,48,yellow);
   text(71,343,12.5,'Брось кубики,/чтобы начать',ink,700,true);
   text(71,378,10,'У тебя 5 бросков. Они вернутся/со временем. Можно купить/ещё за монеты.',ink,400,true);
   label(118,462,66,34,'#f3f4f5',11,'БРОСИТЬ/КУБИКИ',ink,700);
   break;
 case 'prizopoly13':
   label(42,411,60,19,'#545260',8,'Не куплено','#fff',500,10);
   label(36,458,94,44,ink,11,'Орбитальный/камнерез');
   label(130,432,57,15,ink,8,'Доход','#bbb');
   label(129,474,95,16,ink,8,'За покупку','#bbb');
   label(92,531,68,22,'#ffec85',10,'Купить за 200',ink,600);
   box(268,410,19,24,'#545260',6);box(263,446,24,60,ink);
   break;
 case 'prizopoly14':
   label(39,261,87,25,ink,10,'Новое задание');
   box(37,291,231,96,ink);
   text(46,318,16,'Уже есть Копилка?','#fff',700,true);
   text(46,343,11,'Открой приложение Т-Банка./Посмотри 10 историй подряд,/сохрани две и поделись одной/с друзьями.','#c5c4c9',400,true);
   label(35,504,234,37,yellow,12,'К заданиям',ink,600);
   label(82,554,140,24,ink,12,'Продолжить игру');
   break;
 case 'prizopoly30':
   box(46,394,206,79,yellow);
   text(51,410,14,'Сегодня тебе везёт!',ink,700,true);
   text(51,440,13,'Крути колесо и получи/приз от Вселенной.',ink,500,true);
   label(96,555,114,23,'#0e0b15',12,'Продолжить');
   break;
 case 'kitay11':{
   const names=['Кофе с повышенным/кешбэком','Коктейли и танцы/под сводами','Свежая обжарка/и много света','Встречи/с друзьями','Хачапури и бокал/грузинского вина','Коктейли в готическом/интерьере','Пицца у открытой/кухни','Ужин/и музыка'];
   for(let i=0;i<2;i++){
     const y=183*i;
     box(307,132+y,234,27,'#1c1c1e');
     text(311,152+y,15,i?'ЛЕТНИЕ ВЕРАНДЫ':'ПОВЫШЕННЫЙ КЕШБЭК',yellow,700,true);
     label(699,138+y,60,19,'#1c1c1e',8,'Смотреть все');
     [312,445,578,711].forEach((x,j)=>{
       box(x,257+y,j===3?59:123,28,'#d9d9d9');
       text(x+6,266+y,7.2,names[i*4+j],ink,400,true);
     });
   }
   break;}
 case 'kitay13':
   label(286,139,64,19,yellow,7.6,'Кешбэк 45%',ink,700,10);
   box(530,245,237,85,yellow);
   text(650,261,10,'Доски для сёрфинга, атмосфера пляжа/и кофе своей обжарки. Попробуйте/фирменный коктейль с кешбэком 15%.',ink);
   text(650,312,10,'Кривоколенный переулок, д. 12, стр. 10',ink,600);
   box(436,408,197,13,'#080708');box(435,478,232,23,'#080708');
   break;
 case 'kitay14':
   label(309,139,57,17,'#222',8,'На главную');
   label(302,395,39,19,'#151515',7,'Список');
   ['БОЛЬШЕ/КЕШБЭКА','ЛЕТНИЕ/ВЕРАНДЫ','КОФЕ И/НОУТБУК','НОЧНЫЕ/ВЕЧЕРИНКИ'].forEach((item,i)=>{
     const x=291+i*137.5;
     box(x,455,i===3?66:109,29,i?'#c6c6c6':yellow);
     text(x+3,466,8,item,ink,700,true);
   });
   break;
 default:return null;
 }
 return {html,width,height};
}
function projectScreen(src,alt=''){
 const key=src.split('/').pop().split('.')[0];
 const copy=en?null:screenCopy(key);
 if(!copy)return '<img loading="lazy" src="'+src+'" alt="'+alt+'">';
 const {width,height,html}=copy;
 return '<svg class="ru-screen" role="img" aria-label="'+alt+'" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" style="--ratio:'+width/height+'"><image href="'+src+'" width="'+width+'" height="'+height+'" preserveAspectRatio="none"/>'+html+'</svg>';
}

const screen = document.querySelector('#screen');
let en = localStorage.getItem('language') === 'en';
let list = false;
const t = (ru,eng) => en ? eng : ru;
const tabs = [
  ['cases','Кейсы','Cases'], ['cv','CV','CV'],
  ['experience','Опыт','Experience'], ['about','Обо мне','About'],
  ['community','Выступления','Talks'], ['approach','Как я работаю','How I work']
];
function tabLink(id) {
  return id==='cv' ? cvLink : 'href="#/'+id+'"';
}
function folder(tab) {
  const [id,ru,eng] = tab;
  return '<a class="file" data-route="#/'+id+'" '+tabLink(id)+'><span class="icon"><i class="folder-disc"></i></span><span>'+t(ru,eng)+'</span></a>';
}
function peonyPoster() {
  const motion=typeof location!=='undefined' && location.search && new URLSearchParams(location.search).get('motion');
  if(!motion||motion==='hello'||motion==='grow'){
    return '<div class="wall peony-poster type-preview" style="background:#edf0f4"><iframe title="hello" src="hello.html'+(motion==='hello'?'?v=follow1':'?grow&v=follow1')+'"></iframe></div>';
  }
  if(motion==='type'){
    return '<div class="wall peony-poster type-preview"><iframe title="Design in progress" src="motion.html"></iframe></div>';
  }
  const label=t('Повторить раскрытие ранункулюса','Replay the ranunculus bloom');
  return '<button type="button" class="wall peony-poster" aria-label="'+label+'">' +
    '<video muted playsinline preload="auto" poster="assets/ivory-bud.jpg?v=silk5" src="assets/studio.mp4?v=silk5" aria-hidden="true"></video><span class="design-type" aria-hidden="true">design<br>solution</span></button>';
}

function desktop() {
  const title = t('Саша Спиридонова — руководитель креативной студии Т‑Банка',
    'Sasha Spiridonova — Head of Creative Studio at T-Bank');
  return '<section class="desk"><div class="left"><h1>' + title +
    '</h1><p class="lead-copy">'+t('Собираю команды, развиваю тимлидов и запускаю проекты на пересечении бренда, продукта и культуры.','I build teams, develop design leads and launch projects across brand, product and culture.')+'</p><div class="lead-scale">'+facts(leadership)+studioLink()+'</div><div class="files">' + tabs.map(folder).join('') + '</div></div>' +
    peonyPoster() + '</section>';
}
const heading = text => '<h1>'+text+'</h1>';
function content(id,n){
  if(id==='experience'&&n==='studio')return studioStory();
  if(id!=='cases')return interiors(id);
  const caseId=n==='15'?'3':n; // Legacy Vacation Magic link
  const project=projects.find(p=>String(p.id)===caseId);
  return project?caseInterior(project):cases();
}
let restoreDesktop;
window.addEventListener("resize",()=>restoreDesktop?.());
let stopPeony,stopReading;
function render(){
  stopReading?.();
  stopPeony?.();
  const [,id,n]=location.hash.split('/');
  if(id==='cv'){
    location.replace(cvPdf);
    return;
  }
  if(id==='cases' && (n==='6'||n==='11')){
    location.replace(n==='6'?'#/experience':'#/community');
    return;
  }
  const tab=tabs.find(item=>item[0]===id);
  screen.innerHTML=tab?'<section class="window"><header class="bar"><a class="close" href="#/" aria-label="'+t('На рабочий стол','To desktop')+'"><span>×</span></a>'+t(tab[1],tab[2])+'</header><div class="inside" data-page="'+id+'">'+content(id,n)+'</div></section>':desktop();
  stopReading = trackReading();
  stopPeony = animatePeony(screen.querySelector("button.peony-poster"));
  restoreDesktop = enableDesktopDrag(screen.querySelector(".files"));
  document.documentElement.lang=en?'en':'ru';
  const contact=document.querySelector('.contact');
  contact.textContent=t('Написать мне','Get in touch');
  contact.setAttribute('aria-label',contact.textContent);
  document.querySelector('#lang').textContent=en?'RU':'EN';
  document.querySelector('#shortcuts').innerHTML=tabs.map(([id,ru,eng])=>'<a '+tabLink(id)+'>'+t(ru,eng)+'</a>').join('');
  closeMenu();
}
function closeMenu(){document.querySelector('#shortcuts').hidden=true;document.querySelector('#menu').setAttribute('aria-expanded','false')}
document.querySelector('#menu').onclick=e=>{const panel=document.querySelector('#shortcuts');panel.hidden=!panel.hidden;e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden))};
document.querySelector('#lang').onclick=()=>{en=!en;localStorage.setItem('language',en?'en':'ru');render()};
screen.onclick=e=>{const jump=e.target.closest('[data-jump]');if(jump)document.getElementById('part-'+jump.dataset.jump)?.scrollIntoView();const button=e.target.closest('[data-layout]');if(button){list=button.dataset.layout==='1';render()}};
const zoom=document.querySelector('#zoom');
screen.addEventListener('click',e=>{
 const frame=e.target.closest('.frame');
 if(!frame)return;
 const preview=frame.querySelector('img,svg').cloneNode(true);
 preview.removeAttribute('loading');
 zoom.querySelector('img,svg').replaceWith(preview);
 zoom.querySelector('p').textContent=frame.closest('figure').querySelector('figcaption').textContent;
 zoom.querySelector('button').ariaLabel=t('Закрыть','Close');
 zoom.showModal();
});
zoom.onclick=e=>{if(e.target===zoom||e.target.closest('button'))zoom.close()};
window.addEventListener('hashchange',()=>zoom.close());
document.onkeydown=e=>{if(e.key==='Escape'&&!zoom.open){if(!document.querySelector('#shortcuts').hidden)closeMenu();else location.hash='/'}};
window.addEventListener('hashchange',()=>{
 const card=[...screen.querySelectorAll('.entry,.case-next')].find(link=>link.hash===location.hash);
 if(!card||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return render();
 screen.querySelector('.reading>article>.showcase')?.style.setProperty('view-transition-name','none');
 card.querySelector('.showcase').style.viewTransitionName='project-cover';
 document.startViewTransition(render);
});
render();

screen.addEventListener('click',event=>{
 const choice=event.target.closest('[data-film]');
 if(!choice)return;
 const i=Number(choice.dataset.film);
 const panel=choice.closest('.campaign');
 const stage=panel.querySelector('.film-stage');
 const previous=stage.querySelector('video');
 if(previous){
  previous.pause();
  previous.removeAttribute('src');
  previous.load();
 }
 const player=document.createElement('video');
 player.controls=true;
 player.playsInline=true;
 player.setAttribute('aria-label',filmLabel(i));
 player.poster=filmPoster(i);
 player.src=filmUrl(i);
 stage.replaceChildren(player);
 player.play().catch(()=>{ /* Native controls remain available for manual playback. */ });
 panel.querySelectorAll('.film-choice').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 panel.querySelector('.film-info span').textContent=filmLabel(i);
 panel.querySelector('.film-info a').href=filmUrl(i);
 if(!choice.isConnected)player.focus({preventScroll:true});
});

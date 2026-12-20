class MatineeFlow extends HTMLElement {
 connectedCallback(){
  const paths=[
   ['Первый подарок|First gift','0-0 10-1 10-2 10-5 14-1 1-0','Откройте мешок, выберите подарок и заберите его. Полученный подарок останется в карусели.|Open the bag, choose a gift and claim it. Your gift stays in the carousel.'],
   ['Секретный мешок|Mystery bag','0-1 13-0 13-1 13-4','В секретном мешке видны все возможные призы. Какой достанется, решает случай.|The bag shows all possible prizes. One is drawn at random.'],
   ['Подписка Pro|Pro subscription','2-1 16-0 10-2 14-1','С подпиской Pro на старте открывается второй мешок.|Pro subscribers start with a second bag.'],
   ['Поздравить друга|Invite a friend','17-0 18-1 18-2 17-3','Прокрутите экран до саней. Когда друг открывает приглашение и заходит в проект, оба получают подарок.|Scroll to the sleigh. When a friend joins through an invitation, both receive a gift.'],
   ['Комбо заданий|Task bundles','19-1 22-1 22-3 19-3 20-1 21-1','Три ёлочные игрушки обозначают три задания. За полный набор открывается ещё один мешок.|Three ornaments represent three tasks. Completing a set unlocks another bag.'],
   ['Розыгрыш|Prize draw','0-4 15-0 15-1','Звезда открывает условия розыгрыша. После выполнения заданий здесь появляется номер билета.|The star reveals the draw rules. Complete the tasks to see your ticket number.'],
   ['Если связь прервалась|Recovery','10-7 10-6 10-1 10-2 10-4 10-2 10-5','При ошибке загрузки можно обновить список. Если подарок не получилось забрать, выбор сохраняется.|Retry loading the list. If claiming fails, the selected gift stays checked.']
  ].map(([label,ids,caption])=>({label:tr(label),ids:ids.split(' '),caption:tr(caption)}))
  this.innerHTML='<div class="ny-controls"><div class="ny-paths">'+paths.map(({label},i)=>'<button data-path="'+i+'">'+label+'</button>').join('')+'</div><p></p><div class="ny-arrows"><button aria-label="'+t('Назад','Back')+'">←</button><output></output><button aria-label="'+t('Далее','Next')+'">→</button></div></div><div class="ny-phone"><figure><button class="frame"><img alt=""></button><figcaption hidden></figcaption></figure></div>'
  const phone=this.querySelector('.ny-phone'),figure=this.querySelector('figure'),buttons=[...this.querySelectorAll('[data-path]')]
  const [prev,next]=this.querySelectorAll('.ny-arrows button')
  let path=0,step=0,request=0
  const url=id=>'assets/matinee/'+id+'.webp'
  const show=async(i,j)=>{
   const {label,ids,caption}=paths[i],id=ids[j],token=++request
   path=i;step=j
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
   const strip=buttons[i].parentElement
   if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=buttons[i].offsetLeft-(strip.clientWidth-buttons[i].offsetWidth)/2
   this.querySelector('p').textContent=caption
   this.querySelector('output').textContent=(j+1)+' / '+ids.length
   const image=new Image()
   image.alt=label+' · '+(j+1)+' / '+ids.length
   image.src=url(id)
   await image.decode().catch(()=>{})
   if(request!==token)return
   figure.querySelector('img').replaceWith(image)
   figure.querySelector('figcaption').textContent=image.alt
   phone.scrollTop=0
   phone.classList.toggle('ny-short',image.naturalHeight/image.naturalWidth<1.6)
   if(ids[j+1])new Image().src=url(ids[j+1])
  }
  function move(delta){
   const count=paths[path].ids.length
   if(step+delta>=count)show((path+1)%paths.length,0)
   else if(step+delta<0){const i=(path+paths.length-1)%paths.length;show(i,paths[i].ids.length-1)}
   else show(path,step+delta)
  }
  buttons.forEach((b,i)=>b.onclick=()=>show(i,0))
  prev.onclick=()=>move(-1)
  next.onclick=()=>move(1)
  this.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
  }
  let start
  phone.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
  phone.ontouchend=e=>{
   if(!start)return
   const end=e.changedTouches[0],dx=end.clientX-start.clientX
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5)move(dx<0?1:-1)
   start=null
  }
  figure.onclick=e=>{
   if(!e.detail)return
   const r=figure.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
   const id=paths[path].ids[step]
   if(id==='17-0'&&y<.025)show(0,0)
   else if(id!=='17-0'&&y<.15&&x<.34)show(0,0)
   else if(y<.27&&x<.21&&step)move(-1)
   else if(id==='17-0'&&y>.46)show(4,0)
   else if(id==='17-0'&&y<.2)show(0,1)
   else if(y>.52||id==='17-0'||id==='10-6')move(1)
   else return
   e.stopPropagation()
  }
  show(0,0)
 }
}
customElements.define('matinee-flow',MatineeFlow)

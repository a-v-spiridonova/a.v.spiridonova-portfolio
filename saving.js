const bank=document.querySelector('.bank'),main=document.querySelector('main')
const tile=bank.querySelector('.cookie')
tile.className='cookie'
tile.textContent='Saving Challenge'
tile.ariaLabel='Saving Challenge'
tile.onclick=()=>show('intro')
let week=1,paid=0,timer
const colors=['2242bb f397be','fa82a4 ef0017','fa0017 f8b500','57378e 967acd','2ab7b2 0288c9','7653aa 334cd5','01766c 067362','f29a00 95c400','f7cd15 969932','ff9736 ffc400','d0290d ff8501','ff7952 e22700','a8030d ff0c24','fa3457 bd112a','ff95b4 ff84a8','40941c 7ca734']
function action(key,text){
 return `<button data-go="${key}">${text}</button>`
}
function calendar(){
 return '<div class="weeks">'+colors.map((pair,i)=>{
  const [a,b]=pair.split(' ')
  const done=i+1<week||i+1===week&&paid===week*100
  return `<span class="${done?'done':i+1===week?'now':''}" style="background:linear-gradient(120deg,#${a},#${b})" aria-label="Неделя ${i+1}${done?', выполнено':''}"><b>${i+1}</b></span>`
 }).join('')+'</div>'
}
function show(next){
 clearTimeout(timer)
 bank.hidden=next!=='home'
 window.scrollTo(0,0)
 if(next==='home'){
  main.innerHTML=''
  week=1
  paid=0
  tile.focus({preventScroll:true})
  return
 }
 const target=week*100,full=paid===target
 const head='<header><img src="assets/saving/bank.png" alt="Т-Банк">'+action('home','Закрыть')+'</header>'
 let body=''
 if(next==='intro'){
  body='<img class="word" src="assets/saving/title.png" alt="Saving Challenge"><p>Начните со 100 ₽ и каждую неделю откладывайте на 100 ₽ больше.</p><img src="assets/saving/steps.png" alt="100, 200, 300">'+action('open','В челлендж')
 }else if(next==='open'){
  body='<section class="open"><h1>Чтобы начать челлендж, откройте Инвесткопилку</h1>'+action('wait','Открыть Инвесткопилку')+'<details><summary>Как это работает?</summary>Каждую неделю пополняйте копилку. Можно внести всю сумму сразу или по частям. Когда цель достигнута, на календаре появится галочка.</details></section>'+action('active','У меня есть Инвесткопилка')
 }else{
  const pending=next==='wait'
  const total=(week-1)*week*50+paid
  body=pending?'<section class="pending">Инвесткопилка открывается…</section>':`<h1>${total.toLocaleString('ru-RU')} ₽</h1>Накоплено в челлендже`
  let controls=''
  if(pending){
   controls='<button disabled>Пополнить копилку</button>'
   timer=setTimeout(()=>show('active'),1700)
  }else if(next==='check'){
   controls='<button disabled>Проверяем пополнение…</button>'
   timer=setTimeout(()=>show('active'),650)
  }else if(full){
   controls=week===16?'<p>Все 16 недель пройдены!</p>'+action('home','На главную'):`<p>На следующей неделе — ${target+100} ₽</p>`+action('next','Следующая неделя')
  }else if(next==='amount'){
   controls=action('pay','Внести '+(target-paid)+' ₽')+(paid?'':action('half','Внести половину · '+target/2+' ₽'))+action('active','Отмена')
  }else controls=action('amount','Пополнить копилку')
  body+=`<section>Недели челленджа${calendar()}Внесено за неделю<strong class="${full?'success':''}">${full?'✓ ':''}${paid} из ${target} ₽</strong>${controls}</section>`
 }
 main.innerHTML=head+'<div aria-live="polite">'+body+'</div>'
}
main.onclick=e=>{
 const key=e.target.closest('button')?.dataset.go
 if(!key)return
 if(key==='next'){week++;paid=0;show('active')}
 else if(key==='pay'||key==='half'){paid=week*(key==='half'?50:100);show('check')}
 else show(key)
}

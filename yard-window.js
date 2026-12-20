class YardWindow extends HTMLElement {
 connectedCallback(){
  const ru=this.lang!=='en';
  const label=(a,b)=>ru?a:b;
  const root=this.shadowRoot||this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
  :host{display:block;overflow:hidden;border-radius:14px;border:1px solid #0002;background:white;box-shadow:0 10px 24px #0000000a;font:500 14px/1.2 'IBM Plex Sans',sans-serif;letter-spacing:0}
  header{display:grid;align-items:center;grid-template-columns:1fr auto 1fr;height:44px;padding:0 12px;border-bottom:1px solid #0001}
  i{margin-left:3px;display:block;width:8px;height:8px;border-radius:50%;background:#ff6259;box-shadow:13px 0 #f6bd42,26px 0 #34c749}
  button{font:inherit;justify-self:end;padding:0 4px;cursor:pointer;height:44px;color:#111;background:none;border:0}
  div{width:100%;aspect-ratio:16/10;overflow:auto;scrollbar-width:thin;position:relative;background:#f1f1f1}
  img{width:100%;height:auto;display:block;max-width:none}
  @media(max-width:600px){div{aspect-ratio:5/4}header{font-size:12px}}
  </style><header><i></i><span>${label('Скиньте мяч','Pass the Ball')}</span><button type="button"></button></header>
  <div tabindex="0" role="region" aria-label="${label('Страница конкурса','Campaign page')}"><img loading="lazy" alt="${label('Лендинг конкурса «Скиньте мяч»','Pass the Ball landing page')}"></div>`;
  const view=root.querySelector('div'),image=root.querySelector('img'),button=root.querySelector('button');
  let auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,raf=0,last=0,pos=0,wait=1000;
  const end=()=>view.scrollHeight-view.clientHeight;
  const refresh=()=>{
   cancelAnimationFrame(raf);
   last=0;
   button.textContent=auto?label('Пауза','Pause'):pos>=end()-1&&end()>0?label('Повтор','Replay'):label('Пуск','Play');
   if(auto&&visible&&end()>0)raf=requestAnimationFrame(tick);
  };
  function tick(now){
   const dt=last?Math.min(now-last,50):0;last=now;
   wait-=dt;
   if(wait<=0){
    pos=Math.min(end(),pos+dt*view.clientWidth/6500);
    view.scrollTop=pos;
    if(pos>=end()){auto=false;refresh();return}
   }
   raf=requestAnimationFrame(tick);
  }
  function stop(){auto=false;pos=view.scrollTop;refresh()}
  for(const name of ['wheel','pointerdown','keydown','touchstart'])view.addEventListener(name,stop,{passive:true});
  view.onscroll=()=>{if(!auto){pos=view.scrollTop;refresh()}};
  button.onclick=()=>{
   if(auto)return stop();
   if(pos>=end()-1)view.scrollTop=pos=0;
   auto=true;wait=450;refresh();
  };
  this.observer=new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.5;refresh()},{threshold:.5});
  this.observer.observe(view);
  this.size=new ResizeObserver(()=>{pos=view.scrollTop;refresh()});
  this.size.observe(image);
  image.src=this.getAttribute('src');refresh();
  this.stop=stop;
 }
 disconnectedCallback(){this.stop();this.observer.disconnect();this.size.disconnect()}
}
customElements.define('yard-window',YardWindow);

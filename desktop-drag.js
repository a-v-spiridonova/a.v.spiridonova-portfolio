function enableDesktopDrag(board) {
  if (!board) return;
  const narrow = matchMedia('(max-width:700px)');
  const order = ['cases','about','experience','community','approach','cv'];
  const storageKey = () => narrow.matches ? 'portfolio.mobile.positions.v2' : 'portfolio.desktop.positions.v2';
  const icons = Array.from(board.querySelectorAll('.file'));
  let grid;
  let key, saved;
  let drag = null;
  let suppressClick = null;
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function place(icon, x, y) {
    const width = board.clientWidth, height = board.clientHeight;
    if (!width || !height) return;
    const half = icon.offsetWidth / 2;
    const left = clamp(x * width, half, width - half) / width;
    const top = clamp(y * height, 0, height - icon.offsetHeight) / height;
    icon.style.left = left * 100 + '%';
    icon.style.top = top * 100 + '%';
    return [left, top];
  }
  // Paint and position from one grid. The reference point is the disc centre.
  function measure() {
    const {width,height}=board.getBoundingClientRect();
    const diameter=icons[0].querySelector('.icon').getBoundingClientRect().width;
    const label=Math.max(...icons.map(icon=>icon.getBoundingClientRect().height-diameter));
    const dx=Math.floor(width/9);
    const space=height-diameter-label;
    const rowGap=Math.min(space,Math.max(diameter+label,Math.round(height/2)));
    const rows=Math.max(1,Math.round(rowGap/dx));
    const dy=Math.floor(rowGap/rows);
    const x0=Math.round(width/2);
    const y0=Math.round((height-label-rows*dy)/2);
    board.style.backgroundSize=dx+'px '+dy+'px';
    board.style.backgroundPosition=x0+'px '+y0+'px';
    return {width,height,dx,dy,x0,y0,diameter,rows};
  }
  function align(icon,x,y,occupied) {
    const {width,height,dx,dy,x0,y0,diameter}=grid;
    const half=Math.max(diameter,icon.lastElementChild.getBoundingClientRect().width)/2;
    const h=icon.getBoundingClientRect().height;
    let best,distance=Infinity;
    for(let cx=x0-4*dx;cx<width;cx+=dx){
      if(cx<half-1 || cx>width-half+1)continue;
      for(let cy=y0%dy;cy<height;cy+=dy){
        const top=cy-diameter/2;
        if(top < -1 || top+h>height+1)continue;
        const score=(cx-x)**2+(cy-y)**2;
        if(score>=distance || occupied.some(p=>Math.abs(p.cx-cx)<p.half+half-2 && top<p.top+p.h-1 && top+h>p.top+1))continue;
        best={cx,cy,top,half,h};
        distance=score;
      }
    }
    if(!best)return;
    icon.style.left=best.cx+'px';
    icon.style.top=best.top+'px';
    occupied.push(best);
    return [best.cx/width,best.cy/height];
  }
  function restore() {
    if(key!==storageKey()){
      key=storageKey();
      saved={};
      try {
        const data=JSON.parse(localStorage.getItem(key));
        if(data && typeof data==='object') saved=data;
      } catch {}
    }
    if(drag||!board.isConnected||!board.clientWidth)return;
    grid=measure();
    const {width,height,x0,y0,dx,dy,rows}=grid;
    const occupied=[];
    const pending=[];
    for(const icon of icons){
      const cell=order.indexOf(icon.dataset.route.slice(2));
      const x=x0+(cell%3-1)*3*dx;
      const y=y0+(cell<3?0:rows*dy);
      const pos=saved[icon.dataset.route];
      if(Array.isArray(pos)&&pos.length===2&&pos.every(Number.isFinite))pending.push([icon,pos]);
      else align(icon,x,y,occupied);
    }
    for(const [icon,[x,y]] of pending)align(icon,x*width,y*height,occupied);
    // If the previous layout no longer fits, use the regular six slots.
    if(occupied.length<icons.length){
      icons.forEach(icon=>{
        const cell=order.indexOf(icon.dataset.route.slice(2));
        icon.style.left=x0+(cell%3-1)*3*dx+'px';
        icon.style.top=y0+(cell<3?0:rows*dy)-grid.diameter/2+'px';
      });
    }
  }
  restore();
  document.fonts.ready.then(restore);
  board.addEventListener('dragstart', e => e.preventDefault());
  board.addEventListener('pointerdown', e => {
    const icon = e.target.closest('.file');
    if (!icon || !e.isPrimary || e.button !== 0 || drag) return;
    suppressClick = null;
    const bounds = icon.getBoundingClientRect();
    drag = {icon, id:e.pointerId, x:e.clientX, y:e.clientY,
      dx:e.clientX - bounds.left - bounds.width/2, dy:e.clientY - bounds.top,
      oldLeft:icon.style.left, oldTop:icon.style.top, moved:false,
      start:[parseFloat(icon.style.left)/grid.width,(parseFloat(icon.style.top)+grid.diameter/2)/grid.height]};
    icon.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(e.clientX-drag.x, e.clientY-drag.y) < 6) return;
    drag.moved = true;
    drag.icon.classList.add('moving');
    const box = board.getBoundingClientRect();
    drag.position = place(drag.icon, (e.clientX-box.left-drag.dx)/box.width,
      (e.clientY-box.top-drag.dy)/box.height);
  });
  function finish(e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.moved) {
      suppressClick = drag.icon;
      if (e.type === 'pointerup' && drag.position) {
        const [left,top]=drag.position;
        const target=icons.find(other=>other!==drag.icon &&
          Math.abs(parseFloat(other.style.left)-left*grid.width)<=grid.dx/2 &&
          Math.abs(parseFloat(other.style.top)-top*grid.height)<=grid.dy/2);
        if(target){
          saved[target.dataset.route]=drag.start;
          saved[drag.icon.dataset.route]=[parseFloat(target.style.left)/grid.width,
            (parseFloat(target.style.top)+grid.diameter/2)/grid.height];
        }else saved[drag.icon.dataset.route]=[left,top+grid.diameter/(2*grid.height)];
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
      } else {
        drag.icon.style.left = drag.oldLeft;
        drag.icon.style.top = drag.oldTop;
      }
    }
    drag.icon.classList.remove('moving');
    drag = null;
    restore();
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) board.addEventListener(type, finish);
  board.addEventListener('click', e => {
    if (e.detail && suppressClick && suppressClick.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = null;
    }
  }, true);
  return restore;
}

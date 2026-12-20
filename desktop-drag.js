// Free positions last until the page is reloaded, including trips into a case.
const desktopPositions = new Map();
function enableDesktopDrag(board) {
  if (!board) return;
  const narrow = matchMedia('(max-width:700px)');
  const layout = {
    cases:[1,1], cv:[3,1], experience:[7,1],
    about:[5,2], community:[2,3], approach:[7,3]
  };
  const mobileOrder = ['cases','about','experience','community','approach','cv'];
  const icons = Array.from(board.querySelectorAll('.file'));
  let drag = null;
  let suppressClick = null;
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function place(icon, x, y) {
    const {width,height}=board.getBoundingClientRect();
    const bounds=icon.getBoundingClientRect();
    const left=clamp(x*width,bounds.width/2,width-bounds.width/2);
    const top=clamp(y*height,0,height-bounds.height);
    icon.style.left=left+'px';
    icon.style.top=top+'px';
    return [left/width,top/height];
  }
  function restore() {
    if(drag||!board.isConnected||!board.clientWidth)return;
    const {width,height}=board.getBoundingClientRect();
    const diameter=icons[0].querySelector('.icon').getBoundingClientRect().width;
    const label=Math.max(...icons.map(icon=>icon.getBoundingClientRect().height-diameter));
    const dx=narrow.matches?Math.floor(width/9):Math.round(width/9);
    const x0=Math.round(width/2-(narrow.matches?0:dx/2));
    const mobile=narrow.matches;
    const gap=Math.min(height-diameter-label,Math.max(diameter+label,Math.round(height/2)));
    const steps=Math.max(1,Math.round(gap/dx));
    const dy=mobile?Math.floor(gap/steps):Math.floor(Math.min(height/4,(height-label-diameter/2)/3));
    const y0=mobile?Math.round((height-label-steps*dy)/2):dy;
    board.style.backgroundSize=dx+'px '+dy+'px';
    board.style.backgroundPosition=x0+'px '+y0+'px';
    for(const icon of icons){
      const id=icon.dataset.route.slice(2);
      const saved=desktopPositions.get(mobile+id);
      if(saved){place(icon,...saved);continue}
      const cell=mobileOrder.indexOf(id);
      const [col,row]=mobile? [1+3*(cell%3),1+steps*Math.floor(cell/3)] : layout[id];
      place(icon,(x0+(col-4)*dx)/width,(y0+(row-1)*dy-diameter/2)/height);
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
      oldLeft:icon.style.left, oldTop:icon.style.top, moved:false};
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
        desktopPositions.set(narrow.matches+drag.icon.dataset.route.slice(2),drag.position);
      } else {
        drag.icon.style.left = drag.oldLeft;
        drag.icon.style.top = drag.oldTop;
      }
    }
    drag.icon.classList.remove('moving');
    drag = null;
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

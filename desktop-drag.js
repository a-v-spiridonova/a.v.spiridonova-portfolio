function enableDesktopDrag(board) {
  if (!board) return;
  const narrow = matchMedia('(max-width:700px)');
  const mobileOrder = ['cases','about','experience','community','approach','cv'];
  const storageKey = () => narrow.matches ? 'portfolio.mobile.positions.v1' : 'portfolio.desktop.positions.v1';
  const icons = Array.from(board.querySelectorAll('.file'));
  const defaults = icons.map(icon=>[icon.style.left,icon.style.top]);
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
  function restore() {
    if(key!==storageKey()){
      key=storageKey();
      saved={};
      try {
        const data=JSON.parse(localStorage.getItem(key));
        if(data && typeof data==='object') saved=data;
      } catch {}
    }
    for (const [i,icon] of icons.entries()) {
      const pos = saved[icon.dataset.route];
      if (Array.isArray(pos) && pos.length === 2 && pos.every(Number.isFinite)) place(icon, ...pos);
      else if(narrow.matches){
        const cell=mobileOrder.indexOf(icon.dataset.route.slice(2));
        icon.style.left=(cell%3+.5)*100/3+'%';
        icon.style.top=cell<3?'0%':'50%';
      }else [icon.style.left,icon.style.top]=defaults[i];
    }
  }
  restore();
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
        saved[drag.icon.dataset.route] = drag.position;
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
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

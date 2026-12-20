function animatePeony(button) {
  if (!button) return;
  const video = button.querySelector('video');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, started = false, disposed = false;
  video.muted = true;
  const syncType = () => button.classList.toggle('final-frame',video.currentTime >= 5);
  video.addEventListener('timeupdate',syncType);
  function play() {
    started = true;
    video.play().catch(() => {
      if (!disposed && !video.error && visible) video.poster = 'assets/ivory-full.jpg?v=silk5';
    });
  }
  function update() {
    if (disposed) return;
    if (!started && reduced.matches) video.poster = 'assets/ivory-full.jpg?v=silk5';
    if (!visible || document.hidden || reduced.matches) video.pause();
    else if (!video.ended && video.paused && (started || video.readyState >= 4)) play();
  }
  function replay() {
    button.classList.remove('final-frame');
    video.currentTime = 0;
    play();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  video.addEventListener('canplaythrough', update);
  document.addEventListener('visibilitychange', update);
  observer.observe(button);
  button.addEventListener('click', replay);
  reduced.addEventListener('change', update);
  return () => {
    disposed = true;
    video.removeEventListener('timeupdate',syncType);
    observer.disconnect();
    video.removeEventListener('canplaythrough', update);
    document.removeEventListener('visibilitychange', update);
    reduced.removeEventListener('change', update);
    button.removeEventListener('click', replay);
    video.pause();
  };
}

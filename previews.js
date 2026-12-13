const clips = [...document.querySelectorAll('.preview-frame video')];
for (const video of clips) {
  const frame = video.closest('.preview-frame');
  const button = frame.querySelector('.motion-preview');
  const name = frame.closest('article').querySelector('h2').textContent;
  function showAction(playing) {
    button.classList.toggle('playing', playing);
    button.querySelector('span').textContent = playing ? 'Pause preview' : 'Play motion';
    button.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + name + ' motion preview');
  }
  button.hidden = false;
  video.addEventListener('play', () => showAction(true));
  video.addEventListener('pause', () => showAction(false));
  video.addEventListener('ended', () => showAction(false));
  button.addEventListener('click', async () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    clips.filter(other => other !== video).forEach(other => other.pause());
    if (!video.getAttribute('src')) video.src = video.dataset.source;
    if (video.ended) video.currentTime = 0;
    try {
      await video.play();
    } catch {
      showAction(false);
    }
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause();
  }).observe(frame);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clips.forEach(video => video.pause());
});

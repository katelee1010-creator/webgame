// 교실에서 준비한 17초 합성 녹음을 재생한다.
const audio = document.querySelector('#audio');
const play = document.querySelector('#play');
const seek = document.querySelector('#seek');
const clock = document.querySelector('#clock');
const bars = document.querySelector('#bars');
const levels = [21,28,30,30,30,28,27,26,23,21,21,21,20,21,20,47,85,95,100,96,86,68,61,69,66,45,24,19,21,19,19,18,19,20,22,25,27,30,28,29,28,46,67,69,84,93,95,90,80,80,73,65,48,29,28,31,29,29,28,26,26,26,23,22,21,21,19,21,21,19,22,25,24,28,29,28,26,18,7,1];
for (const level of levels) {
  const bar = document.createElement('i');
  bar.style.height = level + '%';
  bars.append(bar);
}

function pauseOrPlay() {
  if (audio.paused) {
    audio.volume = 0.68;
    audio.play().catch(() => {
      document.querySelector('.filename span').textContent = '녹음 파일을 열 수 없다.';
    });
  } else {
    audio.pause();
  }
}
function updateClock() {
  const position = audio.currentTime;
  clock.textContent = '00:' + String(Math.floor(position)).padStart(2, '0') + ' / 00:17';
  seek.value = position;
  seek.setAttribute('aria-valuetext', Math.floor(position) + '초');
  Array.from(bars.children).forEach((bar,i) => {
    bar.classList.toggle('played', i < position * levels.length / 17);
  });
}
function showPlayIcon() {
  play.classList.toggle('playing', !audio.paused);
  play.setAttribute('aria-label', audio.paused ? '녹음 재생' : '녹음 일시 정지');
  play.title = play.getAttribute('aria-label');
}
function resetAudio() {
  audio.pause();
  audio.currentTime = 0;
  updateClock();
}

play.onclick = pauseOrPlay;
audio.ontimeupdate = updateClock;
audio.onplay = showPlayIcon;
audio.onpause = showPlayIcon;
seek.oninput = () => { audio.currentTime = Number(seek.value); };
showPlayIcon();

// A와 B 키로 화면에 보이는 선택지를 실행한다.
document.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || document.querySelector('dialog[open]')) return;
  if (e.code === 'KeyA') document.querySelector('[data-key="A"]')?.click();
  if (e.code === 'KeyB') document.querySelector('[data-key="B"]')?.click();
});


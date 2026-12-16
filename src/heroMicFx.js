// Mikrofon besar Laman Utama: cincin orbit warna BICARA berpusing.

const COLORS = ['#d8182a', '#f0a81c', '#1f62dc', '#a823b8', '#f07a1a', '#12a04a'];

const CSS = `
.sx-mic-hero{position:relative}
.sx-mic-hero .mic-img-wrap{z-index:2}
.gx-orbit{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:1;
  transform:rotateX(68deg);transform-style:preserve-3d}
.gx-orbit-in{position:absolute;inset:0;border-radius:50%;border:2px dashed rgba(255,213,74,.45);animation:gxSpin 14s linear infinite}
.gx-orbit-in i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--c);
  box-shadow:0 0 10px var(--c),0 0 20px var(--c);transform:rotate(var(--a)) translateX(calc(var(--r) * 1px))}
@keyframes gxSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.gx-orbit-in{animation:none!important}}
`;



export function setupHeroMicFx() {
  const hero = document.querySelector('.sx-mic-hero');
  if (!hero || hero.dataset.gx) return;
  hero.dataset.gx = '1';
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const orbit = document.createElement('div');
  orbit.className = 'gx-orbit';
  orbit.setAttribute('aria-hidden', 'true');
  orbit.innerHTML = `<div class="gx-orbit-in">${COLORS.map((c, i) => `<i style="--c:${c};--a:${i * 60}deg;--r:0"></i>`).join('')}</div>`;
  hero.prepend(orbit);
  const setOrbit = () => {
    const r = orbit.clientWidth / 2;
    orbit.querySelectorAll('i').forEach((i) => i.style.setProperty('--r', r));
  };
  setOrbit();
  window.addEventListener('resize', setOrbit);
  requestAnimationFrame(setOrbit);
}

// Mikrofon besar Laman Utama: galaksi berpusing di belakang, cincin orbit warna
// BICARA. Galaksi berwarna keemasan.

const COLORS = ['#d8182a', '#f0a81c', '#1f62dc', '#a823b8', '#f07a1a', '#12a04a'];

const CSS = `
.sx-mic-hero{position:relative}
.sx-mic-hero .mic-img-wrap{z-index:2}
.gx-canvas{position:absolute;left:50%;top:50%;width:300%;aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:0;
  -webkit-mask-image:radial-gradient(closest-side,#000 62%,transparent 100%);mask-image:radial-gradient(closest-side,#000 62%,transparent 100%)}
.gx-orbit{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:1;
  transform:rotateX(68deg);transform-style:preserve-3d}
.gx-orbit-in{position:absolute;inset:0;border-radius:50%;border:2px dashed rgba(255,213,74,.45);animation:gxSpin 14s linear infinite}
.gx-orbit-in i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--c);
  box-shadow:0 0 10px var(--c),0 0 20px var(--c);transform:rotate(var(--a)) translateX(calc(var(--r) * 1px))}
@keyframes gxSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.gx-orbit-in{animation:none!important}}
`;

function galaxy(canvas, reduced) {
  const ctx = canvas.getContext('2d');
  const N = 1500;
  const ARMS = 3;
  const pal = ['#fffaf0', '#fff1c4', '#ffe08a', '#ffd54a', '#f5b82e', '#e89b1c', '#c97a12'];
  const stars = Array.from({ length: N }, () => {
    const r = Math.random() ** 0.75;
    const arm = Math.floor(Math.random() * ARMS);
    const spread = (Math.random() - 0.5) * (0.55 - r * 0.25);
    return {
      r,
      a: (arm / ARMS) * Math.PI * 2 + r * 4.2 + spread,
      s: 0.7 + Math.random() * 2 * (1 - r * 0.45),
      neb: Math.random() < 0.16 ? ['#ffcf4a', '#f2a41f', '#ffe39a', '#d98a14'][Math.floor(Math.random() * 4)] : null,
      c: pal[Math.min(pal.length - 1, Math.floor(r * pal.length + Math.random() * 1.5))],
      tw: Math.random() * Math.PI * 2,
    };
  });
  const dust = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.2 + 0.3, tw: Math.random() * 6 }));
  let w = 0;
  let h = 0;
  let dpr = 1;
  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  };
  size();
  window.addEventListener('resize', size);

  const draw = (t) => {
    if (!w) size();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const R = w * 0.48;
    const tilt = 0.5; // leperkan cakera galaksi
    ctx.globalCompositeOperation = 'lighter';
    // bintang latar berkelip
    dust.forEach((d) => {
      ctx.globalAlpha = 0.25 + 0.35 * Math.sin(t * 0.002 + d.tw) ** 2;
      ctx.fillStyle = '#ffe9b0';
      ctx.fillRect(d.x * w, d.y * h, d.s, d.s);
    });
    // teras bercahaya
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.42);
    g.addColorStop(0, 'rgba(255,240,200,.85)');
    g.addColorStop(0.35, 'rgba(255,170,90,.35)');
    g.addColorStop(1, 'rgba(255,170,40,0)');
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, tilt);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // lengan lingkaran (bahagian dalam berpusing lebih laju)
    stars.forEach((st) => {
      const ang = st.a + t * 0.00022 * (1.4 / (0.35 + st.r));
      const x = cx + Math.cos(ang) * st.r * R;
      const y = cy + Math.sin(ang) * st.r * R * tilt;
      if (st.neb) {
        ctx.globalAlpha = 0.07;
        ctx.fillStyle = st.neb;
        ctx.beginPath();
        ctx.arc(x, y, 9 + st.s * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = (0.55 + 0.45 * Math.sin(t * 0.003 + st.tw) ** 2) * (1 - st.r * 0.45);
      ctx.fillStyle = st.c;
      ctx.beginPath();
      ctx.arc(x, y, st.s, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  if (reduced) {
    draw(0);
    return;
  }
  const loop = (t) => {
    if (canvas.offsetParent && !document.hidden) draw(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}


export function setupHeroMicFx() {
  const hero = document.querySelector('.sx-mic-hero');
  if (!hero || hero.dataset.gx) return;
  hero.dataset.gx = '1';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const canvas = document.createElement('canvas');
  canvas.className = 'gx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const orbit = document.createElement('div');
  orbit.className = 'gx-orbit';
  orbit.setAttribute('aria-hidden', 'true');
  orbit.innerHTML = `<div class="gx-orbit-in">${COLORS.map((c, i) => `<i style="--c:${c};--a:${i * 60}deg;--r:0"></i>`).join('')}</div>`;
  hero.prepend(canvas, orbit);
  const setOrbit = () => {
    const r = orbit.clientWidth / 2;
    orbit.querySelectorAll('i').forEach((i) => i.style.setProperty('--r', r));
  };
  setOrbit();
  window.addEventListener('resize', setOrbit);
  requestAnimationFrame(() => { galaxy(canvas, reduced); setOrbit(); });
}

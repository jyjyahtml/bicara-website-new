// Mikrofon besar Laman Utama: galaksi berpusing di belakang, cincin orbit warna
// BICARA, dan suara "Selamat datang, pengguna BICARA!" (Web Speech API).

const COLORS = ['#d8182a', '#f0a81c', '#1f62dc', '#a823b8', '#f07a1a', '#12a04a'];
const GREETING = 'Selamat datang, pengguna BICARA!';
const SKEY = 'bicara-sambutan';

const CSS = `
.sx-mic-hero{position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sx-mic-hero:focus-visible{outline:3px solid #ffd54a;outline-offset:8px;border-radius:24px}
.sx-mic-hero .mic-img-wrap{z-index:2}
.gx-canvas{position:absolute;left:50%;top:50%;width:300%;aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:0;
  -webkit-mask-image:radial-gradient(closest-side,#000 62%,transparent 100%);mask-image:radial-gradient(closest-side,#000 62%,transparent 100%)}
.gx-orbit{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:1;
  transform:rotateX(68deg);transform-style:preserve-3d}
.gx-orbit-in{position:absolute;inset:0;border-radius:50%;border:2px dashed rgba(255,213,74,.45);animation:gxSpin 14s linear infinite}
.gx-orbit-in i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--c);
  box-shadow:0 0 10px var(--c),0 0 20px var(--c);transform:rotate(var(--a)) translateX(calc(var(--r) * 1px))}
.gx-bubble{position:absolute;left:50%;bottom:calc(100% - 6px);translate:-50% 0;z-index:5;white-space:nowrap;
  background:#fff;color:#163f9e;border:3px solid #ffd54a;border-radius:999px;padding:9px 16px;font:800 clamp(13px,1.6vw,16px)/1.1 'Baloo 2','Nunito',sans-serif;
  box-shadow:0 10px 24px rgba(0,10,40,.35);opacity:0;transform:translateY(10px) scale(.8);transition:opacity .3s,transform .35s cubic-bezier(.3,1.6,.5,1);pointer-events:none}
.gx-bubble:after{content:"";position:absolute;left:50%;top:100%;width:14px;height:14px;background:#fff;border-right:3px solid #ffd54a;border-bottom:3px solid #ffd54a;
  transform:translate(-50%,-8px) rotate(45deg)}
.sx-mic-hero.talk .gx-bubble{opacity:1;transform:none}
.sx-mic-hero.talk .mic-float{animation:gxTalk .32s ease-in-out infinite}
.sx-mic-hero.talk .mic-aura{animation-duration:.6s}
.gx-play{position:absolute;right:-6px;bottom:14%;z-index:4;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:16px;
  background:linear-gradient(145deg,#ffd54a,#ff9f1c);border:2px solid #fff;box-shadow:0 4px 0 #c97800,0 8px 16px rgba(0,0,0,.3);animation:gxPing 2.4s ease-in-out infinite}
.sx-mic-hero.talk .gx-play{animation:none;opacity:.6}
@keyframes gxSpin{to{transform:rotate(360deg)}}
@keyframes gxTalk{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.035)}}
@keyframes gxPing{0%,70%,100%{transform:scale(1)}80%{transform:scale(1.18)}90%{transform:scale(.95)}}
@media (prefers-reduced-motion:reduce){.gx-orbit-in,.gx-play,.sx-mic-hero.talk .mic-float{animation:none!important}}
`;

function galaxy(canvas, reduced) {
  const ctx = canvas.getContext('2d');
  const N = 1500;
  const ARMS = 3;
  const pal = ['#ffffff', '#ffe7a3', '#ffd54a', '#ff8fc7', '#a970ff', '#6fb6ff', '#4fe0ff'];
  const stars = Array.from({ length: N }, () => {
    const r = Math.random() ** 0.75;
    const arm = Math.floor(Math.random() * ARMS);
    const spread = (Math.random() - 0.5) * (0.55 - r * 0.25);
    return {
      r,
      a: (arm / ARMS) * Math.PI * 2 + r * 4.2 + spread,
      s: 0.7 + Math.random() * 2 * (1 - r * 0.45),
      neb: Math.random() < 0.16 ? ['#7a4dff', '#3f8cff', '#ff5fb0', '#2fd3ff'][Math.floor(Math.random() * 4)] : null,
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
      ctx.fillStyle = '#cfe6ff';
      ctx.fillRect(d.x * w, d.y * h, d.s, d.s);
    });
    // teras bercahaya
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.42);
    g.addColorStop(0, 'rgba(255,240,200,.85)');
    g.addColorStop(0.35, 'rgba(255,170,90,.35)');
    g.addColorStop(1, 'rgba(120,80,255,0)');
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

function pickVoice() {
  const vs = window.speechSynthesis.getVoices();
  return vs.find((v) => /^ms/i.test(v.lang)) || vs.find((v) => /^id/i.test(v.lang)) || null;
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

  const bubble = document.createElement('div');
  bubble.className = 'gx-bubble';
  bubble.setAttribute('aria-hidden', 'true');
  bubble.textContent = '👋 Selamat datang, Pengguna BICARA!';
  const play = document.createElement('span');
  play.className = 'gx-play';
  play.setAttribute('aria-hidden', 'true');
  play.textContent = '🔊';
  hero.append(bubble, play);

  hero.setAttribute('role', 'button');
  hero.setAttribute('tabindex', '0');
  hero.setAttribute('aria-label', 'Dengar ucapan selamat datang BICARA');

  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let hideTimer = null;
  const say = () => {
    hero.classList.add('talk');
    clearTimeout(hideTimer);
    if (!canSpeak) {
      hideTimer = setTimeout(() => hero.classList.remove('talk'), 2600);
      return;
    }
    const s = window.speechSynthesis;
    s.cancel();
    const u = new SpeechSynthesisUtterance(GREETING);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'ms-MY';
    u.rate = 0.95;
    u.pitch = 1.35;
    u.volume = 1;
    const end = () => {
      window.dispatchEvent(new CustomEvent('bicara:duck', { detail: false }));
      hideTimer = setTimeout(() => hero.classList.remove('talk'), 600);
    };
    u.onend = end;
    u.onerror = end;
    window.dispatchEvent(new CustomEvent('bicara:duck', { detail: true }));
    s.speak(u);
    hideTimer = setTimeout(end, 6000); // jaminan jika onend tidak dipanggil
  };
  if (canSpeak) window.speechSynthesis.getVoices();

  hero.addEventListener('click', say);
  hero.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); say(); }
  });

  // Sambutan automatik sekali setiap sesi, selepas interaksi pertama di Laman Utama
  let done = false;
  try { done = sessionStorage.getItem(SKEY) === '1'; } catch (e) { /* abaikan */ }
  const first = (e) => {
    if (done) return;
    if (hero.contains(e.target)) { done = true; return; }
    if (!hero.offsetParent) return; // bukan di Laman Utama
    done = true;
    try { sessionStorage.setItem(SKEY, '1'); } catch (er) { /* abaikan */ }
    setTimeout(say, 250);
  };
  ['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, first, { capture: true }));
}

// Logo mikrofon BICARA (dilukis semula sebagai SVG supaya tulisan tajam pada semua saiz)
// digabungkan dengan logo teks BICARA di bar navigasi, serta versi besar di Laman Utama.

// Warna jalur ikut warna jubah watak formula.
const BARS = [
  { l: 'B', w: 'Beri Pendapat', c: '#d8182a', d: '#8c0a14', ink: '#fff' },
  { l: 'I', w: 'Idea Utama', c: '#f0a81c', d: '#a86a04', ink: '#1d2470' },
  { l: 'C', w: 'Contoh', c: '#1f62dc', d: '#13308c', ink: '#fff' },
  { l: 'A', w: 'Alasan', c: '#a823b8', d: '#5c1080', ink: '#fff' },
  { l: 'R', w: 'Rumusan', c: '#f5c623', d: '#c08308', ink: '#1d2470' },
  { l: 'A', w: 'Ayat Penghubung', c: '#12a04a', d: '#09662f', ink: '#fff' },
];

let uid = 0;

export function micSVG({ words = false } = {}) {
  uid += 1;
  const id = `mic${uid}`;
  const bars = BARS.map((b, i) => {
    const y = 104 + i * 21;
    return `<g class="mic-bar" style="--i:${i}">
      <rect x="58" y="${y}" width="84" height="18" rx="5" fill="url(#${id}b${i})" stroke="rgba(255,255,255,.55)" stroke-width="1"/>
      <rect x="58" y="${y}" width="84" height="7" rx="4" fill="rgba(255,255,255,.28)"/>
      <text x="${words ? 66 : 70}" y="${y + 14}" font-size="${words ? 13.5 : 15}" fill="${b.ink}" class="mic-letter">${b.l}</text>
      ${words ? `<text x="79" y="${y + 13}" font-size="${Math.min(7.6, 58 / (b.w.length * 0.5)).toFixed(2)}" fill="${b.ink}" class="mic-word">${b.w}</text>` : `<path d="M126 ${y + 5} l8 4 -8 4z" fill="${b.ink}" opacity=".9"/>`}
    </g>`;
  }).join('');
  const grads = BARS.map((b, i) => `<linearGradient id="${id}b${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.c}"/><stop offset="1" stop-color="${b.d}"/></linearGradient>`).join('');
  return `<svg class="mic-svg" viewBox="0 0 200 270" role="img" aria-label="Logo mikrofon BICARA: B, I, C, A, R, A">
  <defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".35" stop-color="#ffc21a"/><stop offset=".7" stop-color="#c08308"/><stop offset="1" stop-color="#ffe36e"/></linearGradient>
    <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3f9e"/><stop offset="1" stop-color="#071a52"/></linearGradient>
    <radialGradient id="${id}glow"><stop offset="0" stop-color="#ffd54a" stop-opacity=".75"/><stop offset=".55" stop-color="#4fc3ff" stop-opacity=".25"/><stop offset="1" stop-color="#4fc3ff" stop-opacity="0"/></radialGradient>
    <pattern id="${id}dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.7" fill="#0a2160" opacity=".55"/></pattern>
    <linearGradient id="${id}shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="${id}clip"><rect x="50" y="14" width="100" height="228" rx="50"/></clipPath>
    ${grads}
  </defs>
  <circle class="mic-glow" cx="100" cy="135" r="98" fill="url(#${id}glow)"/>
  <g class="mic-wave mic-wave-l" stroke="#ffd54a" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M30 118 q-10 17 0 34"/><path d="M18 108 q-16 27 0 54" opacity=".75"/><path d="M6 98 q-22 37 0 74" opacity=".5"/>
  </g>
  <g class="mic-wave mic-wave-r" stroke="#ffd54a" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M170 118 q10 17 0 34"/><path d="M182 108 q16 27 0 54" opacity=".75"/><path d="M194 98 q22 37 0 74" opacity=".5"/>
  </g>
  <g class="mic-body">
    <path d="M36 128 V96 a64 64 0 0 1 128 0 V128" fill="none" stroke="url(#${id}g)" stroke-width="7" stroke-linecap="round"/>
    <rect x="24" y="104" width="22" height="50" rx="10" fill="url(#${id}n)" stroke="url(#${id}g)" stroke-width="4"/>
    <rect x="154" y="104" width="22" height="50" rx="10" fill="url(#${id}n)" stroke="url(#${id}g)" stroke-width="4"/>
    <rect x="50" y="14" width="100" height="228" rx="50" fill="url(#${id}n)" stroke="url(#${id}g)" stroke-width="6"/>
    <g clip-path="url(#${id}clip)">
      <rect x="50" y="14" width="100" height="58" fill="url(#${id}g)"/>
      <rect x="50" y="14" width="100" height="58" fill="url(#${id}dots)"/>
      <rect class="mic-shine" x="10" y="10" width="40" height="240" fill="url(#${id}shine)" transform="skewX(-18)"/>
    </g>
    <rect x="48" y="70" width="104" height="28" rx="7" fill="#06143d" stroke="url(#${id}g)" stroke-width="3"/>
    <text x="100" y="91" text-anchor="middle" font-size="21" fill="#fff" class="mic-title">BICARA</text>
    ${bars}
    <rect x="46" y="232" width="108" height="10" rx="5" fill="url(#${id}g)"/>
  </g>
  <rect x="92" y="242" width="16" height="14" fill="url(#${id}g)"/>
  <ellipse cx="100" cy="260" rx="46" ry="8" fill="url(#${id}g)"/>
  <ellipse cx="100" cy="258" rx="30" ry="3.5" fill="#fff" opacity=".4"/>
</svg>`;
}

const LOGO_SRC = 'assets/logo-mikrofon-bicara.webp';

// Logo mikrofon asal (gambar) dengan lapisan animasi: jalur menyala ikut giliran, kilauan, cahaya.
export function micImage() {
  const flashes = [0, 1, 2, 3, 4, 5].map((i) => `<span class="mic-flash" style="--i:${i};top:${(30.8 + i * 7.45).toFixed(2)}%"></span>`).join('');
  return `<span class="mic-img-wrap"><span class="mic-aura"></span><span class="mic-float"><img class="mic-img" src="${LOGO_SRC}" alt="Logo mikrofon BICARA: B, I, C, A, R, A" draggable="false">${flashes}<span class="mic-gleam" style="-webkit-mask-image:url(${LOGO_SRC});mask-image:url(${LOGO_SRC})"></span></span></span>`;
}

const CSS = `
.mic-img-wrap{position:relative;display:block;width:100%;height:100%}
.mic-aura{position:absolute;left:50%;top:52%;width:120%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(255,213,74,.55),rgba(79,195,255,.2) 45%,transparent 70%);animation:micGlow 2.4s ease-in-out infinite}
.mic-float{position:absolute;inset:0;animation:micBob 3.2s ease-in-out infinite;transform-origin:50% 95%}
.mic-img{display:block;width:100%;height:100%;object-fit:contain;user-select:none;filter:drop-shadow(0 6px 10px rgba(0,8,40,.45))}
.mic-flash{position:absolute;left:34.7%;width:32.3%;height:6.6%;border-radius:999px;pointer-events:none;mix-blend-mode:screen;
  background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.35));opacity:0;animation:micFlash 3.6s ease-in-out infinite;animation-delay:calc(var(--i) * .3s)}
.mic-gleam{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.8) 50%,transparent 60%);background-size:300% 100%;animation:micGleam 3.8s ease-in-out infinite}
@keyframes micFlash{0%,14%,100%{opacity:0}5%{opacity:.75}}
@keyframes micGleam{0%,35%{background-position:120% 0}75%,100%{background-position:-20% 0}}

.mic-svg{display:block;width:100%;height:100%;overflow:visible}
.mic-svg text{font-family:"Baloo 2","Fredoka",system-ui,sans-serif;font-weight:800}
.mic-title{letter-spacing:.06em;paint-order:stroke;stroke:#0a2160;stroke-width:1px}
.mic-word{font-weight:800;letter-spacing:.01em}
.mic-glow{transform-origin:100px 135px;animation:micGlow 2.4s ease-in-out infinite}
.mic-wave{animation:micWave 1.6s ease-in-out infinite}
.mic-wave-l{transform-origin:40px 135px}.mic-wave-r{transform-origin:160px 135px;animation-delay:.8s}
.mic-body{transform-origin:100px 250px;animation:micBob 3.2s ease-in-out infinite}
.mic-bar{transform-box:fill-box;transform-origin:center;animation:micBar 3.6s ease-in-out infinite;animation-delay:calc(var(--i) * .3s)}
.mic-shine{animation:micShine 3.6s ease-in-out infinite}

/* Logo di bar navigasi */
body.site-fx header .brand{display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px;text-decoration:none}
body.site-fx header .sx-brand-text small{margin-top:2px}
.sx-brand-text{display:flex;flex-direction:column;line-height:1}
.sx-mic{position:relative;width:48px;height:64px;flex:none;transition:transform .45s cubic-bezier(.3,1.6,.5,1);transform-origin:30% 15%;z-index:60}
.brand:hover .sx-mic,.brand:focus-visible .sx-mic{transform:scale(2.6) translateY(14px);filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}
.brand:hover .sx-mic .mic-img,.brand:focus-visible .sx-mic .mic-img{animation:micWiggle .6s ease-in-out}

/* Logo besar di Laman Utama */
.sx-mic-hero{width:clamp(170px,20vw,240px);aspect-ratio:496/673;margin:0 auto 10px;filter:drop-shadow(0 18px 30px rgba(0,10,40,.5))}

@keyframes micGlow{50%{transform:scale(1.12);opacity:.75}}
@keyframes micWave{0%,100%{opacity:.25;transform:scale(.85)}50%{opacity:1;transform:scale(1.08)}}
@keyframes micBob{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-3px) rotate(-.7deg)}75%{transform:translateY(-2px) rotate(.7deg)}}
@keyframes micBar{0%,12%,100%{transform:none;filter:none}5%{transform:scale(1.1,1.12);filter:brightness(1.35) drop-shadow(0 0 6px #fff)}}
@keyframes micShine{0%,40%{transform:skewX(-18deg) translateX(-60px)}80%,100%{transform:skewX(-18deg) translateX(200px)}}
@keyframes micWiggle{25%{transform:rotate(-8deg)}50%{transform:rotate(7deg)}75%{transform:rotate(-3deg)}}
@media (max-width:760px){.sx-mic{width:36px;height:48px}.brand:hover .sx-mic{transform:scale(2.2) translateY(12px)}}
@media (prefers-reduced-motion:reduce){.mic-svg *,.mic-img-wrap,.mic-img-wrap *{animation:none!important}}
`;

export function setupLogoFx() {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const brand = document.querySelector('header .brand');
  if (brand && !brand.querySelector('.sx-mic')) {
    const text = document.createElement('span');
    text.className = 'sx-brand-text';
    [...brand.childNodes].forEach((n) => text.appendChild(n));
    const mic = document.createElement('span');
    mic.className = 'sx-mic';
    mic.innerHTML = micImage();
    brand.append(mic, text);
  }

  const heading = document.querySelector('.objective-showcase .heading');
  if (heading && !heading.querySelector('.sx-mic-hero')) {
    const big = document.createElement('div');
    big.className = 'sx-mic-hero';
    big.innerHTML = micImage();
    heading.prepend(big);
  }
}

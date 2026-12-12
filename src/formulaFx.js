// Lapisan animasi "hidup" untuk bahagian Formula BICARA: watak anime terapung, aura, kilauan,
// komet pada laluan aliran, dan pentas watak bertenaga pada halaman butiran.

// Warna diambil daripada pakaian/jubah setiap watak anime asal.
const THEMES = {
  B: { a: '#d8182a', b: '#ffd23f', d: '#8c0a14', ink: '#ffffff', glow: 'rgba(225,30,45,.55)' },   // jubah merah
  I: { a: '#f0a81c', b: '#fff0a0', d: '#a86a04', ink: '#1d2470', glow: 'rgba(240,170,30,.6)' },   // jubah emas
  C: { a: '#1f62dc', b: '#8fd8ff', d: '#13308c', ink: '#ffffff', glow: 'rgba(40,110,230,.55)' },  // jubah biru
  A1: { a: '#a823b8', b: '#dd8cff', d: '#5c1080', ink: '#ffffff', glow: 'rgba(170,40,190,.55)' }, // jubah ungu
  R: { a: '#f5c623', b: '#fff5a8', d: '#c08308', ink: '#1d2470', glow: 'rgba(245,200,40,.6)' },   // jubah kuning emas
  A2: { a: '#12a04a', b: '#a6f56a', d: '#09662f', ink: '#ffffff', glow: 'rgba(20,170,80,.55)' },  // jubah hijau
};

const CSS = `
/* ---------- Kad watak ---------- */
body.fx #formula .anime-formula-grid{gap:clamp(18px,2.4vw,30px)!important;padding-top:26px}
body.fx #formula .anime-formula-card{overflow:visible!important;padding-top:16px}
body.fx #formula .anime-formula-card:before{display:none!important}
body.fx #formula .anime-frame{overflow:visible!important;isolation:isolate;
  background:radial-gradient(120% 90% at 50% 100%,var(--fx-a) 0%,transparent 55%),
             radial-gradient(90% 70% at 50% 20%,#1d4fb8 0%,#0a1f5c 70%,#06143d 100%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.25),inset 0 -30px 50px -20px var(--fx-glow),0 14px 30px rgba(6,30,80,.28)!important}
body.fx #formula .anime-frame:after{display:none!important}
.fx-clip{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:0;pointer-events:none}
.fx-rays{position:absolute;left:50%;top:58%;width:240%;aspect-ratio:1;translate:-50% -50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.16) 0 8deg,transparent 8deg 22deg);
  -webkit-mask:radial-gradient(circle,#000 0 22%,transparent 52%);mask:radial-gradient(circle,#000 0 22%,transparent 52%);
  animation:fxSpin 18s linear infinite}
.fx-aura{position:absolute;left:50%;top:60%;width:78%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;
  background:conic-gradient(from 0deg,var(--fx-a),var(--fx-b),transparent 40%,var(--fx-a) 60%,var(--fx-b),transparent 90%,var(--fx-a));
  filter:blur(18px);opacity:.75;animation:fxSpin 7s linear infinite,fxPulse 3.2s ease-in-out infinite}
.fx-ground{position:absolute;left:50%;bottom:10px;width:56%;height:16px;translate:-50% 0;border-radius:50%;
  background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent);animation:fxShadow 3.4s ease-in-out infinite;z-index:1}
.fx-spark{position:absolute;z-index:3;color:var(--fx-b);font-size:var(--s,14px);line-height:1;pointer-events:none;
  text-shadow:0 0 8px var(--fx-b),0 0 16px var(--fx-a);animation:fxTwinkle var(--d,2.4s) ease-in-out var(--dl,0s) infinite}
.fx-shine{position:absolute;inset:-40% -80%;background:linear-gradient(100deg,transparent 42%,rgba(255,255,255,.55) 50%,transparent 58%);
  translate:-60% 0;opacity:0}
.fx-char{position:absolute;inset:0 0 6px;z-index:2;display:flex;align-items:flex-end;justify-content:center;
  animation:fxFloat 3.4s ease-in-out infinite;transform-origin:50% 100%}
body.fx #formula .fx-char img{position:relative;width:auto!important;height:112%!important;max-width:118%;padding:0!important;
  object-fit:contain;transform-origin:50% 100%;
  filter:drop-shadow(0 0 2px #fff) drop-shadow(0 10px 14px rgba(0,10,40,.45))!important;
  transition:transform .55s cubic-bezier(.3,1.6,.5,1),filter .4s!important}
body.fx #formula .anime-formula-card:hover .fx-char img,
body.fx #formula .anime-formula-card:focus-visible .fx-char img{
  transform:translateY(-22px) scale(1.12) rotate(-2deg)!important;
  filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 22px var(--fx-glow)) drop-shadow(0 24px 18px rgba(0,10,40,.4))!important}
body.fx #formula .anime-formula-card:hover .fx-char{animation:fxHop .9s cubic-bezier(.3,1.5,.5,1)}
body.fx #formula .anime-formula-card:hover .fx-aura{opacity:1;animation-duration:2.4s,1.2s}
body.fx #formula .anime-formula-card:hover .fx-rays{animation-duration:5s}
body.fx #formula .anime-formula-card:hover .fx-shine{animation:fxSweep 1s ease forwards}
body.fx #formula .anime-formula-card:hover .fx-spark{animation-duration:.9s}
body.fx #formula .anime-formula-card:nth-child(2) .fx-char{animation-delay:-.6s}
body.fx #formula .anime-formula-card:nth-child(3) .fx-char{animation-delay:-1.3s}
body.fx #formula .anime-formula-card:nth-child(4) .fx-char{animation-delay:-2s}
body.fx #formula .anime-formula-card:nth-child(5) .fx-char{animation-delay:-2.6s}
body.fx #formula .anime-formula-card:nth-child(6) .fx-char{animation-delay:-.3s}
body.fx #formula .tap-hint{top:10px;bottom:auto!important;left:auto!important;right:10px;transform:none!important;z-index:4;
  background:rgba(255,255,255,.92)!important;opacity:0;translate:0 -6px;transition:opacity .25s,translate .25s}
body.fx #formula .anime-formula-card:hover .tap-hint,body.fx #formula .anime-formula-card:focus-visible .tap-hint{opacity:1;translate:0 0}
body.fx #formula .anime-letter{position:relative;z-index:5;margin-top:-30px!important;
  background:linear-gradient(180deg,#fff6b0,var(--fx-b) 45%,#ffb800)!important}
body.fx #formula .anime-formula-card:hover .anime-letter{animation:fxBadge .7s cubic-bezier(.3,1.8,.5,1)!important}

/* ---------- Tajuk ---------- */
body.fx #formula .heading h2{background:linear-gradient(90deg,#0b4fb3,#1a8cff,#ffb800,#ff5a7a,#1a8cff,#0b4fb3);background-size:300% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;animation:fxText 7s linear infinite}

/* ---------- Aliran langkah ---------- */
.fx-comet{fill:#fff;filter:drop-shadow(0 0 8px #ffd43b) drop-shadow(0 0 20px #41c7ff) drop-shadow(0 0 30px #ffd43b)}
.fx-trail{fill:#ffd43b;opacity:.55}

/* langkah: kad kaca gelap berwarna, avatar anime timbul di atas */
body.fx #formula .formula-flow-step{overflow:visible!important;padding:40px 12px 14px!important;min-height:132px!important;
  border:1.5px solid color-mix(in srgb,var(--fx-a) 75%,#fff)!important;color:#fff!important;
  background:linear-gradient(160deg,color-mix(in srgb,var(--fx-a) 38%,#0b2a72) 0%,#0a2160 70%)!important;
  box-shadow:0 14px 28px rgba(0,8,40,.45),inset 0 1px rgba(255,255,255,.35),inset 0 -18px 30px -18px var(--fx-glow)!important;
  transition:scale .45s cubic-bezier(.3,1.6,.5,1),box-shadow .35s,border-color .35s,translate .45s cubic-bezier(.3,1.6,.5,1)!important}
body.fx #formula .formula-flow-step:after{display:none!important}
body.fx #formula .formula-flow-step .flow-step-top{position:absolute;inset:8px 10px auto;width:auto}
body.fx #formula .formula-flow-step .flow-number{color:rgba(255,255,255,.75)!important;font-size:9.5px;letter-spacing:.08em}
body.fx #formula .formula-flow-step .flow-step-name{color:#fff!important;font-size:15px;font-weight:900;text-shadow:0 2px 6px rgba(0,0,0,.35)}
body.fx #formula .formula-flow-step .flow-step-hint{color:var(--fx-b)!important;font-size:11px;font-weight:800;letter-spacing:.04em}
body.fx #formula .formula-flow-step strong{position:absolute;right:-12px;bottom:-12px;width:42px!important;height:42px!important;font-size:23px!important;border-radius:14px!important;
  background:linear-gradient(160deg,#fff7b8,var(--fx-b) 50%,color-mix(in srgb,var(--fx-a) 60%,#ffb800))!important;color:#0a2a6b!important;
  box-shadow:0 4px 0 rgba(0,0,0,.25),0 0 16px var(--fx-glow)!important;z-index:3}
.fx-avatar{position:absolute;left:50%;top:-38px;translate:-50% 0;width:70px;height:70px;border-radius:50%;z-index:3;
  background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--fx-b) 55%,#fff),var(--fx-a) 70%);
  box-shadow:0 0 0 3px #fff,0 0 0 6px var(--fx-a),0 8px 18px rgba(0,0,0,.4),0 0 24px var(--fx-glow);overflow:hidden;
  animation:fxFloat 3s ease-in-out infinite}
.fx-avatar img{position:absolute;left:50%;top:var(--hy,-2%);width:var(--hw,190%);max-width:none;translate:-50% 0;pointer-events:none}
.fx-ripple{position:absolute;left:50%;top:-3px;width:70px;height:70px;translate:-50% 0;border-radius:50%;border:3px solid var(--fx-b);opacity:0;z-index:2;pointer-events:none}
body.fx #formula .formula-flow-step:nth-child(2) .fx-avatar{animation-delay:-.5s}
body.fx #formula .formula-flow-step:nth-child(3) .fx-avatar{animation-delay:-1s}
body.fx #formula .formula-flow-step:nth-child(4) .fx-avatar{animation-delay:-1.5s}
body.fx #formula .formula-flow-step:nth-child(5) .fx-avatar{animation-delay:-2s}
body.fx #formula .formula-flow-step:nth-child(6) .fx-avatar{animation-delay:-2.5s}
/* langkah aktif (komet tiba) */
body.fx #formula .formula-flow-step.fx-on,body.fx #formula .formula-flow-step:hover,body.fx #formula .formula-flow-step:focus-visible{
  scale:1.09;translate:0 -6px;border-color:var(--fx-b)!important;
  box-shadow:0 18px 36px rgba(0,8,40,.5),0 0 0 4px color-mix(in srgb,var(--fx-b) 45%,transparent),0 0 44px var(--fx-glow),inset 0 1px rgba(255,255,255,.5)!important}
body.fx #formula .formula-flow-step.fx-on .fx-avatar,body.fx #formula .formula-flow-step:hover .fx-avatar{animation:fxAvatarJump .7s cubic-bezier(.3,1.6,.5,1),fxFloat 3s ease-in-out .7s infinite}
body.fx #formula .formula-flow-step.fx-on .fx-ripple{animation:fxRipple 1s ease-out}
body.fx #formula .formula-flow-step.fx-on strong,body.fx #formula .formula-flow-step:hover strong{animation:fxBadge .7s cubic-bezier(.3,1.8,.5,1)}
body.fx #formula .formula-flow-step.fx-on .flow-mini-icon,body.fx #formula .formula-flow-step:hover .flow-mini-icon{display:inline-block;animation:fxWiggleFast .45s ease-in-out 2}
body.fx #formula .formula-flow-step.fx-done{border-color:color-mix(in srgb,var(--fx-b) 70%,#fff)!important}
/* ruang baris supaya avatar tidak bertindih (pusat baris kekal selari dengan laluan 27% / 73%) */
body.fx #formula .formula-flow-stage{min-height:470px!important}
body.fx #formula .formula-flow{grid-template-rows:215px 215px!important;row-gap:0!important;padding-top:20px!important;padding-bottom:20px!important;min-height:470px!important}
/* laluan & latar */
body.fx #formula .route-line{animation:routeTravel 4s linear infinite!important}
body.fx #formula .route-halo{animation:fxHalo 3s ease-in-out infinite}
.fx-nebula{position:absolute;inset:-20%;z-index:0;pointer-events:none;opacity:.55;
  background:radial-gradient(30% 40% at 20% 30%,rgba(120,90,255,.45),transparent 70%),radial-gradient(30% 40% at 80% 70%,rgba(40,200,255,.4),transparent 70%),radial-gradient(25% 30% at 60% 20%,rgba(255,200,60,.28),transparent 70%);
  animation:fxDrift 16s ease-in-out infinite alternate}
@keyframes fxAvatarJump{0%{transform:translateY(0)}35%{transform:translateY(-16px) scale(1.12)}65%{transform:translateY(2px) scale(.96)}100%{transform:none}}
@keyframes fxRipple{from{opacity:.9;scale:1}to{opacity:0;scale:2.2}}
@keyframes fxHalo{50%{opacity:.55}}
@keyframes fxDrift{from{transform:translate(-4%,-3%) rotate(0)}to{transform:translate(4%,3%) rotate(8deg)}}
@media (max-width:760px){
  body.fx #formula .formula-flow-stage{min-height:0!important}
  body.fx #formula .formula-flow{row-gap:50px!important;padding-top:38px!important;grid-template-rows:repeat(3,auto)!important;min-height:0!important}
  .fx-comet,.fx-trail{display:none}
  body.fx #formula .formula-flow-step .flow-number{display:none}
  body.fx #formula .formula-flow-step{padding:34px 8px 12px!important;min-height:108px!important}
  .fx-avatar,.fx-ripple{width:56px;height:56px;top:-30px}
  body.fx #formula .formula-flow-step .flow-step-name{font-size:13px}
  body.fx #formula .formula-flow-step strong{width:34px!important;height:34px!important;font-size:19px!important;right:-8px;bottom:-8px}
}

/* ---------- Pentas butiran watak ---------- */
body.fx #formula .detail-character{overflow:visible;isolation:isolate;align-self:center;height:clamp(300px,42vw,460px)!important;margin-top:40px}
body.fx #formula .detail-character:before{display:none}
.fx-stage{position:absolute;inset:-10% -6% 0;z-index:0;pointer-events:none}
.fx-stage .fx-rays{top:62%;width:150%;opacity:.9;
  background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--fx-b) 40%,transparent) 0 6deg,transparent 6deg 18deg)}
.fx-stage .fx-aura{top:60%;width:74%;filter:blur(30px);opacity:1}
.fx-ring{position:absolute;left:50%;top:64%;translate:-50% -50%;border-radius:50%;border:2px dashed color-mix(in srgb,var(--fx-b) 70%,transparent)}
.fx-ring.r1{width:78%;aspect-ratio:1;animation:fxSpin 22s linear infinite}
.fx-ring.r2{width:96%;aspect-ratio:2.6;border-style:solid;border-width:2px;border-color:color-mix(in srgb,var(--fx-a) 70%,transparent) transparent;
  animation:fxSpin 9s linear infinite reverse}
.fx-stage .fx-ground{bottom:0;width:60%;height:26px}
body.fx #formula .detail-character .fx-char{position:relative;inset:auto;height:100%;width:100%}
body.fx #formula .detail-character .fx-char img{height:108%!important;max-width:120%;
  filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 26px var(--fx-glow)) drop-shadow(0 20px 22px rgba(0,10,40,.5))!important;
  transform:translate(var(--px,0),var(--py,0)) rotate(var(--pr,0deg));transition:transform .25s ease-out!important}
.fx-enter .fx-char{animation:fxEnter .9s cubic-bezier(.25,1.5,.5,1) both,fxFloat 3.4s ease-in-out .9s infinite!important}
.fx-enter .fx-stage{animation:fxStageIn .8s ease both}
.fx-bubble{position:absolute;z-index:6;top:-34px;left:0;max-width:64%;padding:10px 16px;border-radius:18px 18px 4px 18px;
  background:#fff;color:#0a2a6b;font-weight:800;font-size:15px;line-height:1.3;box-shadow:0 10px 24px rgba(0,20,60,.35),0 0 0 3px var(--fx-b);
  animation:fxBubble .6s cubic-bezier(.3,1.7,.5,1) .55s both,fxBob 2.8s ease-in-out 1.2s infinite}
.fx-bubble:after{content:"";position:absolute;right:12px;bottom:-12px;border:8px solid transparent;border-top-color:#fff;border-right-color:#fff}
.fx-burst{position:absolute;left:50%;top:60%;width:10px;height:10px;z-index:4;pointer-events:none}
.fx-burst i{position:absolute;left:0;top:0;width:8px;height:8px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c);
  animation:fxBurst .9s cubic-bezier(.1,.8,.3,1) forwards}

/* ---------- Butang huruf ikut warna watak ---------- */
body.fx #formula .anime-letter,body.fx #formula .formula-flow-step strong,body.fx #formula #detailBadge{
  background:linear-gradient(165deg,color-mix(in srgb,var(--fx-a) 45%,#fff) 0%,var(--fx-a) 45%,var(--fx-d) 100%)!important;
  color:var(--fx-ink)!important;border:3px solid #fff!important;
  text-shadow:0 2px 0 color-mix(in srgb,var(--fx-d) 70%,transparent);
  box-shadow:0 5px 0 var(--fx-d),0 8px 16px rgba(0,10,40,.35),0 0 20px var(--fx-glow)!important}
body.fx #formula #detailBadge{transition:background .4s}
body.fx #formula #nextFormula{background:linear-gradient(165deg,color-mix(in srgb,var(--fx-a) 40%,#fff),var(--fx-a) 50%,var(--fx-d))!important;
  color:var(--fx-ink)!important;border:2px solid #fff!important;box-shadow:0 5px 0 var(--fx-d),0 0 20px var(--fx-glow)!important}
body.fx #formula #prevFormula,body.fx #formula #backFormula{border-color:var(--fx-a)!important}
body.fx #formula #formulaDetail .detail-kicker{color:var(--fx-b)!important}
body.fx #formula #formulaDetail .formula-info-card strong{color:color-mix(in srgb,var(--fx-a) 45%,#fff)!important}

@keyframes fxSpin{to{rotate:360deg}}
@keyframes fxPulse{50%{scale:1.12;opacity:1}}
@keyframes fxFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes fxShadow{0%,100%{scale:1;opacity:1}50%{scale:.78;opacity:.6}}
@keyframes fxTwinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(90deg)}}
@keyframes fxSweep{0%{translate:-60% 0;opacity:1}100%{translate:60% 0;opacity:0}}
@keyframes fxHop{0%{transform:translateY(0) scaleY(1)}20%{transform:translateY(4px) scale(1.06,.9)}55%{transform:translateY(-16px) scale(.96,1.06)}100%{transform:translateY(0)}}
@keyframes fxBadge{0%{transform:scale(1)}40%{transform:scale(1.3) rotate(-10deg)}70%{transform:scale(.92) rotate(6deg)}100%{transform:scale(1)}}
@keyframes fxText{to{background-position:300% 0}}
@keyframes fxStep{0%,14%,100%{box-shadow:none;transform:none}5%{transform:translateY(-6px) scale(1.04);box-shadow:0 0 0 4px rgba(255,212,59,.6),0 0 34px rgba(65,199,255,.7)}}
@keyframes fxWiggle{0%,14%,100%{transform:none}3%{transform:rotate(-18deg) scale(1.3)}6%{transform:rotate(14deg) scale(1.3)}9%{transform:rotate(-6deg)}}
@keyframes fxWiggleFast{0%,100%{transform:rotate(-14deg) scale(1.2)}50%{transform:rotate(14deg) scale(1.2)}}
@keyframes fxLetterPop{0%,14%,100%{transform:none}5%{transform:scale(1.18) rotate(-6deg)}}
@keyframes fxEnter{0%{opacity:0;transform:translateY(60px) scale(.6) rotate(-8deg)}60%{opacity:1}100%{transform:none}}
@keyframes fxStageIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes fxBubble{from{opacity:0;transform:scale(.3) translateY(20px)}to{opacity:1;transform:none}}
@keyframes fxBob{50%{transform:translateY(-6px)}}
@keyframes fxBurst{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}

@media (max-width:600px){.fx-bubble{font-size:13px;max-width:72%}}
@media (prefers-reduced-motion:reduce){
  body.fx #formula *,body.fx #formula *:before,body.fx #formula *:after{animation:none!important}
  .fx-comet,.fx-trail{display:none}
  body.fx #formula .formula-flow-step .flow-number{display:none}
}
`;

function themeFor(key) {
  return THEMES[key] || THEMES.B;
}

function applyTheme(el, key) {
  const t = themeFor(key);
  el.style.setProperty('--fx-a', t.a);
  el.style.setProperty('--fx-b', t.b);
  el.style.setProperty('--fx-glow', t.glow);
  el.style.setProperty('--fx-d', t.d);
  el.style.setProperty('--fx-ink', t.ink);
}

function sparkles(count, area) {
  const glyphs = ['✦', '✧', '★', '✦', '•'];
  let html = '';
  for (let i = 0; i < count; i += 1) {
    const x = 6 + Math.random() * 88;
    const y = 6 + Math.random() * (area || 70);
    const s = 9 + Math.random() * 12;
    html += `<span class="fx-spark" style="left:${x}%;top:${y}%;--s:${s}px;--d:${(1.8 + Math.random() * 2).toFixed(2)}s;--dl:${(-Math.random() * 3).toFixed(2)}s">${glyphs[i % glyphs.length]}</span>`;
  }
  return html;
}

function enhanceCards(section) {
  section.querySelectorAll('.anime-formula-card').forEach((card) => {
    const frame = card.querySelector('.anime-frame');
    const img = frame && frame.querySelector('img');
    if (!frame || !img || frame.dataset.fx) return;
    frame.dataset.fx = '1';
    applyTheme(card, card.dataset.formula);
    const clip = document.createElement('span');
    clip.className = 'fx-clip';
    clip.innerHTML = '<span class="fx-rays"></span><span class="fx-aura"></span><span class="fx-shine"></span>';
    const ground = document.createElement('span');
    ground.className = 'fx-ground';
    const char = document.createElement('span');
    char.className = 'fx-char';
    img.replaceWith(char);
    char.appendChild(img);
    frame.prepend(clip, ground);
    frame.insertAdjacentHTML('beforeend', sparkles(6, 60));
  });
}

// Pemotongan kepala bagi avatar (lebar imej & kedudukan atas)
const HEAD = { B: ['200%', '-4%'], I: ['205%', '-2%'], C: ['200%', '-3%'], A1: ['230%', '-6%'], R: ['200%', '-3%'], A2: ['240%', '-5%'] };

function enhanceSteps(section, reduced) {
  const steps = [...section.querySelectorAll('.formula-flow-step')];
  if (!steps.length || steps[0].dataset.fx) return;
  const srcFor = {};
  section.querySelectorAll('.anime-formula-card').forEach((c) => {
    const img = c.querySelector('img');
    if (img) srcFor[c.dataset.formula] = img.getAttribute('src');
  });
  steps.forEach((step) => {
    step.dataset.fx = '1';
    const key = step.dataset.formula;
    applyTheme(step, key);
    const [w, y] = HEAD[key] || ['200%', '-3%'];
    const av = document.createElement('span');
    av.className = 'fx-avatar';
    av.setAttribute('aria-hidden', 'true');
    av.style.setProperty('--hw', w);
    av.style.setProperty('--hy', y);
    if (srcFor[key]) av.innerHTML = `<img src="${srcFor[key]}" alt="">`;
    const rip = document.createElement('span');
    rip.className = 'fx-ripple';
    step.append(rip, av);
  });
  const stage = section.querySelector('.formula-flow-stage');
  if (stage && !stage.querySelector('.fx-nebula')) {
    const neb = document.createElement('div');
    neb.className = 'fx-nebula';
    stage.prepend(neb);
    const stars = document.createElement('div');
    stars.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:1';
    stars.innerHTML = sparkles(14, 92);
    stars.querySelectorAll('.fx-spark').forEach((sp) => { sp.style.color = '#fff'; sp.style.textShadow = '0 0 8px #9fe0ff'; });
    stage.prepend(stars);
  }
  if (reduced) return;

  // Nyalakan langkah tepat semasa komet melaluinya (desktop); di skrin kecil, ikut giliran.
  let active = -1;
  let last = 0;
  let timerIndex = 0;
  const setActive = (i) => {
    if (i === active) return;
    active = i;
    steps.forEach((s, j) => {
      s.classList.toggle('fx-on', j === i);
      if (j === i) s.classList.add('fx-done');
    });
    if (i === 0) steps.forEach((s, j) => { if (j) s.classList.remove('fx-done'); });
  };
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (!section.offsetParent || section.querySelector('#formulaOverview')?.hidden) return;
    if (t - last < 90) return;
    last = t;
    const comet = section.querySelector('.fx-comet');
    if (window.innerWidth <= 760 || !comet) {
      if (t - (tick.prev || 0) > 1300) { tick.prev = t; timerIndex = (timerIndex + 1) % steps.length; setActive(timerIndex); }
      return;
    }
    const c = comet.getBoundingClientRect();
    const cx = c.left + c.width / 2;
    const cy = c.top + c.height / 2;
    let best = -1;
    let bestD = 1e9;
    steps.forEach((s, j) => {
      const r = s.getBoundingClientRect();
      const d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2));
      if (d < bestD) { bestD = d; best = j; }
    });
    if (bestD < 120) setActive(best);
    else if (active >= 0) { steps[active].classList.remove('fx-on'); active = -1; }
  };
  requestAnimationFrame(tick);
}

function enhanceFlow(section) {
  const svg = section.querySelector('.flow-route');
  const path = svg && svg.querySelector('.route-line');
  if (!svg || !path || svg.dataset.fx) return;
  svg.dataset.fx = '1';
  const d = path.getAttribute('d');
  const ns = 'http://www.w3.org/2000/svg';
  const make = (r, cls, delay) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('r', r);
    c.setAttribute('class', cls);
    const m = document.createElementNS(ns, 'animateMotion');
    m.setAttribute('dur', '7.8s');
    m.setAttribute('repeatCount', 'indefinite');
    m.setAttribute('path', d);
    m.setAttribute('begin', `${delay}s`);
    m.setAttribute('rotate', 'auto');
    c.appendChild(m);
    svg.appendChild(c);
  };
  [8, 7, 6, 5, 4, 3].forEach((r, i) => make(r, 'fx-trail', -(i + 1) * 0.07));
  make(11, 'fx-comet', 0);
}

const LETTER_BY_TITLE = {
  'beri pendapat': 'B', 'idea utama': 'I', contoh: 'C', alasan: 'A1', rumusan: 'R', 'ayat penghubung': 'A2',
};

function currentDetailKey() {
  const title = (document.getElementById('detailTitle')?.textContent || '').trim().toLowerCase();
  for (const name of Object.keys(LETTER_BY_TITLE)) if (title.includes(name)) return LETTER_BY_TITLE[name];
  const badge = (document.getElementById('detailBadge')?.textContent || 'B').trim();
  return badge === 'A' ? 'A1' : badge;
}

function bubbleText() {
  const raw = (document.getElementById('detailPhrases')?.textContent || '').split(/[;,\n]/)[0].trim();
  const title = (document.getElementById('detailTitle')?.textContent || '').trim();
  return raw ? `“${raw.replace(/[.…]+$/, '')}…”` : `Jom kuasai ${title}!`;
}

function burst(host, key) {
  const t = themeFor(key);
  const b = document.createElement('span');
  b.className = 'fx-burst';
  const colors = [t.a, t.b, '#ffffff', '#ffd43b'];
  let html = '';
  for (let i = 0; i < 18; i += 1) {
    const ang = (i / 18) * Math.PI * 2;
    const dist = 110 + Math.random() * 90;
    html += `<i style="--c:${colors[i % 4]};--x:${Math.cos(ang) * dist}px;--y:${Math.sin(ang) * dist}px;animation-delay:${Math.random() * 0.15}s"></i>`;
  }
  b.innerHTML = html;
  host.appendChild(b);
  setTimeout(() => b.remove(), 1300);
}

function enhanceDetail(section, reduced) {
  const host = section.querySelector('#detailCharacter');
  if (!host) return;

  const decorate = () => {
    const img = host.querySelector(':scope > img');
    if (!img) return;
    const key = currentDetailKey();
    applyTheme(host, key);
    const detail = document.getElementById('formulaDetail');
    if (detail) applyTheme(detail, key);
    const stage = document.createElement('div');
    stage.className = 'fx-stage';
    stage.innerHTML = '<span class="fx-rays"></span><span class="fx-aura"></span><span class="fx-ring r1"></span><span class="fx-ring r2"></span><span class="fx-ground"></span>' + sparkles(9, 80);
    const char = document.createElement('div');
    char.className = 'fx-char';
    img.replaceWith(char);
    char.appendChild(img);
    host.prepend(stage);
    const bubble = document.createElement('div');
    bubble.className = 'fx-bubble';
    bubble.textContent = bubbleText();
    host.appendChild(bubble);
    host.classList.remove('fx-enter');
    void host.offsetWidth;
    host.classList.add('fx-enter');
    if (!reduced) burst(host, key);
  };

  const observer = new MutationObserver(() => {
    if (host.querySelector(':scope > img')) {
      observer.disconnect();
      decorate();
      observer.observe(host, { childList: true });
    }
  });
  observer.observe(host, { childList: true });
  decorate();

  if (reduced) return;
  const layout = section.querySelector('.detail-layout') || host;
  layout.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    host.style.setProperty('--px', `${(dx * 14).toFixed(1)}px`);
    host.style.setProperty('--py', `${(dy * 8).toFixed(1)}px`);
    host.style.setProperty('--pr', `${(dx * 4).toFixed(1)}deg`);
  }, { passive: true });
  layout.addEventListener('pointerleave', () => {
    host.style.setProperty('--px', '0px');
    host.style.setProperty('--py', '0px');
    host.style.setProperty('--pr', '0deg');
  });
}

export function setupFormulaFx(root) {
  const section = root.querySelector('#formula');
  if (!section) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  document.body.classList.add('fx');
  enhanceCards(section);
  enhanceFlow(section);
  enhanceSteps(section, reduced);
  enhanceDetail(section, reduced);
}

// Nota Bertema: halaman pilihan tema yang lebih hidup, dan ruang tema (panel nota) yang
// berwarna ikut tema, dengan langkah B-I-C-A-R-A ikut warna watak dan calon berwarna.

const THEMES = [
  { c: '#13b89a', e: '🩺' },
  { c: '#e0344c', e: '🇲🇾' },
  { c: '#f08a12', e: '🏮' },
  { c: '#22b14c', e: '🌿' },
  { c: '#e8a600', e: '💰' },
  { c: '#2f6ff0', e: '🎓' },
];
const BICARA = ['#d8182a', '#f0a81c', '#1f62dc', '#a823b8', '#f07a1a', '#12a04a'];
const CALON = { A: '#ff4757', B: '#f0a81c', C: '#22b8ff', D: '#a970ff', E: '#1fd18a', F: '#ff8f3a' };

const CSS = `
/* ===== Halaman pilihan tema ===== */
body.site-fx #nota{position:relative;isolation:isolate}
.nx-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.nx-bg i{position:absolute;width:var(--s);aspect-ratio:1;border-radius:50%;background:var(--c);opacity:.16;filter:blur(40px);animation:nxDrift var(--d) ease-in-out infinite alternate}
body.site-fx #nota .card-top:after,body.site-fx #nota .card-top:before{display:none!important}
body.site-fx #nota .cards .card{translate:0 0}
body.site-fx #nota .cards .card .card-body{position:relative}
.nx-emoji{position:absolute;right:18px;top:-30px;z-index:4;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;font-size:28px;
  background:#fff;box-shadow:0 0 0 4px var(--t),0 10px 20px rgba(0,0,0,.18);animation:nxBob 3s ease-in-out infinite}
body.site-fx #nota .cards .card:nth-child(2n) .nx-emoji{animation-delay:-1.5s}
body.site-fx #nota .cards .card:hover .nx-emoji{animation:nxSpinPop .7s cubic-bezier(.3,1.6,.5,1)}
body.site-fx #nota .card-body h3{padding-right:64px}

/* ===== Ruang tema (panel nota) ===== */
body.site-fx .health-note-panel{--t:#2f6ff0;--td:color-mix(in srgb,var(--t) 62%,#000);
  border-radius:32px!important;border:2px solid color-mix(in srgb,var(--t) 22%,#fff)!important;background:#fff!important;
  box-shadow:0 30px 70px rgba(6,20,61,.18),0 0 0 8px color-mix(in srgb,var(--t) 7%,transparent)!important;animation:nxPanelIn .7s cubic-bezier(.2,1.2,.4,1) both}
body.site-fx .health-panel-head{position:relative;overflow:hidden;isolation:isolate;align-items:flex-start!important;
  padding:clamp(24px,3.4vw,40px)!important;border-radius:24px!important;min-height:210px;margin-bottom:22px!important;
  background:linear-gradient(120deg,var(--td) 0%,var(--t) 70%)!important;color:#fff!important;box-shadow:0 18px 36px color-mix(in srgb,var(--t) 30%,transparent)}
body.site-fx .health-panel-head > :not(.nx-art):not(.nx-ghost):not(.nx-spark):not(.health-close){position:relative;z-index:2;max-width:56%}
.nx-art{position:absolute;right:0;top:0;bottom:0;width:48%;z-index:0;pointer-events:none;
  -webkit-mask-image:linear-gradient(to right,transparent,#000 40%);mask-image:linear-gradient(to right,transparent,#000 40%)}
.nx-art:after{content:"";position:absolute;inset:0;background:linear-gradient(to right,var(--t) 0%,color-mix(in srgb,var(--t) 40%,transparent) 30%,transparent 60%)}
.nx-art img{width:100%;height:100%;object-fit:cover;animation:nxKen 16s ease-in-out infinite alternate}
.nx-ghost{position:absolute;left:-10px;bottom:-34px;z-index:1;font-size:150px;opacity:.12;pointer-events:none;animation:nxBob 5s ease-in-out infinite}
.nx-spark{position:absolute;z-index:1;color:#fff;font-size:var(--s);text-shadow:0 0 10px #fff;animation:nxTwinkle var(--d) ease-in-out var(--dl) infinite;pointer-events:none}
body.site-fx .health-kicker{display:inline-flex!important;padding:6px 14px!important;border-radius:999px;background:rgba(255,255,255,.2)!important;
  color:#fff!important;font-family:var(--font-display)!important;font-weight:800!important;letter-spacing:.1em!important;border:1px solid rgba(255,255,255,.4)}
body.site-fx .health-panel-head h3{color:#fff!important;font-size:clamp(28px,3.6vw,44px)!important;line-height:1.05!important;margin:12px 0 8px!important;text-shadow:0 3px 0 rgba(0,0,0,.15)}
/* Ayat di bawah tajuk isi & contoh ayat penghubung dibuang di semua tema */
body.site-fx .health-point-detail,body.site-fx .health-phrases{display:none!important}
/* Perenggan di bawah tajuk tema dibuang supaya semua tema seragam */
body.site-fx .health-panel-head p{display:none!important}
body.site-fx .health-panel-head .health-close{position:relative;z-index:3}

body.site-fx .health-intro-grid{gap:16px!important}
body.site-fx .health-intro-card{border-radius:20px!important;border:1.5px solid color-mix(in srgb,var(--t) 22%,#fff)!important;
  background:color-mix(in srgb,var(--t) 6%,#fff)!important;animation:nxUp .6s cubic-bezier(.2,1.2,.4,1) both;transition:translate .35s cubic-bezier(.3,1.5,.5,1),box-shadow .3s}
body.site-fx .health-intro-card:nth-child(2){animation-delay:.1s}
body.site-fx .health-intro-card:hover{translate:0 -4px;box-shadow:0 12px 24px color-mix(in srgb,var(--t) 18%,transparent)}
body.site-fx .health-intro-card b{color:var(--td)!important;font-family:var(--font-display);font-size:18px}
body.site-fx .health-icon{display:grid!important;place-items:center;width:54px;height:54px;flex:none;border-radius:16px;font-size:28px!important;
  background:#fff;box-shadow:0 0 0 3px color-mix(in srgb,var(--t) 35%,transparent),0 6px 14px rgba(0,0,0,.08);animation:nxBob 3.4s ease-in-out infinite}

body.site-fx .health-section-title > span{display:grid!important;place-items:center;flex:none!important;min-width:46px!important;height:46px!important;background:linear-gradient(160deg,color-mix(in srgb,var(--t) 50%,#fff),var(--t))!important;color:#fff!important;
  box-shadow:0 4px 0 var(--td)!important;border-radius:14px!important;font-family:var(--font-display)!important}
body.site-fx .health-section-title h4{color:var(--td)!important;font-size:22px!important}

body.site-fx .health-question-tabs{gap:8px!important}
body.site-fx .health-tab{border-radius:999px!important;border:2px solid color-mix(in srgb,var(--t) 28%,#fff)!important;background:#fff!important;
  color:var(--td)!important;font-family:var(--font-display)!important;font-weight:700!important;font-size:15px!important;padding:8px 18px!important;
  box-shadow:0 3px 0 color-mix(in srgb,var(--t) 18%,#fff)!important;transition:translate .3s cubic-bezier(.3,1.6,.5,1),background .3s,color .3s!important}
body.site-fx .health-tab:hover{translate:0 -3px;border-color:var(--t)!important}
body.site-fx .health-tab.active{background:linear-gradient(160deg,color-mix(in srgb,var(--t) 50%,#fff),var(--t))!important;color:#fff!important;
  border-color:transparent!important;box-shadow:0 4px 0 var(--td),0 8px 18px color-mix(in srgb,var(--t) 35%,transparent)!important;animation:nxPop .45s cubic-bezier(.3,1.7,.5,1)}

body.site-fx .health-question-head{position:relative;overflow:hidden;border-radius:24px!important;
  background:radial-gradient(circle at 92% 10%,rgba(255,255,255,.22),transparent 35%),
    radial-gradient(rgba(255,255,255,.12) 1.2px,transparent 1.4px) 0 0/16px 16px,
    linear-gradient(125deg,var(--td),var(--t))!important;
  box-shadow:0 16px 34px color-mix(in srgb,var(--t) 28%,transparent)!important;animation:nxSlide .55s cubic-bezier(.2,1.1,.4,1) both}
body.site-fx .health-question-head .q-label{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.2);color:#fff!important;font-family:var(--font-display);letter-spacing:.08em}
body.site-fx .health-question-head h4{color:#fff!important;font-size:clamp(20px,2.4vw,28px)!important;line-height:1.2!important}

body.site-fx .health-points{align-items:start!important}
body.site-fx .health-point{--k:var(--t);border-radius:22px!important;border:1.5px solid color-mix(in srgb,var(--k) 22%,#fff)!important;border-left:7px solid var(--k)!important;
  background:#fff!important;box-shadow:0 10px 22px rgba(6,20,61,.06)!important;animation:nxUp .55s cubic-bezier(.2,1.2,.4,1) both;
  transition:translate .35s cubic-bezier(.3,1.5,.5,1),box-shadow .3s!important}
body.site-fx .health-point:nth-child(2){animation-delay:.07s}body.site-fx .health-point:nth-child(3){animation-delay:.14s}
body.site-fx .health-point:nth-child(4){animation-delay:.21s}body.site-fx .health-point:nth-child(5){animation-delay:.28s}
body.site-fx .health-point:nth-child(6){animation-delay:.35s}
body.site-fx .health-point:hover{translate:0 -4px;box-shadow:0 18px 32px color-mix(in srgb,var(--k) 20%,transparent)!important}
body.site-fx .health-point-num{background:var(--k)!important;color:#fff!important;border-radius:50%!important;font-family:var(--font-display)!important;font-weight:800!important;
  box-shadow:0 3px 0 color-mix(in srgb,var(--k) 65%,#000)!important}
body.site-fx .health-point h5{font-family:var(--font-display)!important;font-size:18px!important;color:#0a2160!important}
body.site-fx .health-candidate{background:var(--k)!important;color:#fff!important;border-radius:999px!important;font-family:var(--font-display)!important;font-weight:800!important;
  padding:4px 12px!important;box-shadow:0 3px 0 color-mix(in srgb,var(--k) 65%,#000)}
body.site-fx .health-point[data-k="B"] .health-candidate{color:#1d2470!important}
body.site-fx .health-formula-toggle{display:inline-flex!important;align-items:center;gap:8px;border:0!important;border-radius:999px!important;padding:8px 16px!important;
  font-family:var(--font-display)!important;font-weight:800!important;font-size:14px!important;color:#1d2470!important;
  background:linear-gradient(160deg,#fff3b0,#ffc21a)!important;box-shadow:0 3px 0 #c08308!important;transition:translate .3s cubic-bezier(.3,1.6,.5,1)!important}
body.site-fx .health-formula-toggle:hover{translate:0 -2px}
.nx-dots{display:inline-flex;gap:3px}.nx-dots i{width:8px;height:8px;border-radius:50%;background:var(--c);box-shadow:0 0 0 1.5px #fff}

body.site-fx .health-formula.open .health-step{animation:nxSlide .45s cubic-bezier(.2,1.2,.4,1) both}
body.site-fx .health-step{--c:#1f62dc;border-radius:16px!important;border:0!important;border-left:5px solid var(--c)!important;
  background:color-mix(in srgb,var(--c) 8%,#fff)!important}
${BICARA.map((c, i) => `body.site-fx .health-step:nth-child(${i + 1}){--c:${c};animation-delay:${(i * 0.06).toFixed(2)}s!important}`).join('\n')}
body.site-fx .health-step-letter{background:linear-gradient(160deg,color-mix(in srgb,var(--c) 45%,#fff),var(--c))!important;color:#fff!important;border-radius:12px!important;
  font-family:var(--font-display)!important;font-weight:800!important;box-shadow:0 3px 0 color-mix(in srgb,var(--c) 60%,#000)!important}
body.site-fx .health-step:nth-child(2) .health-step-letter{color:#1d2470!important}
body.site-fx .health-step b{color:color-mix(in srgb,var(--c) 70%,#0a2160)!important;font-family:var(--font-display)}

body.site-fx .health-phrases{border-radius:24px!important;border:2px dashed color-mix(in srgb,var(--t) 35%,#fff)!important;background:color-mix(in srgb,var(--t) 5%,#fff)!important;
  display:flex;flex-direction:column;gap:10px}
body.site-fx .health-phrases h5{color:var(--td)!important;font-family:var(--font-display)!important;font-size:18px!important}
body.site-fx .health-phrase{position:relative;align-self:flex-start;max-width:85%;padding:10px 16px!important;border:0!important;border-radius:18px 18px 18px 4px!important;
  background:#fff!important;box-shadow:0 6px 14px rgba(6,20,61,.08),inset 4px 0 0 var(--t)!important;animation:nxUp .5s cubic-bezier(.2,1.3,.4,1) both}
body.site-fx .health-phrase:nth-of-type(even){align-self:flex-end;border-radius:18px 18px 4px 18px!important;background:color-mix(in srgb,var(--t) 12%,#fff)!important}
${[1, 2, 3, 4, 5, 6].map((n) => `body.site-fx .health-phrase:nth-of-type(${n}){animation-delay:${(n * 0.08).toFixed(2)}s}`).join('\n')}

.nx-burst{position:fixed;z-index:9999;width:10px;height:10px;border-radius:50%;pointer-events:none;animation:nxBurst .9s cubic-bezier(.1,.8,.3,1) forwards}


/* ===== Lebih gempak: halaman pilihan tema ===== */
body.site-fx #nota .heading > p{max-width:44ch}
body.site-fx #nota .heading > p.nx-dskp{margin:6px auto 0!important;font-size:13.5px!important;font-weight:700;color:#5a6b94!important;letter-spacing:.01em}
.nx-ticker{position:relative;overflow:hidden;margin:-6px auto 30px;max-width:1100px;padding:10px 0;border-radius:999px;
  background:linear-gradient(90deg,#0a2160,#163f9e,#0a2160);box-shadow:0 10px 24px rgba(10,33,96,.25),inset 0 0 0 2px rgba(255,213,74,.35);
  -webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.nx-ticker-row{display:flex;gap:14px;width:max-content;animation:nxTick 28s linear infinite}
.nx-ticker:hover .nx-ticker-row{animation-play-state:paused}
.nx-chip{display:inline-flex;align-items:center;gap:8px;padding:6px 16px 6px 6px;border-radius:999px;white-space:nowrap;color:#fff;font:700 15px var(--font-display);
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}
.nx-chip i{font-style:normal;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--c);font-size:16px;box-shadow:0 0 0 2px #fff}
body.site-fx #nota .cards{perspective:1400px}
body.site-fx #nota .cards .card{animation:nxFlipIn .8s cubic-bezier(.2,1.1,.3,1) both!important;transform-style:preserve-3d;
  transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--ty,0px))!important;transition:transform .25s ease-out,box-shadow .4s,border-color .4s!important}
body.site-fx #nota .cards .card:hover{--ty:-10px}
body.site-fx #nota .cards .card:nth-child(2){animation-delay:.1s!important}body.site-fx #nota .cards .card:nth-child(3){animation-delay:.2s!important}
body.site-fx #nota .cards .card:nth-child(4){animation-delay:.3s!important}body.site-fx #nota .cards .card:nth-child(5){animation-delay:.4s!important}
body.site-fx #nota .cards .card:nth-child(6){animation-delay:.5s!important}
.nx-glare{position:absolute;inset:0;z-index:5;pointer-events:none;border-radius:inherit;opacity:0;transition:opacity .3s;
  background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.45),transparent 45%)}
body.site-fx #nota .cards .card:hover .nx-glare{opacity:1}
body.site-fx #nota .cards .card .card-top img{transform:translate(var(--px,0),var(--py,0)) scale(1.08)!important;transition:transform .25s ease-out!important}
.nx-pop{position:fixed;z-index:9999;font-size:24px;pointer-events:none;animation:nxPopFly 1s cubic-bezier(.15,.7,.3,1) forwards}
body.site-fx #nota .card-action{position:relative;overflow:hidden}
body.site-fx #nota .card-action:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:250% 100%;animation:sxSweep 3s ease-in-out infinite;pointer-events:none}
.nx-portal{position:fixed;inset:0;z-index:9998;display:grid;place-items:center;pointer-events:none;
  background:radial-gradient(circle at center,color-mix(in srgb,var(--c) 70%,#fff),var(--c) 60%,color-mix(in srgb,var(--c) 60%,#000));
  clip-path:circle(0 at var(--x) var(--y));animation:nxPortal 1.15s cubic-bezier(.7,0,.3,1) forwards}
.nx-portal-in{display:flex;flex-direction:column;align-items:center;gap:6px;color:#fff;text-align:center;animation:nxPortalTxt 1.15s ease forwards}
.nx-portal-in span{font-size:96px;filter:drop-shadow(0 8px 12px rgba(0,0,0,.3))}
.nx-portal-in small{font:800 16px var(--font-display);letter-spacing:.2em;opacity:.9}
.nx-portal-in b{font:800 clamp(26px,4vw,44px)/1.1 var(--font-display);text-shadow:0 3px 0 rgba(0,0,0,.2);max-width:16ch}
@keyframes nxTick{to{transform:translateX(-50%)}}
@keyframes nxFlipIn{from{opacity:0;transform:perspective(1000px) rotateY(-70deg) translateY(30px)}to{opacity:1}}
@keyframes nxPopFly{from{transform:translate(0,0) scale(.5);opacity:1}to{transform:translate(var(--x),var(--y)) scale(1.3) rotate(var(--r));opacity:0}}
@keyframes nxPortal{0%{clip-path:circle(0 at var(--x) var(--y));opacity:1}45%{clip-path:circle(150% at var(--x) var(--y));opacity:1}75%{clip-path:circle(150% at var(--x) var(--y));opacity:1}100%{clip-path:circle(150% at var(--x) var(--y));opacity:0}}
@keyframes nxPortalTxt{0%,20%{opacity:0;transform:scale(.6)}45%{opacity:1;transform:scale(1.05)}75%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.1)}}
@keyframes nxDrift{from{transform:translate(0,0)}to{transform:translate(60px,-40px) scale(1.15)}}
@keyframes nxBob{0%,100%{translate:0 0}50%{translate:0 -6px}}
@keyframes nxSpinPop{0%{transform:scale(1)}50%{transform:scale(1.25) rotate(-15deg)}100%{transform:none}}
@keyframes nxPanelIn{from{opacity:0;transform:translateY(40px) scale(.96)}to{opacity:1;transform:none}}
@keyframes nxKen{from{transform:scale(1.02)}to{transform:scale(1.12) translateX(-2%)}}
@keyframes nxTwinkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.1) rotate(90deg)}}
@keyframes nxUp{from{opacity:0;translate:0 22px}to{opacity:1;translate:0 0}}
@keyframes nxSlide{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
@keyframes nxPop{0%{transform:scale(.85)}60%{transform:scale(1.1)}100%{transform:none}}
@keyframes nxBurst{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}
@media (max-width:700px){
  body.site-fx .health-panel-head{flex-direction:column;min-height:0}
  body.site-fx .health-panel-head > :not(.nx-art):not(.nx-ghost):not(.nx-spark):not(.health-close){max-width:100%}
  .nx-art{width:100%;opacity:.25;-webkit-mask-image:none;mask-image:none}
  body.site-fx .health-phrase{max-width:100%}
}
@media (prefers-reduced-motion:reduce){body.site-fx #nota *,body.site-fx .health-note-panel *{animation:none!important}}
`;

function sparks(n) {
  let h = '';
  for (let i = 0; i < n; i += 1) {
    h += `<span class="nx-spark" style="left:${(30 + Math.random() * 68).toFixed(0)}%;top:${(5 + Math.random() * 85).toFixed(0)}%;--s:${(10 + Math.random() * 12).toFixed(0)}px;--d:${(2 + Math.random() * 2).toFixed(1)}s;--dl:${(-Math.random() * 3).toFixed(1)}s">✦</span>`;
  }
  return h;
}

function burst(x, y, color) {
  const cols = [color, '#ffc21a', '#ffffff', '#22b8ff'];
  for (let i = 0; i < 22; i += 1) {
    const d = document.createElement('span');
    d.className = 'nx-burst';
    const a = (i / 22) * Math.PI * 2;
    const r = 90 + Math.random() * 110;
    d.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 4]};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1000);
  }
}

function themeIndexOf(panel) {
  const kicker = panel.querySelector('.health-kicker');
  const m = kicker && kicker.textContent.match(/TEMA\s*(\d)/i);
  return m ? Number(m[1]) - 1 : -1;
}

function decoratePanel(panel, cards, reduced) {
  const idx = themeIndexOf(panel);
  if (idx < 0) return;
  const t = THEMES[idx];
  panel.style.setProperty('--t', t.c);
  const head = panel.querySelector('.health-panel-head');
  if (head) {
    head.querySelectorAll('.nx-art,.nx-ghost,.nx-spark').forEach((n) => n.remove());
    const img = cards[idx] && cards[idx].querySelector('.card-top img');
    if (img) head.insertAdjacentHTML('afterbegin', `<span class="nx-art" aria-hidden="true"><img src="${img.getAttribute('src')}" alt=""></span>`);
    head.insertAdjacentHTML('afterbegin', `<span class="nx-ghost" aria-hidden="true">${t.e}</span>${reduced ? '' : sparks(8)}`);
  }
  decoratePoints(panel);
}

function decoratePoints(panel) {
  panel.querySelectorAll('.health-point').forEach((pt) => {
    const cand = pt.querySelector('.health-candidate');
    const m = cand && cand.textContent.match(/Calon\s*([A-F])/i);
    if (m) {
      pt.dataset.k = m[1].toUpperCase();
      pt.style.setProperty('--k', CALON[m[1].toUpperCase()]);
    }
    const tog = pt.querySelector('.health-formula-toggle');
    if (tog && !tog.querySelector('.nx-dots')) {
      tog.insertAdjacentHTML('afterbegin', `<span class="nx-dots" aria-hidden="true">${BICARA.map((c) => `<i style="--c:${c}"></i>`).join('')}</span>`);
    }
  });
}

export function setupNotaFx() {
  const nota = document.getElementById('nota');
  if (!nota) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  // Latar bergerak berwarna tema
  const bg = document.createElement('div');
  bg.className = 'nx-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = THEMES.map((t, i) => `<i style="--c:${t.c};--s:${220 + (i % 3) * 80}px;--d:${10 + i * 2}s;left:${[5, 70, 35, 85, 15, 55][i]}%;top:${[8, 12, 40, 60, 75, 85][i]}%"></i>`).join('');
  nota.prepend(bg);

  const cards = [...nota.querySelectorAll('.cards .card')];
  cards.forEach((card, i) => {
    const body = card.querySelector('.card-body');
    if (body && !body.querySelector('.nx-emoji')) body.insertAdjacentHTML('afterbegin', `<span class="nx-emoji" aria-hidden="true">${THEMES[i].e}</span>`);
  });

  const panels = [...document.querySelectorAll('.health-note-panel')];
  // Hias panel setiap kali dibuka atau soalan ditukar.
  const obs = new MutationObserver((muts) => {
    const touched = new Set();
    muts.forEach((m) => {
      const p = m.target.closest ? m.target.closest('.health-note-panel') : null;
      if (p) touched.add(p);
    });
    touched.forEach((p) => {
      if (p.hidden) return;
      obs.disconnect();
      decoratePanel(p, cards, reduced);
      panels.forEach((q) => obs.observe(q, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true }));
    });
  });
  panels.forEach((q) => obs.observe(q, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true }));

  // Letupan warna tema bila masuk ruang tema
  if (!reduced) {
    nota.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-note]');
      if (!btn) return;
      const card = btn.closest('.card');
      const i = cards.indexOf(card);
      const r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, THEMES[Math.max(0, i)].c);
    }, true);
  }
  const NAMES = cards.map((c) => (c.querySelector('h3') || {}).textContent || '');
  const intro = nota.querySelector('.heading > p');
  if (intro) intro.textContent = 'Pilih satu tema dan teroka nota lengkap bersama Formula BICARA.';
  if (intro && !nota.querySelector('.nx-dskp')) {
    intro.insertAdjacentHTML('afterend', '<p class="nx-dskp">Tema DSKP Tingkatan 4 dan Tingkatan 5.</p>');
  }

  cards.forEach((card, i) => {
    if (!card.querySelector('.nx-glare')) card.insertAdjacentHTML('beforeend', '<span class="nx-glare" aria-hidden="true"></span>');
    if (reduced) return;
    // Kad 3D ikut tetikus
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(x * 100).toFixed(0)}%`);
      card.style.setProperty('--gy', `${(y * 100).toFixed(0)}%`);
      card.style.setProperty('--px', `${((x - 0.5) * -12).toFixed(1)}px`);
      card.style.setProperty('--py', `${((y - 0.5) * -8).toFixed(1)}px`);
    });
    card.addEventListener('pointerleave', () => ['--rx', '--ry', '--px', '--py'].forEach((v) => card.style.removeProperty(v)));
    // Emoji meletup dari lencana
    card.addEventListener('pointerenter', () => {
      const badge = card.querySelector('.nx-emoji');
      if (!badge) return;
      const r = badge.getBoundingClientRect();
      for (let k = 0; k < 7; k += 1) {
        const f = document.createElement('span');
        f.className = 'nx-pop';
        f.textContent = THEMES[i].e;
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const d = 50 + Math.random() * 70;
        f.style.cssText = `left:${r.left + r.width / 2 - 12}px;top:${r.top}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.round(Math.random() * 90 - 45)}deg`;
        document.body.appendChild(f);
        setTimeout(() => f.remove(), 1100);
      }
    });
  });

  // Portal peralihan bila masuk ruang tema
  if (!reduced) {
    nota.addEventListener('click', (e) => {
      const btn = e.target.closest('.cards [data-note]');
      if (!btn) return;
      const i = cards.indexOf(btn.closest('.card'));
      if (i < 0) return;
      const portal = document.createElement('div');
      portal.className = 'nx-portal';
      portal.setAttribute('aria-hidden', 'true');
      portal.style.setProperty('--c', THEMES[i].c);
      portal.style.setProperty('--x', `${e.clientX || window.innerWidth / 2}px`);
      portal.style.setProperty('--y', `${e.clientY || window.innerHeight / 2}px`);
      portal.innerHTML = `<div class="nx-portal-in"><span>${THEMES[i].e}</span><small>TEMA ${i + 1}</small><b>${NAMES[i]}</b></div>`;
      document.body.appendChild(portal);
      setTimeout(() => portal.remove(), 1250);
    }, true);
  }
}

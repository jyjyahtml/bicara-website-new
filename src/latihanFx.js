// Latihan dan Kuiz: peta pengembaraan yang lebih hidup — wilayah berwarna ikut tema,
// pin & letupan bila dipilih, panel misi bertukar warna, butang mula berkilau.

const ZONES = {
  t1: '#13b89a', t2: '#e0344c', t3: '#f08a12', t4: '#22b14c', t5: '#e8a600', t6: '#2f6ff0', castle: '#8a4dff',
};

const CSS = `

body.site-fx #latihan .heading{position:relative}
body.site-fx .lx-info-wrap{display:flex;justify-content:center;margin-top:10px;position:relative;z-index:30}
body.site-fx .lx-info-btn{display:inline-flex;align-items:center;gap:7px;padding:6px 14px 6px 8px;border-radius:999px;border:2px solid #ffc21a;
  background:linear-gradient(180deg,#fff8dc,#ffe9a3);color:#6b4500;font:800 13px/1 'Nunito',sans-serif;cursor:pointer;
  box-shadow:0 4px 0 #d89b00,0 8px 16px rgba(216,155,0,.25);transition:transform .2s,box-shadow .2s}
body.site-fx .lx-info-btn i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#2f6ff0;color:#fff;font:900 14px/1 Georgia,serif;font-style:italic}
body.site-fx .lx-info-btn:hover{transform:translateY(-2px)}
body.site-fx .lx-info-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #d89b00}
body.site-fx .lx-info-btn:focus-visible{outline:3px solid #2f6ff0;outline-offset:3px}
body.site-fx .lx-info-pop{position:absolute;top:calc(100% + 12px);left:50%;width:min(560px,92vw);transform:translate(-50%,-8px) scale(.97);opacity:0;visibility:hidden;
  background:#fff;border:3px solid #ffc21a;border-radius:20px;padding:18px 20px 16px;text-align:left;color:#1d2a4d;
  box-shadow:0 24px 50px rgba(6,20,61,.3);transition:opacity .22s,transform .22s,visibility .22s}
body.site-fx .lx-info-pop:before{content:"";position:absolute;top:-10px;left:50%;width:16px;height:16px;background:#fff;border-left:3px solid #ffc21a;border-top:3px solid #ffc21a;transform:translateX(-50%) rotate(45deg)}
body.site-fx .lx-info-wrap.open .lx-info-pop{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1)}
body.site-fx .lx-info-pop h3{margin:0 30px 10px 0;font:800 17px/1.25 'Baloo 2',sans-serif;color:#163f9e}
body.site-fx .lx-info-pop ol{margin:0;padding:0;list-style:none;counter-reset:s;display:grid;gap:8px}
body.site-fx .lx-info-pop li{counter-increment:s;position:relative;padding:8px 10px 8px 40px;border-radius:12px;background:#f3f7ff;font:600 13.5px/1.45 'Nunito',sans-serif}
body.site-fx .lx-info-pop li:before{content:counter(s);position:absolute;left:9px;top:8px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;
  background:var(--c,#2f6ff0);color:#fff;font:800 12px/1 'Nunito',sans-serif}
body.site-fx .lx-info-pop li small{display:block;color:#5b6787;font-weight:600;font-size:12.5px}
body.site-fx .lx-info-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:0;background:#eef2fb;color:#163f9e;font:800 16px/1 sans-serif;cursor:pointer}
body.site-fx .lx-info-x:hover{background:#dfe7fb}
body.site-fx #latihan .heading > p{max-width:48ch}
body.site-fx .bicara-world-shell{border-radius:30px!important;border:4px solid #ffc21a!important;overflow:hidden;
  box-shadow:0 30px 70px rgba(6,20,61,.35),0 0 0 8px rgba(255,194,26,.15)!important;animation:lxShell 3.4s ease-in-out infinite}
body.site-fx .world-topbar{background:linear-gradient(90deg,#071a52,#163f9e,#071a52)!important;background-size:200% 100%!important;animation:lxBar 8s linear infinite}
body.site-fx .world-season{animation:lxPulse 2s ease-in-out infinite}

/* wilayah */
body.site-fx .world-zone-label{animation:lxBob 3.2s ease-in-out infinite}
body.site-fx .world-zone-label.zone-t2{animation-delay:-.5s}body.site-fx .world-zone-label.zone-t3{animation-delay:-1s}
body.site-fx .world-zone-label.zone-t4{animation-delay:-1.5s}body.site-fx .world-zone-label.zone-t5{animation-delay:-2s}
body.site-fx .world-zone-label.zone-t6{animation-delay:-2.5s}
body.site-fx .world-zone-button{position:relative;border:3px solid var(--z)!important;border-radius:18px!important;
  background:linear-gradient(180deg,#ffffff,#fff8e0)!important;box-shadow:0 5px 0 color-mix(in srgb,var(--z) 70%,#000),0 12px 22px rgba(0,0,0,.28)!important;
  transition:transform .35s cubic-bezier(.3,1.7,.5,1),box-shadow .3s!important}
body.site-fx .world-zone-button:hover{transform:translateY(-6px) scale(1.07)!important}
body.site-fx .world-zone-button .zone-badge{position:relative;background:linear-gradient(160deg,color-mix(in srgb,var(--z) 45%,#fff),var(--z))!important;color:#fff!important;
  font-family:var(--font-display)!important;font-weight:800!important;box-shadow:0 3px 0 color-mix(in srgb,var(--z) 65%,#000)!important;text-shadow:0 1px 0 rgba(0,0,0,.2)}
body.site-fx .world-zone-button .zone-badge:after{content:"";position:absolute;inset:-5px;border-radius:inherit;border:2.5px solid var(--z);animation:lxRing 2s ease-out infinite;pointer-events:none}
body.site-fx .world-zone-button .zone-copy b,body.site-fx .world-zone-button .zone-copy strong{color:color-mix(in srgb,var(--z) 55%,#0a2160)!important;font-family:var(--font-display)!important}
body.site-fx .world-zone-button.is-selected{transform:translateY(-8px) scale(1.12)!important;
  box-shadow:0 6px 0 color-mix(in srgb,var(--z) 70%,#000),0 0 0 6px color-mix(in srgb,var(--z) 35%,transparent),0 0 36px var(--z)!important}
.lx-pin{position:absolute;left:50%;top:-44px;translate:-50% 0;font-size:34px;pointer-events:none;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35));animation:lxPin .7s cubic-bezier(.3,1.6,.5,1) both,lxPinBob 1.4s ease-in-out .7s infinite}

/* istana */
body.site-fx .world-castle-button{animation:lxCastle 2.6s ease-in-out infinite;transition:transform .35s cubic-bezier(.3,1.7,.5,1)!important}
body.site-fx .world-castle-button:hover{transform:translate(-50%,-6px) scale(1.06)}
body.site-fx .castle-crown{display:inline-block;animation:lxCrown 2.4s ease-in-out infinite;color:#ffd54a!important;text-shadow:0 0 12px #ffd54a}

/* petunjuk */
.lx-hint{position:absolute;left:50%;bottom:64px;translate:-50% 0;z-index:30;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;pointer-events:none;
  font-family:var(--font-display);font-weight:800;font-size:16px;color:#1d2470;background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 5px 0 #c08308,0 10px 20px rgba(0,0,0,.3);
  animation:lxHint 1.6s ease-in-out infinite;transition:opacity .4s}
.lx-hint.gone{opacity:0}
.lx-hint i{font-style:normal;display:inline-block;animation:lxTap 1s ease-in-out infinite}

/* panel misi */
body.site-fx .world-bottom-panel{--t:#2f6ff0;position:relative;overflow:hidden;transition:background .5s!important;
  background:linear-gradient(110deg,color-mix(in srgb,var(--t) 12%,#fff),#fff 55%)!important;border-top:5px solid var(--t)!important}
body.site-fx .mission-icon-wrap{display:grid!important;place-items:center;width:64px!important;height:64px!important;border-radius:20px!important;font-size:32px!important;
  background:linear-gradient(160deg,color-mix(in srgb,var(--t) 40%,#fff),var(--t))!important;box-shadow:0 5px 0 color-mix(in srgb,var(--t) 65%,#000),0 10px 20px color-mix(in srgb,var(--t) 35%,transparent)!important}
body.site-fx .mission-eyebrow{color:var(--t)!important;font-family:var(--font-display)!important;font-weight:800!important;letter-spacing:.1em}
body.site-fx #worldMissionTitle{color:#0a2160!important;font-size:clamp(20px,2.4vw,28px)!important}
body.site-fx .world-bottom-panel.lx-swap .mission-icon-wrap{animation:lxIcon .7s cubic-bezier(.3,1.7,.5,1)}
body.site-fx .world-bottom-panel.lx-swap .mission-text{animation:lxSlide .5s cubic-bezier(.2,1.2,.4,1)}
body.site-fx .world-progress-stamp{animation:lxPulse 1.8s ease-in-out infinite}
body.site-fx .world-start-button{position:relative;overflow:hidden;border-radius:20px!important;border:0!important;
  background:linear-gradient(160deg,#5ef0a6,#1fd18a 45%,#0e9c62)!important;color:#063b26!important;
  box-shadow:0 6px 0 #0a7448,0 12px 26px rgba(31,209,138,.45)!important;transition:transform .3s cubic-bezier(.3,1.7,.5,1)!important;animation:lxStart 2.2s ease-in-out infinite}
body.site-fx .world-start-button b,body.site-fx .world-start-button small{color:#063b26!important}
body.site-fx .world-start-button b{font-family:var(--font-display)!important;font-size:18px!important}
body.site-fx .world-start-button:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.65) 50%,transparent 65%);background-size:250% 100%;animation:sxSweep 2.6s ease-in-out infinite}
body.site-fx .world-start-button:hover{transform:translateY(-3px) scale(1.04)}
body.site-fx .world-start-arrow{display:inline-block;animation:lxArrow 1.2s ease-in-out infinite}
body.site-fx .world-start-icon{display:inline-block;animation:lxTap 1.4s ease-in-out infinite}

.lx-burst{position:fixed;z-index:9999;width:10px;height:10px;border-radius:3px;pointer-events:none;animation:lxBurst .95s cubic-bezier(.1,.8,.3,1) forwards}

@keyframes lxShell{50%{box-shadow:0 30px 70px rgba(6,20,61,.35),0 0 0 12px rgba(255,194,26,.22)}}
@keyframes lxBar{to{background-position:200% 0}}
@keyframes lxPulse{50%{transform:scale(1.08)}}
@keyframes lxBob{0%,100%{translate:0 0}50%{translate:0 -6px}}
@keyframes lxRing{from{transform:scale(.9);opacity:.9}to{transform:scale(1.6);opacity:0}}
@keyframes lxPin{from{opacity:0;transform:translateY(-40px) scale(.4)}to{opacity:1;transform:none}}
@keyframes lxPinBob{50%{translate:-50% -6px}}
@keyframes lxCastle{50%{filter:drop-shadow(0 0 16px rgba(255,213,74,.9))}}
@keyframes lxCrown{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(8deg) scale(1.2)}}
@keyframes lxHint{50%{translate:-50% -6px}}
@keyframes lxTap{0%,100%{transform:none}50%{transform:translateY(-4px) rotate(-12deg)}}
@keyframes lxIcon{0%{transform:scale(.4) rotate(-30deg)}60%{transform:scale(1.2) rotate(8deg)}100%{transform:none}}
@keyframes lxSlide{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:none}}
@keyframes lxStart{50%{box-shadow:0 6px 0 #0a7448,0 12px 40px rgba(31,209,138,.75),0 0 0 6px rgba(31,209,138,.18)}}
@keyframes lxArrow{50%{transform:translate(4px,-4px)}}
@keyframes lxBurst{from{transform:translate(0,0) rotate(0);opacity:1}to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}

/* ===== Lebih gempak ===== */
body.site-fx .world-map{animation:lxUnroll 1.2s cubic-bezier(.6,0,.2,1) both;transition:transform 1s cubic-bezier(.3,1,.4,1)}
@media (min-width:901px){body.site-fx .world-map-scroll{overflow:hidden!important}}
body.site-fx .world-zone-label.zone-t1{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) .7s both,lxBob 3.2s ease-in-out 1.3s infinite}
body.site-fx .world-zone-label.zone-t2{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) .85s both,lxBob 3.2s ease-in-out 1.45s infinite}
body.site-fx .world-zone-label.zone-t3{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) 1s both,lxBob 3.2s ease-in-out 1.6s infinite}
body.site-fx .world-zone-label.zone-t4{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) 1.15s both,lxBob 3.2s ease-in-out 1.75s infinite}
body.site-fx .world-zone-label.zone-t5{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) 1.3s both,lxBob 3.2s ease-in-out 1.9s infinite}
body.site-fx .world-zone-label.zone-t6{animation:lxZoneIn .6s cubic-bezier(.3,1.7,.5,1) 1.45s both,lxBob 3.2s ease-in-out 2.05s infinite}
.lx-token{position:absolute;z-index:25;left:50%;top:66%;translate:-50% -50%;pointer-events:none;transition:left .9s cubic-bezier(.45,0,.3,1),top .9s cubic-bezier(.45,0,.3,1)}
.lx-token-in{position:relative;display:block;width:58px;height:58px;animation:lxTokenIdle 1.6s ease-in-out infinite}
.lx-token.hop .lx-token-in{animation:lxHop .9s cubic-bezier(.3,0,.4,1)}
.lx-face{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff,#ff6b7a 75%);
  box-shadow:0 0 0 3px #fff,0 0 0 6px #d8182a,0 10px 16px rgba(0,0,0,.4)}
.lx-face img{position:absolute;left:50%;top:-4%;width:200%;max-width:none;translate:-50% 0}
.lx-tag{position:absolute;left:50%;top:-22px;translate:-50% 0;padding:2px 9px;border-radius:999px;background:#ffc21a;color:#1d2470;font:800 11px var(--font-display);letter-spacing:.08em;box-shadow:0 2px 0 #c08308;white-space:nowrap}
.lx-shadow{position:absolute;left:50%;bottom:-12px;width:44px;height:10px;translate:-50% 0;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent)}
.lx-fw{position:absolute;z-index:4;width:6px;height:6px;border-radius:50%;pointer-events:none;box-shadow:0 0 8px currentColor;background:currentColor;animation:lxFw 1.3s cubic-bezier(.1,.7,.3,1) forwards}
.lx-team{display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 16px 4px;background:#081d58}
.lx-team > span{color:#ffd54a;font:800 13px var(--font-display);letter-spacing:.12em}
.lx-team-row{display:flex;gap:clamp(8px,2vw,18px);flex-wrap:nowrap}
.lx-av{position:relative;width:clamp(42px,6vw,60px);aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 3px #fff,0 0 0 6px var(--c),0 8px 14px rgba(0,0,0,.4);
  background:radial-gradient(circle at 50% 35%,#fff,var(--c) 75%);animation:lxBob 2.4s ease-in-out infinite;animation-delay:calc(var(--n) * .15s);transition:scale .3s cubic-bezier(.3,1.6,.5,1)}
.lx-av i{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.lx-av img{position:absolute;left:50%;top:var(--y);width:var(--w);max-width:none;translate:-50% 0}
.lx-av b{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:7px;background:var(--c);color:#fff;font:800 12px var(--font-display);border:2px solid #fff}
.lx-av:hover{scale:1.15}
body.site-fx #latihan .eyebrow{animation:lxPulse 2.2s ease-in-out infinite}
@keyframes lxUnroll{from{clip-path:inset(0 100% 0 0 round 0);filter:saturate(.3)}to{clip-path:inset(0 0 0 0 round 0);filter:none}}
@keyframes lxZoneIn{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@keyframes lxTokenIdle{50%{transform:translateY(-6px)}}
@keyframes lxHop{0%{transform:none}50%{transform:translateY(-70px) scale(1.15) rotate(-10deg)}100%{transform:none}}
@keyframes lxFw{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.4);opacity:0}}

/* ===== Panel bawah: hanya butang main ===== */
body.site-fx .world-mission-info,body.site-fx .world-progress-stamp{display:none!important}
body.site-fx .world-bottom-panel{display:flex!important;justify-content:center!important;align-items:center;padding:30px 16px 34px!important;border-top:0!important;
  background:radial-gradient(ellipse at 50% 45%,#164aa8,#081d58 72%)!important}
body.site-fx .world-action-area{display:flex!important;justify-content:center;width:100%;margin:0!important}
body.site-fx .world-bottom-panel .world-start-button.lx-play{position:relative;isolation:isolate;overflow:visible;display:inline-flex!important;align-items:center;gap:16px;
  min-width:min(100%,380px);padding:12px 14px 12px 12px!important;border-radius:999px!important;text-decoration:none;
  background:linear-gradient(180deg,#6ff5b4 0%,#1fd18a 48%,#0fa566 52%,#0c9459 100%)!important;
  box-shadow:0 8px 0 #0a6e44,0 16px 30px rgba(31,209,138,.45),inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 0 rgba(0,0,0,.12)!important;
  transform:none;transition:transform .25s cubic-bezier(.3,1.7,.5,1),box-shadow .2s!important;animation:none!important}
body.site-fx .world-bottom-panel .world-start-button.lx-play:after{border-radius:999px;overflow:hidden}
body.site-fx .world-bottom-panel .world-start-button.lx-play:hover{transform:translateY(-4px) scale(1.04)}
body.site-fx .world-bottom-panel .world-start-button.lx-play:active{transform:translateY(6px);box-shadow:0 2px 0 #0a6e44,0 8px 16px rgba(31,209,138,.4),inset 0 2px 0 rgba(255,255,255,.6)!important}
body.site-fx .world-bottom-panel .world-start-button.lx-play:focus-visible{outline:4px solid #ffd54a;outline-offset:6px}
.lx-ring{position:absolute;inset:0;border-radius:999px;border:3px solid #5ef0a6;z-index:-1;pointer-events:none;animation:lxPlayRing 2s ease-out infinite}
.lx-ring.b{animation-delay:1s}
.lx-pico{display:grid;place-items:center;width:62px;height:62px;flex:none;border-radius:50%;font-size:32px;background:#fff;
  box-shadow:0 4px 0 rgba(0,0,0,.15),inset 0 -3px 0 #e5f7ee;animation:lxTap 1.4s ease-in-out infinite}
.lx-ptxt{display:flex;flex-direction:column;line-height:1.05;text-align:left;flex:1}
body.site-fx .world-bottom-panel .world-start-button.lx-play .lx-ptxt b{color:#fff!important}
body.site-fx .world-bottom-panel .world-start-button.lx-play .lx-ptxt small{color:#eafff4!important}
.lx-ptxt b{font-family:var(--font-display);font-weight:800;font-size:clamp(22px,2.6vw,28px);color:#fff!important;letter-spacing:.03em;text-shadow:0 3px 0 #0a6e44}
.lx-ptxt small{margin-top:4px;font-weight:700;font-size:14px;color:#eafff4!important}
.lx-pgo{display:grid;place-items:center;width:52px;height:52px;flex:none;border-radius:50%;font-size:20px;color:#1d2470;padding-left:4px;
  background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 4px 0 #c08308;animation:lxGo 1.2s ease-in-out infinite}
.lx-psp{position:absolute;color:#ffd54a;font-size:18px;text-shadow:0 0 10px #ffd54a;pointer-events:none;animation:lxSpk 2s ease-in-out infinite}
.lx-psp.a{left:-14px;top:-10px}.lx-psp.b{right:20px;top:-18px;animation-delay:.6s;font-size:14px}.lx-psp.c{right:-12px;bottom:-6px;animation-delay:1.2s}
@keyframes lxPlayRing{from{transform:scale(1);opacity:.9}to{transform:scale(1.18,1.6);opacity:0}}
@keyframes lxGo{50%{transform:translateX(4px) scale(1.08)}}
@keyframes lxSpk{0%,100%{opacity:0;transform:scale(.4) rotate(0)}50%{opacity:1;transform:scale(1.1) rotate(90deg)}}
@media (max-width:600px){.lx-pico{width:50px;height:50px;font-size:26px}.lx-pgo{width:42px;height:42px}.lx-ptxt small{font-size:12px}}
@media (max-width:700px){body.site-fx .world-topbar-right{display:none!important}body.site-fx .world-topbar{font-size:11px!important}.lx-hint{font-size:13px;bottom:56px;white-space:nowrap}}
@media (prefers-reduced-motion:reduce){#latihan *,#latihan *:before,#latihan *:after{animation:none!important}}
`;

function burst(x, y, color) {
  const cols = [color, '#ffc21a', '#ffffff', color];
  for (let i = 0; i < 26; i += 1) {
    const d = document.createElement('span');
    d.className = 'lx-burst';
    const a = (i / 26) * Math.PI * 2;
    const r = 70 + Math.random() * 120;
    d.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 4]};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;--r:${Math.round(Math.random() * 540)}deg`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1100);
  }
}

export function setupLatihanFx() {
  const sec = document.getElementById('latihan');
  const map = document.getElementById('bicaraWorldMap');
  if (!sec || !map || map.dataset.lx) return;
  map.dataset.lx = '1';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const intro = sec.querySelector('.heading > p');
  if (intro) intro.textContent = 'Pilih wilayah, sahut cabaran dan takluki Istana Juara!';

  // Butang info: sumber adaptasi soalan
  if (intro && !sec.querySelector('.lx-info-wrap')) {
    const SRC = [
      ['Ujian Bertutur BM Kertas 3 – Berkumpulan (Set 2)', ''],
      ['Ujian Bertutur BM SPM Kertas 3 – Ujian Bertutur Lisan Individu', ''],
      ['Modul Kompilasi Bijak Bertutur (PerkasaSPM)', 'MPSM Perak'],
      ['Modul Kompilasi Latihan Ujian Bertutur Berpandukan Tema Buku Teks Bahasa Melayu Tingkatan 4 &amp; 5', 'Pejabat Pendidikan Daerah Tawau, Januari 2022'],
      ['Soalan KBAT Ujian Kemahiran Bertutur', 'Asnah Ismail, SMKKB, Pulau Pinang'],
    ];
    const cols = ['#d8182a', '#f0a81c', '#1f62dc', '#a823b8', '#12a04a'];
    intro.insertAdjacentHTML('afterend', `<div class="lx-info-wrap"><button type="button" class="lx-info-btn" aria-expanded="false" aria-controls="lxInfoPop"><i aria-hidden="true">i</i>Info</button>`
      + `<div class="lx-info-pop" id="lxInfoPop" role="dialog" aria-label="Adaptasi Soalan Latihan dan Kuiz"><button type="button" class="lx-info-x" aria-label="Tutup">✕</button>`
      + `<h3>📚 Adaptasi Soalan Latihan dan Kuiz</h3><ol>${SRC.map((x, i) => `<li style="--c:${cols[i]}">${x[0]}${x[1] ? `<small>${x[1]}</small>` : ''}</li>`).join('')}</ol></div></div>`);
    const wrap = sec.querySelector('.lx-info-wrap');
    const ib = wrap.querySelector('.lx-info-btn');
    const setOpen = (o) => { wrap.classList.toggle('open', o); ib.setAttribute('aria-expanded', String(o)); };
    ib.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!wrap.classList.contains('open')); });
    wrap.querySelector('.lx-info-x').addEventListener('click', () => { setOpen(false); ib.focus(); });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && wrap.classList.contains('open')) { setOpen(false); ib.focus(); } });
  }

  map.querySelectorAll('.world-zone-button').forEach((b) => b.style.setProperty('--z', ZONES[b.dataset.world] || '#2f6ff0'));

  const hint = document.createElement('div');
  hint.className = 'lx-hint';
  hint.innerHTML = '<i aria-hidden="true">👆</i> Tekan wilayah untuk mula!';
  map.appendChild(hint);

  const panel = sec.querySelector('.world-bottom-panel');
  map.addEventListener('click', (e) => {
    const btn = e.target.closest('.world-zone-button, .world-castle-button');
    if (!btn) return;
    const key = btn.classList.contains('world-castle-button') ? 'castle' : btn.dataset.world;
    const color = ZONES[key] || '#2f6ff0';
    hint.classList.add('gone');
    map.querySelectorAll('.lx-pin').forEach((n) => n.remove());
    if (btn.classList.contains('world-zone-button')) btn.insertAdjacentHTML('beforeend', '<span class="lx-pin" aria-hidden="true">📍</span>');
    if (panel) {
      panel.style.setProperty('--t', color);
      panel.classList.remove('lx-swap');
      void panel.offsetWidth;
      panel.classList.add('lx-swap');
    }
    if (!reduced) {
      const r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, color);
    }
  });
  // Token pemain (watak B) & kamera
  const token = document.createElement('div');
  token.className = 'lx-token';
  token.setAttribute('aria-hidden', 'true');
  token.innerHTML = '<span class="lx-token-in"><span class="lx-face"><img src="assets/anime-B-hero.webp" alt=""></span><span class="lx-tag">ANDA</span></span><span class="lx-shadow"></span>';
  map.appendChild(token);
  const moveTo = (btn, key) => {
    const mr = map.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const sx = mr.width / map.offsetWidth || 1;
    const x = ((br.left + br.width / 2 - mr.left) / sx / map.offsetWidth) * 100;
    const y = ((br.bottom - mr.top) / sx / map.offsetHeight) * 100 + 6;
    token.classList.remove('hop');
    void token.offsetWidth;
    token.classList.add('hop');
    token.style.left = `${Math.min(94, Math.max(6, x))}%`;
    token.style.top = `${Math.min(92, y)}%`;
    if (window.innerWidth > 900 && !reduced) {
      map.style.transformOrigin = `${x}% ${y}%`;
      map.style.transform = key === 'castle' ? 'none' : 'scale(1.1)';
    }
  };
  map.addEventListener('click', (e) => {
    const btn = e.target.closest('.world-zone-button, .world-castle-button');
    if (!btn) return;
    moveTo(btn, btn.classList.contains('world-castle-button') ? 'castle' : btn.dataset.world);
  });

  // Bunga api di atas Istana Juara
  if (!reduced) {
    const cols = ['#ffd54a', '#ff4757', '#22b8ff', '#1fd18a', '#a970ff', '#ffffff'];
    setInterval(() => {
      if (!map.offsetParent) return;
      const cx = 40 + Math.random() * 20;
      const cy = 12 + Math.random() * 14;
      const col = cols[Math.floor(Math.random() * cols.length)];
      for (let i = 0; i < 16; i += 1) {
        const f = document.createElement('span');
        f.className = 'lx-fw';
        const a = (i / 16) * Math.PI * 2;
        const r = 40 + Math.random() * 30;
        f.style.cssText = `left:${cx}%;top:${cy}%;color:${col};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r + 20}px`;
        map.appendChild(f);
        setTimeout(() => f.remove(), 1400);
      }
    }, 2600);
  }

  // Pasukan pengembara
  const scroll = sec.querySelector('.world-map-scroll');
  if (scroll && !sec.querySelector('.lx-team')) {
    const team = [
      ['B', 'anime-B-hero', '#d8182a', '200%', '-4%'], ['I', 'anime-I', '#f0a81c', '205%', '-2%'], ['C', 'anime-C', '#1f62dc', '200%', '-3%'],
      ['A', 'anime-A1-hero', '#a823b8', '230%', '-6%'], ['R', 'anime-R', '#f07a1a', '200%', '-3%'], ['A', 'anime-A2', '#12a04a', '240%', '-5%'],
    ];
    scroll.insertAdjacentHTML('afterend', `<div class="lx-team"><span>✦ PASUKAN PENGEMBARA BICARA ✦</span><div class="lx-team-row">${team.map((t, n) => `<span class="lx-av" style="--c:${t[2]};--w:${t[3]};--y:${t[4]};--n:${n}"><i><img src="assets/${t[1]}.webp" alt=""></i><b>${t[0]}</b></span>`).join('')}</div></div>`);
  }
  // Butang main baharu
  const play = sec.querySelector('.world-start-button');
  if (play && !play.classList.contains('lx-play')) {
    play.classList.add('lx-play');
    play.setAttribute('aria-label', 'Main sekarang: masuk ke dunia permainan BICARA (dibuka dalam tab baharu)');
    play.innerHTML = '<span class="lx-ring" aria-hidden="true"></span><span class="lx-ring b" aria-hidden="true"></span>'
      + '<span class="lx-pico" aria-hidden="true">🎮</span>'
      + '<span class="lx-ptxt"><b>MAIN SEKARANG</b><small>Masuk ke dunia permainan BICARA</small></span>'
      + '<span class="lx-pgo" aria-hidden="true">▶</span>'
      + '<span class="lx-psp a" aria-hidden="true">✦</span><span class="lx-psp b" aria-hidden="true">✧</span><span class="lx-psp c" aria-hidden="true">★</span>';
  }
}

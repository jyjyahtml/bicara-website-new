// Video Simulasi: pentas panggung BICARA — langsir terbuka, lampu sorot, papan tanda bermentol,
// bingkai video emas, butang main/bunyi, tip ringkas dan barisan watak B-I-C-A-R-A.

const CAST = [
  { k: 'B', img: 'anime-B-hero', c: '#d8182a', w: '200%', y: '-4%' },
  { k: 'I', img: 'anime-I', c: '#f0a81c', w: '205%', y: '-2%' },
  { k: 'C', img: 'anime-C', c: '#1f62dc', w: '200%', y: '-3%' },
  { k: 'A', img: 'anime-A1-hero', c: '#a823b8', w: '230%', y: '-6%' },
  { k: 'R', img: 'anime-R', c: '#f07a1a', w: '200%', y: '-3%' },
  { k: 'A', img: 'anime-A2', c: '#12a04a', w: '240%', y: '-5%' },
];

const TIPS = [
  { i: '🎙️', t: 'Intonasi suara' },
  { i: '🧩', t: 'Susunan idea' },
  { i: '😊', t: 'Gaya yakin' },
];

const CSS = `
body.site-fx #video .heading > p{max-width:46ch}
body.site-fx #video .video-showcase{position:relative;isolation:isolate;overflow:hidden;padding:clamp(70px,8vw,96px) clamp(18px,5vw,64px) clamp(28px,4vw,44px)!important;
  border-radius:34px!important;border:0!important;
  background:radial-gradient(ellipse at 50% 0%,#1d4fb8 0%,#0a2160 45%,#050f33 100%)!important;
  box-shadow:0 30px 70px rgba(5,15,51,.45),inset 0 0 0 2px rgba(255,213,74,.25)!important;transform:none!important}
body.site-fx #video .video-showcase:before,body.site-fx #video .video-showcase:after{display:none!important}
body.site-fx #video .video-showcase-heading,body.site-fx #video .simulation-caption{display:none!important}

/* lampu sorot */
.vx-spot{position:absolute;top:-10%;width:46%;height:120%;z-index:-1;pointer-events:none;opacity:.5;
  background:conic-gradient(from 180deg at 50% 0%,transparent 160deg,rgba(255,236,150,.35) 175deg,rgba(255,236,150,.5) 180deg,rgba(255,236,150,.35) 185deg,transparent 200deg);
  filter:blur(6px);transform-origin:50% 0;animation:vxSweep 7s ease-in-out infinite alternate}
.vx-spot.l{left:2%}.vx-spot.r{right:2%;animation-delay:-3.5s;animation-direction:alternate-reverse}
.vx-stars{position:absolute;inset:0;z-index:-1;pointer-events:none;
  background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 82% 14%,#fff,transparent),radial-gradient(1px 1px at 40% 8%,#fff,transparent),
  radial-gradient(1.5px 1.5px at 66% 30%,#fff,transparent),radial-gradient(1px 1px at 25% 60%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 70%,#fff,transparent);opacity:.6;animation:vxTwinkle 3s ease-in-out infinite}

/* langsir */
.vx-curtain{position:absolute;top:0;bottom:0;width:52%;z-index:6;pointer-events:none;
  background:repeating-linear-gradient(90deg,#8e0b1a 0 18px,#c41a2c 18px 34px,#7a0815 34px 46px);
  box-shadow:inset 0 -40px 60px rgba(0,0,0,.45),0 0 30px rgba(0,0,0,.5)}
.vx-curtain:after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;background:repeating-linear-gradient(90deg,#ffc21a 0 10px,#c08308 10px 14px)}
.vx-curtain.l{left:0;animation:vxOpenL 1.6s cubic-bezier(.6,0,.2,1) .2s both}
.vx-curtain.r{right:0;animation:vxOpenR 1.6s cubic-bezier(.6,0,.2,1) .2s both}
.vx-valance{position:absolute;left:0;right:0;top:0;height:34px;z-index:7;pointer-events:none;
  background:radial-gradient(circle at 20px -6px,#c41a2c 24px,transparent 25px) 0 0/40px 34px repeat-x,linear-gradient(#8e0b1a,#8e0b1a) 0 0/100% 12px no-repeat;
  filter:drop-shadow(0 6px 6px rgba(0,0,0,.4))}
.vx-valance:after{content:"";position:absolute;left:0;right:0;top:10px;height:4px;background:#ffc21a}

/* papan tanda bermentol */
.vx-sign{position:absolute;left:50%;top:44px;translate:-50% 0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 26px;border-radius:16px;white-space:nowrap;
  font-family:var(--font-display);font-weight:800;font-size:clamp(15px,2vw,22px);letter-spacing:.06em;color:#1d2470;
  background:linear-gradient(180deg,#fff3a6,#ffc21a);box-shadow:0 6px 0 #c08308,0 0 30px rgba(255,194,26,.55)}
.vx-sign:before{content:"";position:absolute;inset:-8px;border-radius:22px;pointer-events:none;
  background:radial-gradient(circle,#fff 2.4px,#ffd54a 3.2px,transparent 4px) 0 0/16px 16px;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;padding:5px;animation:vxBulbs .8s steps(2) infinite}

/* bingkai video */
body.site-fx #video .video-player-frame{position:relative;z-index:2;padding:8px!important;border-radius:26px!important;margin-top:18px!important;
  background:linear-gradient(135deg,#fff3a6,#ffc21a 30%,#c08308 60%,#ffe36e)!important;
  box-shadow:0 0 0 3px rgba(255,255,255,.15),0 24px 50px rgba(0,0,0,.5),0 0 60px rgba(255,194,26,.35)!important;animation:vxGlow 3s ease-in-out infinite}
body.site-fx #video .video-screen{position:relative;border-radius:20px!important;overflow:hidden;background:#000;border:0!important;box-shadow:none!important}
body.site-fx #video .video-simulation-player{display:block;width:100%;border-radius:0!important}
.vx-play{position:absolute;inset:0;z-index:3;display:grid;place-items:center;border:0;background:rgba(5,15,51,.35);cursor:pointer;transition:opacity .35s}
.vx-play[hidden]{display:none}
.vx-play span{position:relative;display:grid;place-items:center;width:96px;height:96px;border-radius:50%;color:#1d2470;font-size:38px;padding-left:6px;
  background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 8px 0 #c08308,0 0 40px rgba(255,194,26,.7);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.vx-play span:before,.vx-play span:after{content:"";position:absolute;inset:-12px;border-radius:50%;border:3px solid rgba(255,213,74,.7);animation:vxRing 1.8s ease-out infinite}
.vx-play span:after{animation-delay:.9s}
.vx-play:hover span{transform:scale(1.1)}
.vx-sound{position:absolute;right:14px;top:14px;z-index:4;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:0;border-radius:999px;cursor:pointer;
  font-family:var(--font-display);font-weight:800;font-size:15px;color:#1d2470;background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 4px 0 #c08308,0 8px 16px rgba(0,0,0,.3);
  animation:vxNudge 2.4s ease-in-out infinite}
.vx-sound[hidden]{display:none}

/* tip & watak */
.vx-tips{position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:26px}
.vx-tip{display:inline-flex;align-items:center;gap:10px;padding:10px 18px 10px 10px;border-radius:999px;color:#fff;font-family:var(--font-display);font-weight:700;font-size:16px;
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(6px);animation:vxUp .6s cubic-bezier(.2,1.3,.4,1) both;transition:translate .3s cubic-bezier(.3,1.6,.5,1),background .3s}
.vx-tip:nth-child(2){animation-delay:.1s}.vx-tip:nth-child(3){animation-delay:.2s}
.vx-tip:hover{translate:0 -4px;background:rgba(255,213,74,.22)}
.vx-tip i{font-style:normal;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#fff;font-size:20px}
.vx-cast{position:relative;z-index:2;display:flex;justify-content:center;gap:clamp(8px,2vw,20px);margin-top:28px;flex-wrap:wrap}
.vx-av{position:relative;width:clamp(46px,7vw,74px);aspect-ratio:1;border-radius:50%;cursor:default;
  background:radial-gradient(circle at 50% 35%,#fff,var(--c) 75%);box-shadow:0 0 0 3px #fff,0 0 0 6px var(--c),0 10px 18px rgba(0,0,0,.4);
  animation:vxWave 2.4s ease-in-out infinite;animation-delay:calc(var(--n) * .15s);transition:scale .3s cubic-bezier(.3,1.6,.5,1)}
.vx-face{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.vx-av img{position:absolute;left:50%;top:var(--y);width:var(--w);max-width:none;translate:-50% 0}
.vx-av b{position:absolute;right:-2px;bottom:-2px;display:grid;place-items:center;width:24px;height:24px;border-radius:8px;font-family:var(--font-display);font-size:14px;
  color:#fff;background:var(--c);border:2px solid #fff}
.vx-av:hover{scale:1.15}
.vx-cast-wrap{text-align:center}
.vx-cast-label{display:block;margin-top:24px;color:#ffd54a;font-family:var(--font-display);font-weight:800;letter-spacing:.1em;font-size:13px}

@keyframes vxSweep{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes vxTwinkle{50%{opacity:.25}}
@keyframes vxOpenL{from{transform:translateX(0)}to{transform:translateX(-94%)}}
@keyframes vxOpenR{from{transform:translateX(0)}to{transform:translateX(94%)}}
@keyframes vxBulbs{50%{filter:brightness(.55)}}
@keyframes vxGlow{50%{box-shadow:0 0 0 3px rgba(255,255,255,.15),0 24px 50px rgba(0,0,0,.5),0 0 90px rgba(255,194,26,.6)}}
@keyframes vxRing{from{transform:scale(.9);opacity:1}to{transform:scale(1.5);opacity:0}}
@keyframes vxNudge{0%,100%{transform:none}50%{transform:translateY(-3px)}}
@keyframes vxUp{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
@keyframes vxWave{0%,100%{translate:0 0}50%{translate:0 -10px}}
@media (max-width:600px){.vx-sign{top:40px;padding:8px 16px}.vx-play span{width:72px;height:72px;font-size:28px}
  .vx-sound{right:8px;top:8px;padding:6px 10px;font-size:12px}.vx-cast{flex-wrap:nowrap;gap:6px}.vx-av b{width:20px;height:20px;font-size:12px}}
@media (prefers-reduced-motion:reduce){#video *,#video *:before,#video *:after{animation:none!important}.vx-curtain{display:none}}
`;

export function setupVideoFx() {
  const sec = document.getElementById('video');
  const show = sec && sec.querySelector('.video-showcase');
  if (!show || show.dataset.vx) return;
  show.dataset.vx = '1';
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const intro = sec.querySelector('.heading > p');
  if (intro) intro.textContent = 'Tonton, hayati dan tiru gaya bicara yang hebat.';

  show.insertAdjacentHTML('afterbegin', `
    <span class="vx-stars" aria-hidden="true"></span>
    <span class="vx-spot l" aria-hidden="true"></span><span class="vx-spot r" aria-hidden="true"></span>
    <span class="vx-valance" aria-hidden="true"></span>
    <span class="vx-curtain l" aria-hidden="true"></span><span class="vx-curtain r" aria-hidden="true"></span>
    <div class="vx-sign">🎬 RUANG TONTONAN BICARA</div>`);

  const frame = show.querySelector('.video-player-frame');
  if (frame) {
    frame.insertAdjacentHTML('afterend', `
      <div class="vx-tips">${TIPS.map((t) => `<span class="vx-tip"><i aria-hidden="true">${t.i}</i>Perhatikan ${t.t.toLowerCase()}</span>`).join('')}</div>
      <div class="vx-cast-wrap"><span class="vx-cast-label">✦ WATAK FORMULA BICARA ✦</span>
      <div class="vx-cast">${CAST.map((c, n) => `<span class="vx-av" style="--c:${c.c};--w:${c.w};--y:${c.y};--n:${n}" title="${c.k}"><span class="vx-face"><img src="assets/${c.img}.webp" alt=""></span><b>${c.k}</b></span>`).join('')}</div></div>`);
  }

  const screen = show.querySelector('.video-screen');
  const video = show.querySelector('video');
  if (!screen || !video) return;
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'vx-play';
  play.setAttribute('aria-label', 'Main video');
  play.innerHTML = '<span aria-hidden="true">▶</span>';
  const sound = document.createElement('button');
  sound.type = 'button';
  sound.className = 'vx-sound';
  sound.innerHTML = '🔊 Hidupkan bunyi';
  screen.append(play, sound);

  const sync = () => {
    play.hidden = !video.paused;
    sound.hidden = !video.muted || video.paused;
  };
  play.addEventListener('click', () => {
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  });
  sound.addEventListener('click', () => {
    video.muted = false;
    video.volume = 1;
    sync();
  });
  ['play', 'pause', 'volumechange', 'ended'].forEach((ev) => video.addEventListener(ev, sync));
  sync();
}

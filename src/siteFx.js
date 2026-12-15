// Lapisan reka bentuk seluruh laman BICARA: fon seragam, navigasi baharu,
// dan animasi untuk Laman Utama, Nota Bertema serta Maklum Balas.

const NAV = {
  utama: { c: '#ffc21a', ink: '#1d2470', svg: '<path d="M3 11.2 12 4l9 7.2V20a1 1 0 0 1-1 1h-5.2v-6H9.2v6H4a1 1 0 0 1-1-1z"/>' },
  formula: { c: '#ff4757', ink: '#ffffff', svg: '<path d="M12 2.8l1.9 5.4 5.4 1.9-5.4 1.9L12 17.4l-1.9-5.4-5.4-1.9 5.4-1.9z"/><path d="M18.6 14.6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>' },
  nota: { c: '#22b8ff', ink: '#ffffff', svg: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/><path d="M8.5 7.5h7M8.5 11h7"/>' },
  video: { c: '#a970ff', ink: '#ffffff', svg: '<rect x="2.8" y="5" width="18.4" height="14" rx="3.2"/><path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor"/>' },
  latihan: { c: '#1fd18a', ink: '#ffffff', svg: '<path d="M6.5 8.5h11a4.2 4.2 0 0 1 4.1 5.1l-.6 2.7a2.4 2.4 0 0 1-4.2 1L14.9 15H9.1l-1.9 2.3a2.4 2.4 0 0 1-4.2-1l-.6-2.7a4.2 4.2 0 0 1 4.1-5.1z"/><path d="M8.2 10.8v3.2M6.6 12.4h3.2"/><circle cx="15.8" cy="11.6" r=".95" fill="currentColor"/><circle cx="17.7" cy="13.4" r=".95" fill="currentColor"/>' },
  maklum: { c: '#ff8f3a', ink: '#ffffff', svg: '<path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17h-8.5L7 20.5V17H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5z"/><path d="M7.5 9.5h9M7.5 12.5h6"/>' },
};

const THEME_COLORS = ['#13b89a', '#e0344c', '#f08a12', '#22b14c', '#e8a600', '#2f6ff0'];

const CSS = `
/* ===== Fon & asas seragam ===== */
:root{--font-display:"Baloo 2","Fredoka",system-ui,sans-serif!important;--font-body:"Nunito","Segoe UI",system-ui,sans-serif!important;
  --fx-navy:#0a2160;--fx-gold:#ffc21a}
body{font-family:var(--font-body)!important;-webkit-font-smoothing:antialiased}
button,input,select,textarea{font-family:var(--font-body)}
h1,h2,h3,h4,.brand-word,.anime-letter,.detail-badge,.flow-step-name,.art-label,footer strong{font-family:var(--font-display)!important;letter-spacing:0!important}
h2{font-weight:800!important;line-height:1.08!important}
h3{font-weight:700!important}

/* Tajuk bahagian: kilauan seragam */
body.site-fx .heading h2,body.site-fx #formula .heading h2{
  background:linear-gradient(90deg,#0b3a9e 0%,#1a6fff 22%,#0b3a9e 42%,#ffb400 50%,#0b3a9e 58%,#1a6fff 78%,#0b3a9e 100%);background-size:200% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent!important;animation:sxText 6s linear infinite;
  font-size:clamp(32px,4.4vw,52px)!important}
body.site-fx .objective-showcase .heading h2{background-image:linear-gradient(90deg,#ffffff 0%,#a8e4ff 22%,#ffffff 42%,#ffd54a 50%,#ffffff 58%,#a8e4ff 78%,#ffffff 100%)}
body.site-fx .heading .eyebrow{display:inline-flex;align-items:center;gap:8px;padding:8px 18px!important;border-radius:999px!important;
  font-family:var(--font-display)!important;font-weight:800!important;font-size:13px!important;letter-spacing:.12em!important;
  background:linear-gradient(135deg,#0a2160,#1747b8)!important;color:#ffd54a!important;border:1px solid rgba(255,213,74,.45)!important;
  box-shadow:0 8px 20px rgba(10,33,96,.25),0 0 0 4px rgba(255,213,74,.12)!important;animation:sxChip 3s ease-in-out infinite}
body.site-fx .heading > p{font-size:17px;max-width:62ch;margin-inline:auto}

/* ===== Navigasi ===== */
body.site-fx header{background:linear-gradient(180deg,rgba(5,20,64,.94),rgba(9,38,108,.9))!important;
  backdrop-filter:blur(18px) saturate(1.5)!important;border-bottom:0!important;box-shadow:0 10px 30px rgba(0,10,40,.35)!important}
.sx-rainbow{position:absolute;left:0;right:0;bottom:0;height:3px;pointer-events:none;
  background:linear-gradient(90deg,#ff4757,#ffc21a,#1fd18a,#22b8ff,#a970ff,#ff8f3a,#ff4757);background-size:200% 100%;animation:sxText 6s linear infinite}
body.site-fx .brand-word{background:linear-gradient(100deg,#ffe36e 0%,#ffffff 20%,#ffc21a 40%,#ffe36e 60%,#ffffff 80%,#ffc21a);background-size:250% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-stroke:0!important;
  font-weight:800!important;filter:drop-shadow(0 2px 0 #0a2160) drop-shadow(0 0 10px rgba(255,194,26,.35));animation:sxText 5s linear infinite}
body.site-fx .brand small{font-family:var(--font-display)!important;color:#ffd54a!important;letter-spacing:.04em}

body.site-fx:not(.sx-mobile) .links{position:relative;display:flex!important;align-items:center;gap:4px!important;padding:6px!important;border-radius:999px!important;
  background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:inset 0 1px rgba(255,255,255,.12)}
body.site-fx .links a{position:relative;z-index:1;display:flex!important;align-items:center;gap:8px;padding:6px 15px 6px 6px!important;border-radius:999px!important;
  color:#e3ecff!important;font-family:var(--font-display)!important;font-weight:700!important;font-size:15px!important;line-height:1!important;
  background:transparent!important;box-shadow:none!important;border:0!important;transform:none;transition:color .35s,transform .35s cubic-bezier(.3,1.6,.5,1)!important;white-space:nowrap}
body.site-fx .links a:before,body.site-fx .links a:after{display:none!important}
body.site-fx .links a .ico{display:none!important}
.sx-ico{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;flex:none;
  background:color-mix(in srgb,var(--c) 22%,transparent);color:var(--c);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 55%,transparent);
  transition:transform .45s cubic-bezier(.3,1.7,.5,1),background .3s,color .3s}
.sx-ico svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
body.site-fx .links a:hover{color:#fff!important;transform:translateY(-2px)}
body.site-fx .links a:hover .sx-ico{transform:rotate(-12deg) scale(1.15);background:var(--c);color:#fff}
body.site-fx .links a.active{color:var(--ink)!important}
body.site-fx .links a.active .sx-ico{background:rgba(255,255,255,.32);color:var(--ink);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6);animation:sxIcoPop .6s cubic-bezier(.3,1.7,.5,1)}
.sx-pill{position:absolute;z-index:0;top:6px;bottom:6px;left:0;width:0;border-radius:999px;pointer-events:none;overflow:hidden;
  background:linear-gradient(135deg,color-mix(in srgb,var(--c) 55%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 75%,#000));
  box-shadow:0 6px 18px color-mix(in srgb,var(--c) 55%,transparent),inset 0 1px rgba(255,255,255,.6),inset 0 -2px rgba(0,0,0,.12);
  transition:left .55s cubic-bezier(.45,1.45,.4,1),width .55s cubic-bezier(.45,1.45,.4,1),background .4s,box-shadow .4s}
.sx-pill:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);
  background-size:250% 100%;animation:sxSweep 3.2s ease-in-out infinite}
body.site-fx.sx-mobile .sx-pill{display:none}
body.site-fx.sx-mobile .links a{padding:8px 14px 8px 8px!important;border-radius:16px!important}
body.site-fx.sx-mobile .links a.active{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 55%,#fff),var(--c))!important}
body.site-fx .menu{border-radius:16px!important;background:linear-gradient(160deg,#ffe36e,#ffc21a)!important;box-shadow:0 5px 0 #c08308,0 8px 18px rgba(0,0,0,.3)!important}

/* ===== Laman Utama ===== */
body.site-fx .objective-showcase:before,body.site-fx .heading:before{display:none!important}
body.site-fx .hero{overflow:hidden;position:relative}
body.site-fx .hero > img{width:100%;height:auto}
.sx-hero-fx{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}
.sx-hero-fx .sx-shine{position:absolute;inset:-20% -60%;background:linear-gradient(105deg,transparent 44%,rgba(255,255,255,.45) 50%,transparent 56%);animation:sxHeroShine 7s ease-in-out infinite}
.sx-spark{position:absolute;color:#fff;font-size:var(--s);text-shadow:0 0 10px #ffd54a,0 0 18px #4fc3ff;animation:sxTwinkle var(--d) ease-in-out var(--dl) infinite}
.sx-bubble{position:absolute;bottom:-40px;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.9),rgba(255,255,255,.15) 60%,transparent);
  animation:sxRise var(--d) linear var(--dl) infinite}
/* Kad objektif: ringkas & kemas — video sebagai tumpuan, tajuk + satu ayat */
body.site-fx .objective-showcase .heading:after,body.site-fx .objective-showcase .heading:before{display:none!important}
body.site-fx .objective-showcase .heading > p{font-size:18px!important;opacity:.9}
body.site-fx .welcome-grid{gap:clamp(18px,2.4vw,30px)!important;align-items:stretch!important}
body.site-fx .welcome-card{--k:#ffc21a;position:relative;display:flex!important;flex-direction:column;padding:0!important;margin:0!important;min-height:0!important;height:auto!important;top:0!important;border-radius:28px!important;overflow:hidden!important;
  background:#fff!important;border:0!important;transform:none!important;
  box-shadow:0 18px 40px rgba(0,10,40,.35),inset 0 -6px 0 var(--k)!important;
  translate:0 0;animation:sxCardIn .8s cubic-bezier(.2,1.2,.4,1) both;transition:translate .45s cubic-bezier(.3,1.5,.5,1),box-shadow .4s!important}
body.site-fx .welcome-card:nth-child(2){--k:#22b8ff;animation-delay:.12s}
body.site-fx .welcome-card:nth-child(3){--k:#ff4757;animation-delay:.24s}
body.site-fx .welcome-card:before,body.site-fx .welcome-card:after{display:none!important}
body.site-fx .welcome-card:hover{translate:0 -10px;box-shadow:0 28px 54px rgba(0,10,40,.45),0 0 0 4px var(--k),inset 0 -6px 0 var(--k)!important}
body.site-fx .objective-showcase .welcome-grid .welcome-card.welcome-card,body.site-fx .objective-showcase .welcome-grid .welcome-card.welcome-card:hover{transform:none!important}
body.site-fx .welcome-art{display:none!important}
.sx-wmedia{position:relative;overflow:hidden;aspect-ratio:4/3;background:#0a2160}
body.site-fx .welcome-card .welcome-feature-video{display:block;width:100%!important;height:100%!important;object-fit:cover;border-radius:0!important;margin:0!important;border:0!important;padding:0!important;box-shadow:none!important;outline:0!important;
  transition:transform .9s cubic-bezier(.2,.8,.2,1)!important}
body.site-fx .welcome-card:hover .welcome-feature-video{transform:scale(1.06)}
.sx-wmedia:after{content:"";position:absolute;inset:auto 0 0;height:40%;background:linear-gradient(to top,rgba(6,20,61,.45),transparent);pointer-events:none}
.sx-wnum{position:absolute;left:14px;top:14px;z-index:2;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;
  font-family:var(--font-display);font-weight:800;font-size:20px;color:#1d2470;background:var(--k);border:3px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.3)}
.sx-wico{position:absolute;right:14px;top:14px;z-index:2;display:grid;place-items:center;width:48px;height:48px;border-radius:16px;font-size:26px;
  background:rgba(255,255,255,.92);box-shadow:0 6px 14px rgba(0,0,0,.25);animation:sxHop 2.4s cubic-bezier(.3,1.5,.5,1) infinite}
body.site-fx .welcome-card:nth-child(2) .sx-wico{animation-delay:.4s}body.site-fx .welcome-card:nth-child(3) .sx-wico{animation-delay:.8s}
body.site-fx .welcome-copy{padding:20px 22px 28px!important;text-align:center;background:none!important;min-height:0!important;height:auto!important;flex:1;display:flex;flex-direction:column;justify-content:center;margin:0!important}
body.site-fx .welcome-copy:before,body.site-fx .welcome-copy:after{display:none!important}
body.site-fx .welcome-copy .welcome-number,body.site-fx .welcome-copy .welcome-line{display:none!important}
body.site-fx .welcome-copy h3{padding:0!important;width:100%;text-align:center!important;margin:0 0 6px!important;font-size:26px!important;color:#0a2160!important}
body.site-fx .welcome-copy p{padding:0!important;width:100%;max-width:none!important;text-align:center!important;margin:0!important;font-size:16px!important;line-height:1.5!important;color:#4a5b85!important}

/* ===== Nota Bertema ===== */
body.site-fx #nota .cards .card{--t:#2f6ff0;overflow:hidden;border:2px solid color-mix(in srgb,var(--t) 30%,#fff)!important;
  border-top:6px solid var(--t)!important;animation:sxCardIn .75s cubic-bezier(.2,1.2,.4,1) both;
  transition:transform .45s cubic-bezier(.3,1.5,.5,1),box-shadow .4s,border-color .4s!important}
body.site-fx #nota .cards .card:nth-child(2){animation-delay:.08s}body.site-fx #nota .cards .card:nth-child(3){animation-delay:.16s}
body.site-fx #nota .cards .card:nth-child(4){animation-delay:.24s}body.site-fx #nota .cards .card:nth-child(5){animation-delay:.32s}
body.site-fx #nota .cards .card:nth-child(6){animation-delay:.4s}
body.site-fx #nota .cards .card:hover{transform:translateY(-12px) rotate(-.6deg)!important;border-color:var(--t)!important;
  box-shadow:0 26px 50px color-mix(in srgb,var(--t) 30%,rgba(0,10,40,.2)),0 0 0 4px color-mix(in srgb,var(--t) 22%,transparent)!important}
body.site-fx #nota .card-top{position:relative;overflow:hidden}
body.site-fx #nota .card-top img{transition:transform 1s cubic-bezier(.2,.8,.2,1)!important}
body.site-fx #nota .cards .card:hover .card-top img{transform:scale(1.1) rotate(1deg)!important}
.sx-tag{position:absolute!important;left:12px!important;top:12px!important;right:auto!important;bottom:auto!important;margin:0!important;z-index:3;padding:5px 12px;border-radius:999px;font-family:var(--font-display);font-weight:800;font-size:13px;
  color:#fff;background:var(--t);box-shadow:0 4px 0 color-mix(in srgb,var(--t) 70%,#000),0 6px 14px rgba(0,0,0,.25);border:2px solid #fff}
.sx-card-shine{position:absolute!important;inset:-30% -70%;z-index:2;pointer-events:none;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.6) 50%,transparent 58%);translate:-60% 0;opacity:0}
body.site-fx #nota .cards .card:hover .sx-card-shine{animation:sxSweepOnce .9s ease forwards}
body.site-fx #nota .card-body h3{color:color-mix(in srgb,var(--t) 55%,#0a2160)!important;font-size:22px!important}
body.site-fx #nota .card-action{background:linear-gradient(160deg,color-mix(in srgb,var(--t) 50%,#fff),var(--t))!important;color:#fff!important;
  border:0!important;border-radius:999px!important;padding:10px 18px!important;font-family:var(--font-display)!important;font-weight:800!important;font-size:15px!important;
  box-shadow:0 4px 0 color-mix(in srgb,var(--t) 65%,#000),0 8px 16px color-mix(in srgb,var(--t) 35%,transparent)!important;
  text-shadow:0 1px 0 rgba(0,0,0,.2);transition:transform .3s cubic-bezier(.3,1.6,.5,1),box-shadow .3s!important}
body.site-fx #nota .card-action:hover{transform:translateY(-3px) scale(1.04)}
body.site-fx #nota .card-action:active{transform:translateY(2px);box-shadow:0 1px 0 color-mix(in srgb,var(--t) 65%,#000)!important}
body.site-fx #nota .card-action:before{display:none!important}

body.site-fx .health-close{flex:none!important;display:inline-flex!important;font-size:18px!important;align-items:center;gap:6px;width:auto!important;height:auto!important;min-width:0!important;
  padding:9px 16px!important;border-radius:999px!important;white-space:nowrap!important;line-height:1!important;font-family:var(--font-display)!important;font-weight:800!important;
  background:linear-gradient(160deg,#ffe36e,#ffc21a)!important;color:#1d2470!important;border:0!important;box-shadow:0 4px 0 #c08308,0 8px 16px rgba(0,0,0,.15)!important;
  transition:transform .3s cubic-bezier(.3,1.6,.5,1)!important}
body.site-fx .health-close:hover{transform:translateY(-2px) scale(1.04)}
body.site-fx .health-close:after,body.site-fx .health-close:before{position:static!important;white-space:nowrap!important;width:auto!important;margin:0!important;font-size:14px!important}

/* ===== Maklum Balas ===== */
body.site-fx .feedback-emblem{animation:sxFloat 3.4s ease-in-out infinite}
body.site-fx .feedback-emblem span{display:inline-block;animation:sxWiggle 3s ease-in-out infinite}
body.site-fx .feedback-heading h2{font-size:clamp(32px,4.4vw,52px)!important}
body.site-fx .feedback-heading h2 em{font-style:normal;background:linear-gradient(90deg,#ffd54a,#ff9f43,#ffd54a,#fff3a6,#ffd54a);background-size:200% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent!important;animation:sxText 4s linear infinite}
body.site-fx .feedback-pills span{transition:transform .35s cubic-bezier(.3,1.7,.5,1),background .3s;animation:sxCardIn .6s cubic-bezier(.2,1.3,.4,1) both}
body.site-fx .feedback-pills span:nth-child(2){animation-delay:.1s}body.site-fx .feedback-pills span:nth-child(3){animation-delay:.2s}
body.site-fx .feedback-pills span:hover{transform:translateY(-4px) scale(1.08) rotate(-2deg);background:rgba(255,213,74,.25)!important}
body.site-fx .side-illustration .bubble{animation:sxFloat 3s ease-in-out infinite}
body.site-fx .side-illustration .bubble-back{animation-delay:-1.4s}
body.site-fx .side-mail{animation:sxMail 3.6s ease-in-out infinite}
body.site-fx .feedback-side,body.site-fx .feedback-form-card{animation:sxCardIn .8s cubic-bezier(.2,1.2,.4,1) both}
body.site-fx .feedback-form-card{animation-delay:.15s;position:relative;isolation:isolate}
.sx-border{position:absolute;inset:-3px;border-radius:inherit;z-index:-1;pointer-events:none;padding:3px;overflow:hidden;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.sx-border:before{content:"";position:absolute;left:50%;top:50%;width:200%;aspect-ratio:1;translate:-50% -50%;
  background:conic-gradient(#ffc21a,#ff4757,#a970ff,#22b8ff,#1fd18a,#ffc21a);animation:sxSpin 5s linear infinite}
body.site-fx .feedback-form-card .field{transition:border-color .25s,box-shadow .25s,transform .25s!important}
body.site-fx .feedback-form-card .field:focus{border-color:#ffc21a!important;box-shadow:0 0 0 4px rgba(255,194,26,.28),0 8px 18px rgba(10,33,96,.12)!important;transform:translateY(-1px);outline:none}
body.site-fx .feedback-submit{position:relative;overflow:hidden;animation:sxPulse 2.4s ease-in-out infinite}
body.site-fx .feedback-submit:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.65) 50%,transparent 65%);background-size:250% 100%;animation:sxSweep 2.8s ease-in-out infinite;pointer-events:none}
body.site-fx .feedback-submit b{display:inline-block;animation:sxSpin 4s linear infinite}
.sx-confetti{position:fixed;z-index:9999;width:9px;height:13px;border-radius:2px;pointer-events:none;animation:sxConfetti 1.3s cubic-bezier(.15,.7,.3,1) forwards}

/* ===== Kaki laman ===== */
body.site-fx footer strong{font-size:34px!important;background:linear-gradient(90deg,#ffd54a,#fff,#ffc21a,#ffd54a);background-size:200% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent!important;animation:sxText 4s linear infinite}

@keyframes sxText{to{background-position:200% 0}}
@keyframes sxChip{50%{box-shadow:0 8px 20px rgba(10,33,96,.25),0 0 0 7px rgba(255,213,74,.06)}}
@keyframes sxSweep{0%,30%{background-position:150% 0}70%,100%{background-position:-50% 0}}
@keyframes sxSweepOnce{0%{translate:-60% 0;opacity:1}100%{translate:60% 0;opacity:0}}
@keyframes sxIcoPop{0%{transform:scale(.6) rotate(-30deg)}60%{transform:scale(1.2) rotate(8deg)}100%{transform:none}}
@keyframes sxKen{from{transform:scale(1)}to{transform:scale(1.08) translateY(-1.5%)}}
@keyframes sxHeroShine{0%,55%{translate:-70% 0}85%,100%{translate:70% 0}}
@keyframes sxTwinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1.1) rotate(90deg)}}
@keyframes sxRise{0%{transform:translateY(0);opacity:0}10%{opacity:.8}100%{transform:translateY(-120vh) translateX(30px);opacity:0}}
@keyframes sxCardIn{from{opacity:0;translate:0 40px;scale:.92}to{opacity:1;translate:0 0;scale:1}}
@keyframes sxBob{0%,100%{translate:0 0}50%{translate:0 -8px}}
@keyframes sxWiggle{0%,100%{rotate:0deg}10%{rotate:-8deg}20%{rotate:7deg}30%{rotate:-4deg}40%{rotate:0deg}}
@keyframes sxHop{0%,60%,100%{transform:translateY(0)}20%{transform:translateY(-12px) scale(1.12)}40%{transform:translateY(0) scale(.95)}}
@keyframes sxFloat{0%,100%{translate:0 0}50%{translate:0 -10px}}
@keyframes sxMail{0%,100%{translate:0 0;rotate:0deg}25%{translate:0 -8px;rotate:-8deg}50%{translate:0 0;rotate:0deg}75%{translate:0 -5px;rotate:6deg}}
@keyframes sxSpin{to{rotate:360deg}}
@keyframes sxPulse{0%,100%{box-shadow:0 6px 0 #c08308,0 10px 20px rgba(255,194,26,.3)}50%{box-shadow:0 6px 0 #c08308,0 10px 34px rgba(255,194,26,.65),0 0 0 6px rgba(255,213,74,.18)}}
@keyframes sxConfetti{from{transform:translate(0,0) rotate(0);opacity:1}to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}

@media (prefers-reduced-motion:reduce){
  body.site-fx *,body.site-fx *:before,body.site-fx *:after{animation:none!important;transition-duration:.01ms!important}
  .sx-hero-fx{display:none}
}
`;

function sparkleHTML(n) {
  const g = ['✦', '✧', '★', '✦'];
  let h = '';
  for (let i = 0; i < n; i += 1) {
    h += `<span class="sx-spark" style="left:${(Math.random() * 96).toFixed(1)}%;top:${(Math.random() * 90).toFixed(1)}%;--s:${(10 + Math.random() * 14).toFixed(0)}px;--d:${(2 + Math.random() * 2.5).toFixed(2)}s;--dl:${(-Math.random() * 4).toFixed(2)}s">${g[i % 4]}</span>`;
  }
  return h;
}

function bubbleHTML(n) {
  let h = '';
  for (let i = 0; i < n; i += 1) {
    h += `<span class="sx-bubble" style="left:${(Math.random() * 100).toFixed(1)}%;--s:${(6 + Math.random() * 14).toFixed(0)}px;--d:${(9 + Math.random() * 8).toFixed(1)}s;--dl:${(-Math.random() * 15).toFixed(1)}s"></span>`;
  }
  return h;
}

function setupNav() {
  const header = document.querySelector('header');
  const links = document.getElementById('links');
  if (!header || !links) return;
  const rb = document.createElement('span');
  rb.className = 'sx-rainbow';
  header.appendChild(rb);
  const anchors = [...links.querySelectorAll('a[href^="#"]')];
  anchors.forEach((a) => {
    const key = a.getAttribute('href').slice(1);
    const cfg = NAV[key];
    if (!cfg) return;
    a.style.setProperty('--c', cfg.c);
    a.style.setProperty('--ink', cfg.ink);
    const ico = document.createElement('span');
    ico.className = 'sx-ico';
    ico.setAttribute('aria-hidden', 'true');
    ico.innerHTML = `<svg viewBox="0 0 24 24">${cfg.svg}</svg>`;
    a.prepend(ico);
  });
  const pill = document.createElement('span');
  pill.className = 'sx-pill';
  pill.setAttribute('aria-hidden', 'true');
  links.prepend(pill);

  const menu = document.getElementById('menu');
  const place = () => {
    const mobile = !!menu && getComputedStyle(menu).display !== 'none';
    document.body.classList.toggle('sx-mobile', mobile);
    const act = links.querySelector('a.active');
    if (!act || mobile) return;
    pill.style.left = `${act.offsetLeft}px`;
    pill.style.width = `${act.offsetWidth}px`;
    pill.style.setProperty('--c', act.style.getPropertyValue('--c'));
  };
  new MutationObserver(place).observe(links, { subtree: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  setTimeout(place, 50);
  setTimeout(place, 600);
}

const OBJ = [
  { ico: '💡', p: 'Cetuskan idea bernas daripada soalan.' },
  { ico: '🎤', p: 'Huraikan isi dengan Formula BICARA.' },
  { ico: '🏆', p: 'Bertutur lancar tanpa menghafal.' },
];

function setupHome(reduced) {
  const banner = document.querySelector('.hero > img');
  if (banner && /banner-bicara\.webp/.test(banner.getAttribute('src') || '')) {
    banner.setAttribute('src', 'assets/banner-bicara-hd.webp');
    banner.setAttribute('decoding', 'async');
  }
  const intro = document.querySelector('.objective-showcase .heading > p');
  if (intro) intro.textContent = 'Tiga langkah menuju bicara yang hebat.';
  document.querySelectorAll('.welcome-card').forEach((card, i) => {
    const video = card.querySelector('.welcome-feature-video');
    const o = OBJ[i];
    if (!video || !o || card.querySelector('.sx-wmedia')) return;
    const media = document.createElement('div');
    media.className = 'sx-wmedia';
    video.replaceWith(media);
    media.appendChild(video);
    media.insertAdjacentHTML('beforeend', `<span class="sx-wnum">${i + 1}</span><span class="sx-wico" aria-hidden="true">${o.ico}</span>`);
    const p = card.querySelector('.welcome-copy p');
    if (p) p.textContent = o.p;
  });
  const hero = document.querySelector('.hero');
  if (hero && !reduced) {
    const fx = document.createElement('div');
    fx.className = 'sx-hero-fx';
    fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = `<span class="sx-shine"></span>${sparkleHTML(16)}${bubbleHTML(10)}`;
    hero.appendChild(fx);
  }
}

function setupNota() {
  document.querySelectorAll('#nota .cards .card').forEach((card, i) => {
    const color = THEME_COLORS[i % THEME_COLORS.length];
    card.style.setProperty('--t', color);
    const top = card.querySelector('.card-top');
    if (top && !top.querySelector('.sx-tag')) {
      top.insertAdjacentHTML('beforeend', `<span class="sx-tag">Tema ${i + 1}</span><span class="sx-card-shine" aria-hidden="true"></span>`);
    }
  });
}

export function confetti(x, y) {
  const colors = ['#ffc21a', '#ff4757', '#22b8ff', '#1fd18a', '#a970ff', '#ff8f3a'];
  for (let i = 0; i < 36; i += 1) {
    const c = document.createElement('span');
    c.className = 'sx-confetti';
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
    const dist = 120 + Math.random() * 200;
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
    c.style.background = colors[i % colors.length];
    c.style.setProperty('--x', `${Math.cos(ang) * dist}px`);
    c.style.setProperty('--y', `${Math.sin(ang) * dist + 160}px`);
    c.style.setProperty('--r', `${(Math.random() * 720 - 360).toFixed(0)}deg`);
    c.style.animationDelay = `${(Math.random() * 0.12).toFixed(2)}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1600);
  }
}

function setupFeedback(reduced) {
  const card = document.querySelector('.feedback-form-card');
  if (card && !card.querySelector('.sx-border')) {
    const b = document.createElement('span');
    b.className = 'sx-border';
    b.setAttribute('aria-hidden', 'true');
    card.prepend(b);
  }
  const form = document.getElementById('feedbackForm');
  if (form && !reduced) {
    form.addEventListener('submit', () => {
      if (!form.checkValidity()) return;
      const btn = form.querySelector('.feedback-submit');
      const r = (btn || form).getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2);
    });
  }
}

export function setupSiteFx() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  document.body.classList.add('site-fx');
  setupNav();
  setupHome(reduced);
  setupNota();
  setupFeedback(reduced);
}

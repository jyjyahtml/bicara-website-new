// Muzik latar comel BICARA: lagu kotak muzik yang dijana terus dengan Web Audio
// (tiada fail audio). Bermula selepas sentuhan/klik pertama, boleh dimatikan
// dengan butang 🎵, diperlahankan bila video dimainkan & dijeda bila tab disembunyikan.

const KEY = 'bicara-muzik';
const VOL = 0.13;
const BPM = 104;
const STEP = 60 / BPM / 2; // satu not 1/8

// 8 bar × 8 langkah (nombor MIDI, null = rehat)
const MELODY = [
  76, 79, 84, 79, 76, 79, 81, 79,
  81, null, 76, 79, 81, 84, 81, null,
  77, 81, 84, null, 81, 79, 77, null,
  79, null, 74, 76, 79, 83, 79, null,
  84, null, 83, 81, 79, null, 76, 79,
  81, 79, 76, null, 74, 76, 79, null,
  77, null, 81, 79, 77, 76, 74, null,
  74, 76, 79, 83, 84, null, null, null,
];
const ROOTS = [48, 45, 41, 43, 48, 45, 41, 43];
const CHORDS = { 48: [60, 64, 67], 45: [57, 60, 64], 41: [53, 57, 60], 43: [55, 59, 62] };

const CSS = `
.mz-btn{position:fixed;right:18px;bottom:88px;z-index:950;width:52px;height:52px;border-radius:50%;border:3px solid #fff;cursor:pointer;
  display:grid;place-items:center;padding:0;background:linear-gradient(145deg,#ff8fc7,#a970ff);color:#fff;font-size:22px;
  box-shadow:0 6px 0 #7a3fd1,0 12px 24px rgba(122,63,209,.35);transition:transform .2s,box-shadow .2s,filter .2s}
.mz-btn:hover{transform:translateY(-3px) rotate(-6deg)}
.mz-btn:active{transform:translateY(4px);box-shadow:0 2px 0 #7a3fd1}
.mz-btn:focus-visible{outline:3px solid #ffd54a;outline-offset:3px}
.mz-btn .mz-ic{line-height:1;transition:transform .3s}
.mz-btn.on .mz-ic{animation:mzBob 1.15s ease-in-out infinite}
.mz-btn.off{filter:grayscale(.75) brightness(.95)}
.mz-btn.off:after{content:"";position:absolute;width:34px;height:3px;border-radius:3px;background:#fff;transform:rotate(-45deg);box-shadow:0 0 0 1.5px #7a3fd1}
.mz-notes{position:absolute;inset:0;pointer-events:none}
.mz-notes i{position:absolute;left:50%;top:0;font-style:normal;font-size:14px;opacity:0;color:#ff8fc7;text-shadow:0 1px 0 #fff}
.mz-btn.on .mz-notes i{animation:mzFly 2.4s ease-out infinite}
.mz-btn.on .mz-notes i:nth-child(2){animation-delay:.8s;color:#a970ff}
.mz-btn.on .mz-notes i:nth-child(3){animation-delay:1.6s;color:#22b8ff}
.mz-tip{position:absolute;right:62px;top:50%;translate:0 -50%;white-space:nowrap;background:#fff;color:#5a2fa8;border:2px solid #d9c6ff;
  border-radius:999px;padding:6px 12px;font:800 12.5px/1 'Nunito',sans-serif;box-shadow:0 6px 16px rgba(90,47,168,.2);
  opacity:0;pointer-events:none;transition:opacity .25s,translate .25s}
.mz-btn:hover .mz-tip,.mz-btn.tip .mz-tip{opacity:1;translate:-4px -50%}
@keyframes mzBob{0%,100%{transform:rotate(-10deg) scale(1)}50%{transform:rotate(10deg) scale(1.12)}}
@keyframes mzFly{0%{opacity:0;transform:translate(-50%,6px)}20%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + 18px),-34px) rotate(20deg)}}
@media (max-width:700px){.mz-btn{width:46px;height:46px;font-size:19px;right:12px;bottom:80px}.mz-tip{display:none}}
@media (prefers-reduced-motion:reduce){.mz-btn *{animation:none!important}}
`;

const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export function setupMusicFx() {
  if (document.querySelector('.mz-btn')) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  let pref = 'on';
  try { pref = localStorage.getItem(KEY) || 'on'; } catch (e) { /* storan tidak tersedia */ }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mz-btn';
  btn.innerHTML = '<span class="mz-ic" aria-hidden="true">🎵</span><span class="mz-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span><span class="mz-tip"></span>';
  document.body.appendChild(btn);
  const tip = btn.querySelector('.mz-tip');

  let ctx = null;
  let master = null;
  let timer = null;
  let step = 0;
  let next = 0;
  let wanted = pref !== 'off'; // pengguna mahu muzik
  let started = false; // sudah ada interaksi pengguna
  let ducked = false; // video sedang dimainkan
  let talking = false; // ucapan selamat datang sedang berbunyi

  const label = () => {
    const on = wanted;
    btn.classList.toggle('on', on && started);
    btn.classList.toggle('off', !on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Matikan muzik latar' : 'Hidupkan muzik latar');
    tip.textContent = on ? (started ? 'Muzik: hidup' : 'Muzik akan bermula') : 'Muzik: mati';
  };

  const init = () => {
    if (ctx) return;
    ctx = new AC();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 5200;
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(lp).connect(ctx.destination);
  };

  const bell = (m, t, vol, dur = 1.3) => {
    const f = hz(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);
    [[1, 1], [2, 0.32], [4.01, 0.09]].forEach(([mul, amp]) => {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f * mul;
      og.gain.value = amp;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  };

  const bass = (m, t, dur) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  const tick = (t) => {
    const len = 0.03;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    hp.type = 'highpass';
    hp.frequency.value = 7000;
    g.gain.value = 0.12;
    s.buffer = buf;
    s.connect(hp).connect(g).connect(master);
    s.start(t);
  };

  const schedule = () => {
    while (next < ctx.currentTime + 0.35) {
      const i = step % MELODY.length;
      const bar = Math.floor(i / 8);
      const pos = i % 8;
      const root = ROOTS[bar];
      const note = MELODY[i];
      const swing = pos % 2 ? STEP * 0.08 : 0;
      if (note) bell(note, next + swing, 0.22);
      if (pos === 0) bass(root, next, STEP * 3.6);
      if (pos === 4) bass(root + 7, next, STEP * 3.6);
      if (pos === 2 || pos === 6) CHORDS[root].forEach((c) => bell(c + 12, next + swing, 0.045, 0.9));
      if (pos % 2) tick(next + swing);
      next += STEP;
      step += 1;
    }
  };

  const fadeTo = (v, sec = 0.6) => {
    if (!ctx) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(v, now + sec);
  };

  const shouldPlay = () => wanted && started && !ducked && !talking && !document.hidden;

  const update = () => {
    label();
    if (!started) return;
    if (shouldPlay()) {
      init();
      ctx.resume();
      if (!timer) {
        next = ctx.currentTime + 0.08;
        timer = setInterval(schedule, 90);
        schedule();
      }
      fadeTo(VOL, 0.8);
    } else if (ctx) {
      fadeTo(0, 0.4);
      setTimeout(() => {
        if (shouldPlay() || !ctx) return;
        clearInterval(timer);
        timer = null;
        ctx.suspend();
      }, 450);
    }
  };

  // Mula selepas interaksi pertama (pelayar menyekat bunyi automatik)
  const first = (e) => {
    if (started) return;
    if (e && btn.contains(e.target)) return; // butang mengurus sendiri
    started = true;
    update();
    if (wanted) {
      btn.classList.add('tip');
      setTimeout(() => btn.classList.remove('tip'), 2200);
    }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, first, { capture: true, passive: true }));

  btn.addEventListener('click', () => {
    started = true;
    wanted = !wanted;
    try { localStorage.setItem(KEY, wanted ? 'on' : 'off'); } catch (e) { /* abaikan */ }
    update();
  });

  // Perlahankan muzik bila mana-mana video dimainkan dengan bunyi
  const checkVideos = () => {
    ducked = [...document.querySelectorAll('video')].some((v) => !v.paused && !v.ended && !v.muted && v.volume > 0);
    update();
  };
  ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach((ev) => document.addEventListener(ev, (e) => {
    if (e.target && e.target.tagName === 'VIDEO') checkVideos();
  }, true));
  document.addEventListener('visibilitychange', update);
  window.addEventListener('bicara:duck', (e) => { talking = !!e.detail; update(); });

  label();
}

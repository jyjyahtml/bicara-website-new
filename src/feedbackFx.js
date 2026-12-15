import { confetti } from './siteFx';
// Maklum Balas: watak B dengan pembesar suara, penilaian emoji, pembilang aksara,
// dan kad "Terima kasih!" selepas berjaya dihantar. Penghantaran ke Google Sheets tidak diubah.

const RATINGS = [
  { v: 'Sangat menarik', e: '😍', c: '#1fd18a' },
  { v: 'Menarik', e: '😊', c: '#22b8ff' },
  { v: 'Sederhana', e: '😐', c: '#ffc21a' },
  { v: 'Perlu penambahbaikan', e: '🤔', c: '#ff8f3a' },
];

const CSS = `
body.site-fx #maklum .feedback-heading > p{max-width:44ch;margin-inline:auto}
body.site-fx #maklum .feedback-float{display:none!important}

/* panel kiri: watak B */
body.site-fx .feedback-side{display:flex!important;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
body.site-fx .feedback-side > p{display:none!important}
body.site-fx .feedback-side h3{font-size:26px!important;margin:6px 0 14px!important}
body.site-fx .side-illustration{position:relative;width:100%;height:auto!important;min-height:0!important;aspect-ratio:1/1;max-width:300px;margin:0 auto!important;background:none!important}
body.site-fx .side-illustration > *:not(.fb-stage){display:none!important}
.fb-stage{position:absolute;inset:0}
.fb-glow{position:absolute;left:50%;bottom:6%;width:88%;aspect-ratio:1;translate:-50% 0;border-radius:50%;
  background:radial-gradient(circle,rgba(255,213,74,.55),rgba(79,195,255,.2) 50%,transparent 70%);animation:fbGlow 2.6s ease-in-out infinite}
.fb-rays{position:absolute;left:50%;bottom:6%;width:120%;aspect-ratio:1;translate:-50% 20%;border-radius:50%;
  background:repeating-conic-gradient(rgba(255,255,255,.12) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 60%);mask:radial-gradient(circle,#000 20%,transparent 60%);animation:fbSpin 20s linear infinite}
.fb-floor{position:absolute;left:50%;bottom:2%;width:64%;height:18px;translate:-50% 0;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent);animation:fbShadow 3s ease-in-out infinite}
.fb-hero{position:absolute;left:50%;bottom:4%;height:94%;translate:-50% 0;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 14px 16px rgba(0,0,0,.4));animation:fbFloat 3s ease-in-out infinite;transform-origin:50% 100%}
.fb-say{position:absolute;right:-4%;top:2%;z-index:3;padding:10px 14px;border-radius:18px 18px 18px 4px;background:#fff;color:#0a2160;font-family:var(--font-display);font-weight:800;font-size:16px;line-height:1.15;
  box-shadow:0 8px 18px rgba(0,0,0,.3),0 0 0 3px #ffc21a;animation:fbBob 2.6s ease-in-out infinite}
.fb-wave{position:absolute;left:4%;top:30%;z-index:2;color:#ffd54a;font-size:26px;font-weight:900;text-shadow:0 0 10px #ffd54a;animation:fbWave 1.2s ease-in-out infinite}
.fb-wave.b{left:-2%;top:22%;font-size:34px;animation-delay:.2s}
body.site-fx .side-promise{width:100%;text-align:left;animation:sxCardIn .6s cubic-bezier(.2,1.2,.4,1) both}
body.site-fx .side-promise + .side-promise{animation-delay:.12s}

/* penilaian emoji */
body.site-fx #feedbackRating{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important}
.fb-rate{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.fb-opt{--c:#22b8ff;position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 6px 12px;border-radius:18px;cursor:pointer;
  border:2px solid #dbe7fb;background:#f7faff;color:#0a2160;font-family:var(--font-display);font-weight:700;font-size:14px;line-height:1.15;text-align:center;
  transition:transform .35s cubic-bezier(.3,1.7,.5,1),border-color .25s,background .25s,box-shadow .25s}
.fb-opt span{font-size:34px;line-height:1;transition:transform .4s cubic-bezier(.3,1.8,.5,1)}
.fb-opt:hover{transform:translateY(-4px);border-color:var(--c)}
.fb-opt:hover span{transform:scale(1.2) rotate(-8deg)}
.fb-opt[aria-checked="true"]{border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,#fff);
  box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 25%,transparent),0 10px 20px color-mix(in srgb,var(--c) 25%,transparent);transform:translateY(-4px) scale(1.04)}
.fb-opt[aria-checked="true"] span{animation:fbPop .6s cubic-bezier(.3,1.8,.5,1)}
.fb-opt[aria-checked="true"]:after{content:"✓";position:absolute;right:-6px;top:-6px;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;
  background:var(--c);color:#fff;font-size:14px;font-weight:900;box-shadow:0 0 0 2px #fff}
.fb-rate.shake{animation:fbShake .5s}
.fb-need{display:none;margin-top:8px;color:#e0344c;font-weight:700;font-size:14px}
.fb-rate.shake + .fb-need,.fb-need.on{display:block}

/* pembilang */
.fb-count{display:block;text-align:right;margin-top:4px;font-size:13px;color:#6a7aa3;font-weight:700}

/* terima kasih */
body.site-fx .feedback-form-card{position:relative}
.fb-thanks{position:absolute;inset:0;z-index:20;display:grid;place-items:center;border-radius:inherit;background:rgba(255,255,255,.96);opacity:0;pointer-events:none;transition:opacity .4s}
.fb-thanks.on{opacity:1;pointer-events:auto}
.fb-thanks-in{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:20px}
.fb-thanks img{height:170px;filter:drop-shadow(0 10px 14px rgba(0,0,0,.25))}
.fb-thanks.on img{animation:fbJump .9s cubic-bezier(.3,1.6,.5,1)}
.fb-thanks b{font-family:var(--font-display);font-size:34px;color:#0a2160}
.fb-thanks p{margin:0;color:#4a5b85;font-size:16px}
.fb-thanks button{margin-top:8px;padding:10px 20px;border:0;border-radius:999px;cursor:pointer;font-family:var(--font-display);font-weight:800;font-size:15px;color:#1d2470;
  background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 4px 0 #c08308}

/* ===== Lebih gempak ===== */
body.site-fx .feedback-scene{position:relative;isolation:isolate}
.fb-aurora{position:absolute;inset:-20%;z-index:-1;pointer-events:none;opacity:.55;filter:blur(50px);
  background:radial-gradient(30% 35% at 20% 30%,#22b8ff,transparent 70%),radial-gradient(28% 30% at 80% 25%,#a970ff,transparent 70%),radial-gradient(30% 30% at 55% 80%,#ffc21a,transparent 70%);
  animation:fbAurora 14s ease-in-out infinite alternate}
.fb-react{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;border-radius:inherit}
.fb-react i{position:absolute;bottom:-50px;font-style:normal;font-size:var(--s);opacity:0;animation:fbRise var(--d) linear var(--dl) infinite}
body.site-fx .feedback-heading{position:relative;z-index:2}
body.site-fx .feedback-heading h2 em.fb-wavy{background:none!important;-webkit-text-fill-color:currentColor!important;color:#ffd54a!important;animation:none!important}
.fb-letter{display:inline-block;color:#ffd54a;-webkit-text-fill-color:#ffd54a;text-shadow:0 3px 0 #c08308,0 0 18px rgba(255,213,74,.55);animation:fbLetter 2.8s ease-in-out infinite;animation-delay:calc(var(--n) * .06s)}
.fb-letter:nth-child(3n+2){color:#ffe98a;-webkit-text-fill-color:#ffe98a}
.fb-progress{position:relative;margin:0 0 20px;padding:12px 16px 14px;border-radius:18px;background:linear-gradient(135deg,#f2f7ff,#fff7da);border:1.5px solid #e2ebfb}
.fb-progress-top{display:flex;justify-content:space-between;align-items:center;font-family:var(--font-display);font-weight:800;font-size:14px;color:#0a2160;margin-bottom:10px}
.fb-progress-top b{color:#1fa86e}
.fb-track{position:relative;height:12px;border-radius:999px;background:#e3ebf8;overflow:visible}
.fb-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:999px;background:linear-gradient(90deg,#d8182a,#f0a81c,#1f62dc,#a823b8,#f07a1a,#12a04a);background-size:300% 100%;
  transition:width .6s cubic-bezier(.3,1.4,.5,1);animation:fbFlow 4s linear infinite}
.fb-rocket{position:absolute;top:50%;left:0;translate:-50% -55%;font-size:26px;transition:left .6s cubic-bezier(.3,1.4,.5,1);filter:drop-shadow(0 3px 3px rgba(0,0,0,.25));animation:fbShake2 .4s ease-in-out infinite}
.fb-steps{display:flex;justify-content:space-between;margin-top:8px;font-size:12px;font-weight:800;color:#8a99bd}
.fb-steps span.done{color:#1fa86e}
.fb-fly{position:fixed;z-index:9999;font-size:30px;pointer-events:none;animation:fbFly 1.1s cubic-bezier(.15,.7,.3,1) forwards}
.fb-hero.jump{animation:fbJump2 .7s cubic-bezier(.3,1.6,.5,1),fbFloat 3s ease-in-out .7s infinite}
.fb-say.pop{animation:fbSayPop .5s cubic-bezier(.3,1.8,.5,1),fbBob 2.6s ease-in-out .5s infinite}
.fb-stage{transform:translate(var(--mx,0),var(--my,0));transition:transform .3s ease-out}
body.site-fx .feedback-submit.launch b{animation:fbLaunch .9s cubic-bezier(.5,0,.8,.3) forwards}
@keyframes fbAurora{from{transform:translate(-4%,-3%) rotate(0)}to{transform:translate(4%,4%) rotate(10deg)}}
@keyframes fbRise{0%{transform:translateY(0) scale(.6);opacity:0}10%{opacity:.9}100%{transform:translateY(-900px) translateX(var(--x)) scale(1.1);opacity:0}}
@keyframes fbLetter{0%,70%,100%{transform:none}35%{transform:translateY(-8px) rotate(-3deg)}}
@keyframes fbFlow{to{background-position:300% 0}}
@keyframes fbShake2{50%{rotate:-6deg}}
@keyframes fbFly{from{transform:translate(0,0) scale(.6);opacity:1}to{transform:translate(var(--x),var(--y)) scale(1.4) rotate(var(--r));opacity:0}}
@keyframes fbJump2{0%{transform:none}35%{transform:translateY(-26px) scale(1.06)}65%{transform:translateY(4px) scale(.97)}100%{transform:none}}
@keyframes fbSayPop{0%{transform:scale(.4)}70%{transform:scale(1.12)}100%{transform:none}}
@keyframes fbLaunch{0%{transform:none}100%{transform:translate(160px,-120px) rotate(30deg) scale(1.6);opacity:0}}
@keyframes fbGlow{50%{transform:scale(1.1);opacity:.8}}
@keyframes fbSpin{to{rotate:360deg}}
@keyframes fbShadow{50%{transform:scale(.8);opacity:.6}}
@keyframes fbFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(-1.5deg)}}
@keyframes fbBob{50%{transform:translateY(-6px)}}
@keyframes fbWave{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
@keyframes fbPop{0%{transform:scale(.5)}60%{transform:scale(1.35) rotate(10deg)}100%{transform:none}}
@keyframes fbShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes fbJump{0%{transform:translateY(40px) scale(.6);opacity:0}60%{transform:translateY(-14px) scale(1.06);opacity:1}100%{transform:none}}
@media (max-width:600px){.fb-rate{grid-template-columns:repeat(2,minmax(0,1fr))}.fb-say{font-size:14px;right:0}}
@media (prefers-reduced-motion:reduce){#maklum *,#maklum *:before,#maklum *:after{animation:none!important}}
`;

export function setupFeedbackFx() {
  const sec = document.getElementById('maklum');
  const form = document.getElementById('feedbackForm');
  if (!sec || !form || form.dataset.fb) return;
  form.dataset.fb = '1';
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const intro = sec.querySelector('.feedback-heading > p');
  if (intro) intro.textContent = 'Kongsikan pendapat anda — setiap suara menjadikan BICARA lebih hebat.';

  // Watak B di panel kiri
  const ill = sec.querySelector('.side-illustration');
  if (ill) {
    ill.insertAdjacentHTML('beforeend', `<div class="fb-stage" aria-hidden="true">
      <span class="fb-rays"></span><span class="fb-glow"></span><span class="fb-floor"></span>
      <span class="fb-wave">)</span><span class="fb-wave b">)</span>
      <img class="fb-hero" src="assets/anime-B-hero.webp" alt="">
      <span class="fb-say">Suara anda<br>bernilai! ✨</span></div>`);
  }

  // Penilaian emoji
  const select = document.getElementById('feedbackRating');
  let rate;
  let need;
  if (select) {
    rate = document.createElement('div');
    rate.className = 'fb-rate';
    rate.setAttribute('role', 'radiogroup');
    rate.setAttribute('aria-label', 'Penilaian pengalaman menggunakan BICARA');
    rate.innerHTML = RATINGS.map((r) => `<button type="button" class="fb-opt" role="radio" aria-checked="false" data-v="${r.v}" style="--c:${r.c}"><span aria-hidden="true">${r.e}</span>${r.v}</button>`).join('');
    need = document.createElement('div');
    need.className = 'fb-need';
    need.textContent = 'Sila pilih satu penilaian dahulu.';
    select.removeAttribute('required');
    select.insertAdjacentElement('afterend', rate);
    rate.insertAdjacentElement('afterend', need);
    const paint = () => rate.querySelectorAll('.fb-opt').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.v === select.value)));
    rate.addEventListener('click', (e) => {
      const b = e.target.closest('.fb-opt');
      if (!b) return;
      select.value = b.dataset.v;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      need.classList.remove('on');
      paint();
    });
    select.addEventListener('change', paint);
    form.addEventListener('reset', () => setTimeout(paint, 0));
    // Dalam pratonton berbingkai (contohnya claude.ai), penghantaran ke Google disekat:
    // jangan tunjuk "telah dihantar" secara palsu.
    let framed = false;
    try { framed = window.self !== window.top; } catch (err) { framed = true; }
    document.addEventListener('submit', (e) => {
      if (e.target !== form || !framed) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const st = document.getElementById('feedbackStatus');
      if (st) {
        st.textContent = '⚠ Borang ini hanya boleh dihantar dari laman rasmi BICARA. Penghantaran tidak berfungsi dalam pratonton ini.';
        st.style.color = '#c0392b';
      }
    }, true);
    // Semak penilaian sebelum kod penghantaran asal berjalan
    document.addEventListener('submit', (e) => {
      if (e.target !== form || select.value) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      need.classList.add('on');
      rate.classList.remove('shake');
      void rate.offsetWidth;
      rate.classList.add('shake');
      rate.querySelector('.fb-opt').focus();
    }, true);
  }

  // Hantar ke Netlify Forms (menggantikan Google Apps Script). Berjalan selepas semakan di atas.
  document.addEventListener('submit', async (e) => {
    if (e.target !== form) return;
    let inFrame = false;
    try { inFrame = window.self !== window.top; } catch (err) { inFrame = true; }
    if (inFrame || !select || !select.value) return; // pengendali di atas sudah uruskan
    e.preventDefault();
    e.stopImmediatePropagation();
    const st = document.getElementById('feedbackStatus');
    const btn = form.querySelector('.feedback-submit');
    const val = (id) => ((document.getElementById(id) || {}).value || '').trim();
    const body = new URLSearchParams({
      'form-name': 'maklum-balas',
      nama: val('feedbackName'),
      kelas: val('feedbackClass'),
      penilaian: select.value,
      cadangan: val('feedbackMessage'),
      'bot-field': '',
    });
    if (st) { st.style.color = ''; st.textContent = 'Menghantar maklum balas…'; }
    if (btn) { btn.disabled = true; btn.classList.remove('launch'); void btn.offsetWidth; btn.classList.add('launch'); }
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && btn) {
        const r = btn.getBoundingClientRect();
        confetti(r.left + r.width / 2, r.top + r.height / 2);
      }
      form.reset();
      if (st) st.textContent = 'Maklum balas anda telah dihantar. Terima kasih.';
    } catch (err) {
      if (st) { st.style.color = '#c0392b'; st.textContent = '⚠ Maklum balas belum dapat dihantar. Sila semak sambungan internet dan cuba lagi.'; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }, true);

  // Pembilang aksara
  const msg = document.getElementById('feedbackMessage');
  if (msg) {
    msg.setAttribute('maxlength', '500');
    const count = document.createElement('small');
    count.className = 'fb-count';
    const upd = () => { count.textContent = `${msg.value.length}/500`; };
    msg.insertAdjacentElement('afterend', count);
    msg.addEventListener('input', upd);
    form.addEventListener('reset', () => setTimeout(upd, 0));
    upd();
  }

  // Kad terima kasih bila status menyatakan berjaya
  const card = sec.querySelector('.feedback-form-card');
  const status = document.getElementById('feedbackStatus');
  if (card && status) {
    const th = document.createElement('div');
    th.className = 'fb-thanks';
    th.setAttribute('role', 'status');
    th.innerHTML = `<div class="fb-thanks-in"><img src="assets/anime-R.webp" alt=""><b>Terima kasih! 🎉</b><p>Maklum balas anda telah diterima.</p><button type="button">Hantar maklum balas lain</button></div>`;
    card.appendChild(th);
    th.querySelector('button').addEventListener('click', () => th.classList.remove('on'));
    new MutationObserver(() => {
      if (/telah dihantar/i.test(status.textContent)) th.classList.add('on');
    }).observe(status, { childList: true, characterData: true, subtree: true });
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = sec.querySelector('.feedback-scene');
  if (scene && !reduced) {
    const em = ['😍', '👏', '⭐', '💬', '🎉', '💡', '🎤', '✨'];
    const rx = document.createElement('div');
    rx.className = 'fb-react';
    rx.setAttribute('aria-hidden', 'true');
    rx.innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${(Math.random() * 96).toFixed(0)}%;--s:${(18 + Math.random() * 18).toFixed(0)}px;--d:${(7 + Math.random() * 6).toFixed(1)}s;--dl:${(-Math.random() * 12).toFixed(1)}s;--x:${(Math.random() * 120 - 60).toFixed(0)}px">${em[i % em.length]}</i>`).join('');
    scene.prepend(rx);
    const au = document.createElement('div');
    au.className = 'fb-aurora';
    au.setAttribute('aria-hidden', 'true');
    scene.prepend(au);
  }
  // Tajuk beralun huruf demi huruf
  const em2 = sec.querySelector('.feedback-heading h2 em');
  if (em2 && !reduced && !em2.querySelector('.fb-letter')) {
    const txt = em2.textContent;
    em2.setAttribute('aria-label', txt);
    em2.classList.add('fb-wavy');
    em2.innerHTML = [...txt].map((ch, n) => (ch === ' ' ? ' ' : `<span class="fb-letter" aria-hidden="true" style="--n:${n}">${ch}</span>`)).join('');
  }

  // Watak B bertindak balas
  const say = sec.querySelector('.fb-say');
  const hero = sec.querySelector('.fb-hero');
  const stage = sec.querySelector('.fb-stage');
  const react = (html) => {
    if (!say || !hero) return;
    say.innerHTML = html;
    [say, hero].forEach((el) => { el.classList.remove(el === say ? 'pop' : 'jump'); void el.offsetWidth; el.classList.add(el === say ? 'pop' : 'jump'); });
  };
  const LINES = {
    'Sangat menarik': 'Wah, hebat!<br>Terima kasih! 😍',
    Menarik: 'Yeay! Saya<br>gembira! 😊',
    Sederhana: 'Baik, kami akan<br>buat lebih baik! 💪',
    'Perlu penambahbaikan': 'Terima kasih!<br>Beri cadangan ya 🙏',
  };
  if (select) select.addEventListener('change', () => { if (LINES[select.value]) react(LINES[select.value]); });
  let typingTimer;
  if (msg) msg.addEventListener('input', () => {
    if (!say || say.dataset.typing) return;
    say.dataset.typing = '1';
    react('Saya sedang<br>membaca... 👀');
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => { delete say.dataset.typing; }, 4000);
  });
  const side = sec.querySelector('.feedback-side');
  if (side && stage && !reduced) {
    side.addEventListener('pointermove', (e) => {
      const r = side.getBoundingClientRect();
      stage.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) - 0.5) * 16}px`);
      stage.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) - 0.5) * 10}px`);
    });
    side.addEventListener('pointerleave', () => { stage.style.setProperty('--mx', '0px'); stage.style.setProperty('--my', '0px'); });
  }

  // Emoji berterbangan bila dipilih
  if (rate && !reduced) rate.addEventListener('click', (e) => {
    const b = e.target.closest('.fb-opt');
    if (!b) return;
    const r = b.getBoundingClientRect();
    const emo = b.querySelector('span').textContent;
    for (let i = 0; i < 10; i += 1) {
      const f = document.createElement('span');
      f.className = 'fb-fly';
      f.textContent = emo;
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2;
      const d = 80 + Math.random() * 120;
      f.style.cssText = `left:${r.left + r.width / 2 - 15}px;top:${r.top + 10}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.round(Math.random() * 80 - 40)}deg`;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 1200);
    }
  });

  // Bar kemajuan roket
  const top = form.parentElement && form.parentElement.querySelector('.form-card-top');
  if (top) {
    const prog = document.createElement('div');
    prog.className = 'fb-progress';
    prog.innerHTML = '<div class="fb-progress-top"><span>🚀 Kemajuan borang</span><b>0%</b></div><div class="fb-track"><span class="fb-fill"></span><span class="fb-rocket" aria-hidden="true">🚀</span></div><div class="fb-steps"><span>Nama</span><span>Kelas</span><span>Penilaian</span><span>Komen</span></div>';
    top.insertAdjacentElement('afterend', prog);
    const fields = [document.getElementById('feedbackName'), document.getElementById('feedbackClass'), select, msg];
    const steps = prog.querySelectorAll('.fb-steps span');
    const fill = prog.querySelector('.fb-fill');
    const rocket = prog.querySelector('.fb-rocket');
    const pct = prog.querySelector('b');
    const update = () => {
      let n = 0;
      fields.forEach((f, i) => { const ok = !!(f && f.value.trim()); steps[i].classList.toggle('done', ok); if (ok) n += 1; });
      const v = Math.round((n / fields.length) * 100);
      fill.style.width = `${v}%`;
      rocket.style.left = `${v}%`;
      pct.textContent = v === 100 ? '100% 🎉' : `${v}%`;
    };
    fields.forEach((f) => f && ['input', 'change'].forEach((ev) => f.addEventListener(ev, update)));
    form.addEventListener('reset', () => setTimeout(update, 0));
    update();
  }

  // Roket pada butang hantar
  const submitBtn = form.querySelector('.feedback-submit');
  form.addEventListener('submit', () => {
    if (!submitBtn || !select || !select.value) return;
    submitBtn.classList.remove('launch');
    void submitBtn.offsetWidth;
    submitBtn.classList.add('launch');
    react('Menghantar...<br>🚀🚀🚀');
  });
}

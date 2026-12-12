// Latihan dan Kuiz: permainan BICARA dibenamkan terus dalam halaman (<iframe>).
// Syarat: laman permainan mesti membenarkan laman ini dalam header
//   Content-Security-Policy: frame-ancestors 'self' https://<alamat-laman-BICARA>
//   Permissions-Policy: microphone=(self "https://<alamat-laman-BICARA>")
// Dalam pratonton berbingkai (claude.ai), laman luar disekat sepenuhnya, jadi kad sandaran dipaparkan.

const GAME_URL = 'https://bicara.bicara2026.workers.dev/';

const CSS = `
body.site-fx .bicara-world-shell.ge-mode .world-map-scroll,
body.site-fx .bicara-world-shell.ge-mode .lx-team,
body.site-fx .bicara-world-shell.ge-mode .world-bottom-panel,
body.site-fx .bicara-world-shell.ge-mode .world-caption,
body.site-fx .bicara-world-shell.ge-mode .lx-hint,
body.site-fx .bicara-world-shell.ge-mode .world-topbar-right{display:none!important}
.ge-wrap{position:relative;background:#071a52}
.ge-stage{position:relative;width:100%;height:min(80vh,780px);min-height:520px;background:#0a2160}
.ge-stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#f5f8ff}
.ge-loading{position:absolute;inset:0;z-index:2;display:grid;place-items:center;color:#ffd54a;font:800 18px var(--font-display);pointer-events:none;
  background:radial-gradient(ellipse at 50% 30%,#1d4fb8,#071a52 70%);transition:opacity .5s}
.ge-loading.done{opacity:0}
.ge-loading span{display:inline-flex;align-items:center;gap:10px}
.ge-loading i{font-style:normal;display:inline-block;animation:geSpin 1s linear infinite}
.ge-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;background:#081d58;border-top:2px solid rgba(255,213,74,.35)}
.ge-bar p{margin:0;color:#c9d6f5;font-size:13px;font-weight:700}
.ge-btns{display:flex;flex-wrap:wrap;gap:8px}
.ge-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:0;cursor:pointer;text-decoration:none;
  font:800 14px var(--font-display);color:#1d2470;background:linear-gradient(160deg,#fff3a6,#ffc21a);box-shadow:0 3px 0 #c08308;transition:transform .25s cubic-bezier(.3,1.7,.5,1)}
.ge-btn.alt{color:#fff;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}
.ge-btn:hover{transform:translateY(-2px)}
.ge-btn:focus-visible{outline:3px solid #ffd54a;outline-offset:3px}
.ge-fallback{display:grid;justify-items:center;text-align:center;gap:16px;padding:clamp(28px,5vw,56px) 20px;background:radial-gradient(ellipse at 50% 0%,#1d4fb8,#071a52 70%)}
.ge-fallback img{width:min(100%,720px);border-radius:20px;border:4px solid #ffc21a;box-shadow:0 20px 40px rgba(0,0,0,.45)}
.ge-fallback b{color:#fff;font:800 clamp(22px,2.6vw,30px) var(--font-display)}
.ge-fallback p{margin:0;color:#c9d6f5;max-width:52ch}
@keyframes geSpin{to{transform:rotate(360deg)}}
@media (max-width:600px){.ge-stage{height:74vh;min-height:460px}}
@media (prefers-reduced-motion:reduce){.ge-loading i{animation:none}}
`;

export function setupGameEmbed() {
  const shell = document.querySelector('#latihan .bicara-world-shell');
  if (!shell || shell.querySelector('.ge-wrap')) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  shell.classList.add('ge-mode');

  const intro = document.querySelector('#latihan .heading > p');
  if (intro) intro.textContent = 'Main terus di sini dan asah kemahiran bertutur bersama BICARA!';
  const top = shell.querySelector('.world-topbar');
  if (top) {
    top.querySelectorAll('.world-topbar-left span').forEach((sp) => {
      if (/ALAM PENGEMBARAAN/i.test(sp.textContent)) sp.textContent = 'PERMAINAN BICARA';
    });
  }

  let framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }

  const wrap = document.createElement('div');
  wrap.className = 'ge-wrap';
  const openLink = `<a class="ge-btn" href="${GAME_URL}" target="_blank" rel="noopener noreferrer">🎮 Buka dalam tab baharu ↗</a>`;

  if (framed) {
    wrap.innerHTML = `<div class="ge-fallback">
      <img src="assets/banner-bicara-hd.webp" alt="Permainan BICARA">
      <b>Sedia untuk bermain?</b>
      <p>Pratonton ini tidak membenarkan laman luar dimuatkan. Di laman rasmi BICARA, permainan dimainkan terus di sini.</p>
      ${openLink}</div>`;
  } else {
    wrap.innerHTML = `<div class="ge-stage">
        <div class="ge-loading" aria-hidden="true"><span><i>🎮</i> Memuatkan permainan BICARA…</span></div>
        <iframe src="${GAME_URL}" title="Permainan BICARA" allow="microphone; fullscreen; autoplay" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <div class="ge-bar">
        <p>Permainan tidak muncul atau mikrofon tidak berfungsi? Buka dalam tab baharu.</p>
        <div class="ge-btns">
          <button type="button" class="ge-btn alt" data-ge="reload">↻ Muat semula</button>
          <button type="button" class="ge-btn alt" data-ge="full">⛶ Skrin penuh</button>
          ${openLink}
        </div>
      </div>`;
    const frame = wrap.querySelector('iframe');
    const loading = wrap.querySelector('.ge-loading');
    frame.addEventListener('load', () => loading.classList.add('done'));
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ge]');
      if (!b) return;
      if (b.dataset.ge === 'reload') {
        loading.classList.remove('done');
        frame.src = GAME_URL;
      } else if (b.dataset.ge === 'full') {
        const st = wrap.querySelector('.ge-stage');
        const req = st.requestFullscreen || st.webkitRequestFullscreen;
        if (req) Promise.resolve(req.call(st)).catch(() => {});
      }
    });
  }

  if (top) top.insertAdjacentElement('afterend', wrap);
  else shell.prepend(wrap);
}

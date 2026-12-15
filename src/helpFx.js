// Butang "Panduan" kecil di tepi kanan skrin, membuka panel panduan penggunaan BICARA.

const STEPS = [
  { id: 'utama', i: '🏠', c: '#ffc21a', t: 'Laman Utama', d: 'Kenali tiga objektif BICARA: menjana idea, mengembangkan isi dan meningkatkan keyakinan bertutur.' },
  { id: 'formula', i: '✨', c: '#ff4757', t: 'Formula', d: 'Tekan setiap watak B, I, C, A, R, A untuk melihat definisi, kata kunci dan contoh ayat. Ikuti carta alir dari langkah 01 hingga 06.' },
  { id: 'nota', i: '📘', c: '#22b8ff', t: 'Nota Bertema', d: 'Pilih satu daripada enam tema DSKP, pilih soalan, kemudian tekan "Lihat contoh Formula BICARA" pada setiap isi calon.' },
  { id: 'video', i: '🎬', c: '#a970ff', t: 'Video Simulasi', d: 'Tonton simulasi perbincangan. Tekan "Hidupkan bunyi" dan perhatikan susunan idea serta gaya yang yakin.' },
  { id: 'latihan', i: '🎮', c: '#1fd18a', t: 'Latihan dan Kuiz', d: 'Teroka wilayah pada peta, kemudian tekan "Main Sekarang" untuk berlatih bertutur dalam permainan BICARA. Permainan dibuka dalam tab baharu. Untuk kembali ke laman web ini, tekan butang "Buka portal BICARA" dalam laman permainan.' },
  { id: 'maklum', i: '💬', c: '#ff8f3a', t: 'Maklum Balas', d: 'Isi nama, kelas, penilaian dan komen anda untuk membantu kami menambah baik BICARA.' },
];

const TIPS_MURID = [
  'Kembangkan setiap isi mengikut urutan B → I → C → A → R → A.',
  'Berlatih menyebut ayat dengan kuat, bukan sekadar membaca dalam hati.',
  'Ulang kaji Nota Bertema sebelum bermain di Latihan dan Kuiz.',
];
const TIPS_GURU = [
  'Gunakan Video Simulasi sebagai set induksi sebelum sesi perbincangan.',
  'Gunakan Nota Bertema untuk latihan berkumpulan mengikut giliran calon.',
  'Gunakan Latihan dan Kuiz untuk pentaksiran kendiri murid.',
];

const CSS = `
.hp-tab{position:fixed;right:0;top:50%;z-index:900;translate:0 -50%;display:flex;flex-direction:column;align-items:center;gap:6px;
  padding:12px 8px 12px 10px;border:0;border-radius:16px 0 0 16px;cursor:pointer;
  background:linear-gradient(160deg,#fff3a6,#ffc21a);color:#1d2470;box-shadow:-4px 6px 18px rgba(6,20,61,.3),inset 0 1px rgba(255,255,255,.7);
  font:800 12px var(--font-display);letter-spacing:.08em;transition:padding .25s,translate .25s}
.hp-tab:hover{padding-right:14px}
.hp-tab:focus-visible{outline:3px solid #22b8ff;outline-offset:2px}
.hp-tab b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#1d2470;color:#ffd54a;font-size:15px;animation:hpPulse 2.4s ease-in-out infinite}
.hp-tab span{writing-mode:vertical-rl;transform:rotate(180deg)}
.hp-backdrop{position:fixed;inset:0;z-index:2147483000;background:rgba(6,20,61,.45);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s}
.hp-backdrop.on{opacity:1;pointer-events:auto}
.hp-panel{position:fixed;top:0;right:0;bottom:0;z-index:2147483001;width:min(420px,92vw);display:flex;flex-direction:column;background:#f7faff;
  box-shadow:-20px 0 50px rgba(6,20,61,.35);transform:translateX(105%);transition:transform .45s cubic-bezier(.3,1.1,.4,1);outline:none}
.hp-panel.on{transform:none}
.hp-head{position:relative;padding:22px 22px 18px;color:#fff;background:linear-gradient(135deg,#0a2160,#1747b8)}
.hp-head small{display:block;color:#ffd54a;font:800 12px var(--font-display);letter-spacing:.12em}
.hp-head h2{margin:4px 0 6px;font:800 26px/1.1 var(--font-display)!important;color:#fff!important;background:none!important;-webkit-text-fill-color:#fff!important;animation:none!important}
.hp-head p{margin:0;font-size:14px;color:#d5e2ff;line-height:1.5}
.hp-close{position:absolute;right:14px;top:14px;display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:50%;cursor:pointer;
  background:rgba(255,255,255,.15);color:#fff;font-size:18px;transition:background .2s}
.hp-close:hover{background:rgba(255,255,255,.3)}
.hp-close:focus-visible{outline:3px solid #ffd54a}
.hp-body{flex:1;overflow-y:auto;padding:18px 18px 26px}
.hp-body h3{margin:18px 4px 10px;font:800 15px var(--font-display)!important;color:#0a2160!important;letter-spacing:.02em}
.hp-body h3:first-child{margin-top:2px}
.hp-steps{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.hp-step{display:flex;gap:12px;width:100%;text-align:left;padding:12px;border:1.5px solid #e1e9f8;border-radius:16px;background:#fff;cursor:pointer;
  font:inherit;color:inherit;transition:transform .25s cubic-bezier(.3,1.6,.5,1),border-color .2s,box-shadow .2s}
.hp-step:hover{transform:translateX(-4px);border-color:var(--c);box-shadow:0 8px 18px rgba(6,20,61,.08)}
.hp-step:focus-visible{outline:3px solid var(--c);outline-offset:2px}
.hp-step i{font-style:normal;display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:12px;font-size:20px;
  background:color-mix(in srgb,var(--c) 16%,#fff);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 45%,transparent)}
.hp-step b{display:block;font:800 15px var(--font-display);color:#0a2160}
.hp-step b em{font-style:normal;color:var(--c);margin-right:4px}
.hp-step span{display:block;margin-top:2px;font-size:13.5px;line-height:1.45;color:#4a5b85}
.hp-tips{margin:0;padding:12px 14px 12px 32px;border-radius:14px;background:#fff;border:1.5px dashed #cfdcf5;display:grid;gap:6px;font-size:13.5px;line-height:1.45;color:#33446e}
.hp-tips.guru{border-color:#ffd98a;background:#fffaf0}
.hp-foot{padding:12px 18px;border-top:1px solid #e1e9f8;font-size:12px;color:#6a7aa3;text-align:center}
@keyframes hpPulse{50%{transform:scale(1.12)}}
@media (max-width:600px){.hp-tab{padding:10px 6px 10px 8px;font-size:11px}.hp-tab b{width:22px;height:22px;font-size:13px}}
@media (prefers-reduced-motion:reduce){.hp-tab b{animation:none}.hp-panel{transition:none}}
`;

export function setupHelpFx() {
  if (document.querySelector('.hp-tab')) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'hp-tab';
  tab.setAttribute('aria-haspopup', 'dialog');
  tab.setAttribute('aria-controls', 'hpPanel');
  tab.setAttribute('aria-label', 'Buka panduan penggunaan BICARA');
  tab.innerHTML = '<b aria-hidden="true">?</b><span>PANDUAN</span>';

  const backdrop = document.createElement('div');
  backdrop.className = 'hp-backdrop';

  const panel = document.createElement('aside');
  panel.className = 'hp-panel';
  panel.id = 'hpPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'hpTitle');
  panel.tabIndex = -1;
  panel.innerHTML = `
    <div class="hp-head">
      <small>PANDUAN PENGGUNAAN</small>
      <h2 id="hpTitle">Cara menggunakan BICARA</h2>
      <p>BICARA membantu murid menguasai Ujian Bertutur SPM melalui Formula B-I-C-A-R-A. Ikuti langkah di bawah mengikut urutan.</p>
      <button type="button" class="hp-close" aria-label="Tutup panduan">✕</button>
    </div>
    <div class="hp-body">
      <h3>Langkah demi langkah</h3>
      <ol class="hp-steps">${STEPS.map((s, n) => `<li><button type="button" class="hp-step" data-go="${s.id}" style="--c:${s.c}"><i aria-hidden="true">${s.i}</i><div><b><em>${n + 1}.</em>${s.t}</b><span>${s.d}</span></div></button></li>`).join('')}</ol>
      <h3>💡 Petua untuk murid</h3>
      <ul class="hp-tips">${TIPS_MURID.map((t) => `<li>${t}</li>`).join('')}</ul>
      <h3>🧑‍🏫 Cadangan untuk guru</h3>
      <ul class="hp-tips guru">${TIPS_GURU.map((t) => `<li>${t}</li>`).join('')}</ul>
    </div>
    <div class="hp-foot">Tekan mana-mana langkah untuk terus ke halaman tersebut.</div>`;

  document.body.append(tab, backdrop, panel);

  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    panel.classList.add('on');
    backdrop.classList.add('on');
    tab.setAttribute('aria-expanded', 'true');
    setTimeout(() => panel.querySelector('.hp-close').focus(), 50);
  };
  const close = () => {
    panel.classList.remove('on');
    backdrop.classList.remove('on');
    tab.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  tab.addEventListener('click', open);
  backdrop.addEventListener('click', close);
  panel.querySelector('.hp-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (!panel.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = [...panel.querySelectorAll('button')];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    lastFocus = null;
    close();
    const link = document.querySelector(`#links a[href="#${b.dataset.go}"]`);
    if (link) link.click();
    else location.hash = b.dataset.go;
  });
}

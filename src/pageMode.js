// Mod halaman: setiap menu navigasi membuka bahagiannya sahaja, tanpa tatal satu halaman panjang.
const PAGES = ['utama', 'formula', 'nota', 'video', 'latihan', 'maklum'];

export function setupPageMode(root) {
  const main = root.querySelector('main');
  if (!main) return;

  // Kumpulkan setiap bahagian <main> di bawah halaman navigasi yang terdekat sebelumnya.
  let current = PAGES[0];
  [...main.children].forEach((child) => {
    if (PAGES.includes(child.id)) current = child.id;
    child.dataset.page = current;
  });

  const style = document.createElement('style');
  style.textContent = `
    body.page-mode main > .page-off { display: none !important; }
    body.page-mode main > [data-page] { animation: pageIn .35s ease both; }
    @keyframes pageIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
    @media (prefers-reduced-motion: reduce) { body.page-mode main > [data-page] { animation: none; } }
  `;
  document.head.appendChild(style);
  document.body.classList.add('page-mode');

  let activePage = null;

  const markNav = () => {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      if (!a.closest('nav')) return;
      const on = a.getAttribute('href') === '#' + activePage;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  };

  const pageOf = (el) => {
    const top = el && el.closest ? el.closest('main > [data-page]') : null;
    return top ? top.dataset.page : null;
  };

  const showPage = (page, { scroll = true } = {}) => {
    if (!PAGES.includes(page)) return;
    const changed = page !== activePage;
    activePage = page;
    [...main.children].forEach((child) => {
      const on = child.dataset.page === page;
      child.classList.toggle('page-off', !on);
      if (on) child.classList.add('visible', 'is-visible', 'revealed', 'in-view');
    });
    markNav();
    if (changed && scroll) window.scrollTo({ top: 0, behavior: 'auto' });
    if (changed) window.dispatchEvent(new Event('scroll'));
  };

  // Jika kod lama menatal ke unsur dalam halaman lain, buka halaman itu dahulu.
  const nativeScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (...args) {
    const page = pageOf(this);
    if (page && page !== activePage) showPage(page, { scroll: false });
    if (PAGES.includes(this.id) && this.parentElement === main) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    return nativeScrollIntoView.apply(this, args);
  };

  const setHash = (id) => {
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* abaikan */ }
  };

  // Pautan #... : tukar halaman dan jangan biarkan pelayar menatal ke bawah.
  document.addEventListener('click', (event) => {
    const link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    const page = PAGES.includes(id) ? id : pageOf(target);
    if (!page) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    showPage(page);
    setHash(id);
    if (!PAGES.includes(id) && target) requestAnimationFrame(() => nativeScrollIntoView.call(target, { behavior: 'smooth', block: 'start' }));
    const menu = document.getElementById('links');
    if (menu) menu.classList.remove('open', 'show', 'active');
  }, true);

  // Kod lama menanda menu ikut kedudukan tatal; kekalkan tanda pada halaman yang dibuka.
  window.addEventListener('scroll', () => markNav(), { passive: true });

  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    const page = PAGES.includes(id) ? id : pageOf(document.getElementById(id));
    if (page) showPage(page);
  });

  const startId = location.hash.slice(1);
  showPage(PAGES.includes(startId) ? startId : pageOf(document.getElementById(startId)) || 'utama');
}

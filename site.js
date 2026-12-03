(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('#menu-toggle');
  const menu = document.querySelector('#mobile-menu');
  const dialog = document.querySelector('#search-dialog');
  const field = document.querySelector('#global-query');
  const searchButton = document.querySelector('#search-open');
  function showMenu(show) {
    menu.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
    toggle.setAttribute('aria-label', show ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', () => showMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) showMenu(false); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !header.contains(e.target)) showMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { showMenu(false); toggle.focus(); }
  });
  const desktop = matchMedia('(min-width:1190px)');
  desktop.addEventListener('change', () => showMenu(false));
  searchButton.addEventListener('click', () => {
    showMenu(false);
    if (dialog.showModal) { dialog.showModal(); field.focus(); }
    else { location.hash = 'catalogo'; }
  });
  document.querySelector('#search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  document.querySelector('#site-search').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = field.value.trim();
    if (!query) return;
    dialog.close();
    if (location.hash !== '#catalogo') history.pushState(null, '', '#catalogo');
    setNav();
    window.dispatchEvent(new CustomEvent('radar:search', {detail:{query}}));
  });
  function setNav() {
    const hash = location.hash || '#inicio';
    header.querySelectorAll('nav a[href^="#"]').forEach((link) => {
      if (link.hash === hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('hashchange', setNav);
  addEventListener('popstate', setNav);
  addEventListener('radar:route-change', setNav);
  setNav();
  function onScroll() { header.classList.toggle('is-scrolled', scrollY > 16); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
})();

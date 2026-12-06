// Shared by every page: the Services menu in the header and the footer year.
const menus = [...document.querySelectorAll('[data-menu]')];

document.addEventListener('click', (e) => {
  menus.forEach((m) => { if (m.open && !m.contains(e.target)) m.open = false; });
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
});
menus.forEach((m) => m.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { m.open = false; })));

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

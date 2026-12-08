// Shared by every page: the Services menu in the header, the footer year, and the lead source
// (landing page and any utm_*/gclid values) that the quote form sends with each request.
import { captureLeadSource } from './quote-form.js';

captureLeadSource();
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

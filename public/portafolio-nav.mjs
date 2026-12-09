// Navegación de la presentación: no conecta con Firebase ni con formularios reales.
const menu = document.getElementById('mobileMenu');
const nav = document.getElementById('mobileNav');
if (menu && nav) {
  const close = () => { nav.hidden = true; menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => { nav.hidden = !nav.hidden; menu.setAttribute('aria-expanded', String(!nav.hidden)); });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
}
const tabs = [...document.querySelectorAll('[data-demovista]')];
for (const tab of tabs) tab.addEventListener('click', () => {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute('aria-pressed', String(selected));
    const panel = document.getElementById(item.dataset.demovista);
    if (panel) panel.hidden = !selected;
  }
});

const menu = document.querySelector('.menu-icon');
const navbar = document.querySelector('.navbar');
function showMenu(open) {
  navbar.classList.toggle('open-menu', open);
  menu.classList.toggle('move', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => showMenu(!navbar.classList.contains('open-menu'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navbar.classList.contains('open-menu')) {
    showMenu(false);
    menu.focus();
  }
});

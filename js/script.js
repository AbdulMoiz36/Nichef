const menuBtn = document.getElementById('menu-btn');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('close-btn');

menuBtn.addEventListener('click', () => {
  drawer.classList.add('active');
  overlay.classList.add('active');
});

function closeMenu() {
  drawer.classList.remove('active');
  overlay.classList.remove('active');
}

overlay.addEventListener('click', closeMenu);
closeBtn.addEventListener('click', closeMenu);


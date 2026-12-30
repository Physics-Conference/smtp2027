(() => {
  const menu = document.querySelector('.section-menu');
  const toggle = menu.querySelector('summary');

  document.addEventListener('click', (event) => {
    if (!menu.open) return;
    const link = event.target.closest('.section-menu nav a');
    if (link) {
      menu.open = false;
      const destination = document.getElementById(link.hash.slice(1));
      if (destination) {
        destination.setAttribute('tabindex', '-1');
        destination.focus({preventScroll: true});
      }
    } else if (!menu.contains(event.target)) {
      menu.open = false;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      toggle.focus({preventScroll: true});
    }
  });
})();

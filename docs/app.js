(() => {
  'use strict';

  const header = document.getElementById('site-header');
  if (header) {
    const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  const dock = document.getElementById('hero-dock');
  if (!dock) return;

  const tiles = Array.from(dock.querySelectorAll('.dock-tile'));
  const reset = () => {
    tiles.forEach((tile) => {
      tile.style.removeProperty('--scale');
      tile.style.removeProperty('--lift');
    });
  };

  dock.addEventListener('pointermove', (event) => {
    tiles.forEach((tile) => {
      const rect = tile.getBoundingClientRect();
      const dist = Math.abs(event.clientX - (rect.left + rect.width / 2));
      const influence = Math.max(0, 1 - dist / (rect.width * 2.4));
      const smooth = influence * influence * (3 - 2 * influence);
      tile.style.setProperty('--scale', (1 + smooth * 0.36).toFixed(3));
      tile.style.setProperty('--lift', `${(-smooth * 6).toFixed(2)}px`);
    });
  });

  dock.addEventListener('pointerleave', reset);
})();

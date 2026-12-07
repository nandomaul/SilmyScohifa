const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const card of document.querySelectorAll('.set-card')) {
  const track = card.querySelector('.gallery-track');
  const controls = card.querySelector('.gallery-dots');
  const slides = Array.from(track.children);
  const buttons = slides.map((_, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Lihat foto ' + (index + 1) + ' dari ' + slides.length);
    button.addEventListener('click', () => moveTo(index));
    return button;
  });
  let current = 0;

  function moveTo(index) {
    const slide = slides[index];
    if (!slide) return;
    track.scrollTo({
      left: slide.offsetLeft,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  }

  function updateDots() {
    const next = Math.round(track.scrollLeft / track.clientWidth);
    if (next === current || !buttons[next]) return;
    buttons[current].removeAttribute('aria-current');
    current = next;
    buttons[current].setAttribute('aria-current', 'true');
  }

  buttons[0].setAttribute('aria-current', 'true');
  controls.append(...buttons);
  controls.hidden = false;
  track.addEventListener('scroll', updateDots, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveTo(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

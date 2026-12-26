import './style.css';
import './gallery.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const sections = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.reveal = 'visible';
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.16 });

  for (const section of sections) {
    section.dataset.reveal = 'pending';
    reveal.observe(section);
  }
}
import './diary.js'

import './photo-preview.js'

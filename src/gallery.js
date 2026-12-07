const series = {
  blush: {
    title: 'Blush Studio',
    photos: [
      ['outfit-1-1.webp', 'Silmy memegang blush compact di studio dengan latar merah muda'],
      ['outfit-1-2.webp', 'Silmy menampilkan botol kosmetik frosted dengan dua tangan'],
      ['outfit-1-3.webp', 'Silmy menggunakan kuas makeup di pipi'],
    ],
  },
  coral: {
    title: 'Coral Tint',
    photos: [
      ['outfit-2-1.webp', 'Silmy memegang lip tint coral di dekat dagu'],
      ['outfit-2-2.webp', 'Silmy memperlihatkan aplikator lip tint dengan latar biru muda'],
      ['outfit-2-3.webp', 'Silmy memegang lip tint coral dalam pose tegak di samping wajah'],
    ],
  },
  lavender: {
    title: 'Lavender Beauty',
    photos: [
      ['outfit-3-2.webp', 'Silmy menampilkan botol skincare dengan latar lavender'],
      ['outfit-3-1.webp', 'Silmy memegang aplikator makeup di dekat bibir'],
      ['outfit-3-3.webp', 'Silmy memperlihatkan aplikator dengan ekspresi playful'],
    ],
  },
};

const dialog = document.querySelector('#gallery');
const heading = document.querySelector('#gallery-title');
const image = document.querySelector('#gallery-image');
const position = document.querySelector('#gallery-position');
const thumbs = document.querySelector('#gallery-thumbs');
let current;
let index = 0;

function showPhoto(nextIndex) {
  index = (nextIndex + current.photos.length) % current.photos.length;
  const [file, alt] = current.photos[index];
  image.src = 'assets/' + file;
  image.alt = alt;
  position.textContent = (index + 1) + ' dari ' + current.photos.length;
  Array.from(thumbs.children).forEach((button, thumbIndex) => {
    button.setAttribute('aria-pressed', String(thumbIndex === index));
  });
}

document.querySelectorAll('[data-gallery]').forEach((button) => {
  button.addEventListener('click', () => {
    current = series[button.dataset.gallery];
    heading.textContent = current.title;
    thumbs.replaceChildren(...current.photos.map(([file], thumbIndex) => {
      const thumbnail = document.createElement('button');
      const thumbnailImage = document.createElement('img');
      thumbnail.type = 'button';
      thumbnail.setAttribute('aria-label', 'Foto ' + (thumbIndex + 1));
      thumbnailImage.src = 'assets/' + file;
      thumbnailImage.alt = '';
      thumbnail.append(thumbnailImage);
      thumbnail.addEventListener('click', () => showPhoto(thumbIndex));
      return thumbnail;
    }));
    showPhoto(0);
    dialog.showModal();
  });
});

document.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
document.querySelector('#gallery-prev').addEventListener('click', () => showPhoto(index - 1));
document.querySelector('#gallery-next').addEventListener('click', () => showPhoto(index + 1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    dialog.close();
  }
});

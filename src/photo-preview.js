import './photo-preview.css'

const dialog = document.createElement('dialog')
dialog.id = 'photo-preview'
dialog.setAttribute('aria-labelledby', 'photo-title')
dialog.innerHTML = `
  <header><span id="photo-title"></span><button aria-label="Tutup foto" autofocus>×</button></header>
  <div class="photo-strip"></div>
  <footer><button aria-label="Foto sebelumnya">‹</button>
    <span aria-live="polite"></span><button aria-label="Foto berikutnya">›</button></footer>`
document.body.append(dialog)
const strip = dialog.querySelector('.photo-strip')
const [close, prev, next] = dialog.querySelectorAll('button')
let active, index = 0

function select(i) {
  index = Math.max(0, Math.min(i, strip.childElementCount - 1))
  dialog.querySelector('footer span').textContent = (index + 1) + ' / ' + strip.childElementCount
  prev.disabled = index === 0
  next.disabled = index === strip.childElementCount - 1
}
function show(i, instant = false) {
  select(i)
  strip.scrollTo({ left: index * strip.clientWidth,
    behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
strip.onscroll = () => {
  if (strip.clientWidth) select(Math.round(strip.scrollLeft / strip.clientWidth))
}
prev.onclick = () => show(index - 1)
next.onclick = () => show(index + 1)
close.onclick = () => dialog.close()
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
dialog.onkeydown = e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    show(index + (e.key === 'ArrowLeft' ? -1 : 1))
  }
}
dialog.onclose = () => {
  active.scrollTo({ left:index * active.clientWidth, behavior:'instant' })
  active.focus({preventScroll:true})
}
for (const track of document.querySelectorAll('.set-card .gallery-track')) {
  const images = Array.from(track.children)
  const title = track.closest('.set-card').querySelector('.set-title').textContent
  track.setAttribute('aria-haspopup','dialog')
  track.setAttribute('aria-label',title + '. Geser untuk memilih, tekan Enter untuk memperbesar.')
  function open(i) {
    active = track
    dialog.querySelector('#photo-title').textContent = title
    strip.replaceChildren(...images.map(img => {
      const photo = img.cloneNode()
      photo.loading = 'eager'
      return photo
    }))
    dialog.showModal()
    show(i, true)
  }
  let start
  track.addEventListener('pointerdown', e => { start = e.clientX })
  track.addEventListener('click', e => {
    if (e.detail && Math.abs(e.clientX - start) > 10) return
    if (images.includes(e.target)) open(images.indexOf(e.target))
  })
  track.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      open(Math.round(track.scrollLeft / track.clientWidth))
    }
  })
}

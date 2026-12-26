import './diary.css'

// Tambahkan outfit baru di bawah Soft Blush. Urutan: kiri atas, kanan atas, kiri bawah, kanan bawah.
// Masukkan 4 WebP rasio 3:4 ke public/assets/diary/. Gunakan nama file berbeda untuk tiap outfit.
const looks = [
  { name: 'Soft Blush', photos: ['3.webp', '4.webp', '2.webp', '1.webp'] },
  { name: 'Lilac Love', seamless: true, photos: ['lilac-04.webp', 'lilac-02.webp', 'lilac-01.webp', 'lilac-03.webp'] },
]

const root = document.querySelector('#outfit-diary')
const dialog = document.querySelector('#outfit-viewer')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const element = (tag, cls, label) => {
  const el = document.createElement(tag)
  el.className = cls
  if (label) el.setAttribute('aria-label', label)
  return el
}
function carousel(host, enlarged) {
  const track = element('div', 'od-track')
  const nav = element('div', 'od-nav')
  const title = element('span', 'od-label')
  title.setAttribute('aria-live','polite')
  const prev = element('button', 'od-step', 'Outfit sebelumnya')
  const next = element('button', 'od-step', 'Outfit berikutnya')
  prev.textContent = '‹'
  next.textContent = '›'
  let current = 0, restart = () => {}
  for (const [i, look] of looks.entries()) {
    const slide = element(enlarged ? 'div' : 'button', 'od-sheet',
      (enlarged ? '' : 'Perbesar empat foto ') + look.name)
    if (look.seamless) slide.classList.add('od-seamless')
    if (!enlarged) slide.onclick = () => {
      dialog.showModal()
      viewer.go(i, true)
    }
    for (const file of look.photos) {
      const img = element('img', '')
      img.src = new URL(import.meta.env.BASE_URL, location.href).href + 'assets/diary/' + file
      img.alt = ''
      img.draggable = false
      img.loading = i ? 'lazy' : 'eager'
      slide.append(img)
    }
    track.append(slide)
  }
  function update(i) {
    current = i
    title.textContent = 'Look ' + String(i + 1).padStart(2, '0') + '  —  ' + looks[i].name
    for (const [n, slide] of [...track.children].entries()) if (!enlarged) slide.tabIndex = n === current ? 0 : -1
  }
  function go(i, instant = false) {
    update((i + looks.length) % looks.length)
    restart()
    track.scrollTo({left: track.clientWidth * current, behavior: instant || motion.matches ? 'instant' : 'smooth'})
  }
  prev.onclick = () => go(current - 1)
  next.onclick = () => go(current + 1)
  host.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    go(current + (e.key === 'ArrowRight' ? 1 : -1))
  })
  track.onscroll = () => {
    if (!track.clientWidth) return
    const i = Math.round(track.scrollLeft / track.clientWidth)
    if (looks[i] && current !== i) update(i)
  }
  nav.append(title)
  if (looks.length > 1) nav.append(prev, next)
  if (!enlarged && looks.length > 1) {
    const toggle = element('button','od-toggle')
    const line = element('div','od-progress')
    line.setAttribute('aria-hidden','true')
    const arrow = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
    prev.innerHTML = arrow
    next.innerHTML = 'Next' + arrow
    next.setAttribute('aria-label','Next — outfit berikutnya')
    nav.append(line, toggle)
    let paused = motion.matches, visible = false, touching = false, timer
    function schedule() {
      clearTimeout(timer)
      const run = visible && !paused && !touching && !document.hidden && !document.querySelector('dialog[open]') && !(matchMedia('(hover:hover)').matches && track.matches(':hover')) && !track.querySelector(':focus-visible')
      line.classList.remove('running')
      title.setAttribute('aria-live',run ? 'off' : 'polite')
      if (!run) return
      void line.offsetWidth
      line.classList.add('running')
      timer = setTimeout(() => go(current+1), 5000)
    }
    function renderToggle(){
      const text = paused ? 'Putar otomatis' : 'Jeda otomatis'
      toggle.title = text
      toggle.setAttribute('aria-label',text)
      toggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="'+(paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3zM10 2h3v12h-3z')+'"/></svg>'
      schedule()
    }
    toggle.onclick=()=>{ paused=!paused; renderToggle() }
    motion.addEventListener('change',()=>{paused=motion.matches;renderToggle()})
    renderToggle()
    new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.25;schedule()},{threshold:[0,.25]}).observe(track)
    const observer=new MutationObserver(schedule)
    document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributes:true,attributeFilter:['open']}))
    document.addEventListener('visibilitychange',schedule)
    host.addEventListener('pointerdown',()=>{touching=true;schedule()})
    for(const event of ['pointerup','pointercancel']) window.addEventListener(event,()=>{if(touching){touching=false;schedule()}})
    for(const event of ['focusin','focusout','pointerenter','pointerleave']) track.addEventListener(event,()=>requestAnimationFrame(schedule))
    track.addEventListener('scroll',schedule)
    restart=schedule
  }
  host.append(track, nav)
  update(0)
  new ResizeObserver(() => { if (track.clientWidth) go(current, true) }).observe(track)
  return { go, index: () => current }
}
const page = carousel(root, false)
const viewer = carousel(dialog, true)
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
dialog.onclose = () => page.go(viewer.index(), true)

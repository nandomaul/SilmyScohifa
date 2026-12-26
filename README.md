# Portfolio Silmy Scohifa

Portfolio beauty dan product modeling dengan Vite, Tailwind CSS 4, dan JavaScript. Semua foto, ornamen, dan font tersedia di folder proyek.

## Buka di VS Code

Ekstrak ZIP, buka folder proyek di VS Code, lalu jalankan dari terminal folder tersebut. Gunakan Node.js 20.19+ pada lini 20, atau 22.12+.

```bash
npm install
npm run dev
```

Buka URL yang muncul di terminal.

## Bagian yang bisa diedit

| File | Isi |
| --- | --- |
| `index.html` | Teks, bagian Kenalan, kontak, dan susunan halaman |
| `src/style.css` | Warna, layout, posisi ornamen, dan durasi animasi |
| `src/main.js` | Animasi masuk bagian Kenalan |
| `src/gallery.js` | Foto, judul, dan deskripsi tiap galeri |
| `public/assets/` | Foto Silmy, ornamen, favicon, dan font lokal |

Jalankan `npm run build` untuk membuat versi produksi di folder `dist/`. Gunakan `npm run preview` untuk membukanya.

## Outfit Diary

Tambahkan entri di looks dalam src/diary.js. Simpan 4 WebP 3:4 per outfit di public/assets/diary/. Tiap entri menjadi satu slide 2×2.

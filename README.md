# ✦ Lumina — Personality Quiz App

A beautiful Gen Z-style personality quiz in Bahasa Indonesia. Mobile-first, no backend, no dependencies (except Google Fonts).

---

## 🚀 Deploy ke GitHub Pages (3 langkah)

### 1. Buat repository baru di GitHub
- Pergi ke github.com → **New repository**
- Nama repo bebas, misal: `lumina-quiz`
- Centang **Add a README file**
- Klik **Create repository**

### 2. Upload file
- Di halaman repo, klik **Add file → Upload files**
- Drag & drop ketiga file:
  - `index.html`
  - `style.css`
  - `script.js`
- Klik **Commit changes**

### 3. Aktifkan GitHub Pages
- Pergi ke **Settings → Pages**
- Source: **Deploy from a branch**
- Branch: **main** / folder: **/ (root)**
- Klik **Save**
- Tunggu 1-2 menit → URL akan muncul: `https://username.github.io/lumina-quiz`

---

## 📂 Struktur File

```
lumina-quiz/
├── index.html   → Struktur HTML semua screen (splash, quiz, result)
├── style.css    → Semua styling: orbs, card, slider, animasi
└── script.js    → Logika quiz: pertanyaan, skor, transisi, localStorage
```

---

## 🎨 Fitur

- **5 tipe kepribadian**: Dreamer, Explorer, Nurturer, Creator, Thinker
- **12 pertanyaan** dalam Bahasa Indonesia (8 multiple choice + 4 slider)
- **Progress bar** animasi
- **Transisi halus** antar pertanyaan dan screen
- **localStorage** — progres tersimpan otomatis
- **Share button** — native share atau copy to clipboard
- **Keyboard support** — Enter / Arrow keys

---

## 🛠 Customisasi

### Tambah pertanyaan baru
Di `script.js`, tambah objek baru di array `QUESTIONS`:
```js
{
  id: 13,
  type: "choice",          // atau "slider"
  text: "Pertanyaan kamu",
  options: [
    { text: "Pilihan A", scores: { A: 3, B: 0, C: 0, D: 0, E: 0 } },
    ...
  ]
}
```

### Ubah warna
Di `style.css`, edit variabel di `:root`:
```css
--pink:  #f9c6d5;
--lilac: #d6c9f8;
```

---

Dibuat dengan ♡ — No backend, no framework, pure HTML/CSS/JS.

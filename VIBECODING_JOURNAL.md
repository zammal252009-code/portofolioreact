# VIBECODING JOURNAL

## 1. 📦 Definisi Stack & Arsitektur

**Stack yang digunakan:**
- **Vite** sebagai bundler — cepat saat development (HMR instan) dan build optimised.
- **React 18** — component-based UI, state management via `useState`/`useEffect`, cocok untuk SPA portofolio.
- **react-router-dom** — dipasang di package.json, untuk navigasi (meski di versi saat ini masih pakai anchor scroll).
- **react-icons** — ikon ringan tanpa gambar eksternal.
- **CSS terpisah** per komponen (bukan CSS modules/scoped) — dipilih karena simpel, mudah dibaca, dan tidak perlu setup tambahan.

**Struktur folder:**
- `src/components/` — tiap komponen UI reusable dipisah sendiri (Navbar, HeroSection, dll) agar mudah di-maintain dan di-test.
- `src/pages/` — halaman level atas (Home.jsx) yang menyusun komponen-komponen.
- `src/styles/` — semua file CSS dipisah dari JSX, selaras dengan nama komponennya (Navbar.css, Contact.css, dll). Pemisahan ini menjaga konsistensi dan menghindari satu file CSS membengkak.
- `src/data/` — data statis (projects.js) dipisah dari komponen, sehingga konten bisa diganti tanpa menyentuh logika rendering.

## 2. 💡 Strategi Prompting

**Prompt 1 — Navigasi smooth scroll dengan Navbar:**
> "Buat komponen Navbar dengan link Home, About, Projects, Contact. Setiap link harus men-scroll smooth ke section terkait di halaman yang sama, bukan pindah route. Tambahkan hamburger menu yang toggle untuk mobile. Gunakan state `menuOpen` dan function `handleNavClick` yang mencari elemen berdasarkan id lalu memanggil `scrollIntoView`. Jangan lupa classes `hamburger.open` dan `nav-links.show` untuk animasi mobile."

**Prompt 2 — Form kontak dengan autosave localStorage:**
> "Buat ContactSection yang menampilkan daftar kontak (email, YouTube, GitHub, Instagram, TikTok) dalam bentuk kartu di kiri, dan form input di kanan. Form harus auto-save ke localStorage pakai useEffect dan mengembalikan data saat halaman direload. Saat submit, validasi field lalu buka WhatsApp dengan nomor tertentu menggunakan `window.open`. Setelah submit, reset form dan hapus data dari localStorage. Tampilkan pesan sukses setelahnya."

## 3. 🔧 Log Problem Solving

**Masalah:** Awalnya form contact tidak menyimpan state saat halaman di-refresh — data input hilang begitu saja. Saya harus mencari cara agar pengguna tidak perlu mengetik ulang jika tidak sengaja reload.

**Langkah pemecahan:**
1. Saya identifikasi dulu bahwa ini masalah persistence di client-side. Solusi paling sederhana tanpa backend adalah localStorage.
2. Saya arahkan AI untuk menambahkan dua `useEffect`: satu untuk load data dari localStorage saat mount (`localStorage.getItem`), satu untuk auto-save tiap ada perubahan form (`localStorage.setItem`).
3. Saya juga pastikan AI menambahkan `try/catch` saat parsing JSON dari localStorage agar tidak crash jika data corrupt.
4. Saya minta AI reset localStorage di function `handleSubmit` setelah form terkirim, supaya data tidak menumpuk.
5. Hasil akhir: form tetap terisi setelah refresh, dan otomatis bersih setelah dikirim. Solusi ini efisien tanpa library tambahan dan mudah dipahami.

import '../styles/Footer.css' // styles khusus untuk komponen Footer

// Komponen Footer sederhana yang menampilkan tahun saat ini dan link sosial
export default function Footer() {
  const year = new Date().getFullYear() // ambil tahun sekarang untuk copyright

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Copyright dinamis berdasarkan variabel `year` */}
        <p>&copy; {year} Portfolio. All rights reserved.</p>

        {/* Section link sosial/media kontak */}
        <div className="footer-links">
          {/* External link ke GitHub; `rel` dan `target` untuk keamanan/akses baru tab */}
          <a href="https://github.com/zammal252009-code" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://wa.me/6285710434188" target="_blank" rel="noopener noreferrer">
            whatsapp
          </a>
          <a href="https://instagram.com/zamm.al_ghozy.13" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}

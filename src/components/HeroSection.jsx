import '../styles/Home.css' // gaya untuk halaman Home / hero

// Komponen HeroSection: bagian atas halaman yang menampilkan nama, peran, dan CTA
export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">
            ABDULLAH AZZAM <span className="highlight"> AL GHOZY</span>
          </h1>
          <p className="hero-title">Frontend Developer</p>
          <p className="hero-description">
            I'm a Web Developer currently in my second semester,
            learning to build modern and responsive websites.
          </p>

          {/* Tombol panggilan tindakan (Call To Action) */}
          <div className="hero-cta">
            <a href="#project" className="btn">
              My Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        {/* Visual/ilustrasi di samping teks (gambar dan bentuk dekoratif) */}
        <div className="hero-visual">
          <img
            src="/file1.jpg"
            className="hero-image"
          />
          <div className="hero-shape" />
          <div className="hero-shape hero-shape-2" />
          <div className="hero-shape hero-shape-3" />
        </div>
      </div>
    </section>
  )
}

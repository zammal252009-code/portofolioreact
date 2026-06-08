import { useState } from 'react'
import '../styles/Navbar.css' // styles untuk navigasi

// Link navigasi utama yang mengarah ke section id di halaman
const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#project', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

// Komponen Navbar dengan menu hamburger untuk viewport kecil
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false) // state untuk toggle menu mobile

  // Saat link diklik, tutup menu mobile dan scroll ke section yang dituju
  function handleNavClick(href) {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Logo/brand yang juga berfungsi sebagai link ke #home */}
        <a href="#home" className="logo" onClick={() => handleNavClick('#home')}>
          Portofolio
        </a>

        {/* Tombol hamburger untuk toggle menu pada layar kecil */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Desktop: daftar link navigasi biasa */}
        <ul className={`nav-links ${menuOpen ? 'show' : ''}`}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => handleNavClick(href)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile: panel melayang yang meniru desain terlampir
            - tampil saat `menuOpen` true
            - memiliki tombol tutup (X) dan daftar link vertikal */}
        <div className={`nav-panel ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
          <button className="nav-panel-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            ×
          </button>
          <ul className="nav-panel-list">
            {navLinks.map(({ href, label }) => (
              <li key={`panel-${href}`}>
                <a href={href} onClick={() => handleNavClick(href)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

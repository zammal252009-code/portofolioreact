import { useState, useEffect } from 'react'
import { FiMail } from 'react-icons/fi'
import { FaYoutube, FaGithub, FaInstagram } from 'react-icons/fa'
import { FaTiktok } from 'react-icons/fa6'
import '../styles/Contact.css' // style khusus untuk halaman kontak

// Kunci localStorage untuk menyimpan sementara isi form agar tidak hilang saat reload
const STORAGE_KEY = 'portfolio_contact_form'

// Daftar kontak/akun yang ditampilkan di sisi kiri form
const contacts = [
  {
    id: 'email',
    label: 'Email',
    value: 'zammal252009@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&to=zammal252009@gmail.com',
    className: 'email',
    icon: <FiMail />,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    value: 'Azzamal ghozy',
    href: 'https://www.youtube.com/channel/UCepy0f2zU6qWJPmalNrMU0Q',
    className: 'youtube',
    icon: <FaYoutube />,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'zammal252009-code',
    href: 'https://github.com/zammal252009-code',
    className: 'github',
    icon: <FaGithub />,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@zamm.al_ghozy.13',
    href: 'https://instagram.com/zamm.al_ghozy.13',
    className: 'instagram',
    icon: <FaInstagram />,
  },
  {
    id: 'Tiktok',
    label: 'TikTok',
    value: '@kagakenall25',
    href: 'https://www.tiktok.com/@kagakenall25?_r=1&_t=ZS-91pf9I3HVl1',
    className: 'tiktok',
    icon: <FaTiktok />,
  },
]

// Komponen ContactSection menampilkan daftar kontak dan form pengiriman pesan
export default function ContactSection() {
  // state untuk menyimpan input form
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  // status apakah sudah dikirim untuk menampilkan pesan sukses
  const [submitted, setSubmitted] = useState(false)

  // saat komponen mount, coba ambil data form dari localStorage agar tidak hilang
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setForm(JSON.parse(saved))
      } catch {
        // jika parsing gagal, abaikan dan biarkan form kosong
      }
    }
  }, [])

  // simpan setiap perubahan form ke localStorage (autosave sederhana)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
  }, [form])

  // handler perubahan input; memakai nama field (`name`) untuk update dinamis
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // handler submit: validasi sederhana lalu buka WhatsApp dengan pesan terisi
  function handleSubmit(e) {
    e.preventDefault()

    // validasi minimal
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all fields.')
      return
    }

    // bangun pesan dan buka WA pada nomor yang sudah diatur
    const text = `Halo, nama saya ${form.name}. Email: ${form.email}. Pesan: ${form.message}`
    const url = `https://wa.me/6285710434188/?text=${encodeURIComponent(text)}`

    window.open(url, '_blank')

    // setelah submit, bersihkan penyimpanan dan form lalu tampilkan status sukses
    localStorage.removeItem(STORAGE_KEY)
    setForm({ name: '', email: '', message: '' })
    setSubmitted(true)
  }

  // Jika sudah submit, tampilkan pesan sukses sederhana
  if (submitted) {
    return (
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-success">
            <div className="success-icon">&#10003;</div>
            <h2>Message Sent!</h2>
            <p>Thank you for reaching out. I'll get back to you soon.</p>
            <button className="btn" onClick={() => setSubmitted(false)}>
              Send Another
            </button>
          </div>
        </div>
      </section>
    )
  }

  // UI utama: daftar kontak + form input
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Have a project in mind? Let's work together. Send me a message!
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            {/* Render kartu kontak berdasarkan array `contacts` */}
            {contacts.map((c) => (
              <a
                key={c.id}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className={`contact-icon ${c.className}`}>{c.icon}</div>
                <div className="contact-card-content">
                  <h4>{c.label}</h4>
                  <p>{c.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Form yang akan mengirim pesan via WhatsApp saat disubmit */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn submit-btn">
              Send Message via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

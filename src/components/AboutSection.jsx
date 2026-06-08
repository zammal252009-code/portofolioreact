import '../styles/About.css' // styles untuk bagian About

// Data riwayat pendidikan yang dirender sebagai timeline
const education = [
  {
    year: '2015-2021',
    degree: 'Sekolah Dasar (SD)',
    school: 'SDIT ARRISALAH AL ATTSARI',
  },
  {
    year: '2021-2024',
    degree: 'Sekolah Menengah Pertama (SMP)',
    school: 'PONDOK PESANTREN TAHFIDZUL QURAN ADDAWAA',
  },
  {
    year: '2024-Sekarang',
    degree: 'Sekolah Menengah Atas (SMA)',
    school: 'SMA IT HSI BOARDING SCHOOL',
  },
]

const skills = [
  { name: 'HTML', level: 85 },
  { name: 'CSS', level: 80 },
  { name: 'JavaScript', level: 75 },
  { name: 'Canva', level: 80 },
  { name: 'Figma', level: 85 },
  { name: 'Capcut', level: 80 },
]

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          A passionate developer who loves turning ideas into reality.
        </p>

        <div className="about-grid">
          <div className="about-profile">
            <div className="about-avatar">
              <img
                  src="/file2.jpg"
                  className="hero-image"
              />
            </div>
            <h3>ABDULLAH AZZAM <span className="highlight"> AL GHOZY</span></h3>
            <p className="about-role">frontend developer</p>
            {/* Paragraf bio singkat */}
            <p className="about-bio">
                Halo, nama saya Abdullah Azzam Al Ghozy, lahir di Karawang pada 25 September 2009. 
                Saya suka menggambar dan membaca, serta senang belajar di SMA IT HSI Boarding School. 
                Portofolio ini berisi kumpulan tugas dan karya saya.</p> 
            <p className="about-bio">
                Saya berharap portofolio ini dapat menunjukkan perkembangan diri saya, baik dalam akademik maupun keterampilan lainnya, 
                serta menjadi motivasi untuk terus belajar dan memperbaiki diri.
                Semoga portofolio ini menggambarkan perjalanan belajar saya di pondok.</p>
          </div>

          <div className="about-details">
            <div className="about-section">
              <h4 className="about-section-title">Education</h4>
              <div className="timeline">
                {/* Render timeline pendidikan dari array `education` */}
                {education.map((edu) => (
                  <div key={edu.degree} className="timeline-item">
                    <span className="timeline-year">{edu.year}</span>
                    <h5>{edu.degree}</h5>
                    <p className="timeline-school">{edu.school}</p>
                    <p className="timeline-desc">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-section">
              <h4 className="about-section-title">Skills</h4>
              <div className="skills-grid">
                {/* Render daftar keterampilan dengan progress bar sederhana */}
                {skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

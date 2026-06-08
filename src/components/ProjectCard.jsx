import '../styles/ProjectCard.css' // gaya untuk kartu proyek

// Komponen kartu proyek kecil; menerima `project` sebagai prop
export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-image">
        {/* Gambar proyek; `loading="lazy"` untuk performa */}
        <img src={project.image} alt={project.title} loading="lazy" />

        {/* Overlay yang berisi tombol Live Demo dan Source Code (jika tersedia) */}
        <div className="project-card-overlay">
          {project.link && project.link !== '#' ? (
            <a href={project.link} className="btn" target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          ) : (
            <button className="btn btn-disabled" disabled>
              Coming Soon
            </button>
          )}

          {project.github && project.github !== '#' ? (
            <a
              href={project.github}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source Code
            </a>
          ) : (
            <button className="btn btn-outline btn-disabled" disabled>
              Source Code
            </button>
          )}
        </div>
      </div>

      {/* Body kartu berisi judul, deskripsi, dan tag teknologi */}
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card-tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

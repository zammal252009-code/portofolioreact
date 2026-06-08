import projects from '../data/projects' // data proyek yang diimpor dari file projects.js
import ProjectCard from './ProjectCard' // komponen kartu proyek untuk setiap item
import '../styles/Project.css' // gaya untuk section projects

// Section yang menampilkan semua proyek dengan grid kartu
export default function ProjectSection() {
  return (
    <section id="project" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">
          A collection of projects I've built. Each project is crafted with
          passion and attention to detail.
        </p>

        {/* Render semua proyek dengan komponen ProjectCard */}
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

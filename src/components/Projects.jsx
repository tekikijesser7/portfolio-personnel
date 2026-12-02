
import { useState } from 'react'
import ProjectCard from './ProjectCard'

function Projects({ projects }) {

  const [selectedTech, setSelectedTech] = useState('Tous')

  const technologies = [
    'Tous',
    ...new Set(projects.flatMap(project => project.tags))
  ]

  const filteredProjects = selectedTech === 'Tous'
    ? projects
    : projects.filter(project =>
        project.tags.includes(selectedTech)
      )

  return (
    <section className="section-shell projects-section" id="projects">

      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow">Une sélection de réalisations</p>
          <h2>Mes projets</h2>
        </div>

        <p>Découvrez mes projets selon les technologies utilisées.</p>
      </div>

      <div className="project-filters">
        {technologies.map(tech => (
          <button
            key={tech}
            className={selectedTech === tech ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setSelectedTech(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

    </section>
  )
}

export default Projects

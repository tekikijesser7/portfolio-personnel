
function ProjectCard({ title, description, image, link, tags }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={image} alt={`Aperçu du projet ${title}`} />
        <div className="project-image-overlay">
          <span>Projet universitaire</span>
        </div>
      </div>

      <div className="project-body">
        <div className="project-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <h3>{title}</h3>
        <p>{description}</p>

        <a className="project-link" href={link}>
          Découvrir le projet <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default ProjectCard

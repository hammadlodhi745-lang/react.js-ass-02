import './ProjectCard.css'

export default function ProjectCard({ project, index, total }) {
  return (
    <article className={`project-card project-card-${index + 1}`}>
      <a
        className="project-image"
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title}`}
      >
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span className="project-number">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span className="project-open">View project <b>↗</b></span>
      </a>
      <div className="project-meta">
        <div>
          <span className="project-type">{project.type}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
        <a
          className="project-arrow"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
        >↗</a>
      </div>
    </article>
  )
}

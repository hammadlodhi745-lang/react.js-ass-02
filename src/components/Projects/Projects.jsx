import './Projects.css'
import ProjectCard from '../ProjectCard/ProjectCard'

const projects = [
  {
    title: 'Chatly',
    type: 'Real-time chat application',
    description: 'A chat app with account sign-in and registration.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'People collaborating around a table',
    href: 'https://tangerine-douhua-8328f8.netlify.app/',
  },
  {
    title: 'TaskFlow',
    type: 'Firebase task manager',
    description: 'A to-do app with sign-in and a dedicated dashboard.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Notebook and planner on a desk',
    href: 'https://clinquant-treacle-1fbc2b.netlify.app/dashboard.html',
  },
  {
    title: 'Student Attendance Dashboard',
    type: 'Student dashboard',
    description: 'An at-a-glance view of student attendance and class records.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Data dashboard with charts and metrics',
    href: 'https://tourmaline-youtiao-8974f9.netlify.app/dashboard.html',
  },
]

export default function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="container">
        <div className="projects-heading">
          <div>
            <span className="eyebrow">03 / A few things I&apos;ve made</span>
            <h2 className="section-title">Selected work<span className="projects-period">.</span></h2>
          </div>
          <a className="projects-all" href="https://github.com/hammadlodhi745-lang" target="_blank" rel="noopener noreferrer">
            More on GitHub <span>↗</span>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  )
}

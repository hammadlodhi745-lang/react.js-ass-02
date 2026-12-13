import './Skills.css'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'React.js',
  'TypeScript',
  'Firebase',
  'Git & GitHub',
]

export default function Skills() {
  return (
    <section className="skills section-pad" id="skills">
      <div className="container">
        <div className="skills-heading">
          <div>
            <span className="eyebrow">02 / Tools of the trade</span>
            <h2 className="section-title">Things I make<br />things with.</h2>
          </div>
          <p>A growing toolkit for building useful, responsive experiences on the web.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill}>
              <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{skill}</h3>
              <span className="skill-plus" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

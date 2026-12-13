import './Contact.css'
import Button from '../Button/Button'

const githubUrl = 'https://github.com/hammadlodhi745-lang'

export default function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
          <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
          <div className="contact-content">
            <span className="contact-kicker">05 / Your turn</span>
            <h2>Have an idea?<br /><em>Let&apos;s make it.</em></h2>
            <p>
              I&apos;m always glad to connect, learn about a new project or talk
              through an idea. Find me on GitHub.
            </p>
            <div className="contact-actions">
              <Button href={githubUrl} variant="outline" target="_blank" rel="noopener noreferrer">
                Say hello on GitHub <b>↗</b>
              </Button>
              <a href="https://finlportfolio.netlify.app/" target="_blank" rel="noopener noreferrer">
                Visit my portfolio <span>↗</span>
              </a>
            </div>
          </div>
          <div className="contact-location">
            <span>Currently in</span>
            <strong>Karachi, PK</strong>
            <i>✳</i>
          </div>
        </div>
      </div>
    </section>
  )
}

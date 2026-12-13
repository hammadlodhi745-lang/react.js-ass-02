import './Footer.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="footer-logo" href="#home" aria-label="Back to top">MH<span>.</span></a>
        <p>Made with curiosity in Karachi, Pakistan.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#projects">Work</a>
          <a href="https://github.com/hammadlodhi745-lang" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="#home">Back to top ↑</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} Muhammad Hammad Lodhi</span>
        <span>Designed &amp; built with intention.</span>
      </div>
    </footer>
  )
}

import './About.css'

export default function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="container about-grid">
        <div className="about-art" aria-label="Muhammad Hammad Lodhi, Karachi, Pakistan">
          <div className="about-art-top"><span>INDEPENDENTLY<br />IN PROGRESS</span><span>24°51&apos; N</span></div>
          <div className="about-monogram">MH<span>.</span></div>
          <div className="about-art-bottom"><span>MUHAMMAD<br />HAMMAD LODHI</span><i>✳</i></div>
          <div className="about-sun" aria-hidden="true" />
        </div>
        <div className="about-copy">
          <span className="eyebrow">01 / A little about me</span>
          <h2 className="section-title">Curiosity,<br />with a keyboard.</h2>
          <p>
            I&apos;m Muhammad Hammad Lodhi, a frontend developer based in Karachi,
            Pakistan. I enjoy shaping thoughtful ideas into clear, responsive
            interfaces that feel good to use.
          </p>
          <p>
            I&apos;m building my skills one project at a time and exploring the
            wider world of full stack development. Always learning, always
            making.
          </p>
          <a className="about-link" href="#skills">A few things I work with <span>↘</span></a>
        </div>
      </div>
    </section>
  )
}

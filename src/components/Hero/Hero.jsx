import './Hero.css'
import Button from '../Button/Button'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Frontend developer <i /> Karachi, Pakistan</p>
          <h1>
            Building for
            <span>the <em>web.</em></span>
          </h1>
          <p className="hero-intro">
            I&apos;m Muhammad Hammad Lodhi — I turn thoughtful ideas into clear,
            responsive digital experiences.
          </p>
          <div className="hero-actions">
            <Button href="#projects" variant="primary">Explore my work <b>↘</b></Button>
            <a className="hero-secondary" href="#about">A little about me <span>↓</span></a>
          </div>
          <p className="hero-footnote"><span>01</span> Frontend developer · Aspiring full stack developer</p>
        </div>

        <div className="hero-visual" role="img" aria-label="Abstract browser window illustration in electric blue and violet">
          <div className="hero-art-label">A practice in making<br />the useful feel human.</div>
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-browser">
            <div className="browser-bar">
              <span /><span /><span />
              <i>hammad.build</i>
            </div>
            <div className="browser-screen">
              <span className="screen-label">DIGITAL CRAFT / 2026</span>
              <strong>MAKE<br />ROOM<br /><em>FOR</em><br />GOOD<br />IDEAS.</strong>
              <span className="screen-arrow">↗</span>
              <div className="screen-shape" />
            </div>
          </div>
          <div className="hero-sticker"><span>CURIOUS<br />BY DESIGN</span><b>✳</b></div>
          <span className="hero-index">MH — 01 / 04</span>
        </div>
      </div>
      <div className="hero-rule" aria-hidden="true">
        <span>Selected work</span><span>2026</span>
      </div>
    </section>
  )
}

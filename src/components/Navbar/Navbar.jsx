import { useState } from 'react'
import './Navbar.css'

const links = [['About', '#about'], ['Skills', '#skills'], ['Work', '#projects'], ['Services', '#services']]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="navbar-logo" href="#home" aria-label="Muhammad Hammad Lodhi, home">
          MH<span>.</span>
        </a>
        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="navbar-cta" href="#contact">
          Let&apos;s talk <b>↗</b>
        </a>
      </div>
    </header>
  )
}

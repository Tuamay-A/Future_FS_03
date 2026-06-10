import { useState, useEffect } from 'react'
import './Header.css'

const navLinks = [
  { label: 'Home',     href: '#home',     id: 'home' },
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'Gallery',  href: '#gallery',  id: 'gallery' },
  { label: 'About',    href: '#about',    id: 'about' },
  { label: 'Contact',  href: '#contact',  id: 'contact' },
]

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      className={`theme-toggle ${dark ? 'theme-toggle--dark' : 'theme-toggle--light'}`}
      onClick={onToggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          <span className="theme-toggle__icon">{dark ? '🌙' : '☀️'}</span>
        </span>
      </span>
    </button>
  )
}

export default function Header({ onHomeClick }) {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [dark, setDark]           = useState(true)
  const [activeId, setActiveId]   = useState('home')

  // scroll detection for header bg
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  // active section via IntersectionObserver
  useEffect(() => {
    const observers = []
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id) },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const toggle = () => setDark(d => !d)
  const handleNavClick = (id) => {
    if (id === 'home' && onHomeClick) {
      onHomeClick()
    }
    setActiveId(id)
    setMenuOpen(false)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onHomeClick) onHomeClick()
    setActiveId('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">

        <a href="#home" className="header__logo" onClick={handleLogoClick}>CENTRAL CITY FASHION</a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`header__nav-link ${activeId === link.id ? 'header__nav-link--active' : ''}`}
                  onClick={() => handleNavClick(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Theme toggle inside mobile drawer */}
          <div className="header__nav-toggle">
            <span className="header__nav-toggle-label">{dark ? 'Dark Mode' : 'Light Mode'}</span>
            <ThemeToggle dark={dark} onToggle={toggle} />
          </div>

          <a
            href="https://t.me/+251912345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary header__cta"
            onClick={() => setMenuOpen(false)}
          >
            Telegram Us
          </a>
        </nav>

        <div className="header__controls">
          <ThemeToggle dark={dark} onToggle={toggle} />
          <button
            className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>

      </div>
    </header>
  )
}

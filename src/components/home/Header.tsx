import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  const nav = [
    {
      label: 'Projects',
      href: '#projects',
    },
    {
      label: 'Career Paths',
      href: '#paths',
    },
    {
      label: 'About',
      href: '#about',
    },
  ]

  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Shagun Shivam home">
        <span className="brand-mark">SS</span>
        <span>
          SHAGUN <b>SHIVAM</b>
        </span>
      </a>

      <nav
        id="primary-navigation"
        className={mobileOpen ? 'nav nav-open' : 'nav'}
        aria-label="Primary navigation"
      >
        {nav.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}

        <a href="#contact" onClick={() => setMobileOpen(false)}>
          Contact
        </a>
      </nav>

      <a className="nav-cta" href="#projects">
        Explore work <ArrowUpRight size={14} />
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
        aria-controls="primary-navigation"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}

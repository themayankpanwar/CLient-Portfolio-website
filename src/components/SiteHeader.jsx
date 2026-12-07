import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import BrandMark from './BrandMark.jsx'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Businesses', href: '#businesses' },
  { label: 'Innovation', href: '#innovation' },
  { label: 'Investors', href: '#investors' },
  { label: 'Partnerships', href: '#partnerships' },
  { label: 'Careers', href: '#careers' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact', emphasis: true },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 68rem)')
    function closeMenuOnDesktop(event) {
      if (event.matches) setMenuOpen(false)
    }

    desktopViewport.addEventListener('change', closeMenuOnDesktop)
    return () => desktopViewport.removeEventListener('change', closeMenuOnDesktop)
  }, [])

  useEffect(() => {
    const targets = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    const visibility = new Map()

    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibility.set(entry.target.id, entry.intersectionRatio)
          } else {
            visibility.delete(entry.target.id)
          }
        })

        const [visibleSection] = [...visibility.entries()].sort(
          (first, second) => second[1] - first[1],
        )
        if (visibleSection) setActiveSection(visibleSection[0])
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: [0, 0.05, 0.2],
      },
    )

    targets.forEach((target) => observer.observe(target))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header
      className={[
        'site-header',
        isScrolled && 'site-header--scrolled',
        menuOpen && 'site-header--menu-open',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="site-container site-header__inner">
        <a
          className="site-header__brand"
          href="#home"
          aria-label="RRC ZYVON PRIVATE LIMITED, home"
          onClick={closeMenu}
        >
          <BrandMark />
        </a>

        <button
          className="site-header__toggle"
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigation.map(({ label, href, emphasis }) => (
            <a
              className={[
                'site-nav__link',
                emphasis && 'site-nav__link--emphasis',
                activeSection === href.slice(1) && 'site-nav__link--active',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

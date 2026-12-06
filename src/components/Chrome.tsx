import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { base, person } from '../data/portfolio'
const links = [
  'Home',
  'About',
  'Experience',
  'Expertise',
  'Research',
  'Growth',
  'Contact',
]
export function Brand() {
  return (
    <a
      className="brand"
      href={base + '#home'}
      aria-label={person.name + ', home'}
    >
      <img src={base + 'favicon.svg'} width="37" height="37" alt="" />
      <span>{person.name}</span>
    </a>
  )
}
export function Header({ home }: { home: boolean }) {
  const [active, setActive] = useState(home ? 'home' : ''),
    [open, setOpen] = useState(false),
    [dark, setDark] = useState(true),
    [scrolled, setScrolled] = useState(false)
  const nav = useRef<HTMLElement>(null),
    menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
    let frame = 0
    function update() {
      const scroll = window.scrollY,
        range = document.documentElement.scrollHeight - innerHeight
      nav.current?.style.setProperty(
        '--progress',
        String(range > 0 ? Math.min(1, scroll / range) : 0),
      )
      setScrolled(scroll > 18)
      if (home) {
        let id = 'home'
        for (const label of links) {
          const section = document.getElementById(label.toLowerCase())
          if (
            section &&
            section.getBoundingClientRect().top <=
              Math.min(innerHeight * 0.38, 300)
          )
            id = section.id
        }
        if (range > 0 && scroll >= range - 3) id = 'contact'
        setActive(id)
      }
      frame = 0
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [home])
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false)
    }
    const resize = () => {
      if (innerWidth > 980) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', resize)
    }
  }, [open])
  function theme() {
    const next = dark ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next === 'dark' ? '#08090c' : '#f4f7f8')
      setDark(next === 'dark')
    }
    try {
      localStorage.setItem('sajith-theme', next)
    } catch {}
    if (
      document.startViewTransition &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const box = nav.current
        ?.querySelector('.theme-toggle')
        ?.getBoundingClientRect()
      if (box) {
        document.documentElement.style.setProperty(
          '--theme-x',
          box.left + box.width / 2 + 'px',
        )
        document.documentElement.style.setProperty(
          '--theme-y',
          box.top + box.height / 2 + 'px',
        )
      }
      document.startViewTransition(apply)
    } else apply()
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        ref={nav}
        className={
          'header' +
          (home ? ' home-header' : '') +
          (scrolled ? ' scrolled' : '')
        }
      >
        <div className="nav-shell">
          <Brand />
          <nav
            id="primary-nav"
            aria-label="Primary"
            className={open ? 'nav-links open' : 'nav-links'}
          >
            {links.map((label) => (
              <a
                key={label}
                className={active === label.toLowerCase() ? 'active' : ''}
                aria-current={
                  active === label.toLowerCase() ? 'location' : undefined
                }
                href={base + '#' + label.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' theme'}
              onClick={theme}
            >
              <Sun size={17} className="sun" />
              <Moon size={16} className="moon" />
            </button>
            <button
              ref={menu}
              className="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-controls="primary-nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </header>
    </>
  )
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Brand />
        <span>
          © {new Date().getUTCFullYear()} {person.name}
        </span>
        <a href={base + 'knowledge/'}>
          Knowledge hub <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  )
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="kicker">
          <i />
          {label}
        </p>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
export function Dialog({
  title,
  children,
  onClose,
}: {
  title: string
  children: ReactNode
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current,
      previous = document.activeElement as HTMLElement,
      overflow = document.body.style.overflow
    if (!el) return
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = overflow
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      className="detail-dialog"
      aria-labelledby="dialog-heading"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.currentTarget === e.target) {
          const r = e.currentTarget.getBoundingClientRect()
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose()
        }
      }}
    >
      <div className="dialog-top">
        <p className="kicker">
          <i />
          Portfolio detail
        </p>
        <button
          className="icon-button"
          aria-label="Close detail"
          onClick={onClose}
          autoFocus
        >
          <X size={20} />
        </button>
      </div>
      <h2 id="dialog-heading">{title}</h2>
      {children}
    </dialog>
  )
}

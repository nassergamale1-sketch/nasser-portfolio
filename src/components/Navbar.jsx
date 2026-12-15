import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ThemeToggle from './ui/ThemeToggle'
import { nav, site } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'

const sectionRoutes = { work: '/projects/mwasalaty-express', certifications: '/credentials' }

// Floating pill nav — appears docked top-center, highlights active section.
export default function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const { language, toggleLanguage, t } = useLanguage()
  const header = useRef(null)
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  useEffect(() => {
    const sections = ['top', ...nav.map(({ id }) => id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries.find((entry) => entry.isIntersecting)
      if (visibleSection) {
        const { id } = visibleSection.target
        setActive(id === 'top' ? '' : id)
      } else {
        setActive('')
      }
    }, { rootMargin: '-40% 0px -59% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      ref={header}
      initial={reduce ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label={t('Main navigation')}
        className="site-nav flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-line py-2 ps-3 pe-2 sm:ps-4"
      >
        {/* logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-1 rounded-full px-1 font-mono text-sm font-bold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid"
          aria-label={t('Back to top')}
        >
          <span className="grid size-8 place-items-center rounded-full border border-acid/25 bg-acid/10 text-acid">ng</span><span dir="ltr">.dev</span>
        </a>

        {/* desktop links */}
        <ul className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={sectionRoutes[item.id] ?? `#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className="site-nav-link relative block whitespace-nowrap rounded-full px-2.5 py-2 font-mono text-[11px] uppercase tracking-wide text-mute motion-safe:transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid xl:px-3"
              >
                {t(item.label)}
              </a>
            </li>
          ))}
        </ul>

        {/* theme + language + CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle className="nav-control" />
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t(language === 'en' ? 'Switch to Arabic' : 'Switch to English')}
            className="nav-control h-9 min-w-9 shrink-0 cursor-pointer rounded-full border border-line px-2.5 font-mono text-[11px] font-bold"
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          <a
            href={`mailto:${site.email}`}
            className="nav-hire group hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-mono text-[11px] font-bold uppercase tracking-wider lg:inline-flex"
          >
            {t('Hire me')}
            <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">↗</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls={open ? 'mobile-site-navigation' : undefined}
            aria-label={t('Toggle menu')}
            className="nav-control flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line lg:hidden"
          >
            <span className="font-mono text-xs">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* mobile dropdown */}
      <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-site-navigation"
          aria-label={t('Main navigation')}
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="site-nav absolute top-16 max-h-[calc(100dvh-6rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-line p-3 lg:hidden"
        >
          <ul className="grid gap-1">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={sectionRoutes[item.id] ?? `#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="site-nav-link flex items-center justify-between rounded-xl px-4 py-3 font-mono text-sm uppercase tracking-wide text-mute hover:text-ink focus-visible:outline-2 focus-visible:outline-acid"
              >
                {t(item.label)}
                <span aria-hidden="true" className="text-[10px] text-acid">{item.num}</span>
              </a>
            </li>
          ))}
          </ul>
          <a href={`mailto:${site.email}`} onClick={() => setOpen(false)} className="nav-hire mt-2 flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide">
            {t('Hire me')} <span aria-hidden="true">↗</span>
          </a>
        </motion.nav>
      )}
      </AnimatePresence>
    </motion.header>
  )
}

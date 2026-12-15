import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import './WorkPage.css'
import { projects } from '../data/projects'
import { site } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import ThemeToggle from './ui/ThemeToggle'

const ease = [0.22, 1, 0.36, 1]

function WorkArtwork({ project, index, t, reduceMotion }) {
  if (project.workArtwork) {
    const { src, alt, width, height } = project.workArtwork
    return <img src={src} alt={t(alt)} width={width} height={height} className="block h-auto w-full" />
  }

  const aspectRatio = 'aspect-[16/10]'

  if (project.image) {
    return (
      <div className={`relative ${aspectRatio} overflow-hidden bg-panel2`}>
        <img
          src={project.image}
          alt={t(project.alt ?? project.title)}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="work-art-image h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-base/45 via-transparent to-transparent" />
        {project.slug === 'mwasalaty-express' && (
          <span className="absolute bottom-4 start-4 rounded-full border border-white/15 bg-base/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink backdrop-blur-md">
            {t('3rd Place — TechFront Hackathon')}
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex ${aspectRatio} items-center justify-center overflow-hidden ${
        project.kind === 'growth'
          ? 'bg-[radial-gradient(ellipse_at_70%_35%,rgba(251,191,36,0.18),transparent_42%),linear-gradient(135deg,#17140d,#101012_70%)]'
          : 'bg-[radial-gradient(ellipse_at_70%_35%,rgba(163,230,53,0.2),transparent_42%),linear-gradient(135deg,#10170e,#101012_70%)]'
      }`}
    >
      <span className="absolute start-5 top-5 font-mono text-xs tracking-[0.3em] text-mute/70">0{index + 1} / {project.kind === 'growth' ? 'GROWTH' : 'AI'}</span>
      {project.kind === 'growth' ? (
        <div className="flex h-36 items-end gap-3 sm:h-48 sm:gap-4">
          {[36, 58, 45, 80, 66, 100].map((height, bar) => (
            <motion.span
              key={bar}
              initial={reduceMotion ? false : { height: 0 }}
              whileInView={{ height: `${height}%` }}
              viewport={{ once: true }}
              transition={{ delay: reduceMotion ? 0 : bar * 0.06, duration: reduceMotion ? 0 : 0.65 }}
              className="w-5 rounded-t-sm bg-amber-300/70 sm:w-8"
            />
          ))}
          <span className="absolute bottom-[38%] h-px w-56 rotate-[-18deg] bg-amber-100/70 sm:w-80" />
        </div>
      ) : (
        <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-acid/20 sm:h-64 sm:w-64">
          <span className="absolute h-[78%] w-[78%] rounded-full border border-acid/30" />
          <span className="absolute h-[54%] w-[54%] rounded-full border border-acid/50" />
          <span className="absolute h-3 w-3 rounded-full bg-acid shadow-[0_0_30px_rgba(163,230,53,0.9)]" />
          <span className="absolute h-px w-full bg-acid/30" />
          <span className="absolute h-full w-px bg-acid/30" />
          <span className="relative font-display text-5xl font-extrabold text-acid/80">AI</span>
        </div>
      )}
      <span className="absolute bottom-5 end-5 font-display text-6xl font-extrabold text-ink/[0.07] sm:text-8xl">
        {project.kind === 'growth' ? '↗' : '◎'}
      </span>
    </div>
  )
}

const footerMessages = ['Make it matter.', 'See you soon.', 'Until next time.']

function WorkFooterText({ t, pull, easedPull }) {
  const [messageIndex, setMessageIndex] = useState(0)
  const opacity = useTransform(easedPull, [0.02, 0.32], [0, 1])

  useEffect(() => {
    let releaseTimer
    let touchY
    let peak = 0
    let nextMessage = 0

    const atBottom = () => {
      const page = document.scrollingElement
      return page.scrollHeight - page.clientHeight - page.scrollTop <= 2
    }

    const release = () => {
      window.clearTimeout(releaseTimer)
      peak = 0
      pull.set(0)
    }

    const stretch = (distance) => {
      if (distance <= 0 || !atBottom()) {
        release()
        return
      }

      if (peak === 0) {
        setMessageIndex(nextMessage)
        nextMessage = (nextMessage + 1) % footerMessages.length
      }
      peak += distance
      pull.set(1 - Math.exp(-peak / 72))
    }

    const releaseAfterInput = () => {
      window.clearTimeout(releaseTimer)
      releaseTimer = window.setTimeout(release, 155)
    }

    const handleWheel = (event) => {
      if (event.ctrlKey) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      stretch(event.deltaY * unit)
      if (peak > 0) releaseAfterInput()
    }

    const handleTouchStart = (event) => {
      touchY = event.touches.length === 1 ? event.touches[0].clientY : undefined
    }

    const handleTouchMove = (event) => {
      if (touchY === undefined || event.touches.length !== 1) return
      const currentY = event.touches[0].clientY
      stretch(touchY - currentY)
      touchY = currentY
    }

    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, button, a, [contenteditable]')) return
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)) {
        stretch(event.key === 'ArrowDown' ? 60 : 130)
        if (peak > 0) {
          event.preventDefault()
          releaseAfterInput()
        }
      }
    }

    const handleScroll = () => {
      if (!atBottom()) release()
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', release)
    window.addEventListener('touchcancel', release)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.clearTimeout(releaseTimer)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', release)
      window.removeEventListener('touchcancel', release)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pull])

  return (
    <motion.div className="work-footer-end" style={{ opacity }} aria-hidden="true">
      <div className="work-footer-wave" />
      <p className="work-footer-message">
        {t(footerMessages[messageIndex])}
      </p>
    </motion.div>
  )
}

export default function WorkPage({ onNavigate }) {
  const { t, language, toggleLanguage } = useLanguage()
  const reduceMotion = useReducedMotion()
  const pull = useMotionValue(0)
  const easedPull = useSpring(pull, { stiffness: 260, damping: 26, mass: 0.75 })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const entrance = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : delay, ease },
  })

  const handleNavigate = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="work-page">
      {!reduceMotion && <WorkFooterText t={t} pull={pull} easedPull={easedPull} />}
      <motion.div className="work-page-content" style={reduceMotion ? undefined : { '--work-footer-pull': easedPull }}>
        <header className="work-header">
          <nav
            aria-label={t('Main navigation')}
            className="work-nav"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false)
                menuButton.current?.focus()
              }
            }}
          >
            <a href="/" onClick={(event) => handleNavigate(event, '/')} className="font-mono text-sm font-bold text-ink">
              <span className="text-acid">ng</span>.dev
            </a>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={t(language === 'en' ? 'Switch to Arabic' : 'Switch to English')}
                className="h-9 rounded-full border border-line px-3 font-mono text-[11px] font-bold tracking-widest text-mute transition-colors hover:border-acid hover:text-acid"
              >
                {language === 'en' ? 'AR' : 'EN'}
              </button>
              <button
                ref={menuButton}
                type="button"
                aria-label={t('Main navigation')}
                aria-expanded={menuOpen}
                aria-controls="work-menu"
                className="work-menu-toggle"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span /><span />
              </button>
            </div>
            <AnimatePresence initial={false}>
              {menuOpen && (
                <motion.div
                  {...entrance()}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10, transition: { duration: 0.16 } }}
                  id="work-menu"
                  className="work-menu"
                >
                  <a href="/" onClick={(event) => handleNavigate(event, '/')}>{t('Home')} <span aria-hidden="true">↗</span></a>
                  <a href="#work-gallery" onClick={() => setMenuOpen(false)}>{t('Work')} <span aria-hidden="true">↓</span></a>
                  <a href="/#contact">{t('Contact')} <span aria-hidden="true">↗</span></a>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </header>

        <main>
          <section className="work-hero work-shell">
            <div className="work-orbit" aria-hidden="true"><i /><i /><i /><b /></div>
            <motion.p {...entrance()} className="work-kicker">{t('Selected work')}</motion.p>
            <motion.h1 {...entrance(0.09)} className="work-title">{t('Work that moves ideas forward.')}</motion.h1>
            <motion.div {...entrance(0.18)} className="work-intro">
              <p>{t('AI-powered products and digital experiences built for real-world impact.')}</p>
              <a href="#work-gallery" className="work-jump" aria-label={t('View all work')}><span aria-hidden="true">↓</span></a>
            </motion.div>
          </section>

          <section id="work-gallery" aria-label={t('Selected projects')} className="work-gallery work-shell">
            <div className="work-gallery-heading">
              <h2>{t('Selected projects')}</h2>
              <span>{projects.length} {t('Projects')}</span>
            </div>
            <div className="work-grid">
              {projects.map((project, index) => (
                <motion.a
                  key={project.slug}
                  href={project.path}
                  onClick={(event) => handleNavigate(event, project.path)}
                  initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ delay: reduceMotion ? 0 : (index % 2) * 0.07, duration: reduceMotion ? 0 : 0.6, ease }}
                  className="work-card group"
                  data-project={project.slug}
                >
                  <div className="work-frame">
                    <WorkArtwork project={project} index={index} t={t} reduceMotion={reduceMotion} />
                  </div>
                  {project.workArtwork?.caption && <p className="mt-2 text-xs text-mute">{t(project.workArtwork.caption)}</p>}
                  <div className="work-card-copy">
                    <div>
                      <p className="work-type">{t(project.type)}</p>
                      <h3>{t(project.title)}</h3>
                      <p className="work-result">{t(project.result ?? project.desc)}</p>
                    </div>
                    <span className="work-card-arrow" aria-hidden="true">↗</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </section>

          <motion.section
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
            className="work-cta"
          >
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-4">
              <h2 className="work-cta-title font-display text-2xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                {t('Make your work matter.')}
              </h2>
              <p className="work-cta-copy max-w-2xl text-sm leading-relaxed md:text-base">
                {t('I build AI products and digital experiences that make ideas clear, credible, and useful in the real world.')}
              </p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Project inquiry')}`} className="inline-flex items-center gap-3 rounded-full bg-acid px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-base transition-transform hover:-translate-y-0.5">
                {t('Book a call')} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.section>
        </main>

        <footer className="work-footer mt-20 md:mt-28">
          <div className="work-footer-cover">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-4 md:grid-cols-[1.4fr_0.7fr_0.9fr] md:px-10 md:pb-6">
              <div>
                <a href="/" className="inline-flex font-display text-4xl font-extrabold tracking-tight text-ink">
                  <span className="text-acid">ng</span>.dev
                </a>
                <p className="mt-4 w-fit rounded border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                  {t('AI / Product / Growth')}
                </p>
                <p className="mt-4 max-w-sm text-base font-medium leading-relaxed text-ink">
                  {t('AI products and digital growth — built with purpose.')}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Navigation')}</h2>
                <nav aria-label={t('Footer navigation')} className="mt-4 flex flex-col items-start gap-2">
                  <a href="/#about" className="text-base text-mute transition-colors hover:text-acid">{t('About')}</a>
                  <a href="/projects/mwasalaty-express" aria-current="page" className="text-base font-semibold text-ink transition-colors hover:text-acid">{t('Work')}</a>
                  <a href="/#services" className="text-base text-mute transition-colors hover:text-acid">{t('Services')}</a>
                </nav>
              </div>
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Get in touch')}</h2>
                <div className="mt-4 flex flex-col items-start gap-2">
                  <a href={`mailto:${site.email}`} className="break-all text-base text-ink transition-colors hover:text-acid">{site.email}</a>
                  <a href={`tel:${site.phoneHref}`} className="text-base text-ink transition-colors hover:text-acid">{site.phone}</a>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-base text-ink transition-colors hover:text-acid">LinkedIn</a>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-base text-ink transition-colors hover:text-acid">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div className="work-footer-meta work-shell">
            <span>© {new Date().getFullYear()} <bdi>{site.fullName}</bdi></span>
            <span>{t('Available for select projects')}</span>
          </div>
        </footer>
      </motion.div>
    </div>
  )
}

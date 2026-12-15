import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE } from '../lib/motion'
import { site, marquee } from '../data/content'
import { cvPdfUrl } from '../data/cv'
import { useLanguage } from '../i18n/LanguageContext'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}
const rise = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE },
  },
}

// Per-letter reveal for the big display name.
const letterWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
}
const letter = {
  hidden: { opacity: 0, y: '0.6em', rotate: 4 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, ease: EASE } },
}

function AnimatedWord({ text, className = '' }) {
  return (
    <motion.span variants={letterWrap} className={`block ${className}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <motion.span key={i} variants={letter} className="inline-block">
          {ch}
        </motion.span>
      ))}
    </motion.span>
  )
}

const configSource = `const nasser = {
  role: "AI Engineer",
  stack: ["Python", "FastAPI", "React"],
  project: "Mwasalaty Express",
};`

function highlightCode(source) {
  return source.split(/("[^"\n]*(?:"|$)|\bconst\b)/g).map((token, index) => (
    <span key={index} className={token === 'const' ? 'text-[#c084fc]' : token.startsWith('"') ? 'text-acid' : undefined}>{token}</span>
  ))
}

function ConfigCard() {
  const reduceMotion = useReducedMotion()
  const [length, setLength] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const complete = length === configSource.length
    const delay = complete ? 2400 : length === 0 ? 280 : 24
    const timer = window.setTimeout(() => setLength(complete ? 0 : length + 1), delay)
    return () => window.clearTimeout(timer)
  }, [length, reduceMotion])

  return (
    <div dir="ltr" className="overflow-hidden rounded-xl border border-line bg-panel font-mono text-[10px] leading-relaxed text-ink shadow-[0_18px_44px_-20px_rgba(0,0,0,0.8)] sm:text-[11px]">
      <div className="flex items-center gap-1.5 border-b border-line bg-panel2 px-3 py-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-[#ff5f57]" />
        <span aria-hidden="true" className="size-2 rounded-full bg-[#febc2e]" />
        <span aria-hidden="true" className="size-2 rounded-full bg-[#28c840]" />
        <span className="ms-1.5 text-[10px] text-mute">nasser.config.js</span>
      </div>
      <div className="relative p-3">
        <pre className={reduceMotion ? 'whitespace-pre-wrap' : 'sr-only'}><code>{highlightCode(configSource)}</code></pre>
        {!reduceMotion && (
          <>
            <pre aria-hidden="true" className="invisible whitespace-pre-wrap">{configSource}</pre>
            <pre aria-hidden="true" className="absolute inset-3 whitespace-pre-wrap">
              <code>{highlightCode(configSource.slice(0, length))}</code><span className="inline-block h-[0.9em] w-px bg-acid align-middle motion-safe:animate-pulse" />
            </pre>
          </>
        )}
      </div>
    </div>
  )
}

// Portrait + config card as one clean stacked composition —
// a soft acid glow sits behind instead of hard offset lines.
function HeroVisual({ t }) {
  return (
    <motion.div variants={rise} className="relative mx-auto w-64 sm:w-72 lg:ms-auto lg:w-[280px]">
      {/* soft glow behind the composition */}
      <div
        aria-hidden="true"
        className="float-glow absolute -inset-8 rounded-full bg-acid/[0.13] blur-3xl"
      />
      <div className="relative space-y-3">
        <div className="hero-portrait-frame relative mx-auto overflow-hidden rounded-2xl border border-line bg-panel">
          <img
            src={site.photo}
            alt={`${site.fullName} — ${t('portrait')}`}
            width={768}
            height={1151}
            className="block h-auto w-full object-contain"
          />
          {/* soft fade into the dark canvas at the bottom */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-base/60 to-transparent"
          />
          <span className="absolute end-3 top-3 flex items-center gap-1.5 rounded-full bg-base/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-acid backdrop-blur-sm">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-acid" />
            {t('Available for work')}
          </span>
        </div>

        {/* terminal card — tucked neatly under the photo, same width */}
        <div className="mt-3">
          <ConfigCard />
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { language, t } = useLanguage()
  const { scrollY } = useScroll()
  // depth: the ghost "N" drifts faster than the portrait, both lag the page
  const ghostY = useSpring(useTransform(scrollY, [0, 900], [0, reduce ? 0 : -180]), { stiffness: 90, damping: 24 })
  const visualY = useSpring(useTransform(scrollY, [0, 900], [0, reduce ? 0 : -70]), { stiffness: 90, damping: 24 })
  const ghostScale = useTransform(scrollY, [0, 900], [1, reduce ? 1 : 1.12])

  return (
    <section id="top" className="hero-section relative flex min-h-svh flex-col justify-between overflow-hidden pt-24 md:pt-28">
      {/* blueprint grid backdrop */}
      <div className="bg-grid grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* giant ghost letter */}
      <motion.div
        aria-hidden="true"
        style={{ y: ghostY, scale: ghostScale }}
        className="text-stroke-faint pointer-events-none absolute -right-10 top-16 select-none font-display text-[38vw] font-extrabold leading-none md:-right-16"
      >
        N
      </motion.div>

      <motion.div
        variants={stagger}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-9 px-5 lg:gap-12 md:grid-cols-12 md:px-10"
      >
        {/* left — type stack */}
        <div className="min-w-0 md:col-span-7">
          <motion.div variants={rise} className="mb-5 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2 rounded-full border border-acid/40 bg-acid/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-acid" />
              {t('Open to work')}
            </span>
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              {t('Internships')}
            </span>
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              {t('Collaboration')}
            </span>
            <span className="ms-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              · {t(site.location)}
            </span>
          </motion.div>

          <motion.h1
            variants={rise}
            className="hero-name font-display font-extrabold uppercase leading-[0.9] tracking-tight"
          >
            {language === 'ar' ? (
              <span className="block text-5xl leading-tight sm:text-7xl lg:text-8xl">
                ناصر <span className="text-stroke block">جمال</span>
              </span>
            ) : (
              <>
                <span className="sr-only">{site.name}</span>
                <AnimatedWord text="Nasser" className="text-5xl sm:text-7xl lg:text-8xl" />
                <AnimatedWord text="Gamal" className="text-stroke text-5xl sm:text-7xl lg:text-8xl" />
              </>
            )}
          </motion.h1>

          <motion.div variants={rise} className="mt-5 space-y-2 font-mono">
            <p className="hero-headline text-pretty text-sm font-semibold leading-relaxed sm:text-base">
              <span aria-hidden="true">&gt; </span>
              <span className="hero-headline-text">{t('Building intelligent systems that matter.')}</span>
            </p>
            <p className="text-pretty text-xs leading-relaxed text-mute sm:text-sm">
              {t('AI Engineer • Software Developer • Product Builder')}
            </p>
          </motion.div>

          <motion.p variants={rise} className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-mute md:text-lg">
            {t('I build AI-powered products and intelligent systems that solve real-world problems — combining machine learning, software engineering, and product thinking to turn ideas into impact.')}
          </motion.p>

          <motion.div variants={rise} className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#work"
              className="rounded-xl bg-acid px-3.5 py-3 font-mono text-xs sm:px-5 sm:py-3.5 sm:text-sm font-bold uppercase tracking-widest text-base motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
            >
              {t('Selected work →')}
            </a>
            <a
              href="/cv"
              className="rounded-xl border border-acid/50 px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-acid transition-colors hover:bg-acid/10 sm:px-5 sm:py-3.5 sm:text-sm"
            >
              {t('View CV')}
            </a>
            <a
              href={cvPdfUrl}
              download
              className="rounded-xl border border-acid/50 px-3.5 py-3 font-mono text-xs sm:px-5 sm:py-3.5 sm:text-sm font-bold uppercase tracking-widest text-acid transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:bg-acid/10"
            >
              {t('DOWNLOAD CV ↓')}
            </a>
          </motion.div>

          <motion.div variants={rise} className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-md py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-mute underline decoration-line underline-offset-4 transition-colors hover:text-acid"
            >
              {t('Book a call')} <span aria-hidden="true">↗</span>
            </a>

            {/* social icon buttons */}
            <div className="flex items-center gap-2">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('GitHub profile')}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-line text-mute transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:border-acid hover:text-acid"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('LinkedIn profile')}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-line text-mute transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:border-acid hover:text-acid"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* right — portrait composition */}
        <motion.div style={{ y: visualY }} className="md:col-span-5">
          <HeroVisual t={t} />
        </motion.div>
      </motion.div>

      {/* marquee strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.5 }}
        className="hero-skills-strip relative mt-7 border-y border-line bg-panel/60 py-3 md:mt-5"
      >
        {/* items doubled inside each half so the loop never shows a gap */}
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...marquee, ...marquee].map((item, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="mx-6 flex items-center gap-6 font-mono text-xs uppercase tracking-[0.25em] text-mute"
                >
                  {t(item)} <span className="text-acid">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

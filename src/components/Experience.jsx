import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './ui/Reveal'
import { experience } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import './Experience.css'
import PortfolioPhoto from './ui/PortfolioPhoto'
import { portfolioPhotos } from '../data/photos'

const groupLayout = 'lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:items-start lg:gap-8'
const groupTitle = 'mb-3 max-w-[19ch] font-display text-base font-bold leading-snug text-ink lg:mb-0 lg:pt-3'
const festivalPhotos = [
  portfolioPhotos.festival,
  portfolioPhotos.festivalNetworking,
  { ...portfolioPhotos.booth, caption: undefined },
]

function FestivalGallery() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const photo = festivalPhotos[active]

  return (
    <div className="w-full max-w-[16rem]">
      <PortfolioPhoto photo={photo} />
      <p className="sr-only" aria-live="polite">{t(photo.alt)}</p>
      <div className="mt-2 grid grid-cols-[repeat(3,minmax(0,1fr))_auto] items-center gap-1.5">
        {festivalPhotos.map((thumbnail, index) => (
          <button key={thumbnail.src} type="button" aria-label={t(thumbnail.alt)} aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`cursor-pointer overflow-hidden rounded-lg border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid ${active === index ? 'border-acid' : 'border-line hover:border-acid/55'}`}>
            <img src={thumbnail.src} width={thumbnail.width} height={thumbnail.height} alt="" loading="lazy" decoding="async"
              className="block aspect-[4/3] w-full object-cover object-center" />
          </button>
        ))}
        <button type="button" aria-label={t('Next photo')}
          onClick={() => setActive((index) => (index + 1) % festivalPhotos.length)}
          className="grid size-8 cursor-pointer place-items-center rounded-full border border-line bg-panel text-sm leading-none text-acid hover:border-acid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid">
          <span aria-hidden="true" className="rtl:rotate-180">→</span>
        </button>
      </div>
    </div>
  )
}

export default function Experience() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const section = useRef(null)

  useEffect(() => {
    const target = section.current
    const header = document.querySelector('header > nav')?.parentElement
    const updateOffset = () => {
      if (header) {
        target.style.setProperty('--experience-nav-offset', `${header.offsetTop + header.offsetHeight}px`)
      }
    }

    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    if (header) observer.observe(header)

    const frame = window.location.hash === '#experience' ? requestAnimationFrame(() => {
      if (window.location.hash === '#experience') target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }) : null

    return () => {
      observer.disconnect()
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
  }

  return (
    <section
      ref={section}
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-[var(--experience-nav-offset,4.5rem)] px-5 pt-7 pb-20 md:px-10 md:pt-9 md:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal {...reveal} className="mb-8 md:mb-10">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-acid">
            <span className="text-mute">04</span>
            <motion.span aria-hidden="true" className="h-px w-10 origin-left bg-acid/60 rtl:origin-right"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }} />
            {t('Experience')}
          </p>
          <h2 id="experience-title" className="mt-4 font-display text-[clamp(2rem,5vw,4.5rem)] font-extrabold uppercase leading-tight tracking-tight text-ink">
            {t('My')}{' '}<span className="text-stroke-acid">{t('Journey.')}</span>
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">
            {t('From learning how technology works to building products that solve real problems.')}
          </p>
        </Reveal>

        <div className="relative ms-1 space-y-7 border-s border-line ps-4 sm:ms-2 sm:ps-7 lg:ms-0 lg:space-y-6 lg:border-s-0 lg:ps-0 lg:before:absolute lg:before:inset-y-0 lg:before:start-[11.5rem] lg:before:border-s lg:before:border-line">
          {experience.groups.map(({ title, entries }, groupIndex) => (
            <div key={title} className={`${groupLayout} ${groupIndex === 0 ? '' : 'journey-education'}`}>
              <Reveal {...reveal}><h3 className={`journey-label ${groupTitle}`}>{t(title)}</h3></Reveal>
              <div className="relative">
                <motion.span aria-hidden="true" className="journey-rail"
                  initial={reduceMotion ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: reduceMotion ? 0 : 0.95, ease: 'easeOut' }} />
              <ol className="space-y-3">
                {entries.map(({ number, role, organization, period, status, badge, description, context }, index) => (
                  <li key={role} className="relative">
                    <span aria-hidden="true" className="journey-node absolute -start-[22px] top-6 h-2.5 w-2.5 rounded-full border sm:-start-[34px] lg:-start-[21px]" />
                    <Reveal {...reveal} transition={{ ...reveal.transition, delay: reduceMotion ? 0 : index * 0.08 }}>
                      <article className="journey-card grid gap-3 rounded-xl border border-line p-4 sm:p-5 md:grid-cols-[minmax(7.5rem,10rem)_minmax(0,1fr)] md:gap-5 lg:p-5">
                        <div className="min-w-0 space-y-1.5 font-mono text-xs leading-relaxed text-mute">
                          {number && <span aria-hidden="true" className="block text-[10px] tabular-nums tracking-widest">{number}</span>}
                          {period && <p>{t(period)}</p>}
                          {badge && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-acid/25 bg-acid/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-acid">
                              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-acid" />
                              {t(badge)}
                            </span>
                          )}
                          {status && <p>{t(status)}</p>}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display text-lg font-bold leading-snug text-ink md:text-xl">{t(role)}</h4>
                          <p className="mt-0.5 text-sm font-medium text-ink/80">{t(organization)}</p>
                          <p className="mt-2 max-w-[74ch] text-sm leading-relaxed text-mute">{t(description)}</p>
                          {context && (
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                              {context.map((detail) => (
                                <li key={detail} className="rounded-md border border-line px-2 py-0.5 text-xs leading-relaxed text-mute">
                                  {t(detail)}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ol>
              </div>
            </div>
          ))}
        </div>

        <div className={`journey-milestones mt-8 border-t border-line pt-5 md:mt-10 lg:pt-6 ${groupLayout}`}>
          <h3 className={`journey-label ${groupTitle}`}>{t('Selected Milestones')}</h3>
          <ul className="grid gap-3 md:grid-cols-3">
            {experience.milestones.map(({ title, details }, index) => (
              <li key={title} className="min-w-0">
                <Reveal {...reveal} className="journey-card h-full rounded-lg border border-line px-4 py-3.5"
                  transition={{ ...reveal.transition, delay: reduceMotion ? 0 : index * 0.1 }}>
                <h4 className="text-sm font-semibold leading-snug text-ink">{t(title)}</h4>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-mute">
                  {details.map((detail) => <li key={detail}>{t(detail)}</li>)}
                </ul>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal {...reveal} className={`journey-community mt-5 border-t border-line pt-5 ${groupLayout}`}>
          <h3 className={`journey-label ${groupTitle}`}>{t('Community & Events')}</h3>
          <ul className="grid gap-3">
            <li className="journey-card flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-4 py-3">
              <span className="text-sm font-semibold text-ink">{t('Creators HQ — Dubai')}</span>
              <span className="rounded-full border border-acid/25 bg-acid/5 px-2.5 py-0.5 font-mono text-[11px] text-acid">{t('Member')}</span>
            </li>
            <li className="journey-card grid items-start gap-4 rounded-xl border border-line p-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:items-center sm:gap-5 sm:p-5">
              <FestivalGallery />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-acid">{t('Egypt')}</p>
                <h4 className="mt-2 font-display text-lg font-bold text-ink">{t('Global Entrepreneurship Festival 2026')}</h4>
                <p className="mt-2 text-sm leading-relaxed text-mute">{t('Engaging with the entrepreneurship and innovation community through industry events and professional networking.')}</p>
              </div>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

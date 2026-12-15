import { useReducedMotion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'
import { services } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import { STAGGER } from '../lib/motion'
import './Services.css'

// Stroke SVG icons — one per service (no emoji, per design checklist).
const icons = {
  ai: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.9 4.9l2.8 2.8" />
      <path d="M16.3 16.3l2.8 2.8" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.9 19.1l2.8-2.8" />
      <path d="M16.3 7.7l2.8-2.8" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  web: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  growth: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function moveGlow(event) {
  if (event.pointerType !== 'mouse') return

  const card = event.currentTarget
  const { left, top } = card.getBoundingClientRect()
  card.style.setProperty('--expertise-x', `${event.clientX - left}px`)
  card.style.setProperty('--expertise-y', `${event.clientY - top}px`)
}

export default function Services() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()

  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <SectionHeader num="02" kicker="Expertise" title="What I" accent="build" />

      <div className="expertise-grid">
        {services.map(({ num, icon, title, desc, points, tags }, index) => (
          <Reveal key={num} className="expertise-item" delay={index * STAGGER}>
            <article
              aria-labelledby={`expertise-${num}`}
              tabIndex={0}
              className="expertise-card"
              onPointerMove={reduceMotion ? undefined : moveGlow}
            >
              <div className="expertise-card-top">
                <span className="expertise-index" aria-hidden="true">{num}</span>
                <span className="expertise-icon">{icons[icon]}</span>
                <h3 id={`expertise-${num}`} className="font-display text-xl font-bold leading-tight text-ink xl:text-[1.6rem]">
                  {t(title)}
                </h3>
              </div>

              <p className="expertise-description text-sm leading-relaxed">{t(desc)}</p>

              <ul className="expertise-focus space-y-2.5 border-t border-line pt-5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-acid/10 text-acid">
                      <CheckIcon />
                    </span>
                    {t(point)}
                  </li>
                ))}
              </ul>

              <ul className="expertise-tags flex flex-wrap items-start gap-2 border-t border-line pt-4">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] leading-snug text-mute">
                    {t(tag)}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

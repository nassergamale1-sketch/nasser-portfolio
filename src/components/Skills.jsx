import { useEffect, useRef } from 'react'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import { Kicker, MaskTitle } from './ui/Heading'
import { skills } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import { STAGGER } from '../lib/motion'
import './Skills.css'

const iconPaths = {
  ai: 'M9 9h6v6H9z M7 3v3m5-3v3m5-3v3M7 18v3m5-3v3m5-3v3M3 7h3m-3 5h3m-3 5h3m12-10h3m-3 5h3m-3 5h3 M6 6h12v12H6z',
  software: 'm8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16',
  data: 'M20 6c0 2-3.6 3.5-8 3.5S4 8 4 6s3.6-3.5 8-3.5S20 4 20 6ZM4 6v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6M4 12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5',
  automation: 'M3 3h6v6H3z M15 9h6v6h-6z M3 15h6v6H3z M9 6h3a3 3 0 0 1 3 3 M15 15a3 3 0 0 1-3 3H9',
}

export default function Skills() {
  const { t } = useLanguage()
  const section = useRef(null)

  useEffect(() => {
    const target = section.current
    const header = document.querySelector('header > nav')?.parentElement

    const updateOffset = () => {
      // Layout offsets exclude the navbar's entrance transform.
      if (header) {
        const bottom = header.offsetTop + header.offsetHeight
        target.style.setProperty('--skills-nav-offset', `${bottom}px`)
      }
    }

    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    if (header) observer.observe(header)

    // On first load the browser can resolve the hash before React mounts Skills.
    const frame = window.location.hash === '#skills' ? requestAnimationFrame(() => {
      if (window.location.hash === '#skills') target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }) : null

    return () => {
      observer.disconnect()
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={section} id="skills" aria-labelledby="skills-title" className="skills-section border-y border-line bg-panel/40 pt-6 pb-20 md:pt-8 md:pb-28">
      <div className="mx-auto max-w-[77rem] px-5 md:px-10">
        <div className="mb-7 md:mb-8">
          <Kicker num="03">{t('Technical Expertise')}</Kicker>
          <MaskTitle
            id="skills-title"
            words={t('The Tech')}
            accentWords={[t('Behind the Work.')]}
            className="mt-4 font-display text-[clamp(1.55rem,3.65vw,3.4rem)] font-extrabold uppercase leading-[1.13] tracking-[-0.028em] text-white [.light_&]:text-ink"
          />
          <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">
            {t('Technologies and tools I use to turn ideas into intelligent, functional products.')}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {skills.map(({ icon, title, description, tools }, index) => (
            <Reveal key={icon} className="min-w-0" delay={(index % 2) * STAGGER}>
              <Tilt className="h-full"><article className="skills-card relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border p-6 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="skills-card-icon grid h-12 w-12 shrink-0 place-items-center rounded-xl border text-acid">
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={iconPaths[icon]} />
                    </svg>
                  </span>
                  <span aria-hidden="true" className="skills-card-index flex items-center gap-2 font-mono text-[11px] tabular-nums tracking-wider text-mute">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-[1.375rem] font-bold leading-snug text-ink lg:text-2xl">{t(title)}</h3>

                <p className="mt-1.5 max-w-[55ch] text-[0.9375rem] leading-relaxed text-mute">{t(description)}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {tools.map((tool) => (
                    <li key={tool} className="skills-card-tag max-w-full rounded-md border px-2.5 py-1 font-mono text-xs leading-snug wrap-break-word">
                      {t(tool)}
                    </li>
                  ))}
                </ul>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

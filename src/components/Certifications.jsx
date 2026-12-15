import { useEffect, useRef, useState } from 'react'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'
import { CredentialCard, CredentialViewer } from './ui/CredentialCards'
import { awards, certifications } from '../data/credentials'
import { STAGGER } from '../lib/motion'
import { useLanguage } from '../i18n/LanguageContext'

const featuredAwards = awards.filter((item) => item.featured).slice(0, 3)
const featuredCertificates = certifications.filter((item) => item.featured && item.image).slice(0, 3)

export default function Certifications({ onNavigate }) {
  const [selected, setSelected] = useState(null)
  const section = useRef(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (window.location.hash !== '#certifications') return
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === '#certifications') section.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section ref={section} id="certifications" className="scroll-mt-20 px-5 pt-8 pb-20 md:px-10 md:pt-10 md:pb-28">
      <div className="mx-auto max-w-[72rem]">
        <div className="[&_h2]:text-[clamp(1.125rem,5.8vw,3.75rem)] [&_h2_span]:break-words">
          <SectionHeader num="06" kicker="Awards & proof" title="Awards &" accent="Certifications" />
        </div>

        <div className="grid gap-6">
          <Reveal>
            <h2 className="mb-3 font-display text-lg font-bold text-ink">{t('Awards & Recognition')}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featuredAwards.map((item, i) => <Reveal key={item.id} delay={i * STAGGER}><CredentialCard item={item} onOpen={setSelected} compact /></Reveal>)}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="mb-3 font-display text-lg font-bold text-ink">{t('Featured Certificates')}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCertificates.map((item, i) => <Reveal key={item.id} delay={i * STAGGER}><CredentialCard item={item} onOpen={setSelected} /></Reveal>)}
            </div>
          </Reveal>
        </div>

        <a
          href="/credentials"
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            onNavigate('/credentials')
          }}
          className="group mt-6 inline-flex items-center gap-3 rounded-full bg-acid px-5 py-3 font-mono text-sm font-bold uppercase text-base hover:bg-acid/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid motion-safe:transition-colors"
        >
          {t('Explore All Credentials')}
          <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">↗</span>
        </a>
      </div>

      <CredentialViewer item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

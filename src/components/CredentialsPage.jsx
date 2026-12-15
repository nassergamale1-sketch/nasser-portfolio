import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { awards, certifications, credentialFilters } from '../data/credentials'
import { useLanguage } from '../i18n/LanguageContext'
import { CredentialCard, CredentialViewer } from './ui/CredentialCards'
import Reveal from './ui/Reveal'
import ThemeToggle from './ui/ThemeToggle'
import './CredentialsPage.css'

export default function CredentialsPage() {
  const { t, language, toggleLanguage } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const groups = [
    { title: 'Awards & Recognition', items: awards },
    { title: 'Certifications & Training', items: certifications },
  ].map(({ title, items }) => ({
    title,
    items: items.filter((item) => item.image && (filter === 'All' || item.category === filter)),
  }))

  return (
    <>
      <header className="mx-auto max-w-[77rem] px-5 pt-5 md:px-10">
        <nav aria-label={t('Main navigation')} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel px-4 py-2.5 sm:rounded-full">
          <a href="/" className="font-mono text-sm font-bold text-ink"><span className="text-acid">ng</span>.dev</a>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a href="/#certifications" className="rounded-full px-1.5 py-2 text-sm text-mute hover:text-acid">{t('Back to portfolio')}</a>
            <ThemeToggle />
            <button type="button" aria-label={t(language === 'en' ? 'Switch to Arabic' : 'Switch to English')} onClick={toggleLanguage} className="h-9 rounded-full border border-line px-3 font-mono text-xs text-ink hover:border-acid">
              {language === 'en' ? 'AR' : 'EN'}
            </button>
          </div>
        </nav>
      </header>

      <main className="credentials-archive mx-auto max-w-[77rem] px-5 pt-10 pb-24 md:px-10 md:pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-acid">{t('Nasser Gamal / Credentials')}</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,6vw,5.15rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-ink">
          {t('Proof of')}{' '}<span className="text-stroke-acid">{t('Progress.')}</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">{t('Recognition, certifications, and milestones behind the work.')}</p>

        <div role="group" aria-label={t('Filter credentials')} className="mt-7 flex flex-wrap gap-2 border-b border-line pb-5">
          {credentialFilters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-acid motion-safe:transition-colors ${filter === option ? 'border-acid bg-acid text-base' : 'border-line bg-panel text-ink hover:border-acid/45'}`}
            >
              {t(option)}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {groups.reduce((total, group) => total + group.items.length, 0)} {t('Credentials')}
        </p>

        {groups.map(({ title, items }, groupIndex) => items.length > 0 && (
          <section key={title} aria-labelledby={`credential-group-${groupIndex}`} className="mt-8 md:mt-10">
            <h2 id={`credential-group-${groupIndex}`} className="credential-group-heading mb-5 font-display text-xl font-bold uppercase leading-snug text-ink sm:text-2xl">{t(title)}</h2>
            <div key={filter} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <Reveal
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: reduceMotion ? 0 : 0.46, delay: reduceMotion ? 0 : (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CredentialCard item={item} onOpen={setSelected} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </main>

      <CredentialViewer item={selected} onClose={() => setSelected(null)} />
    </>
  )
}

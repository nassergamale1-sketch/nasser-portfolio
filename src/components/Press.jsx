import PortfolioPhoto from './ui/PortfolioPhoto'
import { portfolioPhotos } from '../data/photos'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Reveal from './ui/Reveal'
import { press, pressArticles, pressPhoto, site } from '../data/content'
import { media } from '../data/media'
import { useLanguage } from '../i18n/LanguageContext'
import './Press.css'

const cardTitle = 'font-display text-lg font-bold leading-snug text-ink sm:text-xl'
const sectionTitle = 'press-subheading font-display text-lg font-bold uppercase leading-snug text-ink sm:text-xl'

const previews = media.filter((item) =>
  item.category === 'AI Content' && item.status !== 'pending' && item.videoUrl && item.thumbnail
).slice(0, 3)

export default function Press({ onNavigate }) {
  const { t, language } = useLanguage()
  const reduceMotion = useReducedMotion()
  const section = useRef(null)
  const [showStudioPhoto, setShowStudioPhoto] = useState(false)
  const featuredPhoto = showStudioPhoto ? portfolioPhotos.television : pressPhoto

  useEffect(() => {
    const target = section.current
    const header = document.querySelector('header > nav')?.parentElement
    const updateOffset = () => {
      if (header) target.style.setProperty('--press-nav-offset', `${header.offsetTop + header.offsetHeight}px`)
    }

    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    if (header) observer.observe(header)

    const frame = window.location.hash === '#press' ? requestAnimationFrame(() => {
      if (window.location.hash === '#press') target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }) : null

    return () => {
      observer.disconnect()
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: { duration: reduceMotion ? 0 : 0.56, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  const openMedia = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate('/media')
  }

  return (
    <section
      ref={section}
      id="press"
      aria-labelledby="press-title"
      className="scroll-mt-[var(--press-nav-offset,4.5rem)] border-y border-line bg-panel/40 pt-7 pb-20 md:pt-9 md:pb-28"
    >
      <div className="mx-auto max-w-[77rem] px-5 md:px-10">
        <Reveal {...reveal()} className="mb-8 md:mb-10">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-acid">
            <span className="text-mute">05</span>
            <span className="h-px w-10 bg-acid/60" aria-hidden="true" />
            {t('Press')}
          </p>
          <h2 id="press-title" className="mt-4 font-display text-[clamp(1.5rem,4vw,3.5rem)] font-extrabold uppercase leading-[1.13] tracking-tight text-white [.light_&]:text-ink">
            {t('Beyond the')}{' '}<span className="text-stroke-acid inline-block max-w-full">{t('Spotlight.')}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-mute">{t('From television appearances to AI innovation — sharing ideas, building technology, and making an impact.')}</p>
        </Reveal>

        <h3 className={`mb-4 ${sectionTitle}`}>{t('TV & Media Appearances')}</h3>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-5">
          <Reveal {...reveal()} className="min-w-0 md:flex">
            <div className="press-card flex w-full flex-col overflow-hidden">
              <PortfolioPhoto
                photo={{ ...featuredPhoto, caption: undefined }}
                className="flex flex-1 flex-col rounded-none border-0 md:[&>button]:min-h-80 md:[&>button]:flex-1"
                imageClassName={`aspect-[4/3] w-full bg-black md:absolute md:inset-0 md:h-full md:aspect-auto ${showStudioPhoto ? 'object-contain' : 'object-cover object-[48%_59%]'}`}
              />
              <div className="flex min-h-14 items-center justify-between gap-3 border-t border-line px-4 py-2">
                <p aria-live="polite" className="text-sm leading-snug text-mute">{t(featuredPhoto.caption)}</p>
                <button type="button" aria-label={t('Next photo')} onClick={() => setShowStudioPhoto((current) => !current)}
                  className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-sm text-acid hover:border-acid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid">
                  <span aria-hidden="true" className="rtl:rotate-180">→</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid min-w-0 gap-3 md:auto-rows-fr">
            {press.map((item, index) => {
              const recording = media.find((video) => video.id === item.mediaId && video.status !== 'pending' && video.videoUrl)
              const Card = recording ? 'a' : 'article'
              const destination = recording ? { href: recording.videoUrl, target: '_blank', rel: 'noopener noreferrer' } : {}

              return (
                <Reveal key={item.outlet} {...reveal((index + 1) * 0.09)} className="min-w-0">
                  <Card
                    {...destination}
                    className={`press-card group flex h-full min-w-0 flex-col justify-center p-4 sm:p-5 ${
                      item.featured ? 'press-card-featured' : ''
                    } ${recording ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-mute">
                      <span className="press-meta inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
                        <span className="h-1 w-1 rounded-full bg-acid" aria-hidden="true" />
                        {t(item.type)}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        {item.date && <span>{t(item.date)}</span>}
                        {recording && <span aria-hidden="true" className="text-sm text-acid motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">↗</span>}
                      </span>
                    </div>
                    <h4 className={`mt-2 ${cardTitle}`}>{t(item.outlet)}</h4>
                    {item.channel && <p className="mt-1 text-sm font-medium text-ink/80">{t(item.channel)}</p>}
                    {item.detail && <p className="mt-1.5 text-sm leading-relaxed text-mute">{t(item.detail)}</p>}
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="mt-9 border-t border-line pt-6 md:mt-12">
          <h3 className={`mb-4 ${sectionTitle}`}>{t('Featured in the Press')}</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {pressArticles.map((article, index) => (
              <Reveal key={article.url} {...reveal(index * 0.08)} className="min-w-0">
                <article className="press-card flex h-full min-w-0 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-mute">
                    <bdi lang="ar" className="font-semibold text-acid">{article.publication}</bdi>
                    <time className="font-mono" dateTime={article.date}>
                      {new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.date))}
                    </time>
                  </div>
                  <h4 lang="ar" dir="rtl" className="mt-3 text-right font-sans text-lg font-semibold leading-[1.65] text-ink wrap-break-word">{article.title}</h4>
                  <p dir={language === 'ar' ? 'rtl' : 'ltr'} className="mt-2 text-sm leading-relaxed text-mute">{t(article.summary)}</p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-xs font-semibold uppercase tracking-wider text-acid hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
                  >
                    {t('Read Article')}<span className="sr-only"> — {article.publication}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal {...reveal(0.05)} className="mt-8 min-w-0 md:mt-10">
          <article className="press-card grid items-center gap-5 p-4 sm:p-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-7">
            <div className="min-w-0">
              <h3 className={sectionTitle}>{t('AI Content & Digital Presence')}</h3>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-mute">
                {t('Creating accessible, engaging content that makes artificial intelligence, emerging technologies, and real-world innovation easier to understand.')}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-3.5 py-2 text-white hover:bg-[#084e96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid motion-safe:transition-colors">
                  {t('LinkedIn Profile')} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            {previews.length > 0 && (
              <ul className="grid max-w-[25rem] grid-cols-3 gap-2 md:justify-self-end">
                {previews.map((video) => (
                  <li key={video.id} className="group overflow-hidden rounded-lg border border-line bg-panel">
                    <img
                      src={video.thumbnail}
                      alt={video.title ?? t('Instagram Reel')}
                      lang={video.language}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover object-[center_35%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
                    />
                  </li>
                ))}
              </ul>
            )}
          </article>
        </Reveal>

        <a
          href="/media"
          onClick={openMedia}
          className="group mt-6 inline-flex items-center gap-3 rounded-full border border-acid bg-acid px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-base transition-colors hover:bg-acid/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid motion-reduce:transition-none"
        >
          {t('Explore My Media')}
          <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">↗</span>
        </a>
      </div>
    </section>
  )
}

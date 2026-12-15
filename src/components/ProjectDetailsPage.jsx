import AqarGoCaseStudy from './AqarGoCaseStudy'
import MwasalatyCaseStudy from './MwasalatyCaseStudy'
import MissingChildCaseStudy from './MissingChildCaseStudy'
import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/content'
import { projects as allProjects } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import ThemeToggle from './ui/ThemeToggle'
import Reveal from './ui/Reveal'
import Footer from './Footer'

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

function ProjectDetailsPage({ pathname, onNavigate }) {
  const { t, language, toggleLanguage } = useLanguage()
  const reduceMotion = useReducedMotion()
  const routeParts = pathname.split('/').filter(Boolean)
  const slug = routeParts.at(-1) === 'case-study' ? routeParts.at(-2) : routeParts.at(-1)
  const project = allProjects.find((item) => item.slug === slug)
  const isMwasalaty = project?.slug === 'mwasalaty-express'
  const isAqarGo = project?.slug === 'aqar-go-real-estate-platform'
  const isMissingChild = project?.slug === 'ai-powered-missing-child-detection'
  const titleLines = isAqarGo
    ? (language === 'ar' ? ['عقار-جو', 'منصة عقارية'] : ['Aqar-Go', 'Real Estate Platform'])
    : isMissingChild
      ? (language === 'ar' ? ['البحث عن الأطفال المفقودين', 'بالذكاء الاصطناعي'] : ['AI-Powered', 'Missing Child Detection'])
      : isMwasalaty
        ? (language === 'ar' ? ['مواصلاتي', 'إكسبريس'] : ['Mwasalaty', 'Express'])
        : null
  const hasEditorialCaseStudy = isMwasalaty || isAqarGo || isMissingChild
  const sections = project?.caseStudySections ?? [
        { title: 'The brief', body: project?.desc ?? '' },
        { title: 'The approach', body: 'This case study summarizes the project scope and approach based on the information available in the portfolio.' },
        { title: 'Tools & focus', body: project?.kind === 'growth' ? 'Campaign strategy, audience growth, content positioning, and performance optimization.' : 'Product thinking, practical implementation, and a focused user experience.' },
        { title: 'Project overview', body: project?.result ?? 'Project details are available on request.' },
      ]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const navigateTo = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(path)
  }

  if (!project) {
    return (
      <main className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 py-28 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid"><bdi>404</bdi> / {t('Project not found')}</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-ink md:text-6xl">{t('No case study here.')}</h1>
        <a href="/" onClick={(event) => navigateTo(event, '/')} className="mt-8 inline-flex w-fit rounded-xl bg-acid px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-base">
          {t('Back to portfolio')} <span aria-hidden="true" className="ms-2 rtl:-scale-x-100">→</span>
        </a>
        <Footer />
      </main>
    )
  }

  const otherProjects = allProjects.filter((item) => item.slug !== project.slug)
  const artwork = project.workArtwork
  const image = artwork?.src ?? project.image
  const techStack = project.tags ?? ['Strategy', 'Product Design', 'Growth']

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav className="flex w-full max-w-7xl items-center justify-between rounded-full border border-line bg-base/85 px-4 py-2 backdrop-blur-md sm:px-5">
          <a href="/" onClick={(event) => navigateTo(event, '/')} className="font-mono text-sm font-bold text-ink">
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
            <a href="/projects/mwasalaty-express" onClick={(event) => navigateTo(event, '/projects/mwasalaty-express')} className="hidden rounded-full bg-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-base transition-colors hover:bg-acid sm:inline-flex">
              {t('More work')}
            </a>
          </div>
        </nav>
      </header>

      <main className="overflow-hidden">
        <section className={`mx-auto max-w-7xl px-5 md:px-10 ${hasEditorialCaseStudy ? 'pb-12 pt-32 md:pb-16 md:pt-36' : 'pb-20 pt-36 md:pb-28 md:pt-48'}`}>
          <a href="/projects/mwasalaty-express" onClick={(event) => navigateTo(event, '/projects/mwasalaty-express')} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-mute transition-colors hover:text-acid">
            <span aria-hidden="true" className="rtl:-scale-x-100">←</span> {t('Back to selected work')}
          </a>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-acid">{t(project.type)} <span className="px-2 text-line">/</span> {t('Case study')}</p>
              <h1 className={`mt-5 max-w-5xl font-display font-extrabold uppercase tracking-tight ${titleLines ? 'text-balance text-[clamp(1.65rem,4.2vw,3.75rem)] leading-[1.08]' : artwork ? 'break-words text-[clamp(2rem,6vw,5.5rem)] leading-[0.98]' : 'text-5xl leading-[0.93] sm:text-7xl lg:text-8xl'}`}>
                {titleLines ? (
                  <>
                    <span className="block text-ink">{titleLines[0]}</span>{' '}
                    <span className="mt-1 block text-acid">{titleLines[1]}</span>
                  </>
                ) : t(project.title)}
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-relaxed text-mute md:text-xl">{t(project.desc)}</p>
              {isMissingChild && <p className="mt-5 inline-flex rounded-full border border-acid/35 bg-acid/5 px-3 py-1.5 font-mono text-xs text-acid">{t('Implemented prototype')}</p>}
            </motion.div>

            <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Role')}</p>
                <p className="mt-2 font-display text-lg font-bold text-ink">{t(project.role)}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Tech stack')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {techStack.map((tag) => (
                    <span key={tag} className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-mute">{t(tag)}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-14 overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_90px_-40px_rgba(163,230,53,0.2)] md:mt-20">
            {image ? (
              <img src={image} alt={t(artwork?.alt ?? project.alt ?? project.title)} width={artwork?.width} height={artwork?.height} className={artwork ? "block h-auto w-full" : "max-h-[76svh] min-h-72 w-full object-cover md:min-h-[520px]"} />
            ) : (
              <div className="flex min-h-72 items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--color-panel2),_var(--color-base))] p-8 md:min-h-[520px]">
                <div className="w-full max-w-3xl rounded-xl border border-line bg-base/90 p-6 shadow-2xl md:p-10">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid">{t('Project preview')}</p>
                  <h2 className="mt-5 font-display text-3xl font-bold text-ink md:text-5xl">{t(project.title)}</h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-mute">{t(project.result ?? project.desc)}</p>
                  <div className="mt-8 flex flex-wrap gap-2">{techStack.slice(0, 4).map((tag) => <span key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase text-mute">{t(tag)}</span>)}</div>
                </div>
              </div>
            )}
            {artwork?.caption && <p className="border-t border-line px-4 py-3 text-sm text-mute">{t(artwork.caption)}</p>}
          </div>
        </section>

        {isMwasalaty ? <MwasalatyCaseStudy /> : isAqarGo ? <AqarGoCaseStudy project={project} /> : isMissingChild ? <MissingChildCaseStudy project={project} /> : (
        <section className="border-y border-line bg-panel/40">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">01 / {t('Project breakdown')}</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-tight md:text-5xl">{t('From challenge to concept')}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {sections.map((section, index) => (
                <motion.article
                  key={section.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  className="rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-acid/40 md:p-8"
                >
                  <span className="font-mono text-xs text-acid">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-bold">{t(section.title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute md:text-base">{t(section.body)}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        )}

        <section aria-labelledby="next-projects-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5 border-t border-line pt-7 md:pt-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid">02 / {t('Keep exploring')}</p>
              <h2 id="next-projects-title" className="mt-3 font-display text-[clamp(1.6rem,4vw,3.25rem)] font-extrabold uppercase leading-tight text-ink">{t('Next Projects')}</h2>
            </div>
            <a href="/projects/mwasalaty-express" onClick={(event) => navigateTo(event, '/projects/mwasalaty-express')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-acid/60 hover:text-acid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid">
              {t('More projects')} <ArrowIcon />
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6">
            {otherProjects.map((item, index) => {
              const preview = item.workArtwork
              return (
                <Reveal key={item.slug} y={14} delay={reduceMotion ? 0 : index * 0.09} {...(reduceMotion ? { initial: false } : {})} className="min-w-0">
                  <a href={item.path} onClick={(event) => navigateTo(event, item.path)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-linear-to-br from-panel2 to-panel hover:border-acid/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid motion-safe:transition-[transform,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1">
                    {preview && (
                      <div className="overflow-hidden border-b border-line bg-panel">
                        <img src={preview.src} alt="" width={preview.width} height={preview.height} loading="lazy" decoding="async"
                          className="block aspect-video w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col items-start gap-3 p-5 sm:p-6">
                      <p className="rounded-full border border-acid/25 bg-acid/8 px-2.5 py-1 font-mono text-[11px] text-acid">{t(item.type)}</p>
                      <h3 className="text-balance font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{t(item.title)}</h3>
                      <p className="max-w-[62ch] text-sm leading-relaxed text-mute">{t(item.desc)}</p>
                      <span className="mt-auto flex w-full items-center justify-between gap-3 border-t border-line pt-3 font-mono text-xs font-bold uppercase tracking-wider text-acid">
                        {t('Explore project')}
                        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-acid/30 group-hover:bg-acid group-hover:text-base motion-safe:transition-colors"><ArrowIcon /></span>
                      </span>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default ProjectDetailsPage

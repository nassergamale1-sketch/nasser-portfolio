import { cvPdfUrl } from '../data/cv'
import { useLanguage } from '../i18n/LanguageContext'
import ThemeToggle from './ui/ThemeToggle'

export default function CvPage() {
  const { t } = useLanguage()
  const canEmbedPdf = navigator.pdfViewerEnabled !== false

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12 pt-5 sm:px-8">
      <header>
        <nav aria-label={t('Main navigation')} className="flex items-center justify-between gap-3 rounded-full border border-line bg-panel px-4 py-2.5">
          <a href="/#top" className="rounded-full px-2 py-2 text-sm text-ink hover:text-acid">
            {t('Back to portfolio')}
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main className="pt-8 sm:pt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-[clamp(1.65rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight text-ink">
            {t('Nasser Gamal — CV')}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <a href={cvPdfUrl} download className="rounded-xl bg-acid px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-base">
              {t('Download PDF')}
            </a>
            <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-ink transition-colors hover:border-acid hover:text-acid">
              {t('Open original PDF')} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {canEmbedPdf ? (
          <iframe
            src={cvPdfUrl}
            title={t('Nasser Gamal — CV')}
            className="block h-[75dvh] min-h-[22rem] w-full rounded-xl border border-line bg-panel"
          />
        ) : (
          <p className="rounded-xl border border-line bg-panel p-5 text-sm leading-relaxed text-mute">
            {t('Your browser does not support inline PDF viewing. Use Open Original PDF to read the CV.')}
          </p>
        )}
      </main>
    </div>
  )
}

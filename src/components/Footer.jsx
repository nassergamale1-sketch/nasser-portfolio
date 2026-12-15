import { site } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-9 sm:px-8 lg:px-10 lg:pt-12">
        <a href={`mailto:${site.email}`} className="group inline-block max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid">
            {t('Got a project in mind?')}
          </p>
          <p className="mt-3 font-display text-[clamp(1.25rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[1.12] tracking-tight">
            {t('Let’s get')}{' '}
            <span className="inline-block">
              <span className="text-stroke-acid transition-colors group-hover:text-acid group-hover:[-webkit-text-stroke:0px]">
                {t('in touch.')}
              </span>
              <span aria-hidden="true" className="ms-2 inline-block text-[0.65em] text-acid motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">
                ↗
              </span>
            </span>
          </p>
        </a>

        {/* link columns */}
        <div className="mt-7 grid gap-5 border-t border-line pt-5 sm:grid-cols-3 lg:gap-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Contact')}</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="text-ink transition-colors hover:text-acid">
                  <bdi dir="ltr" className="break-words">{site.email}</bdi>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className="text-ink transition-colors hover:text-acid">
                  <bdi dir="ltr">{site.phone}</bdi>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Social')}</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors hover:text-acid"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors hover:text-acid"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors hover:text-acid"
                >
                  {t('Instagram')} ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{t('Status')}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-acid" />
              {t('Open to work & freelance')}
            </p>
            <p className="mt-1.5 font-mono text-xs text-mute">{t(site.location)}</p>
          </div>
        </div>

        {/* legal strip */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[11px] text-mute">
          <p>© {new Date().getFullYear()} {site.fullName}</p>
          <p>{t('designed & built with code — no template')}</p>
          <a href="#top" className="transition-colors hover:text-acid">
            {t('back to top ↑')}
          </a>
        </div>
      </div>

    </footer>
  )
}

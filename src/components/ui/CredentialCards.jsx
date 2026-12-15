import { useEffect, useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

export function CredentialCard({ item, onOpen, compact = false }) {
  const { t } = useLanguage()
  const isAward = item.type === 'award'
  const action = t(isAward ? 'View supporting image' : 'View certificate')

  return (
    <article className="credential-card group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel motion-safe:transition-[transform,border-color] motion-safe:duration-300 motion-safe:[@media(hover:hover)]:hover:-translate-y-0.5 hover:border-acid/35">
      {item.image && !compact && (
        <button
          type="button"
          aria-label={`${action}: ${t(item.title)}`}
          onClick={() => onOpen(item)}
          className="credential-preview relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-line bg-panel2 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-acid"
        >
          <img src={item.image} alt={t(item.title)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-2" />
        </button>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] leading-relaxed">
          <span className="credential-category text-acid">{t(item.category)}</span>
          {item.year && item.year !== '—' && (
            <span className="text-mute">{t(item.ongoing ? 'in progress' : item.year)}</span>
          )}
        </div>
        <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">{t(item.title)}</h3>
        <p className="mt-1 text-sm leading-relaxed text-mute">{t(item.issuer)}</p>
        {item.description && !compact && <p className="mt-2 text-sm leading-relaxed text-mute">{t(item.description)}</p>}
        {item.image || item.verificationUrl ? (
          <div className="credential-actions mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-3">
            {item.image && (
              <button
                type="button"
                aria-label={`${action}: ${t(item.title)}`}
                onClick={() => onOpen(item)}
                className="cursor-pointer rounded-sm text-xs font-semibold text-acid hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-acid"
              >
                {action} <span aria-hidden="true">↗</span>
              </button>
            )}
            {item.verificationUrl && (
              <a href={item.verificationUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-acid hover:underline">
                {t('Verify credential')} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        ) : !item.ongoing && <p className="mt-auto pt-3 text-xs text-mute">{t('Scan unavailable')}</p>}
      </div>
    </article>
  )
}

export function CredentialViewer({ item, onClose }) {
  const ref = useRef(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (item && !ref.current.open) ref.current.showModal()
  }, [item])

  return (
    <dialog
      ref={ref}
      aria-labelledby="credential-viewer-title"
      onClose={onClose}
      className="m-auto max-h-[92dvh] w-[min(68rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl border border-line bg-panel p-3 text-ink backdrop:bg-black/80 sm:p-5"
    >
      {item && (
        <>
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 id="credential-viewer-title" className="font-display text-lg font-bold leading-snug sm:text-xl">{t(item.title)}</h2>
              <p className="mt-1 text-sm text-mute">{t(item.issuer)}</p>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => ref.current.close()}
              aria-label={t('Close')}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-base text-xl hover:border-acid focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-acid"
            >
              ×
            </button>
          </div>
          <img src={item.image} alt={t(item.title)} className="mx-auto block max-h-[72dvh] max-w-full rounded-lg object-contain" />
        </>
      )}
    </dialog>
  )
}

import { useId, useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function PortfolioPhoto({ photo, className = '', imageClassName = 'h-auto w-full object-contain' }) {
  const dialog = useRef(null)
  const dialogTitle = useId()
  const { t } = useLanguage()

  return (
    <figure className={`overflow-hidden rounded-xl border border-line bg-panel ${className}`}>
      <button type="button" onClick={() => dialog.current.showModal()}
        aria-label={`${t('View full photograph')} — ${t(photo.alt)}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-acid">
        <img src={photo.src} width={photo.width} height={photo.height} alt={t(photo.alt)} loading="lazy" decoding="async"
          className={`block ${imageClassName}`} />
        <span aria-hidden="true" className="absolute end-3 top-3 rounded-full border border-white/25 bg-black/75 px-2.5 py-1 text-white motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">↗</span>
      </button>
      {photo.caption && <figcaption className="border-t border-line px-4 py-3 text-sm leading-relaxed text-mute">{t(photo.caption)}</figcaption>}

      <dialog ref={dialog} aria-labelledby={dialogTitle}
        className="m-auto w-[min(64rem,calc(100%-1.5rem))] max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-panel p-3 text-ink backdrop:bg-black/80 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 id={dialogTitle} className="text-sm font-semibold leading-relaxed">{t(photo.caption || photo.alt)}</h2>
          <button type="button" autoFocus onClick={() => dialog.current.close()} aria-label={t('Close')}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-xl hover:border-acid focus-visible:outline-2 focus-visible:outline-acid">×</button>
        </div>
        <img src={photo.src} width={photo.width} height={photo.height} alt={t(photo.alt)} loading="lazy"
          className="mx-auto block h-auto max-h-[72dvh] w-auto max-w-full object-contain" />
      </dialog>
    </figure>
  )
}

import PortfolioPhoto from './ui/PortfolioPhoto'
import { portfolioPhotos } from '../data/photos'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { media, mediaCategories } from '../data/media'
import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './ui/Reveal'
import ThemeToggle from './ui/ThemeToggle'

const allVideos = 'All Videos'
const instagramFilter = 'Instagram'
const isInstagram = (video) => video.platform === 'Instagram'
const playableVideos = media.filter(({ status, videoUrl }) => status !== 'pending' && videoUrl)
const featuredVideo = playableVideos.find(({ featured }) => featured)

function youtubeEmbed(video) {
  if (video.platform !== 'YouTube') return null

  const url = new URL(video.videoUrl)
  const id = url.hostname === 'youtu.be'
    ? url.pathname.split('/')[1]
    : ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)
      ? url.searchParams.get('v') ?? url.pathname.split('/')[2]
      : null

  return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : null
}

function videoEmbed(video) {
  if (isInstagram(video)) {
    return /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/embed\/$/.test(video.embedUrl) ? video.embedUrl : null
  }

  return youtubeEmbed(video)
}

function VideoPreview({ video, onOpen, featured = false }) {
  const { t, language } = useLanguage()
  const reel = isInstagram(video)
  const youtube = video.platform === 'YouTube'
  const title = video.title ?? t('Instagram Reel')
  const direction = video.language === 'ar' ? 'rtl' : 'auto'

  return (
    <article className={`group h-full overflow-hidden rounded-2xl border border-line bg-panel motion-safe:transition-colors hover:border-acid/45 ${featured ? 'grid lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]' : 'flex flex-col'}`}>
      <button
        type="button"
        aria-label={`${t('Play video')}: ${title}`}
        onClick={() => onOpen(video)}
        className={`relative isolate grid w-full cursor-pointer place-items-center overflow-hidden bg-panel2 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-acid ${reel ? 'aspect-[9/16]' : 'aspect-video'}`}
      >
        {video.thumbnail && (
          <img
            src={video.thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
          />
        )}
        <span aria-hidden="true" className={`z-10 grid place-items-center rounded-full border border-white/45 bg-black/75 text-white shadow-lg transition-colors group-hover:border-acid group-hover:bg-acid group-hover:text-black ${featured ? 'h-17 w-17 text-xl' : 'h-12 w-12'}`}>▶</span>
      </button>
      <div className={`min-w-0 p-5 ${featured ? 'flex flex-col justify-center sm:p-7' : 'flex flex-1 flex-col justify-start'}`}>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-mute">
          <span className="text-acid">{t(video.category)}</span>
          <span aria-hidden="true">·</span>
          <span>{video.platform}</span>
          {video.publishedAt && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={video.publishedAt}>
                {new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(video.publishedAt))}
              </time>
            </>
          )}
        </p>
        <h2 lang={video.language} dir={direction} className={`mt-3 text-start font-display font-bold leading-snug text-ink ${featured ? 'text-xl sm:text-2xl' : reel ? 'line-clamp-2 text-base' : 'text-lg'}`}>{title}</h2>
        {video.channel && <p className="mt-2 text-sm text-mute"><bdi>{video.channel}</bdi></p>}
        {video.description && <p className="mt-2 text-sm leading-relaxed text-mute">{t(video.description)}</p>}
        {(reel || youtube) && (
          <a href={video.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 self-start pt-3 font-mono text-xs font-semibold uppercase tracking-wide text-acid hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid">
            {t(reel ? 'Watch Reel' : 'Open on YouTube')} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

export default function MediaPage() {
  const { t, language, toggleLanguage } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [category, setCategory] = useState(allVideos)
  const [selected, setSelected] = useState(null)
  const [embedFailed, setEmbedFailed] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  const showFeatured = category === allVideos && featuredVideo
  const visible = playableVideos.filter((video) => {
    if (category === allVideos) return video !== showFeatured
    if (category === instagramFilter) return isInstagram(video)
    return video.category === category
  })
  const reels = visible.filter(isInstagram)
  const videos = visible.filter((video) => !isInstagram(video))
  const embed = selected && !embedFailed ? videoEmbed(selected) : null
  const instagramSelected = selected && isInstagram(selected)
  const selectedTitle = selected?.title ?? t('Instagram Reel')
  const enter = (index, columns) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : (index % columns) * 0.07 },
  })

  return (
    <>
      <header className="mx-auto max-w-[77rem] px-5 pt-5 md:px-10">
        <nav aria-label={t('Main navigation')} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel px-4 py-2.5 sm:rounded-full">
          <a href="/" className="font-mono text-sm font-bold text-ink"><span className="text-acid">ng</span>.dev</a>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="/#press" className="rounded-full px-1.5 py-2 text-sm text-mute hover:text-acid">{t('Back to Press')}</a>
            <ThemeToggle />
            <button type="button" aria-label={t(language === 'en' ? 'Switch to Arabic' : 'Switch to English')} onClick={toggleLanguage} className="h-9 rounded-full border border-line px-3 font-mono text-xs text-ink hover:border-acid">
              {language === 'en' ? 'AR' : 'EN'}
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[77rem] px-5 pt-10 pb-24 md:px-10 md:pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-acid">{t('Media Hub')}</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,6.25vw,5.6rem)] font-extrabold uppercase leading-[1.04] tracking-tight text-ink">
          {t('Ideas in')}{' '}<span className="text-stroke-acid">{t('Motion.')}</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">{t('AI, technology, and conversations worth sharing.')}</p>

        <div role="group" aria-label={t('Video categories')} className="mt-7 mb-6 flex flex-wrap gap-2">
          {[allVideos, ...mediaCategories, instagramFilter].map((filter) => (
            <button
              type="button"
              key={filter}
              aria-pressed={filter === category}
              onClick={() => setCategory(filter)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-acid ${
                filter === category ? 'border-acid bg-acid text-base' : 'border-line bg-panel text-ink hover:border-acid/45'
              }`}
            >
              {t(filter)}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="sr-only">
          {visible.length + (showFeatured ? 1 : 0)} {t('Videos')}
        </div>

        {showFeatured && (
          <div className="mb-5">
            <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-mute">{t('Featured Video')}</p>
            <VideoPreview video={showFeatured} onOpen={setSelected} featured />
          </div>
        )}

        {videos.length > 0 && (
          <div key={category} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
              <Reveal
                key={video.id}
                {...enter(index, 3)}
              >
                <VideoPreview video={video} onOpen={setSelected} />
              </Reveal>
            ))}
          </div>
        )}

        {reels.length > 0 && (
          <section aria-labelledby="media-reels-title" className="mt-9 border-t border-line pt-6 sm:mt-11 sm:pt-8">
            <h2 id="media-reels-title" className="font-display text-xl font-bold uppercase leading-tight text-ink sm:text-2xl">{t('AI Content & Reels')}</h2>
            <p className="mt-2 mb-5 text-sm leading-relaxed text-mute">{t('Ideas, insights, and technology — one reel at a time.')}</p>
            <div key={category} className="grid gap-4 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {reels.map((reel, index) => (
                <Reveal key={reel.id} {...enter(index, 4)} className="min-w-0">
                  <VideoPreview video={reel} onOpen={setSelected} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {(category === allVideos || category === 'TV Interviews') && (
          <section className="mt-9 border-t border-line pt-6" aria-labelledby="media-photographs">
            <h2 id="media-photographs" className="mb-4 font-display text-xl font-bold uppercase text-ink">{t('Television Photographs')}</h2>
            <PortfolioPhoto photo={portfolioPhotos.television} className="w-full max-w-md" />
          </section>
        )}

        {visible.length === 0 && !showFeatured && (
          <p className="rounded-2xl border border-line bg-panel px-5 py-8 text-mute">{t('No videos in this category yet.')}</p>
        )}
      </main>

      <dialog
        ref={dialog}
        aria-labelledby="media-dialog-title"
        onClose={() => { setSelected(null); setEmbedFailed(false) }}
        className={`m-auto max-h-[90dvh] overflow-y-auto rounded-2xl border border-line bg-panel p-4 text-ink backdrop:bg-black/80 sm:p-5 ${instagramSelected ? 'w-[min(28rem,calc(100%-2rem))]' : 'w-[min(56rem,calc(100%-2rem))]'}`}
      >
        {selected && (
          <>
            <div className="mb-4 flex items-start justify-between gap-3">
              <h2 id="media-dialog-title" lang={selected.language} dir="auto" className="min-w-0 text-start font-display text-lg font-bold leading-snug">{selectedTitle}</h2>
              <button type="button" autoFocus onClick={() => dialog.current.close()} className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-xl hover:border-acid" aria-label={t('Close')}>
                ×
              </button>
            </div>
            {instagramSelected && (
              <a href={selected.videoUrl} target="_blank" rel="noopener noreferrer" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-acid hover:underline">
                {t('Watch on Instagram')} <span aria-hidden="true">↗</span>
              </a>
            )}
            {embed ? (
              <iframe
                className={`w-full rounded-lg bg-black ${instagramSelected ? 'h-[min(63dvh,34rem)]' : 'aspect-video'}`}
                src={embed}
                title={selectedTitle}
                loading={instagramSelected ? 'lazy' : undefined}
                onError={() => setEmbedFailed(true)}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <p className="rounded-lg border border-line p-4 text-sm text-mute">{t('Watch this video on its original platform.')}</p>
            )}
            {!instagramSelected && (
              <a href={selected.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-acid hover:underline">
                {t(selected.platform === 'YouTube' ? 'Open on YouTube' : 'Open Original Video')} <span aria-hidden="true">↗</span>
              </a>
            )}
            {selected.caption && (
              <details className="mt-3 border-t border-line pt-3 text-sm text-mute">
                <summary className="cursor-pointer text-ink">{t('Original caption')}</summary>
                <p lang={selected.language} dir="auto" className="mt-2 whitespace-pre-line leading-relaxed wrap-break-word">{selected.caption}</p>
              </details>
            )}
          </>
        )}
      </dialog>
    </>
  )
}

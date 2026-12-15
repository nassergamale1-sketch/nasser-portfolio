import ScrambleText from './ui/ScrambleText'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import SectionHeader from './ui/SectionHeader'

const workPath = '/projects/mwasalaty-express'
const featuredProjects = projects.slice(0, 2)
const galleryPreview = projects[featuredProjects.length]?.workArtwork ?? featuredProjects[1].workArtwork

export default function Projects({ onNavigate }) {
  const { t } = useLanguage()

  const followLink = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <section id="work" className="mx-auto max-w-[100rem] px-5 py-24 md:px-10 md:py-36">
      <SectionHeader num="07" kicker="Shipped & grown" title="Selected" accent="work" />

      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.53fr)] xl:gap-7">
        {featuredProjects.map((project, index) => {
          const artwork = project.workArtwork
          return (
            <Reveal key={project.slug} delay={index * 0.12} className="min-w-0">
              <Tilt max={3}><a
                href={project.path}
                onClick={(event) => followLink(event, project.path)}
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
              >
                <div className="overflow-hidden rounded-xl border border-line bg-panel transition-colors group-hover:border-acid/60">
                  <img
                    src={artwork?.src ?? project.image}
                    alt={t(artwork?.alt ?? project.alt)}
                    width={artwork?.width}
                    height={artwork?.height}
                    loading="lazy"
                    className="block aspect-video w-full object-contain"
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg px-2 py-2.5 transition-colors group-hover:bg-acid/10 group-focus-visible:bg-acid/10">
                  <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">{t(project.title)}</h3>
                  <span className="inline-flex items-center gap-2 text-sm text-mute">
                    {t(project.type)}
                    <span aria-hidden="true" className="text-acid">↗</span>
                  </span>
                </div>
              </a></Tilt>
            </Reveal>
          )
        })}

        <Reveal delay={0.16} className="md:col-span-2 xl:col-span-1 xl:self-stretch">
          <a
            href={workPath}
            onClick={(event) => followLink(event, workPath)}
            className="group relative isolate grid h-full min-h-44 place-items-center overflow-hidden rounded-xl border border-line bg-panel px-4 py-8 transition-colors hover:border-acid/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid motion-reduce:transition-none"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <img
                src={galleryPreview.src}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-[1.32] object-cover blur-[24px] saturate-125 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.42]"
              />
              <div className="absolute inset-0 bg-linear-to-br from-[#07121d]/45 via-[#0b1728]/40 to-[#080c13]/85" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,#a3e63524,transparent_66%)] opacity-50 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100" />
            </div>
            <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-[#b4eb43] py-1.5 ps-4 pe-1.5 text-sm font-bold text-[#131905] shadow-[0_10px_28px_#0007] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
              <ScrambleText>{t('More projects')}</ScrambleText>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#131905] text-[#b4eb43] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">↗</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

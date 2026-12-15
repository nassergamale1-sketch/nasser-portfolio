import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { about } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const section = useRef(null)
  const { t, language } = useLanguage()

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(section.current)
      const heading = select('.about-title')[0]
      const outline = select('.about-outline')[0]
      const outlineStart = language === 'ar' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)'

      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
      })
        .from(select('.about-title-part'), { yPercent: 28, opacity: 0, duration: 0.65, stagger: 0.12 })
        .fromTo(outline, { clipPath: outlineStart }, { clipPath: 'inset(0)', duration: 0.85 }, 0.12)

      for (const paragraph of select('.about-reveal')) {
        gsap.from(paragraph, {
          y: 9,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: paragraph, start: 'top 92%', once: true },
        })
      }
    })

    return () => media.revert()
  }, [language])

  return (
    <section ref={section} id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 pt-20 pb-10 md:px-10 md:pt-24 md:pb-14">
      <div className="mb-8 md:mb-10">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-acid">
          <span className="text-mute">01</span>
          <span aria-hidden="true" className="h-px w-10 bg-acid/60" />
          {t('About')}
        </p>
        <h2 id="about-title" className="about-title mt-4 font-display text-[clamp(1rem,6vw,4.75rem)] font-extrabold uppercase leading-tight tracking-tight">
          <span className="about-title-part block whitespace-nowrap text-white [.light_&]:text-ink">{t('AI Engineer')}</span>{' '}
          <span className="about-title-part -mt-[0.08em] block whitespace-nowrap">
            <span className="about-outline text-stroke-acid inline-block">{t('× Innovator.')}</span>
          </span>
        </h2>
      </div>

      <p className="about-reveal mb-6 border-s-2 border-acid ps-4 font-display text-[clamp(1.45rem,3vw,2.4rem)] font-bold leading-snug text-ink sm:ps-5">
        {t(about.intro)}
      </p>

      <div className="md:columns-2 md:gap-9 md:[column-fill:balance] lg:gap-14">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="about-reveal mb-4 break-inside-avoid text-base leading-relaxed text-mute md:[&:nth-child(3)]:break-inside-auto md:[orphans:3] md:[widows:3] lg:mb-5 lg:text-lg">
            {t(paragraph).split('**').map((part, index) =>
              index % 2 ? <strong key={part} className="font-semibold text-acid">{part}</strong> : part
            )}
          </p>
        ))}
      </div>

      <p className="about-reveal mt-4 border-t border-line pt-5 pb-2 font-display text-lg font-semibold leading-relaxed tracking-[0.01em] text-ink lg:mt-5 lg:pt-6 lg:text-xl">
        <strong className="font-semibold">{t(about.closing)}</strong>
      </p>
    </section>
  )
}

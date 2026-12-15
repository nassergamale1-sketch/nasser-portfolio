import { Kicker, MaskTitle } from './Heading'
import { useLanguage } from '../../i18n/LanguageContext'

// Numbered section header — "01 / ABOUT" style, editorial + terminal vibe.
export default function SectionHeader({ num, kicker, title, accent, align = 'left' }) {
  const { t } = useLanguage()
  return (
    <div className={`mb-12 md:mb-16 ${align === 'right' ? 'text-right' : ''}`}>
      <Kicker num={num} className={align === 'right' ? 'justify-end' : ''}>{t(kicker)}</Kicker>
      <MaskTitle
        words={t(title)}
        accentWords={accent ? [t(accent)] : []}
        className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl"
      />
    </div>
  )
}

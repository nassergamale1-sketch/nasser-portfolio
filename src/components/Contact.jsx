import { useRef, useState } from 'react'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'
import { site } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import './Contact.css'

const inquiryTypes = ['Collaboration', 'Internship', 'Job Opportunity', 'Project Inquiry', 'Other']
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid'
const inputClass = `w-full rounded-xl border border-line bg-panel px-4 py-3 text-ink placeholder:text-mute/70 transition-colors focus:border-acid ${focusRing}`

const contactChannels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'WhatsApp', value: site.phone, href: `https://wa.me/${site.phoneHref.replace('+', '')}`, external: true },
]

const socials = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Instagram', href: site.instagram },
]

export default function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('')
  const lastDraft = useRef(0)

  function handleSubmit(event) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const message = data.get('message').trim()
    const inquiry = data.get('inquiry')
    if (!name || !message || !email) {
      setStatus('Enter your name, email, and a message.')
      return
    }

    const now = Date.now()
    if (now - lastDraft.current < 1500) return
    lastDraft.current = now

    const topic = inquiryTypes.includes(inquiry) ? t(inquiry) : t('New message')
    const subject = encodeURIComponent(`${t('Portfolio contact')} — ${topic}`)
    const body = encodeURIComponent(`${t('Hi Nasser,')}\r\n\r\n${message}\r\n\r\n— ${name} (${email})`)

    setStatus('Finish sending the draft in your email app.')
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-10 pt-14 sm:px-8 lg:px-10 lg:pb-14 lg:pt-20">
      <div className="contact-panel grid items-start gap-8 rounded-3xl border border-line p-5 sm:p-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10 lg:p-10">
        <div className="min-w-0">
          <div className="[&>div]:mb-5 [&_h2]:text-[clamp(1.25rem,4.4vw,3.1rem)] [&_h2]:leading-[1.02] [&_h2_span]:block lg:[&_h2]:text-[clamp(1.8rem,3.1vw,2.8rem)]">
            <SectionHeader num="08" kicker="Contact" title="Let’s build" accent="something." />
          </div>
          <Reveal>
            <p className="max-w-[50ch] text-base leading-relaxed text-mute">
              {t("Have an AI idea, a challenging engineering problem, or a product worth building? Let's turn it into something real. I'm open to collaborations, internships, and meaningful opportunities.")}
            </p>

            <ul className="mt-5 grid gap-2.5">
              {contactChannels.map(({ label, value, href, external }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`contact-channel group flex items-center gap-3 rounded-xl border border-line bg-panel px-3 py-3.5 sm:px-4 ${focusRing}`}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-acid/20 bg-acid/10 text-acid" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                        {external ? <path d="M20 11.5a8 8 0 0 1-8 8H4l1.5-4A8 8 0 1 1 20 11.5ZM8 10h8m-8 4h5" /> : <path d="M3 6h18v12H3zM3 7l9 6 9-6" />}
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-mute">{t(label)}</p>
                      <p className="mt-1 break-words font-semibold text-ink"><bdi dir="ltr">{value}</bdi></p>
                    </div>
                    <span aria-hidden="true" className="shrink-0 text-acid motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">{external ? '↗' : '→'}</span>
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-2" aria-label={t('Social profiles')}>
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer"
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-panel px-3 text-sm font-medium text-mute transition-colors hover:border-acid/55 hover:text-acid ${focusRing}`}>
                    {t(label)} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="min-w-0">
          <form onSubmit={handleSubmit} className="contact-form space-y-4 rounded-2xl border border-line p-4 sm:p-6"
            aria-labelledby="contact-form-heading" aria-describedby="contact-privacy">
            <h3 id="contact-form-heading" className="border-b border-line pb-3 font-display text-lg font-bold text-ink">{t('Contact form')}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-ink">
                {t('Your name')}
                <input name="name" type="text" autoComplete="name" dir="auto" required maxLength={100}
                  placeholder={t('e.g. Alex Morgan')} className={`mt-1.5 ${inputClass}`} />
              </label>
              <label className="block text-sm font-medium text-ink">
                {t('Your email')}
                <input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={254}
                  placeholder="you@example.com" className={`mt-1.5 ${inputClass}`} />
              </label>
            </div>

            <label className="block text-sm font-medium text-ink">
              {t('Inquiry type (optional)')}
              <select name="inquiry" defaultValue="" className={`mt-1.5 ${inputClass}`}>
                <option value="">{t('Select an inquiry type')}</option>
                {inquiryTypes.map((type) => <option key={type} value={type}>{t(type)}</option>)}
              </select>
            </label>

            <label className="block text-sm font-medium text-ink">
              {t('Your message')}
              <textarea name="message" dir="auto" required maxLength={1000} rows={4}
                placeholder={t('Tell me what you have in mind…')} className={`mt-1.5 resize-y ${inputClass}`} />
            </label>

            <button type="submit" className={`w-full cursor-pointer rounded-xl bg-acid px-5 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-base motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${focusRing}`}>
              {t('Send message →')}
            </button>
            <p id="contact-privacy" className="text-xs leading-relaxed text-mute">
              {t('This site opens a draft in your email app. You review and send it there.')}
            </p>
            <p role="status" className={status ? 'text-sm text-ink' : 'sr-only'}>{status && t(status)}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

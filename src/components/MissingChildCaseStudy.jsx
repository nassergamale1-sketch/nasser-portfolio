import { useReducedMotion } from 'framer-motion'
import Reveal from './ui/Reveal'
import { useLanguage } from '../i18n/LanguageContext'

const steps = [
  ['Reference image', 'الصورة المرجعية', 'An authorized reviewer supplies a reference photo for the search.', 'يقدّم المراجع المختص صورة مرجعية للبحث.'],
  ['Frame preparation', 'تجهيز الإطارات', 'Python and OpenCV prepare visual inputs for analysis.', 'تُجهّز المدخلات البصرية للتحليل باستخدام Python وOpenCV.'],
  ['Person detection', 'رصد الأشخاص', 'The prototype explores locating people within a frame.', 'يستكشف النموذج الأولي كيفية تحديد الأشخاص داخل الإطار.'],
  ['Candidate comparison', 'مقارنة النتائج المحتملة', 'Visual comparisons surface potential matches for review.', 'تُستخدم المقارنة البصرية لعرض التطابقات المحتملة للمراجعة.'],
  ['Human verification', 'التحقق البشري', 'An authorized reviewer checks candidates before any follow-up.', 'يفحص المراجع المختص النتائج المحتملة قبل اتخاذ أي إجراء.'],
]

const links = [
  ['detection-overview', 'Overview', 'نظرة عامة'],
  ['detection-workflow', 'Workflow', 'خطوات العمل'],
  ['detection-review', 'Review & privacy', 'المراجعة والخصوصية'],
]

const panel = 'h-full rounded-2xl border border-line bg-linear-to-br from-panel2 to-panel p-5 motion-safe:transition-colors hover:border-acid/35 sm:p-7'
const heading = 'scroll-mt-28 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl'

export default function MissingChildCaseStudy({ project }) {
  const { t, language } = useLanguage()
  const reduced = useReducedMotion()
  const copy = (en, ar) => language === 'ar' ? ar : en
  const reveal = reduced ? { initial: false } : { y: 12 }
  const [challenge, prototype, review, future] = project.caseStudySections

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 md:space-y-16 md:px-10">
      <nav aria-label={copy('Case study contents', 'محتويات دراسة الحالة')} className="flex flex-wrap gap-2 border-b border-line pb-5">
        {links.map(([id, en, ar]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold text-ink hover:border-acid/55 hover:text-acid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid">
            {copy(en, ar)}
          </a>
        ))}
      </nav>

      <section aria-labelledby="detection-overview">
        <h2 id="detection-overview" className={`mb-5 ${heading}`}>{copy('The problem and the prototype', 'المشكلة والنموذج الأولي')}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[challenge, prototype].map(({ title, body }) => (
            <Reveal key={title} {...reveal}>
              <article className={panel}>
                <h3 className="font-display text-lg font-bold text-acid">{t(title)}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-mute">{t(body)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="detection-workflow" className="rounded-3xl border border-line bg-panel/55 p-5 sm:p-8">
        <h2 id="detection-workflow" className={heading}>{copy('From reference photo to review', 'من الصورة المرجعية للمراجعة')}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">{copy('The proposed workflow separates visual analysis from the human decision that follows.', 'خطوات العمل المقترحة بتفصل بين التحليل البصري والقرار اللي بياخده المراجع بعده.')}</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([en, ar, detail, detailAr], index) => (
            <li key={en} className="min-w-0">
              <Reveal {...reveal} delay={reduced ? 0 : index * 0.06} className="h-full">
                <div className="h-full rounded-xl border border-line border-t-acid/45 bg-panel2 p-4">
                  <span aria-hidden="true" className="font-mono text-xs text-acid">0{index + 1}</span>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-ink">{copy(en, ar)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{copy(detail, detailAr)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="detection-review">
        <h2 id="detection-review" className={`mb-5 ${heading}`}>{copy('Review, privacy, and next steps', 'المراجعة والخصوصية والخطوات الجاية')}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[review, future].map(({ title, body }) => (
            <Reveal key={title} {...reveal}>
              <article className={panel}>
                <h3 className="font-display text-lg font-bold text-acid">{t(title)}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-mute">{t(body)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

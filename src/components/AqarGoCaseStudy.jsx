import PortfolioPhoto from './ui/PortfolioPhoto'
import { useLanguage } from '../i18n/LanguageContext'

const topics = [
  {
    id: 'aqar-product',
    title: ['How Aqar-Go works', 'إزاي عقار-جو بيشتغل'],
    cards: [
      ['Describe what you need', 'حدّد احتياجاتك', 'The concept lets you describe your search in everyday language, then narrow it with filters like location, property type, and budget.', 'الفكرة إنك توصف اللي بتدور عليه بكلامك العادي، وبعدها تضيّق البحث بفلاتر زي المنطقة ونوع العقار والميزانية.'],
      ['Compare a shortlist', 'قارن اختياراتك', 'A proposed comparison view brings price, floor area, location, and delivery status together, so differences are easier to spot.', 'شاشة المقارنة المقترحة بتجمع السعر والمساحة والموقع وحالة التسليم عشان الفروق تبان بسهولة.'],
      ['Understand the payment terms', 'افهم شروط الدفع', 'The financing interface explores how to show the down payment, installment schedule, and total cost in one place.', 'واجهة التمويل بتوضح إزاي ممكن نعرض المقدم وجدول الأقساط والتكلفة الإجمالية في مكان واحد.'],
    ],
  },
  {
    id: 'aqar-guide',
    title: ['A quick guide to real estate', 'دليل سريع للعقارات'],
    cards: [
      ['Start with the purpose', 'ابدأ بهدفك', 'An apartment, villa, or commercial unit serves a different purpose. Decide whether you need a place to live, to work, or to rent out before comparing listings.', 'الشقة والفيلا والوحدة التجارية كل واحدة بتخدم هدف مختلف. حدّد الأول إذا كنت بتدور على مكان للسكن أو الشغل أو التأجير.'],
      ['Compare locations beyond the map', 'الموقع أكتر من نقطة على الخريطة', 'Look at your typical commute and access to public transport, shops, and other services you use often.', 'بص على وقت مشاويرك المعتادة وقرب المواصلات والمحلات والخدمات اللي بتستخدمها كتير.'],
      ['Compare like for like', 'قارن عقارات متشابهة', 'Check that listings use the same definition of area. Compare finishing, condition, and delivery date alongside price per square meter.', 'اتأكد إن المساحة محسوبة بنفس الطريقة، وقارن التشطيب والحالة وموعد التسليم جنب سعر المتر.'],
      ['Look at the full cost', 'بص على التكلفة كاملة', 'The advertised price is one part of the comparison. Check which maintenance, finishing, or other fees are included and how the payment dates differ.', 'السعر المعلن جزء من المقارنة. شوف رسوم الصيانة والتشطيب والمصاريف التانية داخلة في السعر ولا لأ، وقارن مواعيد الدفع.'],
    ],
  },
]

const screensTitle = ['Interface preview', 'معاينة الواجهة']
const cardStyle = 'rounded-2xl border border-line bg-linear-to-br from-panel2 to-panel p-5 motion-safe:transition-colors hover:border-acid/35 sm:p-6'

export default function AqarGoCaseStudy({ project }) {
  const { language, t } = useLanguage()
  const localized = (...strings) => strings[language === 'ar' ? 1 : 0]
  const headingClass = 'mb-5 scroll-mt-28 font-display text-2xl font-extrabold leading-tight text-ink md:text-4xl'

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 md:space-y-16 md:px-10">
      <nav aria-label={localized('Case study contents', 'محتويات دراسة الحالة')} className="flex flex-wrap gap-2 border-b border-line pb-6">
        {topics.map(({ id, title }) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-line bg-panel px-4 py-2 text-sm text-ink hover:border-acid/55 focus-visible:outline-2 focus-visible:outline-acid">
            {localized(...title)}
          </a>
        ))}
        <a href="#aqar-interface" className="rounded-full border border-line bg-panel px-4 py-2 text-sm text-ink hover:border-acid/55 focus-visible:outline-2 focus-visible:outline-acid">{localized(...screensTitle)}</a>
      </nav>

      <section aria-labelledby="aqar-overview" className={cardStyle}>
        <p className="mb-2 font-mono text-xs uppercase tracking-wider text-acid">{localized('Product concept · UX exploration', 'تصوّر منتج · تجربة مستخدم')}</p>
        <h2 id="aqar-overview" className="font-display text-2xl font-extrabold text-ink">{localized('Finding a property starts with better information', 'البحث عن عقار بيبدأ بمعلومات أوضح')}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-mute">{localized(
          'Listings can be hard to compare when prices, locations, and payment terms are presented differently. Aqar-Go explores a clearer property search for Egypt, from the first search query to a more informed shortlist.',
          'مقارنة العقارات بتبقى صعبة لما الأسعار والمواقع وشروط الدفع بتتعرض بطرق مختلفة. عقار-جو بيستكشف تجربة بحث أوضح في مصر، من أول استعلام لحد ما المستخدم يوصل لقائمة قصيرة مبنية على معلومات واضحة.'
        )}</p>
      </section>

      {topics.map(({ id, title, cards }) => (
        <section key={id} aria-labelledby={id}>
          <h2 id={id} className={headingClass}>{localized(...title)}</h2>
          <div className={`grid gap-4 sm:grid-cols-2 ${id === 'aqar-product' ? 'lg:grid-cols-3' : ''}`}>
            {cards.map(([en, ar, body, bodyAr]) => (
              <article key={en} className={cardStyle}>
                <h3 className="font-display text-lg font-bold text-acid">{localized(en, ar)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{localized(body, bodyAr)}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="aqar-interface" className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <h2 id="aqar-interface" className={headingClass}>{localized(...screensTitle)}</h2>
          <p className="max-w-md leading-relaxed text-mute">{localized('A design preview showing how property listings, search controls, and discovery fit on the same page.', 'معاينة للتصميم بتوضح إزاي قوائم العقارات وأدوات البحث والتصفّح بتجتمع في نفس الصفحة.')}</p>
        </div>
        <PortfolioPhoto photo={{ src: project.image, width: 1280, height: 853, alt: t(project.alt) }} />
      </section>
    </div>
  )
}

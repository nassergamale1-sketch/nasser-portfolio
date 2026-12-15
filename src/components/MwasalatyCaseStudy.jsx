import PortfolioPhoto from './ui/PortfolioPhoto'
import { awards } from '../data/credentials'
import { pressArticles } from '../data/content'
import { media } from '../data/media'
import { portfolioPhotos } from '../data/photos'
import { useLanguage } from '../i18n/LanguageContext'

const sections = [
  ['problem', 'The problem', 'المشكلة'],
  ['product', 'Product & engineering', 'المنتج والهندسة'],
  ['field', 'Project in action', 'المشروع على أرض الواقع'],
  ['milestones', 'Recognition & milestones', 'الإنجازات والمحطات'],
  ['videos', 'Project videos', 'فيديوهات المشروع'],
  ['coverage', 'Press coverage', 'التغطية الصحفية'],
]

const capabilities = [
  ['Multimodal trip planning', 'تخطيط الرحلات متعددة الوسائل', 'Combine metro, bus and rail options into a journey with clear transfers.', 'جمع خيارات المترو والحافلات والقطارات في رحلة واحدة توضّح نقاط التبديل.'],
  ['Route ranking', 'ترتيب المسارات', 'Represent stops as a graph and compare routes by time, cost and transfers.', 'تمثيل المحطات كشبكة ومقارنة المسارات حسب الوقت والتكلفة وعدد التبديلات.'],
  ['Live updates & ETA', 'التحديثات المباشرة ووقت الوصول', 'Explore live tracking, updated arrival estimates and alerts for disruptions along the route.', 'استكشاف التتبع المباشر وتحديث توقعات الوصول والتنبيه عند حدوث اضطراب على المسار.'],
  ['Journey assistance', 'مساعد الرحلة', 'Explore a trip assistant, university transport, and booking and payment flows.', 'استكشاف مساعد للرحلات وخدمات نقل الجامعات وتجارب الحجز والدفع.'],
  ['Transport operations', 'إدارة عمليات النقل', 'Explore a dashboard for routes, vehicles and schedules, with analytics for demand and congestion patterns.', 'استكشاف لوحة لإدارة الخطوط والمركبات والمواعيد وتحليل الطلب وأنماط الازدحام.'],
]

const projectVideos = [
  ['Dd60SI7Ij3M', 'The mobility problem', 'مشكلة التنقل'],
  ['DeC3x3dRYoE', 'How route ranking works', 'إزاي النظام بيرتّب المسارات'],
  ['DeKTuVSIYKf', 'A journey beyond the route', 'الرحلة أكبر من مجرد مسار'],
  ['DeR5nxJICVA', 'Disruption alerts', 'تنبيهات اضطرابات الطريق'],
  ['DekLyEvRj0A', 'Engineering the arrival estimate', 'هندسة توقع وقت الوصول'],
  ['DervbfLIlkm', 'From prototype to recognition', 'من النموذج الأولي للتكريم'],
  ['Dd90yiUCxBF', 'Sahby El AI television preview', 'تمهيد للظهور في صاحبي الـ AI'],
].map(([id, title, ar]) => ({ ...media.find((video) => video.id === id), title, ar }))

const engineeringFlow = [
  ['Normalize transport data', 'توحيد بيانات النقل', 'Bring stops, lines, schedules and disruptions into a consistent structure.', 'تجميع المحطات والخطوط والمواعيد واضطرابات الطريق في بنية موحّدة.'],
  ['Score candidate routes', 'تقييم المسارات المقترحة', 'Compare journey time, cost and the number of transfers against rider preferences.', 'مقارنة زمن الرحلة والتكلفة وعدد التبديلات حسب تفضيلات الراكب.'],
  ['Update the rider’s plan', 'تحديث خطة الرحلة', 'Use incoming updates to recalculate arrival estimates or suggest another route when conditions change.', 'استخدام التحديثات لإعادة تقدير وقت الوصول أو اقتراح مسار بديل عند تغيّر الظروف.'],
]

const coverage = [
  { publication: 'بوابة الأخبار المصرية', title: 'تطوير مواصلاتي إكسبريس بالذكاء الاصطناعي', url: 'https://alakhbar.org/26030/' },
  { publication: 'صحافة 360', title: 'مواصلاتي إكسبريس وتوظيف الذكاء الاصطناعي لخدمة النقل', url: 'https://sahafa360.com/152060/' },
  { publication: 'القاهرة تايمز', title: 'توظيف الذكاء الاصطناعي في قطاع النقل', url: 'https://alqaheratimes.com/298887/' },
  ...pressArticles,
]

const card = 'rounded-2xl border border-line bg-panel p-5 sm:p-6'
const interactive = 'motion-safe:transition-[transform,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:border-acid/55 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-acid'

export default function MwasalatyCaseStudy() {
  const { language } = useLanguage()
  const text = (en, ar) => language === 'ar' ? ar : en
  const award = awards.find((item) => item.id === 'award-3rd-place-techfront-hackathon')
  const heading = (index) => {
    const [id, en, ar] = sections[index]
    return <h2 id={id} className="mb-5 scroll-mt-28 font-display text-2xl font-extrabold leading-tight text-ink md:text-4xl">{text(en, ar)}</h2>
  }

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 md:space-y-16 md:px-10">
      <nav aria-label={text('Case study contents', 'محتويات دراسة الحالة')} className="flex flex-wrap gap-2 border-b border-line pb-6">
        {sections.map(([id, en, ar]) => (
          <a key={id} href={`#${id}`} className={`rounded-full border border-line bg-panel px-3.5 py-2 text-sm text-ink ${interactive}`}>{text(en, ar)}</a>
        ))}
      </nav>

      <section aria-labelledby="problem">
        {heading(0)}
        <p className="max-w-3xl text-lg leading-relaxed text-mute">{text(
          'Planning a trip across Egypt’s public transport network can mean piecing together routes, transfer points, prices and schedules from separate sources. Mwasalaty Express started with a straightforward question: how can a rider compare their options and keep track of what changes along the way?',
          'تخطيط رحلة بالمواصلات العامة في مصر ممكن يتطلب تجميع معلومات عن المسارات والتبديلات والأسعار والمواعيد من أكتر من مكان. بدأت مواصلاتي إكسبريس بسؤال بسيط: إزاي الراكب يقارن خياراته ويتابع أي تغيير يحصل في الطريق؟'
        )}</p>
      </section>

      <section aria-labelledby="product">
        {heading(1)}
        <div className="mb-4 rounded-xl border border-acid/30 bg-acid/5 p-4 text-sm leading-relaxed text-ink">
          <strong className="text-acid">{text('Prototype in development', 'نموذج أولي قيد التطوير')}</strong>
          <p className="mt-1">{text('The capabilities below describe the product direction and planned integrations.', 'الإمكانيات التالية بتوضح اتجاه المنتج والتكاملات المخطط لها.')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(([en, ar, body, bodyAr]) => (
            <article key={en} className={card}>
              <h3 className="font-display text-lg font-bold text-acid">{text(en, ar)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{text(body, bodyAr)}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-line bg-panel2 p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold text-ink">{text('Proposed routing pipeline', 'خطوات التخطيط المقترحة')}</h3>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {engineeringFlow.map(([en, ar, body, bodyAr], index) => (
              <li key={en} className="border-t border-line pt-3">
                <span aria-hidden="true" className="font-mono text-xs text-acid">0{index + 1}</span>
                <h4 className="mt-1 text-sm font-semibold text-ink">{text(en, ar)}</h4>
                <p className="mt-1 text-sm leading-relaxed text-mute">{text(body, bodyAr)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="field">
        {heading(2)}
        <p className="mb-5 max-w-3xl leading-relaxed text-mute">{text('I exhibited Mwasalaty Express at the Global Entrepreneurship Festival in Egypt, sharing the prototype’s direction in conversations with festival attendees.', 'عرضت مواصلاتي إكسبريس في المهرجان العالمي لريادة الأعمال في مصر، وناقشت فكرة النموذج الأولي مع زوّار المهرجان.')}</p>
        <div className="grid max-w-3xl grid-cols-2 items-start gap-3 sm:gap-4">
          <PortfolioPhoto photo={portfolioPhotos.booth} />
          <PortfolioPhoto photo={portfolioPhotos.festival} />
        </div>
      </section>

      <section aria-labelledby="milestones">
        {heading(3)}
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <article className={card}>
            <h3 className="font-display text-xl font-bold text-acid">{text('Third place at TechFront', 'المركز الثالث في TechFront')}</h3>
            <p className="my-3 text-sm leading-relaxed text-mute">{text('Team RouteX took third place at the TechFront Hackathon 2025–2026, organized by the Faculty of Computer Studies at Arab Open University – Egypt.', 'حقق فريق RouteX المركز الثالث في هاكاثون TechFront 2025–2026، بتنظيم كلية الدراسات الحاسوبية بالجامعة العربية المفتوحة في مصر.')}</p>
            <PortfolioPhoto photo={{ src: award.image, width: 1536, height: 1024, alt: text('TechFront Hackathon third-place certificate', 'شهادة المركز الثالث في هاكاثون TechFront') }} />
          </article>
          <div className="grid gap-4">
            <article className={card}>
              <h3 className="font-display text-lg font-bold text-acid">{text('Copyright deposit', 'إيداع مصنف حق مؤلف')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{text('Egyptian News Portal reports that the Egyptian Intellectual Property Authority (EGIPA) issued a copyright deposit certificate for Mwasalaty Express on July 14, 2026, under deposit number 778.', 'بحسب بوابة الأخبار المصرية، صدر لمواصلاتي إكسبريس شهادة إيداع مصنف حق مؤلف من الجهاز المصري للملكية الفكرية بتاريخ 14 يوليو 2026، برقم إيداع 778.')}</p>
              <a href={coverage[0].url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-acid hover:underline">{text('Read the report', 'اقرأ الخبر')} ↗</a>
            </article>
            <article className={card}>
              <h3 className="font-display text-lg font-bold text-acid">{text('Huawei ICT Competition — Innovation', 'مسابقة Huawei ICT — الابتكار')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{text('Led Team RouteX’s prototype entry for the innovation track.', 'قدت فريق RouteX في تقديم النموذج الأولي لمسار الابتكار.')}</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="videos">
        {heading(4)}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {projectVideos.map((video) => (
            <a key={video.id} href={video.videoUrl} target="_blank" rel="noopener noreferrer" className={`group overflow-hidden rounded-xl border border-line bg-panel ${interactive}`}>
              <img src={video.thumbnail} alt="" loading="lazy" decoding="async" className="aspect-[4/5] w-full border-b border-line object-cover object-top" />
              <div className="p-3 sm:p-4">
                <p className="text-xs text-acid">Instagram ↗</p>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-ink">{text(video.title, video.ar)}</h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="coverage">
        {heading(5)}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coverage.map((article) => (
            <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer" className={`${card} ${interactive} flex flex-col gap-2`}>
              <p lang="ar" dir="rtl" className="text-start text-sm font-semibold text-acid">{article.publication}</p>
              <h3 lang="ar" dir="rtl" className="text-start text-lg font-bold leading-relaxed text-ink">{article.title}</h3>
              <p className="mt-auto pt-2 text-sm text-acid">{text('Read the article', 'اقرأ المقال')} ↗</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}

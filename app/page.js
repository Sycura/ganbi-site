import { Page } from './components';
import { SITE, services, whatsappLink } from './data';
import LocationPicker from './LocationPicker';
import { getArticles } from './articles-lib';

const pros = [
  { initial: 'م', name: '[اسم المحل]', meta: 'سباكة · على بُعد [٥٠٠ متر]' },
  { initial: 'ع', name: '[اسم المحل]', meta: 'سباكة · على بُعد [١ كم]' },
  { initial: 'س', name: '[اسم المحل]', meta: 'سباكة · على بُعد [١.٥ كم]' },
];

const steps = [
  { n: '١', title: 'اكتب محتاج إيه', body: 'اختار الخدمة أو اكتب طلبك بكلامك: تصليح، توصيل، أكل، أي حاجة.' },
  { n: '٢', title: 'شوف أقرب ناس ليك', body: 'هيظهر لك أصحاب المحلات الموثّقين حواليك بتقييماتهم من جيرانك.' },
  { n: '٣', title: 'اتفق وخلّص', body: 'اتواصل، وحدد المعاد، وبعد الخدمة قيّم عشان تساعد غيرك يختار.' },
];

const trust = [
  { title: 'زيارة على الطبيعة', body: 'مندوبنا بيزور المحل ويتأكد منه قبل تفعيل الحساب.' },
  { title: 'محلات معروفة بس', body: 'أصحاب محلات ثابتين في البلد، مش أي حد.' },
  { title: 'تقييمات حقيقية', body: 'كل تقييم من حد اتعامل فعلًا عن طريق جنبي.' },
  { title: 'قريب منك', body: 'بنرتب لك الناس حسب المسافة، فالخدمة توصلك أسرع.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ganbi جنبي',
  alternateName: ['جنبي', 'Ganbi'],
  url: SITE.url,
  logo: `${SITE.url}/logo-horizontal.png`,
  slogan: SITE.slogan,
  areaServed: { '@type': 'City', name: 'حوش عيسى، البحيرة' },
};

export default function Home() {
  const orderHref = whatsappLink('أهلًا، محتاج خدمة من جنبي:') || '/services/';
  const latest = getArticles().slice(0, 3);
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero">
        <div className="container">
          <div className="hero-text">
            <span className="pill">خدمات {SITE.city} في مكان واحد</span>
            <h1>
              أي خدمة تحتاجها…
              <br />
              <span>فيه حد جنبك يعملها</span>
            </h1>
            <p className="lead">
              جنبي بيوصّلك بأصحاب محلات وصنايعية موثوقين في {SITE.city}: سباك، كهربائي، ميكانيكي، مخبز، جزار، وتوصيل لحد باب
              البيت. كلهم معروفين في البلد ومتقيّمين من جيرانك.
            </p>
            <div className="btn-row">
              <a href={orderHref} className="btn btn-primary">اطلب خدمة دلوقتي</a>
              <a href="/join/" className="btn btn-outline">سجّل محلك</a>
            </div>
            <LocationPicker />
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="mock">
              <div className="mock-label">طلبك</div>
              <div className="mock-title">محتاج سباك يصلّح تسريب في المطبخ</div>
              <hr />
              <div className="mock-label">أقرب ناس ليك</div>
              {pros.map((p, i) => (
                <div className="pro" key={i}>
                  <div className="pro-avatar">{p.initial}</div>
                  <div className="pro-info">
                    <strong>{p.name}</strong>
                    <span>{p.meta}</span>
                  </div>
                  <span className="badge">موثّق</span>
                </div>
              ))}
              <div className="mock-btn">ابعت الطلب</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="section warm">
        <div className="container">
          <div className="section-head center">
            <h2>إزاي بيشتغل؟</h2>
          </div>
          <div className="grid grid-3">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-head center">
            <h2>كل اللي بتحتاجه في {SITE.city}</h2>
            <p className="lead">بنبدأ بالخدمات اللي الناس بتدوّر عليها كل يوم، والقايمة بتكبر.</p>
          </div>
          <div className="grid grid-services">
            {services.map((v) => (
              <a className="service" key={v.slug} href={`/services/${v.slug}/`}>
                <strong>{v.name}</strong>
                <span>{v.short}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {latest.length ? (
        <section className="section warm">
          <div className="container">
            <div className="section-head">
              <h2>دليل {SITE.city}</h2>
              <p className="lead">مقالات عن خدمات ومحلات {SITE.city}.</p>
            </div>
            <div className="article-list">
              {latest.map((a) => (
                <a className="article-card" key={a.slug} href={`/articles/${a.slug}/`}>
                  <h2>{a.title}</h2>
                  <p>{a.description}</p>
                </a>
              ))}
            </div>
            <a href="/articles/" className="btn btn-outline" style={{ marginTop: 20 }}>كل المقالات</a>
          </div>
        </section>
      ) : null}

      <section id="trust" className="section trust">
        <div className="container">
          <div className="trust-text">
            <h2>مش أي حد بيدخل جنبي</h2>
            <p>
              إحنا بنزور كل محل بنفسنا قبل ما نفتح له حساب. في البداية بنقبل بس أصحاب المحلات المعروفين والثابتين في
              {' '}{SITE.city}، عشان لما تطلب حد يجيلك بيتك تبقى مطمّن.
            </p>
          </div>
          <div className="trust-grid">
            {trust.map((t) => (
              <div className="trust-card" key={t.title}>
                <strong>{t.title}</strong>
                <span>{t.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="join-box">
            <div>
              <h2>عندك محل أو ورشة في {SITE.city}؟ زباينك مستنيينك</h2>
              <p className="lead">
                سجّل بياناتك، ومندوب جنبي هيزورك في محلك، يشرح لك المنصة ويفتح لك حسابك. طلبات من جيرانك، وتقييمات تبني
                سمعتك، ومن غير ما تدفع حاجة تبدأ بيها.
              </p>
            </div>
            <a href="/join/" className="btn btn-dark">سجّل محلك</a>
          </div>
        </div>
      </section>

      <section id="download" className="section warm download">
        <div className="container">
          <h2>جنبي قريب على موبايلك</h2>
          <p className="lead">التطبيق جاي على أندرويد وآيفون. لحد ما ينزل، اطلب من الموقع على طول.</p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <span className="btn btn-dark">Google Play · قريبًا</span>
            <span className="btn btn-dark">App Store · قريبًا</span>
          </div>
        </div>
      </section>
    </Page>
  );
}

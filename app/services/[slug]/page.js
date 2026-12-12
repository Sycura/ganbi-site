import { notFound } from 'next/navigation';
import { Page, PageHero, ListingsSection } from '../../components';
import { listingsFor } from '../../listings';
import { SITE, services, whatsappLink } from '../../data';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.name} في ${SITE.city} | جنبي Ganbi`,
    description: s.intro,
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const orderHref = whatsappLink(`أهلًا، محتاج ${s.name} في ${SITE.city}:`);
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: s.name,
    name: `${s.name} في ${SITE.city}`,
    description: s.intro,
    areaServed: { '@type': 'City', name: 'حوش عيسى، البحيرة' },
    provider: { '@type': 'Organization', name: 'Ganbi جنبي', url: SITE.url },
  };

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={`خدمات ${SITE.city}`} title={`${s.name} في ${SITE.city}`} lead={s.intro} />

      <section className="section">
        <div className="container two-col">
          <div className="card">
            <h2>تقدر تطلب إيه؟</h2>
            <ul className="check-list">
              {s.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="card card-accent">
            <h2>ليه من جنبي؟</h2>
            <ul className="check-list">
              <li>مندوبنا زار المحل بنفسه قبل ما يتفتح له حساب</li>
              <li>أصحاب محلات ثابتين ومعروفين في {SITE.city}</li>
              <li>تقييمات من ناس اتعاملت فعلًا</li>
              <li>أقرب ناس ليك، فالخدمة توصلك أسرع</li>
            </ul>
            {orderHref ? (
              <a href={orderHref} className="btn btn-primary" target="_blank" rel="noopener">
                اطلب {s.name} دلوقتي
              </a>
            ) : (
              <span className="btn btn-primary is-soon">الطلب من الموقع قريبًا</span>
            )}
          </div>
        </div>
      </section>

      <ListingsSection items={listingsFor(s.slug)} serviceName={s.name} city={SITE.city} />

      <section className="section warm">
        <div className="container">
          <div className="join-box">
            <div>
              <h2>إنت {s.name} في {SITE.city}؟</h2>
              <p className="lead">سجّل بياناتك ومندوب جنبي هيزورك ويفتح لك حساب، وتبدأ تستقبل طلبات من جيرانك.</p>
            </div>
            <a href="/join/" className="btn btn-dark">سجّل محلك</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>خدمات تانية في {SITE.city}</h2>
          </div>
          <div className="grid grid-services">
            {others.map((v) => (
              <a className="service" key={v.slug} href={`/services/${v.slug}/`}>
                <strong>{v.name}</strong>
                <span>{v.short}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

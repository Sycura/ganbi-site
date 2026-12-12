import { Page, PageHero } from '../components';
import { SITE, services } from '../data';
import LocationPicker from '../LocationPicker';

export const metadata = {
  title: `كل الخدمات في ${SITE.city} | جنبي Ganbi`,
  description: `سباك، كهربائي، ميكانيكي، كهربائي عربيات، سمكري، حلاق، مطاعم، مخابز، جزار، وتوصيل في ${SITE.city}. أصحاب محلات موثوقين ومتقيّمين.`,
  alternates: { canonical: '/services/' },
};

export default function ServicesIndex() {
  return (
    <Page>
      <PageHero
        eyebrow={SITE.city}
        title={`كل خدمات جنبي في ${SITE.city}`}
        lead="اختار الخدمة اللي محتاجها، وشوف إزاي جنبي يوصّلك بحد موثوق قريب منك."
      />
      <section className="section">
        <div className="container">
          <LocationPicker />
          <div style={{ height: 32 }} />
          <div className="grid grid-services">
            {services.map((v) => (
              <a className="service" key={v.slug} href={`/services/${v.slug}/`}>
                <strong>{v.name} في {SITE.city}</strong>
                <span>{v.short}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

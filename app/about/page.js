import { Page, PageHero } from '../components';
import { SITE } from '../data';

export const metadata = {
  title: 'من نحن وتواصل معنا | جنبي Ganbi',
  description: `جنبي منصة من ${SITE.city} بتوصّل الناس بأصحاب محلات وصنايعية موثوقين قريبين منهم.`,
  alternates: { canonical: '/about/' },
};

export default function About() {
  const contacts = [
    SITE.whatsapp && { label: 'واتساب', value: `+${SITE.whatsapp}`, href: `https://wa.me/${SITE.whatsapp}` },
    SITE.phone && { label: 'تليفون', value: SITE.phone, href: `tel:${SITE.phone}` },
    SITE.email && { label: 'إيميل', value: SITE.email, href: `mailto:${SITE.email}` },
  ].filter(Boolean);

  return (
    <Page>
      <PageHero eyebrow="من نحن" title="جنبي… من البلد وللبلد" lead={`بدأنا من ${SITE.city}، لأن كل واحد فينا اتعب قبل كده وهو بيدوّر على صنايعي يثق فيه.`} />
      <section className="section">
        <div className="container two-col">
          <div className="card">
            <h2>فكرتنا</h2>
            <p className="lead">
              الصنايعية الشاطرين والمحلات الكويسة موجودين في كل بلد، بس الوصول ليهم بيعتمد على مين يعرف مين. جنبي بيجمعهم في مكان
              واحد، وبيخلي أي حد في {SITE.city} يلاقي اللي محتاجه بسرعة، ويعرف رأي جيرانه فيه قبل ما يتعامل.
            </p>
            <h2>إزاي بنختار المحلات؟</h2>
            <p className="lead">
              مندوب جنبي بيزور كل محل بنفسه قبل ما يتفتح له حساب. في البداية بنقبل أصحاب المحلات والورش الثابتة والمعروفة في
              البلد، والتقييمات بتساعدنا نحافظ على المستوى.
            </p>
          </div>
          <div className="card card-accent">
            <h2>تواصل معانا</h2>
            {contacts.length ? (
              <ul className="contact-list">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <span>{c.label}</span>
                    <a href={c.href} dir="ltr">{c.value}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="lead">بيانات التواصل هتتضاف قريب.</p>
            )}
            <p className="note">عندك محل أو ورشة؟ <a href="/join/">سجّل محلك من هنا</a>.</p>
          </div>
        </div>
      </section>
    </Page>
  );
}

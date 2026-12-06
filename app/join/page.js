import { Page, PageHero } from '../components';
import { SITE } from '../data';
import JoinForm from './JoinForm';

export const metadata = {
  title: `سجّل محلك في جنبي | ${SITE.city}`,
  description: `عندك محل أو ورشة في ${SITE.city}؟ سجّل بياناتك ومندوب جنبي هيزورك ويفتح لك حساب تستقبل منه طلبات من جيرانك.`,
  alternates: { canonical: '/join/' },
};

export default function JoinPage() {
  return (
    <Page>
      <PageHero
        eyebrow="لأصحاب المحلات والصنايعية"
        title="سجّل محلك في جنبي"
        lead={`اكتب بياناتك، ومندوب جنبي هيكلمك ويحدد معاك معاد يزورك فيه في ${SITE.city}.`}
      />
      <section className="section">
        <div className="container two-col">
          <JoinForm />
          <div className="card card-accent">
            <h2>إزاي التسجيل بيمشي؟</h2>
            <ol className="num-list">
              <li>تبعت بياناتك من الفورم.</li>
              <li>المندوب يكلمك ويحدد معاد.</li>
              <li>يزورك في المحل، يتأكد من البيانات، ويشرح لك المنصة.</li>
              <li>حسابك يتفعّل وتبدأ تستقبل طلبات.</li>
            </ol>
            <p className="note">في البداية بنقبل أصحاب المحلات والورش الثابتة والمعروفة في {SITE.city}.</p>
          </div>
        </div>
      </section>
    </Page>
  );
}

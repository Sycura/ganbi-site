import { SITE, services } from './data';

export function Header() {
  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo" aria-label="جنبي Ganbi - الرئيسية">
          <img src="/logo-horizontal.png" alt="Ganbi جنبي - أي خدمة جنبك" width="709" height="240" />
        </a>
        <nav className="nav" aria-label="القائمة الرئيسية">
          <a href="/services/">الخدمات</a>
          <a href="/articles/">دليل {SITE.city}</a>
          <a href="/#how">إزاي بيشتغل</a>
          <a href="/about/">من نحن</a>
          <a href="/join/" className="btn btn-dark btn-small">سجّل محلك</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <img src="/logo-horizontal-dark.png" alt="Ganbi جنبي" width="709" height="240" />
          <p>أي خدمة تحتاجها في {SITE.city}، فيه حد جنبك يعملها.</p>
        </div>
        <div className="footer-col">
          <strong>الخدمات</strong>
          {services.slice(0, 6).map((s) => (
            <a key={s.slug} href={`/services/${s.slug}/`}>{s.name} في {SITE.city}</a>
          ))}
          <a href="/services/">كل الخدمات</a>
        </div>
        <div className="footer-col">
          <strong>جنبي</strong>
          <a href="/articles/">مقالات دليل {SITE.city}</a>
          <a href="/about/">من نحن وتواصل معنا</a>
          <a href="/join/">سجّل محلك</a>
          <a href="/terms/">الشروط والأحكام</a>
          <a href="/privacy/">سياسة الخصوصية</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} جنبي Ganbi. جميع الحقوق محفوظة.</span>
      </div>
    </footer>
  );
}

export function Page({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow ? <span className="pill">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </section>
  );
}

export function ListingCard({ l }) {
  const claim = `/join/?claim=1&shop=${encodeURIComponent(l.name)}`;
  return (
    <div className="listing">
      <div className="pro-avatar">{l.name.replace(/^(مطعم|جزارة|مركز|دليفري|كشري)\s+/, '').charAt(0)}</div>
      <div className="listing-info">
        <strong>{l.name}</strong>
        <span>{[l.trade, l.addr].filter(Boolean).join(' · ')}</span>
        {l.verified ? (
          <span className="badge">موثّق ✓</span>
        ) : (
          <span className="badge badge-muted">لم يُوثّق بعد</span>
        )}
      </div>
      <div className="listing-actions">
        {l.phone ? <a className="btn btn-primary btn-small" href={`tel:${l.phone}`}>اتصل</a> : null}
        {!l.verified ? <a className="listing-claim" href={claim}>ده محلك؟ وثّقه</a> : null}
      </div>
    </div>
  );
}

export function ListingsSection({ items, serviceName, city }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>{serviceName} في {city}</h2>
          <p className="lead">
            المحلات اللي عليها &quot;لم يُوثّق بعد&quot; بياناتها من أهل البلد، ولسه مندوب جنبي مزارهاش. أول ما تتزار هتاخد علامة موثّق.
          </p>
        </div>
        {items.length ? (
          <div className="listings">
            {items.map((l) => <ListingCard key={l.id} l={l} />)}
          </div>
        ) : (
          <div className="card card-accent">
            <p className="lead">لسه مفيش محلات {serviceName} على جنبي في {city}. لو تعرف حد كويس، أو إنت صاحب المحل، سجّله.</p>
            <a href="/join/" className="btn btn-dark">سجّل محل</a>
          </div>
        )}
      </div>
    </section>
  );
}

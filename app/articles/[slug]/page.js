import { notFound } from 'next/navigation';
import { Page, PageHero, ListingsSection } from '../../components';
import { SITE, services } from '../../data';
import { listingsFor } from '../../listings';
import { getArticles, getArticle, formatDate } from '../../articles-lib';

export const dynamicParams = false;

export function generateStaticParams() {
  const all = getArticles();
  return all.length ? all.map((a) => ({ slug: a.slug })) : [{ slug: 'none' }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: `${a.title} | جنبي Ganbi`,
    description: a.description,
    alternates: { canonical: `/articles/${a.slug}/` },
    openGraph: { title: a.title, description: a.description, type: 'article', publishedTime: a.date },
  };
}

function Block({ b }) {
  if (b.type === 'h2') return <h2>{b.text}</h2>;
  if (b.type === 'ul') return <ul>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
  return <p>{b.text}</p>;
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const service = services.find((s) => s.slug === a.service);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: 'ar',
    mainEntityOfPage: `${SITE.url}/articles/${a.slug}/`,
    publisher: { '@type': 'Organization', name: 'Ganbi جنبي', logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-horizontal.png` } },
    about: { '@type': 'City', name: 'حوش عيسى، البحيرة' },
  };

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={`دليل ${SITE.city}`} title={a.title} lead={a.description} />
      <section className="section">
        <article className="container article">
          <p className="article-meta"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
          {a.body.map((b, i) => <Block b={b} key={i} />)}
          {service ? (
            <p>
              <a className="btn btn-primary" href={`/services/${service.slug}/`}>شوف {service.name} في {SITE.city} على جنبي</a>
            </p>
          ) : null}
        </article>
      </section>
      {service ? <ListingsSection items={listingsFor(service.slug)} serviceName={service.name} city={SITE.city} /> : null}
    </Page>
  );
}

import { Page, PageHero } from '../components';
import { SITE } from '../data';
import { getArticles, formatDate } from '../articles-lib';

export const metadata = {
  title: `دليل ${SITE.city}: مقالات عن الخدمات والمحلات | جنبي Ganbi`,
  description: `مقالات عن أفضل الخدمات والمحلات في ${SITE.city}: سباكين، كهربائية، مطاعم، جزارة، توصيل، وإزاي تختار صح.`,
  alternates: { canonical: '/articles/' },
};

export default function ArticlesIndex() {
  const items = getArticles();
  return (
    <Page>
      <PageHero eyebrow="مقالات" title={`دليل ${SITE.city}`} lead={`كل اللي محتاج تعرفه عن خدمات ومحلات ${SITE.city}.`} />
      <section className="section">
        <div className="container article-list">
          {items.map((a) => (
            <a className="article-card" key={a.slug} href={`/articles/${a.slug}/`}>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
              <time dateTime={a.date}>{formatDate(a.date)}</time>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}

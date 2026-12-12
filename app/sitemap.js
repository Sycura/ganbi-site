import { SITE, services } from './data';
import { getArticles } from './articles-lib';

export const dynamic = 'force-static';

export default function sitemap() {
  const now = new Date();
  const pages = ['', 'services/', 'articles/', 'join/', 'about/', 'terms/', 'privacy/'];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}/${p}`, lastModified: now, priority: p === '' ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${SITE.url}/services/${s.slug}/`, lastModified: now, priority: 0.8 })),
    ...getArticles().map((a) => ({ url: `${SITE.url}/articles/${a.slug}/`, lastModified: new Date(a.date), priority: 0.6 })),
  ];
}

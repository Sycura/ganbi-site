import fs from 'node:fs';
import path from 'node:path';

// كل مقال ملف JSON في content/articles. شوف ARTICLES.md للشكل.
const DIR = path.join(process.cwd(), 'content', 'articles');

export function getArticles() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug) {
  return getArticles().find((a) => a.slug === slug);
}

export function formatDate(d) {
  return new Date(`${d}T12:00:00`).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
}

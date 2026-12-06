import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '600', '700', '800'], display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://ganbi.app'),
  title: 'جنبي Ganbi | أي خدمة… جنبك',
  description:
    'جنبي بيوصّلك بأصحاب محلات وصنايعية موثوقين في منطقتك: سباك، كهربائي، ميكانيكي، مطاعم، مخابز، جزار، وتوصيل. كلهم متزارين على الطبيعة ومتقيّمين من جيرانك.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'جنبي Ganbi | أي خدمة… جنبك',
    description: 'أي خدمة تحتاجها، فيه حد جنبك يعملها. أصحاب محلات موثوقين في منطقتك.',
    url: 'https://ganbi.app',
    siteName: 'Ganbi جنبي',
    locale: 'ar_EG',
    type: 'website',
  },
};

export const viewport = { themeColor: '#EA5800' };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}

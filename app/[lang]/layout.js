// Оболонка сторінки для кожної мови: /uk/, /pl/, /en/
import '../fonts';
import '../globals.css';
import { DICTS, LANGS } from '@/lib/content';

// Збираємо рівно три сторінки, інших мов не буває
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = DICTS[lang];
  return {
    metadataBase: new URL('https://oleglogunov6.github.io'),
    title: t.meta.title,
    description: t.meta.description,
    // Сервіс вигаданий, тому просимо Google не показувати сайт у пошуку
    robots: { index: false, follow: false },
    alternates: {
      languages: { uk: '/autoplik/uk/', pl: '/autoplik/pl/', en: '/autoplik/en/' },
    },
  };
}

export const viewport = { themeColor: '#2b2f33' };

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}

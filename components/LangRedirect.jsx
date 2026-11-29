'use client';
// Головна адреса /autoplik/: відкриваємо сайт мовою браузера відвідувача.
// Поки це відбувається (або якщо JavaScript вимкнено) — показуємо вибір мови.
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DICTS, LANGS, LANG_LABELS } from '@/lib/content';
import Plate from './Plate';

function pickLang() {
  const wanted = navigator.languages || [navigator.language || ''];
  for (const code of wanted) {
    const short = code.toLowerCase().slice(0, 2);
    if (short === 'uk') return 'uk';
    if (short === 'pl') return 'pl';
    if (short === 'en') return 'en';
  }
  return 'pl'; // сервіс у Польщі, тому за замовчуванням польська
}

export default function LangRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/${pickLang()}/`);
  }, [router]);

  return (
    <main className="choose">
      <Plate size="big" />
      <ul className="choose__list">
        {LANGS.map((l) => (
          <li key={l}>
            <Link className="button button--ghost" href={`/${l}/`} hrefLang={l} lang={l}>
              {LANG_LABELS[l]} · {DICTS[l].choose}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

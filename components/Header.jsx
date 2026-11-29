// Шапка: логотип, перемикач мов, меню, телефон. Липка: залишається вгорі під час прокрутки.
import Link from 'next/link';
import { LANGS, LANG_LABELS, PHONE, PHONE_LINK } from '@/lib/content';
import Plate from './Plate';

export default function Header({ lang, t }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="site-header__brand">
          <a href="#top" aria-label="Autoplik">
            <Plate size="small" />
          </a>
          <nav className="lang" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <Link
                key={l}
                href={`/${l}/`}
                hrefLang={l}
                lang={l}
                className={`lang__link ${l === lang ? 'lang__link--current' : ''}`}
                aria-current={l === lang ? 'page' : undefined}
              >
                {LANG_LABELS[l]}
              </Link>
            ))}
          </nav>
        </div>
        <nav className="nav">
          <a className="nav__link" href="#calc">{t.nav.calc}</a>
          <a className="nav__link" href="#how">{t.nav.how}</a>
          <a className="nav__link" href="#booking">{t.nav.booking}</a>
          <a className="nav__link" href="#faq">{t.nav.faq}</a>
          <a className="nav__link" href="#contacts">{t.nav.contacts}</a>
        </nav>
        <a className="site-header__phone" href={PHONE_LINK}>{PHONE}</a>
      </div>
    </header>
  );
}

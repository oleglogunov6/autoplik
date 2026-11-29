// Головний екран: обіцянка, кнопки, переваги й талон з найближчим вільним часом
import NextSlot from './NextSlot';
import Plate from './Plate';

export default function Hero({ lang, t }) {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__main">
          <Plate size="big" />
          <h1 className="hero__title">{t.hero.title}</h1>
          <p className="hero__text">{t.hero.text}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#booking">{t.hero.book}</a>
            <a className="button button--ghost" href="#calc">{t.hero.calc}</a>
          </div>
          <ul className="hero__points">
            {t.hero.points.map((point) => (
              <li key={point} className="hero__point">{point}</li>
            ))}
          </ul>
        </div>
        <NextSlot lang={lang} />
      </div>
    </section>
  );
}

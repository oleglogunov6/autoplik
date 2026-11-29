// Як проходить ремонт: справжня послідовність, тому з номерами
export default function Steps({ t }) {
  return (
    <section className="section section--dark" id="how">
      <div className="container">
        <h2 className="section__title">{t.steps.title}</h2>
        <ol className="steps">
          {t.steps.items.map(([title, text], i) => (
            <li key={title} className="steps__item">
              <span className="steps__number" aria-hidden="true">{i + 1}</span>
              <h3 className="steps__title">{title}</h3>
              <p className="steps__text">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

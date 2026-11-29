// Питання й відповіді: <details> розкривається кліком без жодного JavaScript
export default function Faq({ t }) {
  return (
    <section className="section" id="faq">
      <div className="container">
        <h2 className="section__title">{t.faq.title}</h2>
        <div className="faq">
          {t.faq.items.map(([q, a]) => (
            <details key={q} className="faq__item">
              <summary className="faq__question">{q}</summary>
              <p className="faq__answer">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

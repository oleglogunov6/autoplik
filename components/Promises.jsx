// Наші правила: чому сервісу можна довіряти
export default function Promises({ t }) {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">{t.promises.title}</h2>
        <ul className="promises">
          {t.promises.items.map(([title, text]) => (
            <li key={title} className="promises__item">
              <h3 className="promises__title">{title}</h3>
              <p className="promises__text">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

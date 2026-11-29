'use client';
// Калькулятор: клієнт позначає послуги й тип авто, сума й час рахуються одразу
import { CAR_TYPES, DICTS, SERVICES } from '@/lib/content';
import { formatMinutes, priceFor, scrollToSection } from '@/lib/format';
import { useSelection } from './SelectionContext';

export default function Calculator({ lang }) {
  const t = DICTS[lang];
  const { services, toggleService, car, setCar } = useSelection();
  const factor = CAR_TYPES.find((c) => c.id === car).factor;

  const chosen = SERVICES.filter((s) => services.includes(s.id));
  const total = chosen.reduce((sum, s) => sum + priceFor(s.price, factor), 0);
  const minutes = chosen.reduce((sum, s) => sum + s.minutes, 0);

  return (
    <section className="section" id="calc">
      <div className="container">
        <h2 className="section__title">{t.calc.title}</h2>
        <p className="section__text">{t.calc.text}</p>

        <div className="calc">
          <ul className="calc__list">
            {SERVICES.map((s) => {
              const [name, note] = t.services[s.id];
              const checked = services.includes(s.id);
              return (
                <li key={s.id}>
                  <label className={`service ${checked ? 'service--checked' : ''}`}>
                    <input
                      type="checkbox"
                      className="service__check"
                      checked={checked}
                      onChange={() => toggleService(s.id)}
                    />
                    <span className="service__box" aria-hidden="true" />
                    <span className="service__text">
                      <span className="service__name">{name}</span>
                      <span className="service__note">
                        {note}, ≈ {formatMinutes(s.minutes, lang)}
                      </span>
                    </span>
                    <span className="service__price">
                      {t.calc.from} {priceFor(s.price, factor)} zł
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <aside className="summary" aria-live="polite">
            <fieldset className="segmented">
              <legend className="segmented__legend">{t.calc.carLabel}</legend>
              <div className="segmented__options">
                {CAR_TYPES.map((c) => (
                  <label key={c.id} className={`segmented__option ${car === c.id ? 'segmented__option--active' : ''}`}>
                    <input
                      type="radio"
                      name="car-type"
                      value={c.id}
                      checked={car === c.id}
                      onChange={() => setCar(c.id)}
                    />
                    {t.calc.cars[c.id]}
                  </label>
                ))}
              </div>
            </fieldset>

            {chosen.length > 0 ? (
              <dl className="summary__figures">
                <div>
                  <dt>{t.calc.total}</dt>
                  <dd className="summary__total">{t.calc.from} {total} zł</dd>
                </div>
                <div>
                  <dt>{t.calc.time}</dt>
                  <dd className="summary__time">≈ {formatMinutes(minutes, lang)}</dd>
                </div>
              </dl>
            ) : (
              <p className="summary__empty">{t.calc.empty}</p>
            )}

            <button
              type="button"
              className="button button--primary summary__button"
              disabled={chosen.length === 0}
              onClick={() => scrollToSection('booking')}
            >
              {t.calc.book}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

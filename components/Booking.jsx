'use client';
// Онлайн-запис у три кроки: день → година → контакти.
// Сервера немає, тому записи зберігаються в браузері (localStorage) — це демо.
import { useEffect, useRef, useState } from 'react';
import { DICTS, LOCALES, SERVICES } from '@/lib/content';
import { dayLabel } from '@/lib/format';
import { dateKey, formatHour, fromKey, slotsWithStatus, upcomingDays } from '@/lib/schedule';
import { useSelection } from './SelectionContext';
import { useNow } from './useNow';

const STORAGE_KEY = 'autoplik-bookings';

function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // приватне вікно або заблоковане сховище — просто не зберігаємо
  }
}

const EMPTY_FORM = { name: '', phone: '', car: '', plate: '', comment: '' };

export default function Booking({ lang }) {
  const t = DICTS[lang].booking;
  const names = DICTS[lang].services;
  const { services, toggleService, slot, setSlot } = useSelection();
  const now = useNow();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [bookings, setBookings] = useState([]);
  const [done, setDone] = useState(null);
  const doneRef = useRef(null);

  useEffect(() => setBookings(loadBookings()), []);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  // Коли людина виправляє поле, його помилка зникає одразу
  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  function toggleChip(id) {
    toggleService(id);
    if (errors.services) setErrors({ ...errors, services: undefined });
  }

  // Свої записи теж займають годину
  const mine = new Set(bookings.map((b) => `${b.key}:${b.hour}`));
  const days = now ? upcomingDays(now, 14) : [];
  const slots = now && slot ? slotsWithStatus(fromKey(slot.key), now) : [];

  function chooseDay(key) {
    setSlot({ key, hour: null });
    setErrors((e) => ({ ...e, slot: undefined }));
  }

  function chooseHour(hour) {
    setSlot({ key: slot.key, hour });
    setErrors((e) => ({ ...e, slot: undefined }));
  }

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = t.errName;
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 12) e.phone = t.errPhone;
    if (!slot || slot.hour == null) e.slot = t.errSlot;
    if (services.length === 0) e.services = t.errServices;
    return e;
  }

  function submit(event) {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      // ставимо курсор у перше поле з помилкою
      const first = ['slot', 'services', 'name', 'phone'].find((k) => e[k]);
      document.getElementById(`booking-${first}`)?.focus();
      return;
    }
    const id = `AP-${slot.key.slice(5).replace('-', '')}-${String(slot.hour).padStart(2, '0')}${Math.floor(10 + Math.random() * 90)}`;
    const booking = { id, key: slot.key, hour: slot.hour, services, ...form };
    const list = [...bookings, booking];
    setBookings(list);
    saveBookings(list);
    setDone(booking);
    setForm(EMPTY_FORM);
    setSlot(null);
  }

  function cancel(id) {
    const list = bookings.filter((b) => b.id !== id);
    setBookings(list);
    saveBookings(list);
    if (done?.id === id) setDone(null);
  }

  const when = (b) => (now ? `${dayLabel(b.key, now, lang)}, ${formatHour(b.hour)}` : formatHour(b.hour));
  const serviceList = (ids) => ids.map((id) => names[id][0]).join(', ');

  return (
    <section className="section section--white" id="booking">
      <div className="container">
        <h2 className="section__title">{t.title}</h2>
        <p className="section__text">{t.text}</p>

        {done ? (
          <div className="confirm">
            <h3 className="confirm__title" tabIndex={-1} ref={doneRef}>{t.doneTitle}</h3>
            <p className="confirm__when">{when(done)}</p>
            <p>{serviceList(done.services)}</p>
            <p className="confirm__text">{t.doneText(done.id)}</p>
            <button type="button" className="button button--dark" onClick={() => setDone(null)}>
              {t.again}
            </button>
          </div>
        ) : (
          <form className="booking" onSubmit={submit} noValidate>
            <fieldset className="booking__step">
              <legend className="booking__legend"><span>1</span> {t.stepDate}</legend>
              <div className="dates" id="booking-slot" tabIndex={-1}>
                {days.map((day) => {
                  const key = dateKey(day);
                  const closed = slotsWithStatus(day, now).length === 0;
                  const active = slot?.key === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`date ${active ? 'date--active' : ''}`}
                      disabled={closed}
                      aria-pressed={active}
                      onClick={() => chooseDay(key)}
                    >
                      <span className="date__weekday">
                        {new Intl.DateTimeFormat(LOCALES[lang], { weekday: 'short' }).format(day)}
                      </span>
                      <span className="date__day">{day.getDate()}</span>
                      <span className="date__month">
                        {closed ? t.dayOff : new Intl.DateTimeFormat(LOCALES[lang], { month: 'short' }).format(day)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="booking__step">
              <legend className="booking__legend"><span>2</span> {t.stepTime}</legend>
              {!slot && <p className="booking__hint">{t.pickDate}</p>}
              {slot && slots.every((s) => s.busy || mine.has(`${slot.key}:${s.hour}`)) && (
                <p className="booking__hint">{t.noSlots}</p>
              )}
              {slot && (
                <div className="slots">
                  {slots.map((s) => {
                    const taken = s.busy || mine.has(`${slot.key}:${s.hour}`);
                    const active = slot.hour === s.hour;
                    return (
                      <button
                        key={s.hour}
                        type="button"
                        className={`slot ${active ? 'slot--active' : ''}`}
                        disabled={taken}
                        aria-pressed={active}
                        onClick={() => chooseHour(s.hour)}
                      >
                        {formatHour(s.hour)}
                      </button>
                    );
                  })}
                </div>
              )}
              {errors.slot && <p className="field__error" role="alert">{errors.slot}</p>}
            </fieldset>

            <fieldset className="booking__step">
              <legend className="booking__legend"><span>3</span> {t.stepContacts}</legend>

              <div className="field field--wide">
                <span className="field__label">{t.services}</span>
                <div className="chips" id="booking-services" tabIndex={-1}>
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`chip ${services.includes(s.id) ? 'chip--active' : ''}`}
                      aria-pressed={services.includes(s.id)}
                      onClick={() => toggleChip(s.id)}
                    >
                      {names[s.id][0]}
                    </button>
                  ))}
                </div>
                {errors.services && <p className="field__error" role="alert">{errors.services}</p>}
              </div>

              <div className="booking__fields">
                <div className="field">
                  <label className="field__label" htmlFor="booking-name">{t.name}</label>
                  <input
                    id="booking-name"
                    className="field__input"
                    autoComplete="name"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  />
                  {errors.name && <p className="field__error" id="booking-name-error">{errors.name}</p>}
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="booking-phone">{t.phone}</label>
                  <input
                    id="booking-phone"
                    className="field__input"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+48"
                    value={form.phone}
                    onChange={update('phone')}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  />
                  {errors.phone && <p className="field__error" id="booking-phone-error">{errors.phone}</p>}
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="booking-car">{t.car}</label>
                  <input
                    id="booking-car"
                    className="field__input"
                    placeholder={t.carPlaceholder}
                    value={form.car}
                    onChange={update('car')}
                  />
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="booking-plate">{t.plate}</label>
                  <input
                    id="booking-plate"
                    className="field__input field__input--plate"
                    placeholder="WPI 12345"
                    value={form.plate}
                    onChange={update('plate')}
                  />
                </div>
                <div className="field field--wide">
                  <label className="field__label" htmlFor="booking-comment">{t.comment}</label>
                  <textarea
                    id="booking-comment"
                    className="field__input"
                    rows={3}
                    placeholder={t.commentPlaceholder}
                    value={form.comment}
                    onChange={update('comment')}
                  />
                </div>
              </div>
            </fieldset>

            <div className="booking__submit">
              <button type="submit" className="button button--primary button--large">
                {slot?.hour != null ? t.submitAt(when(slot)) : t.submit}
              </button>
              <p className="booking__demo">{t.demo}</p>
            </div>
          </form>
        )}

        {bookings.length > 0 && (
          <div className="mine">
            <h3 className="mine__title">{t.mine}</h3>
            <ul className="mine__list">
              {bookings.map((b) => (
                <li key={b.id} className="mine__item">
                  <span>
                    <strong>{when(b)}</strong> · {b.id}
                    <br />
                    <span className="mine__services">{serviceList(b.services)}</span>
                  </span>
                  <button type="button" className="mine__cancel" onClick={() => cancel(b.id)}>
                    {t.cancel}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

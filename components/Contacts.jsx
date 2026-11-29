// Контакти з живим статусом «відчинено / зачинено»
import { PHONE, PHONE_LINK } from '@/lib/content';
import OpenStatus from './OpenStatus';

export default function Contacts({ lang, t }) {
  const c = t.contacts;
  return (
    <section className="section section--dark" id="contacts">
      <div className="container">
        <h2 className="section__title">{c.title}</h2>
        <OpenStatus lang={lang} className="contacts__status" />
        <div className="contacts">
          <div>
            <h3 className="contacts__title">{c.address}</h3>
            <p className="contacts__text">{c.addressText.map((line) => <span key={line}>{line}<br /></span>)}</p>
          </div>
          <div>
            <h3 className="contacts__title">{c.hours}</h3>
            <p className="contacts__text">{c.hoursText.map((line) => <span key={line}>{line}<br /></span>)}</p>
          </div>
          <div>
            <h3 className="contacts__title">{c.phone}</h3>
            <p className="contacts__text"><a className="contacts__link" href={PHONE_LINK}>{PHONE}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Кнопки внизу екрана на телефоні: подзвонити або записатися — завжди під пальцем
import { PHONE_LINK } from '@/lib/content';

export default function StickyBar({ t }) {
  return (
    <div className="sticky-bar">
      <a className="button button--ghost sticky-bar__button" href={PHONE_LINK}>{t.sticky.call}</a>
      <a className="button button--primary sticky-bar__button" href="#booking">{t.sticky.book}</a>
    </div>
  );
}

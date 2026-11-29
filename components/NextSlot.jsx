'use client';
// Талон «Найближчий вільний час» на головному екрані
import { DICTS } from '@/lib/content';
import { dayLabel, scrollToSection } from '@/lib/format';
import { formatHour, nextFreeSlot } from '@/lib/schedule';
import OpenStatus from './OpenStatus';
import { useSelection } from './SelectionContext';
import { useNow } from './useNow';

export default function NextSlot({ lang }) {
  const t = DICTS[lang].hero;
  const { setSlot } = useSelection();
  const now = useNow();
  const slot = now ? nextFreeSlot(now) : null;

  return (
    <aside className="ticket" aria-live="polite">
      <p className="ticket__label">{t.slotLabel}</p>
      <div className="ticket__body">
        {!now && <p className="ticket__time">&nbsp;</p>}
        {now && slot && (
          <>
            <p className="ticket__time">
              {dayLabel(slot.key, now, lang)}, {formatHour(slot.hour)}
            </p>
            <button
              type="button"
              className="button button--primary ticket__button"
              onClick={() => {
                setSlot(slot);
                scrollToSection('booking');
              }}
            >
              {t.slotBook}
            </button>
          </>
        )}
        {now && !slot && <p>{t.slotNone}</p>}
        <OpenStatus lang={lang} className="ticket__status" />
      </div>
    </aside>
  );
}

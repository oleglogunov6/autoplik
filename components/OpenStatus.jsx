'use client';
// «Зараз відчинено / зачинено» за варшавським часом. Оновлюється щохвилини.
import { DICTS, LOCALES } from '@/lib/content';
import { formatHour, openStatus } from '@/lib/schedule';
import { useNow } from './useNow';

export default function OpenStatus({ lang, className = '' }) {
  const t = DICTS[lang].status;
  const now = useNow();
  if (!now) return <p className={`status ${className}`}>&nbsp;</p>;

  const s = openStatus(now);
  let text;
  if (s.open) text = t.open(formatHour(s.closesAt));
  else if (s.inDays === 0) text = t.closedToday(formatHour(s.opensAt));
  else if (s.inDays === 1) text = t.closedTomorrow(formatHour(s.opensAt));
  else {
    const day = new Date(now.getTime() + s.inDays * 86400000);
    const name = new Intl.DateTimeFormat(LOCALES[lang], { weekday: 'long', timeZone: 'Europe/Warsaw' }).format(day);
    text = t.closedLater(name, formatHour(s.opensAt));
  }

  return (
    <p className={`status ${s.open ? 'status--open' : 'status--closed'} ${className}`}>
      <span className="status__dot" aria-hidden="true" />
      {text}
    </p>
  );
}

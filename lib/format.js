// Дрібні функції для показу дат, часу й цін
import { DICTS, LOCALES } from './content';
import { dateKey, fromKey } from './schedule';

// «сьогодні», «завтра» або «середа, 2 грудня»
export function dayLabel(key, now, lang) {
  const t = DICTS[lang];
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  if (key === dateKey(now)) return t.days.today;
  if (key === dateKey(tomorrow)) return t.days.tomorrow;
  return new Intl.DateTimeFormat(LOCALES[lang], { weekday: 'long', day: 'numeric', month: 'long' }).format(fromKey(key));
}

// 130 хвилин → «2 год 10 хв»
export function formatMinutes(minutes, lang) {
  const t = DICTS[lang].calc;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h ? `${h} ${t.hour}` : '', m ? `${m} ${t.min}` : ''].filter(Boolean).join(' ');
}

// Ціна з урахуванням типу авто, округлена до 10 zł
export const priceFor = (price, factor) => Math.round((price * factor) / 10) * 10;

// Плавно прокрутити до розділу (або одразу, якщо людина вимкнула анімації)
export function scrollToSection(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

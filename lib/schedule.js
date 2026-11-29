// Розклад роботи сервісу і вільний час для запису.
// День тижня як у JavaScript: 0 = неділя, 1 = понеділок ... 6 = субота.
// [година відкриття, година закриття]; null — вихідний.
export const HOURS = {
  0: null,
  1: [8, 18],
  2: [8, 18],
  3: [8, 18],
  4: [8, 18],
  5: [8, 18],
  6: [9, 14],
};

// Години, на які можна записатися: від відкриття до години перед закриттям
export function slotsForDay(weekday) {
  const hours = HOURS[weekday];
  if (!hours) return [];
  const slots = [];
  for (let hour = hours[0]; hour < hours[1]; hour++) slots.push(hour);
  return slots;
}

// Дата у вигляді "2026-11-30" (без часових поясів)
export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Демо-«зайнятість»: без сервера ми не знаємо справжніх записів,
// тому частину годин позначаємо зайнятими за простою формулою.
// Для тієї самої дати й години результат завжди однаковий.
export function isBusy(key, hour) {
  let hash = 0;
  for (const char of `${key}:${hour}`) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash % 10 < 4;
}

// Найближчі дні, починаючи з сьогодні
export function upcomingDays(now, count = 14) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Array.from({ length: count }, (_, i) => {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    return day;
  });
}

// Години дня з позначкою, чи вони вільні. Сьогоднішні години, що вже минули, теж зайняті.
export function slotsWithStatus(date, now) {
  const key = dateKey(date);
  const isToday = key === dateKey(now);
  return slotsForDay(date.getDay()).map((hour) => ({
    hour,
    busy: isBusy(key, hour) || (isToday && hour <= now.getHours()),
  }));
}

export function nextFreeSlot(now) {
  for (const day of upcomingDays(now, 14)) {
    const slot = slotsWithStatus(day, now).find((s) => !s.busy);
    if (slot) return { key: dateKey(day), hour: slot.hour };
  }
  return null;
}

// «Зараз відчинено / зачинено» — завжди за варшавським часом, де б не був відвідувач
const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function openStatus(now) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type).value;
  const weekday = WEEKDAYS[get('weekday')];
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));

  const today = HOURS[weekday];
  if (today && minutes >= today[0] * 60 && minutes < today[1] * 60) {
    return { open: true, closesAt: today[1] };
  }
  for (let offset = 0; offset < 8; offset++) {
    const day = (weekday + offset) % 7;
    const hours = HOURS[day];
    if (!hours) continue;
    if (offset === 0 && minutes >= hours[0] * 60) continue;
    return { open: false, opensAt: hours[0], inDays: offset, weekday: day };
  }
  return { open: false };
}

export const formatHour = (hour) => `${hour}:00`;

'use client';
// Поточний час. На сервері під час збирання сайту часу «зараз» немає,
// тому спершу повертаємо null, а справжній час беремо вже в браузері.
import { useEffect, useState } from 'react';

export function useNow(refreshMs = 60000) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), refreshMs);
    return () => clearInterval(timer);
  }, [refreshMs]);
  return now;
}

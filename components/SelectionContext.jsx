'use client';
// Спільний «кошик» для калькулятора й онлайн-запису:
// що вибрав клієнт у калькуляторі, те одразу позначено у формі запису, і навпаки.
import { createContext, useContext, useState } from 'react';

const SelectionContext = createContext(null);

export function SelectionProvider({ children }) {
  const [services, setServices] = useState(['diagnostics', 'oil']);
  const [car, setCar] = useState('mid');
  const [slot, setSlot] = useState(null); // { key: '2026-12-01', hour: 10 }

  function toggleService(id) {
    setServices((list) => (list.includes(id) ? list.filter((s) => s !== id) : [...list, id]));
  }

  return (
    <SelectionContext.Provider value={{ services, setServices, toggleService, car, setCar, slot, setSlot }}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  return useContext(SelectionContext);
}

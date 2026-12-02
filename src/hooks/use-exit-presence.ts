import { useEffect, useState } from 'react';

// Mantiene a la vista el último valor mientras sale con su animación: cuando
// el valor pasa a null, sigue devolviendo el anterior con isLeaving en true
// durante `exitMs` y luego lo suelta.
export function useExitPresence<T>(value: T | null, exitMs: number) {
  const [kept, setKept] = useState<T | null>(value);

  // Un valor nuevo entra de inmediato (ajuste durante el render)
  if (value !== null && value !== kept) setKept(value);

  const isLeaving = value === null && kept !== null;

  useEffect(() => {
    if (!isLeaving) return;
    const timer = window.setTimeout(() => setKept(null), exitMs);
    return () => window.clearTimeout(timer);
  }, [isLeaving, exitMs]);

  return { shown: value ?? kept, isLeaving };
}

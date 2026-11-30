'use client';

import { useEffect, useState } from 'react';

// Cuenta desde cero hasta una cifra con decimales y signos («81,2%», «+27%»)
// cuando se activa. Con «reducir movimiento» muestra la cifra de una vez.
export function useWorkCountUp(
  value: string,
  isActive: boolean,
  duration = 900
) {
  const [text, setText] = useState(value);

  useEffect(() => {
    const match = value.match(/^([+-]?)(\d+(?:[.,]\d+)?)(.*)$/);
    const isReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let frameId = 0;
    // Todo cambio de texto va en un cuadro de animación, nunca en el efecto
    if (!match || isReduced) {
      frameId = requestAnimationFrame(() => setText(value));
      return () => cancelAnimationFrame(frameId);
    }
    const [, sign, digits, suffix] = match;
    const separator = digits.includes(',') ? ',' : '.';
    const target = Number(digits.replace(',', '.'));
    const decimals = (digits.split(separator)[1] ?? '').length;
    const format = (n: number) =>
      `${sign}${n.toFixed(decimals).replace('.', separator)}${suffix}`;
    const start = performance.now();
    const step = (now: number) => {
      if (!isActive) {
        setText(format(0));
        return;
      }
      const k = Math.min(1, (now - start) / duration);
      setText(format(target * (1 - (1 - k) ** 3)));
      if (k < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value, isActive, duration]);

  return text;
}

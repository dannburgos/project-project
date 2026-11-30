'use client';

import { useEffect, useRef } from 'react';

import { scrollPageTo, setPageScrollLocked } from '@/lib/page-scroll';

// Ancho desde el que se hace el cambio de vista (en celular todo baja)
const MIN_WIDTH = 900;
// Cuánto hay que bajar (o subir) dentro del tramo fijo para que cambie
const TRIGGER = 48;
// Tiempo en que el scroll queda quieto tras el cambio, para que la inercia
// de la rueda no se lleve la página al siguiente capítulo (ms)
const HOLD = 1100;

type StackStep = 'base' | 'front';

// Capítulo apilado en dos vistas. El titular y el escenario quedan fijos
// juntos; el scroll que llega desde arriba se detiene donde se ve el cuadro
// entero. Con otro scroll cambia a la hipótesis sin mover nada de lugar (la
// página se acomoda al final del tramo y el scroll se congela un momento),
// y hace falta otro scroll para seguir a Usuario. Al subir, vuelve igual.
export function useQuboStack() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const pin = root?.querySelector<HTMLElement>('.qb-stack__pin');
    if (!root || !pin) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let step: StackStep = 'base';
    let isActive = false;
    let isMoving = false;

    const setStep = (next: StackStep) => {
      step = next;
      root.dataset.step = next;
    };

    // El titular y el escenario se quedan quietos juntos: arriba de la
    // pantalla o, si no caben enteros, subidos lo justo para que se vea su
    // final (solo se recorta el aire de arriba del titular)
    const measure = () => {
      isActive = window.innerWidth >= MIN_WIDTH && !motionQuery.matches;
      root.dataset.live = String(isActive);
      const top = Math.min(0, window.innerHeight - pin.offsetHeight);
      root.style.setProperty('--qb-stack-top', `${top}px`);
    };

    // Inicio y final del tramo fijo, en coordenadas de la página
    const getRange = () => {
      const rootTop = root.getBoundingClientRect().top + window.scrollY;
      const top = Number.parseFloat(
        root.style.getPropertyValue('--qb-stack-top') || '0'
      );
      const start = rootTop - top;
      const end = rootTop + root.offsetHeight - pin.offsetHeight - top;
      return { start, end };
    };

    // Acomoda la página en un punto del tramo fijo (no se ve moverse nada) y
    // congela el scroll un momento, para que la inercia no siga de largo
    let holdId = 0;
    const settleAt = (top: number) => {
      isMoving = true;
      setPageScrollLocked(true);
      scrollPageTo(top, { duration: 0.4 });
      window.clearTimeout(holdId);
      holdId = window.setTimeout(() => {
        setPageScrollLocked(false);
        isMoving = false;
      }, HOLD);
    };

    // Primero hay que «llegar»: el scroll que viene desde arriba se detiene
    // justo donde se ve el cuadro entero. Desde ahí, otro scroll muestra la
    // hipótesis, y otro más sigue a Usuario.
    let hasArrived = false;

    const handleScroll = () => {
      if (!isActive || isMoving) return;
      const { start, end } = getRange();
      const y = window.scrollY;
      if (y < start - window.innerHeight * 0.5) hasArrived = false;
      if (y > end) hasArrived = true;

      if (step === 'base' && !hasArrived && y > start && y < end) {
        hasArrived = true;
        settleAt(start);
      } else if (
        step === 'base' &&
        hasArrived &&
        y > start + TRIGGER &&
        y < end
      ) {
        setStep('front');
        settleAt(end);
      } else if (step === 'front' && y < end - TRIGGER && y > start) {
        setStep('base');
        settleAt(start);
      } else if (y <= start) {
        setStep('base');
      } else if (y >= end) {
        setStep('front');
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(pin, { box: 'border-box' });
    setStep('base');
    measure();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measure);
    motionQuery.addEventListener('change', measure);
    return () => {
      window.clearTimeout(holdId);
      setPageScrollLocked(false);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measure);
      motionQuery.removeEventListener('change', measure);
    };
  }, []);

  return { ref };
}

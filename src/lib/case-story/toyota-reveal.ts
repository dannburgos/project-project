import { gsap } from 'gsap';

import { queryAll } from '@/lib/case-story/motion';
import { onEveryScroll } from '@/lib/case-story/toyota-mobile-motion';

// Entradas del caso: titulares, bloques y grupos. Arrancan apenas van a asomar
// y siguen la velocidad del scroll: bajando despacio se ven con su ritmo,
// bajando rápido se apuran, y lo que ya quedó arriba aparece completo. Se mide
// dónde está cada pieza en cada scroll, para que nada llegue tarde si la
// página cambia de alto

const EASE_OUT = 'power3.out';
const EASE_IN_OUT = 'power3.inOut';
const CLIP_BELOW = 'inset(0% 0% 100% 0%)';
const CLIP_OPEN = 'inset(-12% -4% -12% -4%)';
// Alturas de la pantalla (1 = borde de abajo)
const REVEAL_AT = 1.02;
const ACCENT_AT = 0.85;
// Segundos entre los bloques que entran a la vez
const RISE_STAGGER = 0.05;
// Ritmo según el scroll (pantallas por segundo): 1 es el normal
const MAX_RATE = 5;
const RATE_PER_SCREEN = 2;
// Pasado este rato sin scroll, se vuelve al ritmo normal
const IDLE_MS = 120;

type Reveal = {
  element: Element;
  tween: gsap.core.Tween;
  isRise?: boolean;
};

const clampRate = gsap.utils.clamp(1, MAX_RATE);

function createReveals(root: HTMLElement): Reveal[] {
  const masks = queryAll(root, '[data-ty-mask]').map(element => ({
    element,
    tween: gsap.fromTo(
      element,
      { yPercent: 32, clipPath: CLIP_BELOW },
      {
        yPercent: 0,
        clipPath: CLIP_OPEN,
        duration: 0.6,
        ease: EASE_IN_OUT,
        clearProps: 'clipPath',
        paused: true
      }
    )
  }));
  const rises = queryAll(root, '[data-ty-rise]').map(element => ({
    element,
    isRise: true,
    tween: gsap.fromTo(
      element,
      { autoAlpha: 0, y: 40 },
      { autoAlpha: 1, y: 0, duration: 0.55, ease: EASE_OUT, paused: true }
    )
  }));
  // Las piezas de un grupo llegan una tras otra, como carros que llegan a su
  // destino (principio de escalonado del manual)
  const groups = queryAll(root, '[data-ty-group]').flatMap(group => {
    const items = queryAll(group, '[data-ty-item]');
    if (items.length === 0) return [];
    const tween = gsap.from(items, {
      y: 32,
      autoAlpha: 0,
      duration: 0.5,
      ease: EASE_OUT,
      stagger: 0.05,
      paused: true
    });
    return [{ element: group, tween }];
  });
  return [...masks, ...rises, ...groups];
}

// Las palabras marcadas con data-ty-accent se ponen rojas de una, todas a la
// vez, cuando el titular llega a cierta altura de la pantalla. Si el lector
// sube de nuevo, vuelven a su color
function createAccents(root: HTMLElement) {
  return queryAll(root, '.ty-head').flatMap(head => {
    const words = queryAll(head, '[data-ty-accent]');
    if (words.length === 0) return [];
    const tween = gsap.to(words, {
      color: '#eb0a1e',
      duration: 0.25,
      ease: 'power1.out',
      paused: true
    });
    return [{ element: head, tween }];
  });
}

export function driveReveals(root: HTMLElement) {
  const pending = new Set<Reveal>(createReveals(root));
  const running = new Set<Reveal>();
  const accents = createAccents(root);
  let lastY = window.scrollY;
  let lastTime = performance.now();
  let rate = 1;
  let idle = 0;

  const setRate = (next: number) => {
    rate = next;
    // Los relevos hechos en CSS (textos de los pilares) usan el mismo ritmo
    root.style.setProperty('--ty-pace', (1 / next).toFixed(2));
  };

  const measureRate = () => {
    const now = performance.now();
    const distance = Math.abs(window.scrollY - lastY);
    const seconds = Math.min(now - lastTime, IDLE_MS) / 1000;
    lastY = window.scrollY;
    lastTime = now;
    if (distance === 0 || seconds === 0) return;
    const screens = distance / window.innerHeight / seconds;
    setRate(clampRate(screens * RATE_PER_SCREEN));
    window.clearTimeout(idle);
    idle = window.setTimeout(() => setRate(1), IDLE_MS);
  };

  const update = () => {
    measureRate();
    const height = window.innerHeight;
    let rising = 0;
    pending.forEach(reveal => {
      const { top, bottom } = reveal.element.getBoundingClientRect();
      if (top > height * REVEAL_AT) return;
      pending.delete(reveal);
      if (bottom < 0) {
        reveal.tween.progress(1);
        return;
      }
      if (reveal.isRise) reveal.tween.delay(rising++ * RISE_STAGGER);
      reveal.tween.timeScale(rate).restart(true);
      running.add(reveal);
    });
    // Lo que ya está entrando solo puede apurarse, nunca frenarse
    running.forEach(reveal => {
      if (reveal.tween.progress() === 1) running.delete(reveal);
      else if (reveal.element.getBoundingClientRect().bottom < 0) {
        reveal.tween.progress(1);
        running.delete(reveal);
      } else if (rate > reveal.tween.timeScale()) {
        reveal.tween.timeScale(rate);
      }
    });
    accents.forEach(({ element, tween }) => {
      tween.timeScale(rate);
      if (element.getBoundingClientRect().top <= height * ACCENT_AT) {
        tween.play();
      } else {
        tween.reverse();
      }
    });
  };

  const stop = onEveryScroll(update);
  return () => {
    stop();
    window.clearTimeout(idle);
    root.style.removeProperty('--ty-pace');
  };
}

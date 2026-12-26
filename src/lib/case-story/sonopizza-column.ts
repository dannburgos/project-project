import { gsap } from 'gsap';

import {
  STORY_JUMP_EVENT,
  STORY_PART_EVENT,
  announceSection,
  queryAll,
  watchCounterVisibility
} from '@/lib/case-story/motion';
import { setupJourneyRail } from '@/lib/case-story/sonopizza-journey-rail';
import { jumpPageTo } from '@/lib/page-scroll';

// Cada mitad de la franja: cubre la pantalla y se retira (como en computador)
const CURTAIN_SECONDS = 0.425;
// Lo que tiene que moverse el dedo para que cuente como deslizar
const SWIPE_PX = 8;
// Sin giros de rueda durante este rato, el siguiente es un gesto nuevo
const WHEEL_GAP_MS = 180;

// Entre la portada y el reto en celular el scroll no se queda a medias: un
// solo gesto pasa la franja naranja completa, cambia de pantalla por debajo y
// la destapa. Nada queda escondido esperando: el contenido solo se anima
// durante el paso, así que al llegar por el menú o recargando se ve entero
function setupChallengeStep(root: HTMLElement) {
  const cover = root.querySelector<HTMLElement>('.sono-cover');
  const view = root.querySelector<HTMLElement>('.sono-challenge');
  const curtain = root.querySelector<HTMLElement>('[data-challenge-curtain]');
  if (!cover || !view || !curtain) return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return () => {};

  const pieces = queryAll(
    view,
    '.sono-challenge__header, .sono-challenge__context, .sono-challenge__card'
  );
  let timeline: gsap.core.Timeline | null = null;
  let isBusy = false;
  let touchY: number | null = null;
  // El gesto que hizo el paso no sigue empujando la página al terminar
  let isGestureUsed = false;
  let lastWheelTime = 0;

  const play = (direction: 1 | -1) => {
    isBusy = true;
    const target = direction === 1 ? view : cover;
    timeline = gsap
      .timeline({
        onComplete: () => {
          isBusy = false;
          gsap.set([curtain, ...pieces], { clearProps: 'all' });
        }
      })
      .set(curtain, { display: 'block' })
      .fromTo(
        curtain,
        { yPercent: 101 * direction },
        { yPercent: 0, duration: CURTAIN_SECONDS, ease: 'power3.inOut' }
      )
      .add(() =>
        jumpPageTo(target.getBoundingClientRect().top + window.scrollY)
      );
    if (direction === 1) timeline.set(pieces, { y: 32, autoAlpha: 0 });
    timeline.to(curtain, {
      yPercent: -101 * direction,
      duration: CURTAIN_SECONDS,
      ease: 'power3.inOut'
    });
    if (direction === 1)
      timeline.to(
        pieces,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power3.out'
        },
        '-=0.25'
      );
  };

  // ¿Este movimiento es el paso entre la portada y el reto?
  const stepFor = (delta: number): 1 | -1 | null => {
    const coverTop = cover.getBoundingClientRect().top;
    const viewTop = view.getBoundingClientRect().top;
    const slack = window.innerHeight * 0.25;
    if (delta > 0 && coverTop > -slack && viewTop > slack) return 1;
    if (delta < 0 && Math.abs(viewTop) < slack) return -1;
    return null;
  };
  const isInMenu = (event: Event) =>
    (event.target as Element | null)?.closest?.('[data-counter]') != null;

  const handleTouchStart = (event: TouchEvent) => {
    touchY = event.touches[0]?.clientY ?? null;
    isGestureUsed = false;
  };
  const handleTouchMove = (event: TouchEvent) => {
    const y = event.touches[0]?.clientY;
    if (isBusy || isGestureUsed) {
      if (event.cancelable) event.preventDefault();
      return;
    }
    if (touchY === null || y === undefined || isInMenu(event)) return;
    const delta = touchY - y;
    const direction = stepFor(delta);
    if (direction === null) return;
    // Se frena desde el primer movimiento: después el navegador ya no deja
    if (event.cancelable) event.preventDefault();
    if (Math.abs(delta) < SWIPE_PX) return;
    isGestureUsed = true;
    play(direction);
  };
  const handleWheel = (event: WheelEvent) => {
    const now = performance.now();
    if (now - lastWheelTime > WHEEL_GAP_MS) isGestureUsed = false;
    lastWheelTime = now;
    const direction = isBusy || isGestureUsed ? null : stepFor(event.deltaY);
    if (!isBusy && !isGestureUsed && direction === null) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (direction === null) return;
    isGestureUsed = true;
    play(direction);
  };

  window.addEventListener('touchstart', handleTouchStart, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: false });
  window.addEventListener('wheel', handleWheel, {
    capture: true,
    passive: false
  });

  return () => {
    window.removeEventListener('touchstart', handleTouchStart);
    window.removeEventListener('touchmove', handleTouchMove);
    window.removeEventListener('wheel', handleWheel, { capture: true });
    timeline?.kill();
    gsap.set([curtain, ...pieces], { clearProps: 'all' });
  };
}

// Caso de Sonopizza en celular o con "reducir movimiento": las escenas van en
// columna (lo resuelve el CSS). El contador sigue la lectura y sus saltos
// bajan hasta la sección.
export function setupSonopizzaColumn(root: HTMLElement) {
  const views = queryAll(root, '[data-sono-view]');
  const pageTop = (element: Element) =>
    element.getBoundingClientRect().top + window.scrollY;

  // La sección es la de la escena que cruza la mitad de la pantalla. Se
  // observa lo que se ve de verdad: las posiciones medidas de antemano se
  // desfasan cuando algo cambia de alto (una tarjeta que se abre, una imagen
  // que carga)
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const view = entry.target as HTMLElement;
        announceSection(root, Number(view.dataset.section ?? 0));
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );
  views.forEach(view => sectionObserver.observe(view));
  const counterTrigger = watchCounterVisibility(root);
  const stopStep = setupChallengeStep(root);
  const stopJourneyRail = setupJourneyRail(root);

  const handleJump = (event: Event) => {
    const section = (event as CustomEvent<number>).detail;
    const target = views.find(view => Number(view.dataset.section) === section);
    if (target) window.scrollTo({ top: pageTop(target), behavior: 'smooth' });
  };
  root.addEventListener(STORY_JUMP_EVENT, handleJump);

  // Las píldoras del sistema de diseño (con "reducir movimiento" se ven
  // también en columna). La primera área es la portada
  const handlePart = (event: Event) => {
    const areas = queryAll(root, '[data-free-scroll-area]');
    const target = areas[(event as CustomEvent<number>).detail + 1];
    if (target) window.scrollTo({ top: pageTop(target) });
  };
  root.addEventListener(STORY_PART_EVENT, handlePart);

  return () => {
    root.removeEventListener(STORY_PART_EVENT, handlePart);
    root.removeEventListener(STORY_JUMP_EVENT, handleJump);
    sectionObserver.disconnect();
    counterTrigger.kill();
    stopStep();
    stopJourneyRail();
    root.removeAttribute('data-counter-hidden');
  };
}

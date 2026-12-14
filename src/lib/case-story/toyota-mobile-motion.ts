import { gsap } from 'gsap';

import { queryAll } from '@/lib/case-story/motion';

// Movimiento que solo existe en celular. Se mide dónde está cada bloque en
// cada scroll (y no con ScrollTrigger) porque arriba hay bloques que cambian
// de alto y desfasaban las posiciones

const MOBILE_QUERY = '(max-width: 767px)';
// Cortina de la franja de foto: se abre mientras la franja sube y queda
// abierta, con la palabra a la vista, al llegar a la mitad de la pantalla
const CURTAIN_START = 0.9;
const CURTAIN_END = 0.48;
// Pilares: desde qué altura de la pantalla empieza a subir la foto hacia la
// palabra, y desde qué punto de esa llegada aparece el primer texto
const STACK_ENTER_START = 0.7;
const STACK_CAPTION_FROM = 0.85;
// Aire entre el titular y el borde de arriba de la foto
const STACK_HEAD_GAP = 8;
// La foto se mueve sola, con inercia: sigue bajando un momento después de que
// el scroll para. Empieza con un acercamiento que se va soltando
const PHOTO_GLIDE = 0.9;
const PHOTO_ZOOM = 0.1;
// Cuánto sigue moviéndose al soltarse el bloque, en pantallas
const PHOTO_TAIL = 0.3;
// Lista de pasos: la línea empieza a dibujarse cuando la lista asoma y está
// entera en cuanto el último cuadro entra en pantalla
const STEPS_START = 0.9;
const STEPS_END = 0.94;

const clamp = gsap.utils.clamp(0, 1);

export function onEveryScroll(update: () => void) {
  let frame = 0;
  const schedule = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

// Capítulos que en celular cambian de mundo: el CSS pone los colores y esto
// le avisa al encabezado y al índice qué superficie tienen debajo
export function applyMobileWorlds(root: HTMLElement) {
  const chapters = queryAll(root, '[data-ty-mobile-world]');
  const mobile = window.matchMedia(MOBILE_QUERY);
  const apply = () => {
    chapters.forEach(chapter => {
      const { tyMobileWorld, tyDesktopWorld } = chapter.dataset;
      const world = mobile.matches ? tyMobileWorld : tyDesktopWorld;
      if (!world) return;
      chapter.dataset.tyWorld = world;
      chapter.dataset.surface = world;
    });
  };
  apply();
  mobile.addEventListener('change', apply);
  return () => mobile.removeEventListener('change', apply);
}

export function openCurtains(root: HTMLElement) {
  const curtains = queryAll(root, '.ty-opener__curtain');
  const ease = gsap.parseEase('power2.inOut');
  return onEveryScroll(() => {
    const height = window.innerHeight;
    curtains.forEach(curtain => {
      const { top } = curtain.getBoundingClientRect();
      const progress = clamp(
        (height * CURTAIN_START - top) /
          (height * (CURTAIN_START - CURTAIN_END))
      );
      curtain.style.setProperty('--slide', String(ease(progress)));
    });
  });
}

export function driveMobileSteps(root: HTMLElement) {
  const lines = queryAll(root, '.ty-steps--large [data-ty-line]');
  const mobile = window.matchMedia(MOBILE_QUERY);
  return onEveryScroll(() => {
    if (!mobile.matches) return;
    const height = window.innerHeight;
    lines.forEach(line => {
      const list = line.parentElement;
      if (!list) return;
      const { top, height: listHeight } = list.getBoundingClientRect();
      const travel = height * (STEPS_START - STEPS_END) + listHeight;
      const progress = clamp((height * STEPS_START - top) / travel);
      line.style.setProperty('--draw', String(progress));
    });
  });
}

// Capas de la estrategia: sin línea al lado, el borde de cada tarjeta se va
// poniendo rojo de arriba a abajo (--lit) mientras entra en pantalla
export function driveMobileLayers(root: HTMLElement) {
  const cards = queryAll(root, '.ty-layers__item');
  const mobile = window.matchMedia(MOBILE_QUERY);
  return onEveryScroll(() => {
    if (!mobile.matches) return;
    const start = window.innerHeight * STEPS_START;
    cards.forEach(card => {
      const { top, height } = card.getBoundingClientRect();
      card.style.setProperty('--lit', String(clamp((start - top) / height)));
    });
  });
}

// Los tres pilares: la foto sube y se mete bajo la palabra, el bloque queda
// fijo y, con el scroll, la foto baja por dentro y los textos se relevan.
// data-pinned enciende ese armado en el CSS (sin él, todo va en columna).
// --cut es lo que se recorta de la foto por arriba (empieza bajo la palabra y
// crece hasta el borde de la pantalla), --progress su recorrido y --zoom el
// acercamiento; los dos últimos van aparte de los pilares, sin saltos
export function driveMobileStack(root: HTMLElement) {
  const stacks = queryAll(root, '.ty-stack');
  const mobile = window.matchMedia(MOBILE_QUERY);
  const ease = gsap.parseEase('power2.out');
  const update = () => {
    stacks.forEach(stack => {
      const body = stack.querySelector<HTMLElement>('.ty-stack__body');
      const frame = stack.querySelector<HTMLElement>('.ty-stack__frame');
      const pin = stack.querySelector<HTMLElement>('.ty-stack__pin');
      const word = stack.querySelector<HTMLElement>('.ty-stack__word');
      const head = stack.querySelector('.ty-stack__head');
      const cards = queryAll(stack, '.ty-stack__card');
      if (!body || !frame || !pin || !word) return;
      if (!mobile.matches) {
        if (!stack.hasAttribute('data-pinned')) return;
        stack.removeAttribute('data-pinned');
        gsap.killTweensOf(frame);
        frame.style.removeProperty('--cut');
        frame.style.removeProperty('--zoom');
        cards.forEach(card => {
          card.removeAttribute('data-active');
          card.removeAttribute('data-past');
        });
        return;
      }
      stack.setAttribute('data-pinned', '');
      const height = window.innerHeight;
      const { top, height: bodyHeight } = body.getBoundingClientRect();
      const enter = ease(
        clamp((height * STACK_ENTER_START - top) / (height * STACK_ENTER_START))
      );
      // Lo que se recorre con el bloque fijo
      const run = bodyHeight - pin.offsetHeight;
      const progress = clamp(-top / run);
      const active = Math.min(
        cards.length - 1,
        Math.floor(progress * cards.length)
      );
      // Al llegar la foto asoma bajo la palabra; nunca tapa el titular
      const arriving = (1 - enter) * (word.offsetTop + word.offsetHeight);
      const underHead = head
        ? head.getBoundingClientRect().bottom +
          STACK_HEAD_GAP -
          pin.getBoundingClientRect().top
        : 0;
      const cut = Math.max(0, arriving, underHead);
      frame.style.setProperty('--cut', `${Math.round(cut)}px`);
      // Recorrido de la foto: desde que asoma hasta un poco después de que
      // el bloque se suelta
      const arrival = height * STACK_ENTER_START;
      const travel = clamp(
        (arrival - top) / (arrival + run + height * PHOTO_TAIL)
      );
      gsap.to(frame, {
        '--progress': travel,
        '--zoom': 1 + PHOTO_ZOOM * (1 - travel),
        duration: PHOTO_GLIDE,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      cards.forEach((card, index) => {
        card.toggleAttribute(
          'data-active',
          index === active && enter >= STACK_CAPTION_FROM
        );
        card.toggleAttribute('data-past', index < active);
      });
    });
  };
  return onEveryScroll(update);
}

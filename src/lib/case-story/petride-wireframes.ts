import { gsap } from 'gsap';

import { queryAll } from '@/lib/case-story/motion';

// Una hoja entera se dibuja en 1,9 segundos: cada trazo tarda
// STROKE_TIME y los comienzos se reparten en STAGGER_TIME, en el orden en que
// están en la pantalla (del celular hacia abajo)
const STROKE_TIME = 0.6;
const STAGGER_TIME = 1.3;

// Wireframes a lápiz: al llegar cada hoja a la vista, sus trazos se dibujan
// de punta a punta. Antes de llegar las hojas quedan en blanco
export function drawWireframes(root: HTMLElement) {
  const context = gsap.context(() => {
    queryAll(root, '[data-wire-sheet]').forEach(sheet => {
      gsap.fromTo(
        queryAll(sheet, '[data-wire-stroke]'),
        // La opacidad esconde el puntico que deja la punta redonda del trazo
        // cuando todavía no se ha dibujado nada
        { strokeDashoffset: 1, opacity: 0 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: STROKE_TIME,
          ease: 'power1.out',
          stagger: { amount: STAGGER_TIME },
          scrollTrigger: { trigger: sheet, start: 'top 85%', once: true }
        }
      );
    });
  }, root);

  return () => context.revert();
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { queryAll } from '@/lib/case-story/motion';

const RAIL_MEDIA =
  '(max-width: 899px) and (prefers-reduced-motion: no-preference)';
// La punta de la línea va a esta altura de la pantalla
const RAIL_TIP = 'top 70%';
const RAIL_END = 'bottom 70%';
// Del borde de cada tarjeta al centro de su número
const DOT_CENTER_PX = 29;

// Journey en celular: la línea vertical crece con el scroll (y se recoge al
// subir) y el número de cada etapa se rellena cuando la línea llega
export function setupJourneyRail(root: HTMLElement) {
  const list = root.querySelector<HTMLElement>('.sono-journey__stages');
  const fill = root.querySelector<HTMLElement>('[data-journey-rail]');
  if (!list || !fill) return () => {};
  const stages = queryAll(list, '[data-journey-stage]');
  const media = gsap.matchMedia();

  media.add(RAIL_MEDIA, () => {
    const paint = (progress: number) => {
      const reach = progress * list.offsetHeight;
      gsap.set(fill, { scaleY: progress });
      stages.forEach(stage =>
        stage.toggleAttribute(
          'data-reached',
          reach >= stage.offsetTop + DOT_CENTER_PX
        )
      );
    };
    list.toggleAttribute('data-growing', true);
    const trigger = ScrollTrigger.create({
      trigger: list,
      start: RAIL_TIP,
      end: RAIL_END,
      onUpdate: self => paint(self.progress),
      onRefresh: self => paint(self.progress)
    });
    paint(trigger.progress);

    return () => {
      trigger.kill();
      list.removeAttribute('data-growing');
      stages.forEach(stage => stage.removeAttribute('data-reached'));
      gsap.set(fill, { clearProps: 'all' });
    };
  });

  return () => media.revert();
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { queryAll } from '@/lib/case-story/motion';

// Desplegables en celular (benchmark y sistema de diseño): se abren y se
// cierran con movimiento. En el benchmark solo hay uno abierto: al abrir otro,
// el anterior se recoge a la vez, con la misma duración y la misma curva, para
// que la lista se acomode en un solo gesto. En el sistema de diseño cada
// categoría se abre y se cierra por su cuenta, y el encabezado tocado se queda
// en su sitio mientras su panel se mueve; su contenido no aparece ni se
// desvanece: ya está ahí y el panel solo se pliega. Si se toca a mitad de camino, sigue
// desde donde iba. Sin animación, el desplegable nativo funciona igual.
const ACCORDION_TIME = 0.55;
const ACCORDION_EASE = 'power3.inOut';
// Dónde queda el encabezado que se abre, bajo el menú del sitio
const ACCORDION_TOP = 96;

type AccordionConfig = {
  item: string;
  summary: string;
  panel: string;
  row: string;
  logo?: string;
  // Aire sobre el contenido abierto, igual al de su CSS
  padding: number;
  // Las categorías largas se acomodan en su encabezado al abrirse
  shouldFollow?: boolean;
  // Abrir uno cierra el que estaba abierto
  isExclusive: boolean;
  // Las filas suben una tras otra al abrir y se desvanecen al cerrar
  shouldAnimateRows: boolean;
};

export const BENCHMARK_ACCORDION: AccordionConfig = {
  item: '.pet-benchlist__item',
  summary: '.pet-benchlist__summary',
  panel: '.pet-benchlist__cells',
  row: '.pet-benchlist__cell',
  logo: '.pet-bench__logo',
  padding: 16,
  isExclusive: true,
  shouldAnimateRows: true
};

export const DESIGN_SYSTEM_ACCORDION: AccordionConfig = {
  item: '.pet-ds__block',
  summary: '.pet-ds__summary',
  panel: '.pet-ds__panel',
  row: '.pet-ds__sheet',
  padding: 0,
  shouldFollow: true,
  isExclusive: false,
  shouldAnimateRows: false
};

export function animateAccordion(root: HTMLElement, config: AccordionConfig) {
  const items = queryAll<HTMLDetailsElement>(root, config.item);
  if (!items.length) return () => {};

  // El atributo name hace que el navegador cierre el otro de golpe: mientras
  // hay animación, de la exclusividad se encarga este código
  const groupName = items[0].getAttribute('name');
  items.forEach(item => item.removeAttribute('name'));

  const partsOf = (item: HTMLDetailsElement) => {
    const cells = item.querySelector<HTMLElement>(config.panel);
    if (!cells) return null;
    return {
      cells,
      rows: queryAll(cells, config.row),
      logos: config.logo ? queryAll(cells, config.logo) : []
    };
  };

  const open = (item: HTMLDetailsElement) => {
    const parts = partsOf(item);
    if (!parts) return;
    const { cells, rows, logos } = parts;
    gsap.killTweensOf([cells, ...rows, ...logos]);
    const wasOpen = item.open;
    const from = {
      height: wasOpen ? cells.offsetHeight : 0,
      paddingTop: wasOpen ? Number(gsap.getProperty(cells, 'paddingTop')) : 0
    };
    item.dataset.expanded = 'true';
    item.open = true;
    gsap.set(cells, { clearProps: 'height,paddingTop' });
    const fullHeight = cells.offsetHeight;
    gsap.set(rows, { clearProps: 'transform,opacity,visibility' });
    gsap.set(cells, { overflow: 'hidden' });
    gsap.fromTo(cells, from, {
      height: fullHeight,
      paddingTop: config.padding,
      duration: ACCORDION_TIME,
      ease: ACCORDION_EASE,
      clearProps: 'height,paddingTop,overflow',
      onComplete: () => ScrollTrigger.refresh()
    });
    if (!config.shouldAnimateRows) return;
    gsap.from(rows, {
      y: 20,
      autoAlpha: 0,
      duration: 0.5,
      stagger: 0.06,
      delay: 0.14,
      ease: 'back.out(1.6)',
      clearProps: 'transform,opacity,visibility'
    });
    if (!logos.length) return;
    gsap.from(logos, {
      scale: 0.6,
      rotate: -12,
      duration: 0.55,
      stagger: 0.06,
      delay: 0.16,
      ease: 'back.out(2.4)',
      clearProps: 'transform'
    });
  };

  const close = (item: HTMLDetailsElement, shouldRefresh: boolean) => {
    const parts = partsOf(item);
    if (!parts || !item.open) return;
    const { cells, rows, logos } = parts;
    gsap.killTweensOf([cells, ...rows, ...logos]);
    item.dataset.expanded = 'false';
    gsap.set(cells, { overflow: 'hidden' });
    if (config.shouldAnimateRows)
      gsap.to(rows, {
        y: -10,
        autoAlpha: 0,
        duration: 0.28,
        stagger: { each: 0.04, from: 'end' },
        ease: 'power2.in'
      });
    gsap.to(cells, {
      height: 0,
      paddingTop: 0,
      duration: ACCORDION_TIME,
      ease: ACCORDION_EASE,
      onComplete: () => {
        item.open = false;
        gsap.set(cells, { clearProps: 'height,paddingTop,overflow' });
        gsap.set(rows, { clearProps: 'transform,opacity,visibility' });
        if (shouldRefresh) ScrollTrigger.refresh();
      }
    });
  };

  // Mientras los paneles cambian de alto, la página acompaña al encabezado
  // tocado para que no se pierda de vista. Con exclusividad sube bajo el menú;
  // sin ella se queda donde estaba, y solo baja si estaba tapado por el menú.
  // El anclaje del navegador se apaga mientras tanto para no pelear con él
  let followTween: gsap.core.Tween | undefined;
  const page = document.documentElement;
  const follow = (summary: HTMLElement) => {
    followTween?.kill();
    const start = summary.getBoundingClientRect().top;
    const end = config.isExclusive
      ? ACCORDION_TOP
      : Math.max(start, ACCORDION_TOP);
    const progress = { value: 0 };
    gsap.set(page, { overflowAnchor: 'none' });
    followTween = gsap.to(progress, {
      value: 1,
      duration: ACCORDION_TIME,
      ease: ACCORDION_EASE,
      onComplete: () => {
        gsap.set(page, { clearProps: 'overflowAnchor' });
      },
      onUpdate: () => {
        const target = start + (end - start) * progress.value;
        window.scrollBy({
          top: summary.getBoundingClientRect().top - target,
          behavior: 'instant'
        });
      }
    });
  };

  const handleClick = (event: Event) => {
    // En pantallas grandes el sistema de diseño no se pliega
    if (event.defaultPrevented) return;
    const summary = (event.target as Element).closest<HTMLElement>(
      config.summary
    );
    const item = summary?.parentElement as HTMLDetailsElement | null;
    if (!summary || !item || !items.includes(item)) return;
    event.preventDefault();
    if (item.dataset.expanded === 'true') {
      close(item, true);
      if (config.shouldFollow) follow(summary);
      return;
    }
    // La página se recalcula una sola vez, cuando termina de abrir el nuevo
    if (config.isExclusive)
      items
        .filter(other => other !== item)
        .forEach(other => close(other, false));
    open(item);
    if (config.shouldFollow) follow(summary);
  };

  root.addEventListener('click', handleClick);
  return () => {
    root.removeEventListener('click', handleClick);
    followTween?.kill();
    gsap.set(page, { clearProps: 'overflowAnchor' });
    items.forEach(item => {
      const parts = partsOf(item);
      if (parts)
        gsap.killTweensOf([parts.cells, ...parts.rows, ...parts.logos]);
      if (groupName) item.setAttribute('name', groupName);
    });
  };
}

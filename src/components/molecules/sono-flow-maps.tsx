'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { SonoArrowMarker } from '@/components/atoms/sono-arrow-marker';
import { SonoFlowChart } from '@/components/molecules/sono-flow-chart';
import { SonoSlideNav } from '@/components/molecules/sono-slide-nav';
import type {
  SonoFlowNodeKind,
  SonopizzaStory
} from '@/content/sonopizza-story.types';
import { useSonoSlides } from '@/hooks/use-sono-slides';
import { FLOW_SLIDES_MOTION } from '@/lib/case-story/sonopizza-flows';
import { cn } from '@/lib/utils';
import { formatSlidePanelId } from '@/utils/slide-ids.util';

// Prefijo de los ids de pestañas y diagramas
const ID_PREFIX = 'sono-flow';

const NODE_KIND_CLASS: Record<SonoFlowNodeKind, string> = {
  start: 'sono-flowmap__node--start',
  step: 'sono-flowmap__node--step',
  decision: 'sono-flowmap__node--decision',
  alt: 'sono-flowmap__node--alt',
  end: 'sono-flowmap__node--end'
};

// Lo que dura el despliegue de una tarjeta (el mismo tiempo que su
// transición en CSS)
const TOGGLE_MS = 550;

// Distancia desde arriba a la que queda el encabezado de la tarjeta que se
// abre, para que no lo tape la barra fija con el logo y el menú
const OPEN_TOP_OFFSET = 96;

// La misma curva que usa el CSS (cubic-bezier(0.33, 1, 0.68, 1)), para que el
// scroll y el alto de las tarjetas avancen juntos y la corrección sea mínima
const easeOut = (t: number) => 1 - (1 - t) ** 3;

// Mueve el scroll cuadro a cuadro para que el encabezado de la tarjeta tocada
// vaya de donde estaba a su lugar final, sin importar que otra tarjeta se
// cierre por encima y cambie la altura. Al abrir, el encabezado sube hasta
// quedar visible arriba; al cerrar, se queda donde está
function glideToCard(card: HTMLElement | null, isOpening: boolean) {
  if (!card) return;
  const startTop = card.getBoundingClientRect().top;
  const endTop = isOpening ? OPEN_TOP_OFFSET : startTop;
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / TOGGLE_MS, 1);
    const wanted = reduceMotion
      ? endTop
      : startTop + (endTop - startTop) * easeOut(progress);
    const delta = card.getBoundingClientRect().top - wanted;
    if (Math.abs(delta) > 0.5) {
      window.scrollBy({ top: delta, behavior: 'instant' });
    }
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

type SonoFlowMapsProps = {
  flows: SonopizzaStory['flows'];
};

// Flujos principales de Sonopizza: un diagrama por flujo, uno encima de
// otro (en celular, tarjetas que se despliegan de a una). Al entrar a la escena se revela el primero (lo anima el escenario) y los
// demás se ven con las flechas o las pestañas; el scroll sigue a la escena
// siguiente. El cambio entre flujos lo arma useSonoSlides con
// FLOW_SLIDES_MOTION.
export function SonoFlowMaps({ flows }: SonoFlowMapsProps) {
  const { ref, current, goTo, handleNext, handlePrevious, handleNavKeyDown } =
    useSonoSlides<HTMLDivElement>(flows.items.length, FLOW_SLIDES_MOTION);

  // En celular cada flujo es una tarjeta que se despliega; solo uno abierto a
  // la vez, y ninguno al entrar, para que el scroll siga libre
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isFirstRender = useRef(true);

  // Al abrir o cerrar cambia el alto de la página: se recalculan los puntos
  // del scroll que usa el resto de la columna
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // Se espera a que termine la animación de alto
    const timer = setTimeout(() => ScrollTrigger.refresh(), TOGGLE_MS + 50);
    return () => clearTimeout(timer);
  }, [openIndex]);

  const handleToggle = (index: number, button: HTMLElement) => {
    glideToCard(
      button.closest<HTMLElement>('.sono-flowmap'),
      openIndex !== index
    );
    setOpenIndex(open => (open === index ? null : index));
  };

  return (
    <div ref={ref} className="sono-flowmaps__body">
      <div className="sono-flowmaps__head" data-sono-in="0">
        <h2 className="sono-display sono-display--md">{flows.title}</h2>
        <p className="sono-flowmaps__lead">{flows.lead}</p>
        <SonoSlideNav
          idPrefix={ID_PREFIX}
          titles={flows.items.map(flow => flow.title)}
          current={current}
          label={flows.navLabel}
          previousLabel={flows.previousLabel}
          nextLabel={flows.nextLabel}
          isDark
          onSelect={goTo}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onKeyDown={handleNavKeyDown}
        />
      </div>
      <div className="sono-flowmaps__stage">
        {flows.items.map((flow, index) => {
          const isOpen = openIndex === index;
          return (
            <section
              key={flow.number}
              id={formatSlidePanelId(ID_PREFIX, index)}
              className="sono-flowmap"
              aria-labelledby={`${ID_PREFIX}-title-${index}`}
              data-flow-map={index}
              data-open={openIndex === index ? '' : undefined}
            >
              <div className="sono-flowmap__intro" data-flow-intro>
                <span className="sono-flowmap__number">{flow.number}</span>
                <div>
                  <h3
                    id={`${ID_PREFIX}-title-${index}`}
                    className="sono-flowmap__title"
                  >
                    {flow.title}
                  </h3>
                  <p className="sono-flowmap__goal">{flow.goal}</p>
                </div>
                <button
                  type="button"
                  className="sono-flowmap__toggle"
                  aria-expanded={isOpen}
                  aria-controls={`${ID_PREFIX}-body-${index}`}
                  aria-label={`${isOpen ? flows.closeLabel : flows.openLabel} ${flow.title}`}
                  onClick={event => handleToggle(index, event.currentTarget)}
                >
                  {isOpen ? (
                    <Minus aria-hidden="true" />
                  ) : (
                    <Plus aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="sono-flowmap__canvas">
                <svg
                  className="sono-flowmap__lines"
                  viewBox="0 0 1400 520"
                  aria-hidden="true"
                  data-flow-lines
                >
                  <defs>
                    <SonoArrowMarker id={`${ID_PREFIX}-arrow-${index}`} />
                    <SonoArrowMarker
                      id={`${ID_PREFIX}-arrow-alt-${index}`}
                      className="sono-flowmap__arrow--alt"
                    />
                  </defs>
                  {flow.map.edges.map(edge => (
                    <g key={edge.path}>
                      <path
                        className={cn(
                          'sono-flowmap__edge',
                          edge.isAlt && 'sono-flowmap__edge--alt'
                        )}
                        d={edge.path}
                        markerEnd={
                          edge.isAlt
                            ? `url(#${ID_PREFIX}-arrow-alt-${index})`
                            : `url(#${ID_PREFIX}-arrow-${index})`
                        }
                      />
                      {edge.label && (
                        <text
                          className="sono-flowmap__edge-label"
                          x={edge.labelX}
                          y={edge.labelY}
                        >
                          {edge.label}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
                <ol className="sono-flowmap__nodes">
                  {flow.map.nodes.map(node => (
                    <li
                      key={node.label}
                      className="sono-flowmap__spot"
                      data-flow-spot
                      data-x={node.x}
                      data-y={node.y}
                      data-w={node.width}
                    >
                      <span
                        className={cn(
                          'sono-flowmap__node',
                          NODE_KIND_CLASS[node.kind]
                        )}
                        data-flow-node
                      >
                        <span className="sono-flowmap__label">
                          {node.label}
                        </span>
                        {node.detail && (
                          <span className="sono-flowmap__detail">
                            {node.detail}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="sono-flowmap__body" inert={!isOpen}>
                <SonoFlowChart
                  id={`${ID_PREFIX}-body-${index}`}
                  nodes={flow.map.nodes}
                />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

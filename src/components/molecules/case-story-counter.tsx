'use client';

import { EllipsisVertical } from 'lucide-react';

import { siteContent } from '@/content/site';
import { useCaseStoryCounter } from '@/hooks/use-case-story-counter';
import { cn } from '@/lib/utils';

type CaseStoryCounterProps = {
  sections: readonly string[];
  // Número de la primera sección: 1 en Planti; 0 en Sonopizza, donde la
  // portada es la 00 y cada módulo lleva su número del caso (01 · El reto)
  firstNumber?: number;
  // En celular, en vez de la barra de arriba: un óvalo con tres puntos abajo a
  // la derecha que abre las secciones
  mobileMenu?: 'bar' | 'dots';
};

// Navegación del recorrido. En computador: siete cuadrados sobre la línea de
// arriba (la actual rellena, las vistas tenues y la línea pintada hasta la
// actual); al pasar el cursor dicen su nombre y al tocarlos saltan. Al final
// de la fila, el nombre de la sección actual. En celular: el contador de
// abajo, que al tocarlo deja saltar a cualquiera.
export function CaseStoryCounter({
  sections,
  firstNumber = 1,
  mobileMenu = 'bar'
}: CaseStoryCounterProps) {
  const formatNumber = (index: number) =>
    String(index + firstNumber).padStart(2, '0');
  const { ref, section, isOpen, handleToggle, handleJump } =
    useCaseStoryCounter();

  return (
    <div
      ref={ref}
      className={cn(
        'case-story__counter',
        mobileMenu === 'dots' && 'case-story__counter--dots'
      )}
      data-counter
    >
      <nav
        className="case-story__nodes"
        aria-label={siteContent.caseStudy.labels.storyNavigation}
      >
        <ol className="case-story__node-list">
          {sections.map((name, index) => (
            <li key={name}>
              <button
                type="button"
                className={cn(
                  'case-story__node',
                  index < section && 'case-story__node--done',
                  index === section && 'case-story__node--current'
                )}
                aria-current={index === section ? 'step' : undefined}
                aria-label={`${formatNumber(index)} · ${name}`}
                onClick={() => handleJump(index)}
              >
                <span className="case-story__node-tip" aria-hidden="true">
                  {formatNumber(index)} · {name}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="case-story__nodes-current">
          <b>{formatNumber(section)}</b> · {sections[section]}
        </p>
      </nav>

      <div className="case-story__counter-mobile">
        {mobileMenu === 'dots' ? (
          <button
            type="button"
            className="case-story__dots"
            aria-label={siteContent.caseStudy.labels.storyNavigation}
            aria-expanded={isOpen}
            onClick={handleToggle}
          >
            <EllipsisVertical aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="case-story__counter-button"
            aria-expanded={isOpen}
            onClick={handleToggle}
          >
            <i className="case-story__counter-mark" aria-hidden="true" />
            <span className="case-story__counter-label">
              <b>{formatNumber(section)}</b> /{' '}
              {formatNumber(sections.length - 1)} · {sections[section]}
            </span>
            <span className="case-story__counter-progress" aria-hidden="true">
              {sections.map((name, index) => (
                <i
                  key={name}
                  className={cn(
                    'case-story__counter-step',
                    index <= section && 'case-story__counter-step--reached'
                  )}
                />
              ))}
            </span>
          </button>
        )}
        {isOpen && (
          <div className="case-story__jump">
            {sections.map((name, index) => (
              <button
                key={name}
                type="button"
                className="case-story__jump-item"
                aria-current={index === section ? 'step' : undefined}
                onClick={() => handleJump(index)}
              >
                {formatNumber(index)} · {name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

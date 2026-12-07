'use client';

import { Maximize2, X } from 'lucide-react';

import { PetLetters } from '@/components/atoms/pet-letters';
import type {
  PetFlowShow as PetFlowShowContent,
  PetFlowShowLabels
} from '@/content/petride-story.types';
import { usePetFlowCarousel } from '@/hooks/use-pet-flow-carousel';
import { fillTemplate } from '@/lib/case-story/fill-template.util';
import { cn } from '@/lib/utils';

type PetFlowShowProps = {
  flow: PetFlowShowContent;
  // Ruta base de las pantallas del prototipo
  screenSrc: string;
  labels: PetFlowShowLabels;
};

// Un flujo del prototipo. En pantallas grandes, las pantallas en zigzag unidas
// por líneas; en celular, un carrusel donde cada pantalla cabe entera en la
// pantalla de quien mira y las vecinas asoman a los lados. Sin descripción
// ni nombre de pantalla, solo el contador, y se puede ver a pantalla completa
export function PetFlowShow({ flow, screenSrc, labels }: PetFlowShowProps) {
  const {
    trackRef,
    dialogRef,
    fullTrackRef,
    controlsRef,
    isCompact,
    isControlsVisible,
    isOpen,
    activeIndex,
    fullIndex,
    loadingOf,
    handleTrackScroll,
    handleFullScroll,
    handleGoTo,
    handleOpen,
    handleClose,
    handleDialogClose
  } = usePetFlowCarousel();
  const total = flow.screens.length;
  // En celular, la pantalla sin su barra de estado: la pone el teléfono
  const srcOf = (key: string, isFull: boolean) =>
    `${screenSrc}/${key}${isFull ? '/full' : ''}`;

  return (
    <div
      className="pet-flowshow"
      data-pet-flowshow
      data-controls-visible={isControlsVisible || undefined}
    >
      <div className="pet-flowshow__intro">
        <h3 className="pet-module__title">
          <PetLetters text={flow.title} />
        </h3>
      </div>
      <svg className="pet-flowshow__wires" aria-hidden="true">
        {flow.screens.slice(1).map(screen => (
          <path
            key={screen.key}
            className="pet-flowshow__wire"
            pathLength={1}
            data-pet-wire
          />
        ))}
      </svg>
      <ol
        ref={trackRef}
        className="pet-flowshow__steps"
        onScroll={handleTrackScroll}
      >
        {flow.screens.map((screen, index) => (
          <li key={screen.key} className="pet-flowshow__step">
            <div
              className="pet-flowshow__phone"
              data-pet-rise
              data-pet-wire-node
            >
              <iframe
                src={srcOf(screen.key, isCompact)}
                title={screen.label}
                loading={loadingOf(index)}
                tabIndex={-1}
                className="pet-flowshow__screen"
              />
            </div>
            <div className="pet-flowshow__text" data-pet-rise>
              <h4 className="pet-flowshow__title">{screen.title}</h4>
              <p className="pet-flowshow__body">{screen.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div ref={controlsRef} className="pet-flowshow__controls">
        <p className="pet-flowshow__count" aria-live="polite">
          <span className="pet-flowshow__number">
            {fillTemplate(labels.counter, {
              current: activeIndex + 1,
              total
            })}
          </span>
        </p>
        <div className="pet-flowshow__dots">
          {flow.screens.map((screen, index) => (
            <button
              key={screen.key}
              type="button"
              className={cn(
                'pet-flowshow__dot',
                index === activeIndex && 'pet-flowshow__dot--on'
              )}
              aria-label={fillTemplate(labels.goTo, { number: index + 1 })}
              aria-current={index === activeIndex}
              onClick={() => handleGoTo(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="pet-flowshow__expand"
          aria-label={labels.expand}
          onClick={handleOpen}
        >
          <Maximize2 aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="pet-flowshow__dialog"
        aria-label={flow.title}
        onClose={handleDialogClose}
      >
        {isOpen && (
          <>
            <div className="pet-flowshow__bar">
              <span className="pet-flowshow__pill">
                {fillTemplate(labels.counter, {
                  current: fullIndex + 1,
                  total
                })}
              </span>
              <button
                type="button"
                className="pet-flowshow__close"
                aria-label={labels.close}
                onClick={handleClose}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <div
              ref={fullTrackRef}
              className="pet-flowshow__full"
              onScroll={handleFullScroll}
            >
              {flow.screens.map((screen, index) => (
                <div key={screen.key} className="pet-flowshow__slide">
                  <div className="pet-flowshow__fit">
                    <iframe
                      src={srcOf(screen.key, true)}
                      title={screen.label}
                      loading={loadingOf(index)}
                      tabIndex={-1}
                      className="pet-flowshow__screen"
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

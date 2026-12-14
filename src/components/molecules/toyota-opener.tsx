import type { CSSProperties } from 'react';

import { ToyotaVisual } from '@/components/atoms/toyota-visual';
import type { ToyotaOpener as ToyotaOpenerContent } from '@/content/toyota-story.types';
import { cn } from '@/lib/utils';

type ToyotaOpenerProps = {
  opener: ToyotaOpenerContent;
};

// Apertura de capítulo (referencias: Longbow y S-2K). El fondo queda fijo
// y su foto se recorre despacio con el scroll, más lento que la página; la
// palabra gigante se queda en el centro; encima sube una retícula de dos filas: las celdas sólidas tapan partes de la palabra y las
// vacías son ventanas al fondo, así que la palabra se completa con el
// scroll. El título real del capítulo va en una celda, para el lector de
// pantalla.
export function ToyotaOpener({ opener }: ToyotaOpenerProps) {
  return (
    <div
      className={cn(
        'ty-opener',
        opener.background.src && 'ty-opener--photo',
        opener.isBackgroundTall && 'ty-opener--tall',
        opener.isBackgroundWide && 'ty-opener--wide',
        opener.isBackgroundMirrored && 'ty-opener--mirror',
        opener.isBackgroundInset && 'ty-opener--inset',
        opener.isBackgroundFitted && 'ty-opener--fitted'
      )}
      style={
        {
          '--opener-tone': opener.backgroundTone,
          '--opener-focus': opener.backgroundFocus
        } as CSSProperties
      }
    >
      {/* La foto se recorre con el scroll (--pan de 0 a 1), más despacio que
          la página */}
      <div className="ty-opener__backdrop" data-ty-pan>
        <ToyotaVisual
          visual={opener.background}
          className="ty-opener__visual"
        />
      </div>

      {/* El largo de la palabra ajusta su tamaño para que quepa en el ancho */}
      <p
        className={cn(
          'ty-opener__word',
          // Una frase larga no cabe en una línea en celular: va en dos
          opener.word.includes(' ') && 'ty-opener__word--stacked'
        )}
        style={{ '--word-chars': opener.word.length } as CSSProperties}
        aria-hidden="true"
      >
        {opener.word}
      </p>

      {/* Solo en celular: retícula sobre la franja de la foto que se recoge
          como una cortina con el scroll */}
      <div className="ty-opener__curtain" aria-hidden="true">
        <span className="ty-opener__pane" />
        <span className="ty-opener__pane ty-opener__pane--right" />
        <span className="ty-opener__pane ty-opener__pane--left" />
        <span className="ty-opener__pane" />
      </div>

      <div className="ty-opener__grid">
        <span className="ty-opener__cell ty-opener__cell--window" />
        <span className="ty-opener__cell ty-opener__cell--window" />
        <span className="ty-opener__cell ty-opener__cell--solid ty-opener__cell--edge" />
        <div className="ty-opener__cell ty-opener__cell--solid ty-opener__cell--number">
          <span className="ty-opener__number" aria-hidden="true">
            {opener.number}
          </span>
        </div>

        <div className="ty-opener__cell ty-opener__cell--solid ty-opener__cell--title">
          {/* Sobre la pregunta del capítulo va el nombre del módulo (el mismo
              de la palabra gigante); es también el título real para el
              lector de pantalla */}
          <h2 className="ty-opener__title" data-ty-focus tabIndex={-1}>
            {opener.word}
          </h2>
          <p className="ty-opener__summary">
            {opener.mobileSummary ? (
              <>
                <span className="md:hidden">{opener.mobileSummary}</span>
                <span className="hidden md:inline">{opener.summary}</span>
              </>
            ) : (
              opener.summary
            )}
          </p>
        </div>
        <div className="ty-opener__cell ty-opener__cell--media">
          <ToyotaVisual visual={opener.window} className="ty-opener__window" />
        </div>
        <span className="ty-opener__cell ty-opener__cell--window" />
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';

import { QuboVisual } from '@/components/atoms/qubo-visual';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import type {
  QuboHead,
  QuboVisual as QuboVisualContent
} from '@/content/qubo-story.types';
import { cn } from '@/lib/utils';

type QuboOpenerProps = {
  head: QuboHead;
  titleId: string;
  // Título y bajada propios (Usuario abre con el nombre de la persona)
  title?: string;
  lead?: string;
  media?: QuboVisualContent;
  // En lugar de la imagen, otro bloque al lado del título (una tarjeta)
  aside?: ReactNode;
};

// Panel de marca que abre cada capítulo (la ficha de cada protagonista en
// Made You Look): número | capítulo, el titular grande, la bajada y, si la
// hay, la imagen principal o una tarjeta al lado.
export function QuboOpener({
  head,
  titleId,
  title,
  lead,
  media,
  aside
}: QuboOpenerProps) {
  const heading = title ?? head.title ?? head.eyebrow;
  const subtitle = lead ?? head.lead;

  return (
    <QuboPanel
      className={cn('qb-opener', (media || aside) && 'qb-opener--media')}
    >
      <div className="qb-opener__copy" data-qb-reveal>
        <p className="qb-opener__meta">
          <span className="qb-opener__number">{head.number}</span>
          <span className="qb-opener__bar" aria-hidden="true" />
          {head.eyebrow}
        </p>
        <h2 id={titleId} className="qb-opener__title">
          {heading}
        </h2>
        {subtitle && <p className="qb-opener__lead">{subtitle}</p>}
      </div>
      {media && <QuboVisual visual={media} className="qb-opener__media" />}
      {aside}
    </QuboPanel>
  );
}

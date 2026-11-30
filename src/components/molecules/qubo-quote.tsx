import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type QuboQuoteProps = {
  label?: string;
  text: string;
  // «inline» va dentro de otro panel (sin su propio relleno), al lado de
  // lo que responde
  variant?: 'panel' | 'inline';
  children?: ReactNode;
};

// Cita de remate del capítulo (como las citas de cada protagonista en Made
// You Look). La comilla de apertura es enorme, inclinada y con el degradado
// menta: cae girando al aparecer y flota con el scroll. La de cierre salta al
// final de la frase.
export function QuboQuote({
  label,
  text,
  variant = 'panel',
  children
}: QuboQuoteProps) {
  return (
    <figure
      className={cn(
        'qb-quote',
        variant === 'panel' ? 'qb-panel' : 'qb-quote--inline'
      )}
    >
      {label && <figcaption className="qb-quote__label">{label}</figcaption>}
      <div className="qb-quote__body" data-qb-reveal>
        <span className="qb-quote__mark" aria-hidden="true">
          “
        </span>
        <blockquote className="qb-quote__text">
          {text}
          <span className="qb-quote__close" aria-hidden="true">
            ”
          </span>
        </blockquote>
        {children}
      </div>
    </figure>
  );
}

import type { CSSProperties } from 'react';

import type { WorkCase } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkFrameArtProps = {
  item: WorkCase;
  // «draft»: la versión en gris del borrador, debajo de la que se revela
  isDraft?: boolean;
  className?: string;
};

// Ilustración del frame de cada caso: un celular, una web o un sistema de
// diseño dibujados con los tres colores de la marca del caso. Las piezas con
// data-part se pueden ubicar desde el panel de specs.
export function WorkFrameArt({ item, isDraft, className }: WorkFrameArtProps) {
  const [primary, deep, light] = item.colors;
  const style = {
    '--a': primary.hex,
    '--d': deep.hex,
    '--l': light.hex
  } as CSSProperties;
  const classes = cn(
    'wk-art',
    `wk-art--${item.kind}`,
    isDraft && 'wk-art--draft',
    className
  );

  if (item.kind === 'app') {
    return (
      <span className={classes} style={style} aria-hidden="true">
        <span className="wk-art__notch" />
        <span className="wk-art__status">
          <i />
          <b />
        </span>
        <span className="wk-art__head" data-part="nav">
          <b />
          <i />
        </span>
        <span className="wk-art__card" data-part="hero">
          <small />
          <b />
          <svg viewBox="0 0 100 30" preserveAspectRatio="none">
            <path d="M0 24 L14 20 L28 22 L42 12 L56 15 L70 7 L84 10 L100 3" />
          </svg>
        </span>
        <span className="wk-art__chips">
          <i />
          <i />
          <i />
        </span>
        <span className="wk-art__list">
          {[0, 1, 2].map(index => (
            <span key={index}>
              <i />
              <b />
              <em />
            </span>
          ))}
        </span>
        <span className="wk-art__tab" data-part="row">
          <i />
          <i />
          <i />
          <i />
        </span>
      </span>
    );
  }

  if (item.kind === 'ds') {
    return (
      <span className={classes} style={style} aria-hidden="true">
        <span className="wk-art__ds-head" data-part="nav">
          <b />
          <i />
        </span>
        <span className="wk-art__ds-grid">
          <span className="wk-art__ds-buttons" data-part="row">
            <i className="wk-art__ds-primary" />
            <i className="wk-art__ds-secondary" />
            <i className="wk-art__ds-ghost" />
          </span>
          <span className="wk-art__ds-inputs">
            <i />
            <i />
          </span>
          <span className="wk-art__ds-toggles">
            <i />
            <i className="wk-art__ds-on" />
          </span>
          <span className="wk-art__ds-swatches" data-part="hero">
            <i className="wk-art__sw-a" />
            <i className="wk-art__sw-d" />
            <i className="wk-art__sw-l" />
            <i className="wk-art__sw-n" />
          </span>
          <span className="wk-art__ds-type">
            <b>Aa</b>
            <i />
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={classes} style={style} aria-hidden="true">
      <span className="wk-art__chrome">
        <i />
        <i />
        <i />
        <b />
      </span>
      <span className="wk-art__nav" data-part="nav">
        <b />
        <i />
        <i />
        <i />
        <em />
      </span>
      <span className="wk-art__hero" data-part="hero">
        <span className="wk-art__copy">
          <small />
          <b />
          <b className="wk-art__copy-accent" />
          <i />
          <i />
          <em>
            <u />
            <u />
          </em>
        </span>
        <span className="wk-art__image">
          <span className="wk-art__sun" />
          <span className="wk-art__hill" />
          <span className="wk-art__hill" />
          <span className="wk-art__badge" />
        </span>
      </span>
      <span className="wk-art__cards" data-part="row">
        <span>
          <i className="wk-art__bars">
            <i />
            <i />
            <i />
            <i />
          </i>
        </span>
        <span>
          <i className="wk-art__ring" />
        </span>
        <span>
          <i className="wk-art__lines">
            <i />
            <i />
            <i />
          </i>
        </span>
      </span>
    </span>
  );
}

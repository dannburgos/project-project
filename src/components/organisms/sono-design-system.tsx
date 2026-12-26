'use client';

import { useSonoDsPartJump } from '@/hooks/use-sono-ds-part-jump';
import { SonoDsBrandElements } from '@/components/molecules/sono-ds-brand-elements';
import { SonoDsComponents } from '@/components/molecules/sono-ds-components';
import { SonoDsFoundations } from '@/components/molecules/sono-ds-foundations';
import type { SonoDesignSystem as SonoDesignSystemContent } from '@/content/sonopizza-design-system.types';
import { formatSectionNumber } from '@/utils/section-number.util';

type SonoDsPartProps = {
  id: string;
  index: number;
  title: string;
  lead?: string;
};

// Encabezado de cada parte del sistema: número, nombre y para qué sirve. En
// computador entra con el corte de su capítulo (data-free-heading)
function SonoDsPart({ id, index, title, lead }: SonoDsPartProps) {
  return (
    <header className="sono-ds__part" data-free-heading>
      <span className="sono-display sono-display--lg sono-ds__part-index">
        {formatSectionNumber(index, 1)}
      </span>
      <h3 id={id} className="sono-display sono-display--lg">
        {title}
      </h3>
      {lead && <p className="sono-body">{lead}</p>}
    </header>
  );
}

type SonoDesignSystemProps = {
  system: SonoDesignSystemContent;
};

// 04 · Sistema de diseño de Sonopizza en cuatro capítulos: una portada con
// las tres partes y un capítulo por parte (fundamentos, componentes de las
// pantallas clave y, al final, los elementos de marca). En computador cada
// capítulo es un área propia (data-free-scroll-area) que entra con un corte
// de lado, como las demás escenas, y se lee hacia abajo como una página; en
// celular van uno debajo del otro.
export function SonoDesignSystem({ system }: SonoDesignSystemProps) {
  const { parts, foundations, components, brand } = system;
  const partNames = [parts.foundations, parts.components, parts.brand];
  const handlePartJump = useSonoDsPartJump();

  return (
    <>
      <div className="sono-free__area" data-free-scroll-area>
        <div
          className="sono-free__panel sono-view--blue sono-ds-intro"
          data-surface="dark"
          data-surface-compact="light"
        >
          <p className="sono-opener" data-sono-in="0">
            <b>{system.number}</b> · {system.name}
          </p>
          <h2 className="sono-display sono-display--xl" data-sono-in="0">
            {system.title}
          </h2>
          <p className="sono-body sono-ds-intro__lead" data-sono-in="0">
            {system.lead}
          </p>
          <ol className="sono-ds-intro__parts">
            {partNames.map((name, index) => (
              <li
                key={name}
                className="sono-ds-intro__part"
                data-sono-in="0"
                data-sono-fx="pop"
              >
                <button
                  type="button"
                  className="sono-ds-intro__link"
                  onClick={event => handlePartJump(event, index)}
                >
                  <b>{formatSectionNumber(index, 1)}</b>
                  {name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="sono-free__area" data-free-scroll-area>
        <section
          className="sono-free__panel sono-view--white sono-ds"
          data-surface="light"
          aria-labelledby="sono-ds-foundations"
        >
          <SonoDsPart
            id="sono-ds-foundations"
            index={0}
            title={parts.foundations}
          />
          <SonoDsFoundations foundations={foundations} />
        </section>
      </div>

      <div className="sono-free__area" data-free-scroll-area>
        <section
          className="sono-free__panel sono-view--white sono-ds sono-ds--raised"
          data-surface="light"
          aria-labelledby="sono-ds-components"
        >
          <SonoDsPart
            id="sono-ds-components"
            index={1}
            title={parts.components}
            lead={components.lead}
          />
          <SonoDsComponents components={components} />
        </section>
      </div>

      <div className="sono-free__area" data-free-scroll-area>
        <section
          className="sono-free__panel sono-view--white sono-ds sono-ds--raised-mobile"
          data-surface="light"
          aria-labelledby="sono-ds-brand"
        >
          <SonoDsPart
            id="sono-ds-brand"
            index={2}
            title={parts.brand}
            lead={brand.lead}
          />
          <SonoDsBrandElements
            brand={brand}
            palette={foundations.color.swatches.map(swatch => swatch.hex)}
          />
        </section>
      </div>
    </>
  );
}

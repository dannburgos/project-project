'use client';

import type { SonopizzaStory } from '@/content/sonopizza-story.types';
import { useSonoBrandTabs } from '@/hooks/use-sono-brand-tabs';
import { cn } from '@/lib/utils';
import { formatSlidePanelId, formatSlideTabId } from '@/utils/slide-ids.util';

const ID_PREFIX = 'sono-brand';
// Los dos bloques de cada tarjeta. Lo neutral no suma a la comparación, así
// que en celular no se muestra
const GROUPS = [
  { signal: 'strength', tone: 'sono-brands__group--strength' },
  { signal: 'friction', tone: 'sono-brands__group--friction' }
] as const;

type SonoBenchmarkBrandsProps = {
  benchmark: SonopizzaStory['benchmark'];
};

// El mismo benchmark, en celular: en vez de repetir las tres marcas en cada
// aspecto, cada marca sale una sola vez con todo lo suyo y lo que se le toma
export function SonoBenchmarkBrands({ benchmark }: SonoBenchmarkBrandsProps) {
  const { brands, slides, signals } = benchmark;
  const { trackRef, current, handleSelect, handleScroll } = useSonoBrandTabs();

  return (
    <div className="sono-brands">
      <h2 className="sono-display sono-display--lg">{benchmark.eyebrow}</h2>

      <div
        className="sono-brands__tabs"
        role="tablist"
        aria-label={benchmark.navLabel}
      >
        {brands.map((brand, index) => (
          <button
            key={brand.name}
            type="button"
            role="tab"
            id={formatSlideTabId(ID_PREFIX, index)}
            aria-controls={formatSlidePanelId(ID_PREFIX, index)}
            aria-selected={current === index}
            className={cn(
              'sono-brands__tab',
              current === index && 'sono-brands__tab--active'
            )}
            onClick={() => handleSelect(index)}
          >
            {brand.name}
          </button>
        ))}
      </div>

      <div
        ref={trackRef}
        className="sono-brands__track"
        onScroll={handleScroll}
      >
        {brands.map((brand, brandIndex) => {
          const rows = slides.flatMap(
            slide =>
              slide.cards[brandIndex]?.rows.map((row, rowIndex) => ({
                ...row,
                label: slide.rowLabels[rowIndex]
              })) ?? []
          );
          const taken = slides.filter(slide => slide.takenFrom === brandIndex);

          return (
            <section
              key={brand.name}
              id={formatSlidePanelId(ID_PREFIX, brandIndex)}
              role="tabpanel"
              aria-labelledby={formatSlideTabId(ID_PREFIX, brandIndex)}
              className="sono-brands__panel"
            >
              <div className="sono-brands__card">
                <div className="sono-bench__brand">
                  <span
                    className={cn(
                      'sono-bench__logo',
                      brand.logo.isCard && 'sono-bench__logo--card'
                    )}
                  >
                    <img src={brand.logo.src} alt="" />
                  </span>
                  <h3 className="sono-bench__name">{brand.name}</h3>
                </div>
                {GROUPS.map(group => {
                  const groupRows = rows.filter(
                    row => row.signal === group.signal
                  );
                  if (groupRows.length === 0) return null;
                  return (
                    <div
                      key={group.signal}
                      className={cn('sono-brands__group', group.tone)}
                    >
                      <h4 className="sono-brands__verdict">
                        {signals[group.signal]}
                      </h4>
                      <dl>
                        {groupRows.map(row => (
                          <div key={row.label} className="sono-brands__row">
                            <dt className="sono-bench__aspect">{row.label}</dt>
                            <dd>{row.text}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  );
                })}
              </div>
              {taken.length > 0 && (
                <div className="sono-brands__take">
                  <p className="sono-label">{benchmark.takeLabel}</p>
                  {taken.map(slide => (
                    <p key={slide.title}>{slide.decision}</p>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

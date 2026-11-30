'use client';

import { LayoutGrid } from 'lucide-react';
import type { ReactNode } from 'react';

import { QuboDsGlyph } from '@/components/atoms/qubo-ds-glyph';

import type { QuboSystemExplorer } from '@/content/qubo-story.types';
import { useQuboDsExplorer } from '@/hooks/use-qubo-ds-explorer';
import { cn } from '@/lib/utils';

export type QuboDsCategory = {
  id: string;
  name: string;
  group: string;
};

type QuboDsExplorerProps = {
  categories: readonly QuboDsCategory[];
  labels: QuboSystemExplorer;
  children: ReactNode;
};

// Sistema de diseño como el de brand.dropbox.com: un mosaico de tarjetas de
// color para elegir qué ver y, al abrir una, el recorrido por todas las
// categorías con un submenú lateral de tarjetas rectangulares.
export function QuboDsExplorer({
  categories,
  labels,
  children
}: QuboDsExplorerProps) {
  const {
    ref,
    view,
    rail,
    activeId,
    isRailShown,
    handleOpen,
    handlePick,
    handleBack
  } = useQuboDsExplorer(categories.map(category => category.id));
  const active =
    categories.find(category => category.id === activeId) ?? categories[0];

  return (
    <div ref={ref} className="qb-dsx">
      {view === 'mosaic' && (
        <div className="qb-dsx__mosaic">
          <p className="qb-dsx__label">{labels.mosaicLabel}</p>
          <ul className="qb-dsx__grid">
            {categories.map(category => (
              <li
                key={category.id}
                className="qb-dsx__cell"
                data-tile={category.id}
              >
                <button
                  type="button"
                  className="qb-dsx__tile"
                  onClick={() => handleOpen(category.id)}
                >
                  <span className="qb-dsx__group">{category.group}</span>
                  <span className="qb-dsx__name">{category.name}</span>
                  <QuboDsGlyph id={category.id} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className={cn('qb-dsx__tour', view === 'mosaic' && 'qb-dsx__tour--off')}
      >
        {children}
      </div>

      <nav
        className={cn(
          'qb-dsx__rail',
          rail === 'collapsed' && 'qb-dsx__rail--collapsed',
          isRailShown && 'qb-dsx__rail--shown'
        )}
        aria-label={labels.railLabel}
        aria-hidden={!isRailShown}
      >
        {rail === 'collapsed' ? (
          <button
            type="button"
            className="qb-dsx__tab"
            data-tile={active.id}
            tabIndex={isRailShown ? 0 : -1}
            onClick={handleBack}
            aria-label={labels.backLabel}
          >
            <LayoutGrid className="qb-dsx__tab-icon" aria-hidden="true" />
            <span className="qb-dsx__tab-name">{active.name}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              className="qb-dsx__back"
              tabIndex={isRailShown ? 0 : -1}
              onClick={handleBack}
              aria-label={labels.backLabel}
            >
              <LayoutGrid aria-hidden="true" />
            </button>
            <ul className="qb-dsx__list">
              {categories.map(category => (
                <li key={category.id}>
                  <button
                    type="button"
                    className={cn(
                      'qb-dsx__chip',
                      category.id === activeId && 'qb-dsx__chip--active'
                    )}
                    data-tile={category.id}
                    tabIndex={isRailShown ? 0 : -1}
                    aria-current={category.id === activeId ? 'true' : undefined}
                    onClick={() => handlePick(category.id)}
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>
    </div>
  );
}

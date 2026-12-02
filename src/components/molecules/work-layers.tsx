import {
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  EyeOff,
  Lock,
  Monitor,
  Smartphone,
  Unlock
} from 'lucide-react';
import { useState } from 'react';

import { WorkLayerTree } from '@/components/molecules/work-layer-tree';
import type {
  WorkCanvasCopy,
  WorkCase,
  WorkLayerNode
} from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkLayersProps = {
  cases: readonly WorkCase[];
  copy: WorkCanvasCopy;
  selected: number | null;
  hot: number | null;
  hidden: readonly number[];
  locked: readonly number[];
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
  onToggleHidden: (index: number) => void;
  onToggleLocked: (index: number) => void;
  // Plegado, el panel muestra solo su encabezado
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
  // Las capas de cada frame, por slug: se despliegan con el seleccionado
  caseLayers: Readonly<Record<string, readonly WorkLayerNode[]>>;
  onHoverLayer: (index: number, layer: WorkLayerNode | null) => void;
};

// Panel de Capas: los casos agrupados como en un archivo de diseño. Cada capa
// se puede ocultar o bloquear.
// Flota a la izquierda del lienzo; se pliega desde su encabezado.
export function WorkLayers({
  cases,
  copy,
  selected,
  hot,
  hidden,
  locked,
  onSelect,
  onHover,
  onToggleHidden,
  onToggleLocked,
  isCollapsed,
  onToggleCollapsed,
  caseLayers,
  onHoverLayer
}: WorkLayersProps) {
  const [closed, setClosed] = useState<readonly string[]>([]);

  return (
    <aside
      className={cn('wk-layers', isCollapsed && 'wk-layers--collapsed')}
      aria-label={copy.layersTitle}
      data-wk-ui
    >
      <div className="wk-layers__head">
        <span>{copy.layersTitle}</span>
        <span className="wk-layers__count">{copy.framesCount}</span>
        <button
          type="button"
          className="wk-layers__toggle"
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? copy.expandLayers : copy.collapseLayers}
          title={isCollapsed ? copy.expandLayers : copy.collapseLayers}
          onClick={onToggleCollapsed}
        >
          {isCollapsed ? (
            <ChevronsRight aria-hidden="true" />
          ) : (
            <ChevronsLeft aria-hidden="true" />
          )}
        </button>
      </div>
      <div className="wk-layers__list">
        {copy.layerGroups.map(group => {
          const isOpen = !closed.includes(group.label);
          return (
            <div
              key={group.label}
              className={cn(
                'wk-layers__group',
                isOpen && 'wk-layers__group--open'
              )}
            >
              <button
                type="button"
                className="wk-layers__group-head"
                aria-expanded={isOpen}
                onClick={() =>
                  setClosed(previous =>
                    isOpen
                      ? [...previous, group.label]
                      : previous.filter(label => label !== group.label)
                  )
                }
              >
                <ChevronRight aria-hidden="true" />
                {group.label}
                <em>{group.slugs.length}</em>
              </button>
              <div className="wk-layers__group-body">
                <div>
                  {group.slugs.map(slug => {
                    const index = cases.findIndex(item => item.slug === slug);
                    const item = cases[index];
                    if (!item) return null;
                    const isHidden = hidden.includes(index);
                    const isLocked = locked.includes(index);
                    const DeviceIcon =
                      item.kind === 'app' ? Smartphone : Monitor;
                    return (
                      <div key={slug}>
                        <div
                          className={cn(
                            'wk-layer',
                            selected === index && 'wk-layer--selected',
                            hot === index && 'wk-layer--hot',
                            isHidden && 'wk-layer--hidden',
                            isLocked && 'wk-layer--locked'
                          )}
                          onPointerEnter={() => onHover(index)}
                          onPointerLeave={() => onHover(null)}
                        >
                          <button
                            type="button"
                            className="wk-layer__main"
                            tabIndex={-1}
                            onClick={() => onSelect(index)}
                          >
                            <DeviceIcon aria-hidden="true" />
                            <span className="wk-layer__name">
                              <b>{item.number}</b>
                              {item.name}
                            </span>
                          </button>
                          <span className="wk-layer__actions">
                            <button
                              type="button"
                              aria-label={`${isHidden ? copy.show : copy.hide} ${item.name}`}
                              onClick={() => onToggleHidden(index)}
                            >
                              {isHidden ? (
                                <EyeOff aria-hidden="true" />
                              ) : (
                                <Eye aria-hidden="true" />
                              )}
                            </button>
                            <button
                              type="button"
                              aria-label={`${isLocked ? copy.unlock : copy.lock} ${item.name}`}
                              onClick={() => onToggleLocked(index)}
                            >
                              {isLocked ? (
                                <Lock aria-hidden="true" />
                              ) : (
                                <Unlock aria-hidden="true" />
                              )}
                            </button>
                          </span>
                        </div>
                        <WorkLayerTree
                          layers={caseLayers[slug] ?? []}
                          isOpen={selected === index}
                          onHoverLayer={layer => onHoverLayer(index, layer)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

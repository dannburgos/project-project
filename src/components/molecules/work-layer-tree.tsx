import { Diamond, Hash, Image, Square, Type } from 'lucide-react';
import type { CSSProperties } from 'react';

import type { WorkLayerKind, WorkLayerNode } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkLayerTreeProps = {
  layers: readonly WorkLayerNode[];
  isOpen: boolean;
  onHoverLayer: (layer: WorkLayerNode | null) => void;
};

type WorkLayerRow = {
  layer: WorkLayerNode;
  depth: number;
};

// Un ícono por tipo de capa, como en Figma
const ICONS: Record<WorkLayerKind, typeof Hash> = {
  group: Hash,
  text: Type,
  image: Image,
  instance: Diamond,
  shape: Square
};

// El árbol en filas planas, cada una con su nivel de sangría
const flattenLayers = (
  layers: readonly WorkLayerNode[],
  depth = 0
): WorkLayerRow[] =>
  layers.flatMap(layer => [
    { layer, depth },
    ...flattenLayers(layer.children ?? [], depth + 1)
  ]);

// Las capas de un frame, debajo de su fila en el panel. Se despliegan con el
// frame seleccionado (una tras otra) y se pliegan solas al soltarlo. Al pasar
// por una, su parte se marca en la card.
export function WorkLayerTree({
  layers,
  isOpen,
  onHoverLayer
}: WorkLayerTreeProps) {
  const rows = flattenLayers(layers);
  return (
    <div
      className={cn('wk-tree', isOpen && 'wk-tree--open')}
      aria-hidden={!isOpen}
    >
      <ul className="wk-tree__list">
        {rows.map(({ layer, depth }, order) => {
          const Icon = ICONS[layer.kind];
          return (
            <li
              key={`${depth}-${order}-${layer.name}`}
              className="wk-tree__row"
              style={{ '--i': order, '--depth': depth } as CSSProperties}
              onPointerEnter={() => onHoverLayer(layer)}
              onPointerLeave={() => onHoverLayer(null)}
            >
              <Icon aria-hidden="true" />
              <span>{layer.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

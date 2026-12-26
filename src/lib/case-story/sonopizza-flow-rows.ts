import type { SonoFlowNode } from '@/content/sonopizza-story.types';

// Fila del diagrama vertical de un flujo: las pantallas que comparten orden
// (opciones paralelas o las salidas de una decisión). Las pantallas del camino
// principal van primero y los caminos alternos al final
export type FlowRow = {
  order: number;
  nodes: readonly SonoFlowNode[];
};

// Forma de la conexión entre dos filas: recta, bifurcación (una pantalla a
// dos), unión de dos caminos en uno, o unión de un solo camino que sale de una
// fila con un camino alterno sin salida
export type FlowLinkShape = 'straight' | 'fork' | 'merge' | 'merge-left';

export type FlowLink = {
  shape: FlowLinkShape;
  // La rama derecha es un camino alterno (se dibuja punteada)
  hasAltLeg: boolean;
  tags: {
    left?: string;
    right?: string;
    center?: string;
  };
};

export function buildFlowRows(nodes: readonly SonoFlowNode[]): FlowRow[] {
  const rows = new Map<number, SonoFlowNode[]>();
  nodes.forEach(node => {
    rows.set(node.order, [...(rows.get(node.order) ?? []), node]);
  });
  return [...rows.entries()]
    .sort(([first], [second]) => first - second)
    .map(([order, rowNodes]) => ({
      order,
      nodes: [
        ...rowNodes.filter(node => node.kind !== 'alt'),
        ...rowNodes.filter(node => node.kind === 'alt')
      ]
    }));
}

export function getFlowLink(source: FlowRow, target: FlowRow): FlowLink {
  const [first, second] = target.nodes;
  if (second) {
    return {
      shape: 'fork',
      hasAltLeg: second.kind === 'alt',
      tags: { left: first.branch, right: second.branch }
    };
  }
  const continuing = source.nodes.filter(node => node.kind !== 'alt');
  if (continuing.length > 1) {
    return { shape: 'merge', hasAltLeg: false, tags: {} };
  }
  if (source.nodes.length > 1) {
    return { shape: 'merge-left', hasAltLeg: false, tags: {} };
  }
  return {
    shape: 'straight',
    hasAltLeg: false,
    tags: { center: first.branch }
  };
}

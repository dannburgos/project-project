import type {
  SonoFlowNode,
  SonoFlowNodeKind
} from '@/content/sonopizza-story.types';
import {
  buildFlowRows,
  getFlowLink
} from '@/lib/case-story/sonopizza-flow-rows';
import { cn } from '@/lib/utils';

const NODE_KIND_CLASS: Record<SonoFlowNodeKind, string> = {
  start: 'sono-flowchart__node--start',
  step: 'sono-flowchart__node--step',
  decision: 'sono-flowchart__node--decision',
  alt: 'sono-flowchart__node--alt',
  end: 'sono-flowchart__node--end'
};

type SonoFlowChartProps = {
  id: string;
  nodes: readonly SonoFlowNode[];
};

// Diagrama vertical de un flujo para celular: las pantallas en filas, unidas
// por flechas, con las bifurcaciones de las decisiones (Sí / No). Las filas con
// dos pantallas son opciones paralelas o las dos salidas de una decisión
export function SonoFlowChart({ id, nodes }: SonoFlowChartProps) {
  const rows = buildFlowRows(nodes);

  return (
    <ol id={id} className="sono-flowchart">
      {rows.map((row, index) => {
        const link = index > 0 ? getFlowLink(rows[index - 1], row) : null;
        return (
          <li key={row.order} className="sono-flowchart__row">
            {link && (
              <div
                className="sono-flowchart__link"
                data-shape={link.shape}
                data-alt={link.hasAltLeg ? '' : undefined}
                aria-hidden="true"
              >
                <span className="sono-flowchart__seg sono-flowchart__seg--stem-top" />
                <span className="sono-flowchart__seg sono-flowchart__seg--rail" />
                <span className="sono-flowchart__seg sono-flowchart__seg--leg-left" />
                <span className="sono-flowchart__seg sono-flowchart__seg--leg-right" />
                <span className="sono-flowchart__seg sono-flowchart__seg--stem-bottom" />
                {link.tags.left && (
                  <span className="sono-flowchart__tag sono-flowchart__tag--left">
                    {link.tags.left}
                  </span>
                )}
                {link.tags.right && (
                  <span className="sono-flowchart__tag sono-flowchart__tag--right">
                    {link.tags.right}
                  </span>
                )}
                {link.tags.center && (
                  <span className="sono-flowchart__tag sono-flowchart__tag--center">
                    {link.tags.center}
                  </span>
                )}
              </div>
            )}
            <div className="sono-flowchart__cells" data-cols={row.nodes.length}>
              {row.nodes.map(node => (
                <div
                  key={node.label}
                  className={cn(
                    'sono-flowchart__node',
                    NODE_KIND_CLASS[node.kind]
                  )}
                >
                  <span className="sono-flowchart__label">{node.label}</span>
                  {node.detail && (
                    <span className="sono-flowchart__detail">
                      {node.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

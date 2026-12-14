import { ToyotaFlowChart } from '@/components/molecules/toyota-flow-chart';
import type { ToyotaProduct } from '@/content/toyota-story.types';
import { cn } from '@/lib/utils';

type ToyotaFlowProps = {
  flow: ToyotaProduct['flow'];
};

// Flujo de usuario agrupado por etapas: una columna por etapa del concepto
// con sus pasos debajo, numerados en el orden del recorrido. Las salidas hacia
// Toyota van al final de la última etapa. En celular se ve como diagrama
// vertical (toyota-flow-chart).
export function ToyotaFlow({ flow }: ToyotaFlowProps) {
  const { stages, steps, exits } = flow;
  // Cada etapa toma los pasos que siguen a los de las etapas anteriores
  const groups = stages.map((stage, index) => {
    const start = stages
      .slice(0, index)
      .reduce((total, previous) => total + previous.span, 0);

    return { stage, start, steps: steps.slice(start, start + stage.span) };
  });

  return (
    <figure className="ty-flow" data-ty-group>
      <ToyotaFlowChart flow={flow} />
      <ol className="ty-flow__stages">
        {groups.map(({ stage, start, steps: stageSteps }, index) => (
          <li
            key={stage.label}
            className={cn(
              'ty-flow__stage',
              stage.isHighlight && 'ty-flow__stage--highlight'
            )}
            data-ty-item
          >
            <p className="ty-flow__stage-name">{stage.label}</p>
            <ol className="ty-flow__steps">
              {stageSteps.map((step, offset) => (
                <li
                  key={step.label}
                  className={cn(
                    'ty-flow__step',
                    step.isHighlight && 'ty-flow__step--highlight'
                  )}
                >
                  <span className="ty-flow__number" aria-hidden="true">
                    {String(start + offset + 1).padStart(2, '0')}
                  </span>
                  <span className="ty-flow__label">{step.label}</span>
                  {step.text && (
                    <span className="ty-flow__note">{step.text}</span>
                  )}
                </li>
              ))}
            </ol>

            {/* Salidas: lo que ya existe en Toyota */}
            {index === groups.length - 1 && (
              <div className="ty-flow__exits">
                <p className="ty-flow__exits-label">{flow.exitsLabel}</p>
                <ul className="ty-flow__exits-list">
                  {exits.map(exit => (
                    <li key={exit} className="ty-flow__exit">
                      {exit}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

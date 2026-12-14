import type { ToyotaProduct } from '@/content/toyota-story.types';
import { cn } from '@/lib/utils';

type ToyotaFlowChartProps = {
  flow: ToyotaProduct['flow'];
};

function Arrow() {
  return <span className="ty-chart__arrow" aria-hidden="true" />;
}

function StepNode({ step }: { step: ToyotaProduct['flow']['steps'][number] }) {
  return (
    <div
      className={cn(
        'ty-chart__node',
        step.isHighlight && 'ty-chart__node--highlight'
      )}
      data-ty-rise
    >
      <span className="ty-chart__label">{step.label}</span>
      {step.text && <span className="ty-chart__note">{step.text}</span>}
    </div>
  );
}

// El flujo en celular como diagrama vertical: desde el inicio de la asesoría
// (sin la entrada por menú o home), un bloque por paso unidos con flechas, la decisión sobre el perfil (con su regreso) y, al
// final, las dos salidas hacia Toyota.
export function ToyotaFlowChart({ flow }: ToyotaFlowChartProps) {
  const { steps: nodes, exits, decision } = flow;
  // El regreso toma el paso que se decide y el anterior, al que se vuelve
  const loopStart = decision.afterStep - 2;
  const [retryStep, decidedStep] = nodes.slice(loopStart, decision.afterStep);

  return (
    <div className="ty-chart">
      {nodes.slice(1, loopStart).map(step => (
        <div key={step.label} className="ty-chart__block">
          <StepNode step={step} />
          <Arrow />
        </div>
      ))}

      <div className="ty-chart__loop">
        <StepNode step={retryStep} />
        <Arrow />
        <StepNode step={decidedStep} />
        <Arrow />
        <div className="ty-chart__decision" data-ty-rise>
          <span className="ty-chart__question">{decision.question}</span>
        </div>
        <svg className="ty-chart__return" aria-hidden="true">
          <path d="M70 180 H135 V26 H104" />
          <path d="M114 20 L104 26 L114 32" />
        </svg>
        <span className="ty-chart__answer ty-chart__answer--no">
          {decision.no}
          <span className="sr-only">: {decision.retryText}</span>
        </span>
      </div>
      <Arrow />
      <span className="ty-chart__answer">{decision.yes}</span>

      {nodes.slice(decision.afterStep).map(step => (
        <div key={step.label} className="ty-chart__block">
          <Arrow />
          <StepNode step={step} />
        </div>
      ))}

      <p className="ty-chart__exits-label">{flow.exitsLabel}</p>
      <span className="ty-chart__fork" aria-hidden="true" />
      <ul className="ty-chart__exits">
        {exits.map(exit => (
          <li key={exit} className="ty-chart__end" data-ty-rise>
            {exit}
          </li>
        ))}
      </ul>
    </div>
  );
}

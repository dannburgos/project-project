'use client';

import { PetFlowDiagram } from '@/components/molecules/pet-flow-chart';
import type { PetUserFlow } from '@/content/petride-story.types';
import { usePetFlowSwitch } from '@/hooks/use-pet-flow-switch';
import { getVerticalFlowLayout } from '@/lib/case-story/flow-chart';

type PetFlowStepsProps = {
  flows: readonly PetUserFlow[];
  switchLabel: string;
  yesLabel: string;
  noLabel: string;
};

// Los user flows en celular: un interruptor a todo el ancho elige cuál ver y el
// diagrama, con sus mismas formas, se lee de arriba hacia abajo.
export function PetFlowSteps({
  flows,
  switchLabel,
  yesLabel,
  noLabel
}: PetFlowStepsProps) {
  const { selectedIndex, handleSelect } = usePetFlowSwitch();

  return (
    <div className="pet-flowsteps">
      <div
        className="pet-flowsteps__switch"
        role="group"
        aria-label={switchLabel}
        data-selected={selectedIndex}
      >
        {flows.map((flow, index) => (
          <button
            key={flow.name}
            type="button"
            className="pet-flowsteps__option"
            aria-pressed={index === selectedIndex}
            onClick={() => handleSelect(index)}
          >
            {flow.name}
          </button>
        ))}
      </div>

      {flows.map((flow, flowIndex) => {
        const layout = getVerticalFlowLayout(flow);
        return (
          <figure
            key={flow.name}
            className="pet-flowsteps__flow"
            aria-label={flow.name}
            hidden={flowIndex !== selectedIndex}
          >
            <PetFlowDiagram
              flow={flow}
              layout={layout}
              idPrefix={`pet-flow-vertical-${flowIndex}`}
              yesLabel={yesLabel}
              noLabel={noLabel}
            />
          </figure>
        );
      })}
    </div>
  );
}

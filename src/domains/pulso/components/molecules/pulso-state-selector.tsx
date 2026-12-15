import { pulsoMessages } from '../../messages';
import type { PulsoHomeState } from '../../types/pulso.types';
import { PulsoSegment } from './pulso-segment';

const STATES: PulsoHomeState[] = ['ineligible', 'offer', 'active', 'alert'];

type PulsoStateSelectorProps = {
  value: PulsoHomeState;
  onChange: (state: PulsoHomeState) => void;
};

// Selector del tablero: salta a cualquier estado del inicio sin recorrer el
// flujo. Solo vive en el tablero, no en el prototipo que se abre en el caso
export function PulsoStateSelector({
  value,
  onChange
}: PulsoStateSelectorProps) {
  const copy = pulsoMessages.board.selector;

  return (
    <PulsoSegment
      label={copy.label}
      value={value}
      options={STATES.map(state => ({
        value: state,
        label: copy.states[state]
      }))}
      onChange={onChange}
    />
  );
}

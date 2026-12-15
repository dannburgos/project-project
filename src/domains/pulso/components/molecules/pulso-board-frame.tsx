import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type { PulsoTabKey } from '../../types/pulso.types';
import type {
  PulsoBoardLevel,
  PulsoBoardScreenKey
} from '../organisms/pulso-flow-screens';
import { PulsoDevice } from '../organisms/pulso-device';

type PulsoBoardFrameProps = {
  screenKey: PulsoBoardScreenKey;
  step: string;
  level: PulsoBoardLevel;
  tab?: PulsoTabKey;
  isDesktop?: boolean;
  children: React.ReactNode;
};

// Una pantalla del tablero: el celular (o el escritorio), su número, su nombre
// y el nivel de fidelidad con el que se diseñó
export function PulsoBoardFrame({
  screenKey,
  step,
  level,
  tab,
  isDesktop = false,
  children
}: PulsoBoardFrameProps) {
  const copy = pulsoMessages.board;

  return (
    <li className="pl-board__frame">
      <p className="pl-board__caption">
        <b>{step}</b>
        {pulsoMessages.screens[screenKey].title}
        <em
          className={cn(
            'pl-board__level',
            level === 'state' && 'pl-board__level--state'
          )}
        >
          {copy.levels[level]}
        </em>
      </p>
      {isDesktop ? children : <PulsoDevice tab={tab}>{children}</PulsoDevice>}
    </li>
  );
}

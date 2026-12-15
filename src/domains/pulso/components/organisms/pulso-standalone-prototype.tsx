'use client';

import { usePulsoFlow } from '../../hooks/use-pulso-flow';
import { PulsoPrototype } from './pulso-prototype';

// El prototipo solo, a pantalla completa: arranca en el inicio con la oferta
export function PulsoStandalonePrototype() {
  const flow = usePulsoFlow('offer');

  return (
    <main className="pl-stage">
      <PulsoPrototype flow={flow} />
    </main>
  );
}

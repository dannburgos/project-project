import type { Metadata } from 'next';

import { PulsoBoard } from '@/domains/pulso/components/organisms/pulso-board';
import { pulsoMessages } from '@/domains/pulso/messages';

export const metadata: Metadata = {
  title: pulsoMessages.meta.boardTitle
};

// Tablero de revisión del prototipo de Pulso: el recorrido navegable y las 18
// pantallas, una al lado de la otra
export default function PulsoBoardPage() {
  return <PulsoBoard />;
}

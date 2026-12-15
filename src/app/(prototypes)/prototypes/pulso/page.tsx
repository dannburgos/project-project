import type { Metadata } from 'next';

import { PulsoStandalonePrototype } from '@/domains/pulso/components/organisms/pulso-standalone-prototype';
import { pulsoMessages } from '@/domains/pulso/messages';

export const metadata: Metadata = {
  title: pulsoMessages.meta.prototypeTitle
};

// El prototipo navegable de Pulso: parte del inicio del comercio
export default function PulsoPrototypePage() {
  return <PulsoStandalonePrototype />;
}

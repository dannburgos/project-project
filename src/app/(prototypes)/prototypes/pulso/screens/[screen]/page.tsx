import { notFound } from 'next/navigation';

import { PulsoDevice } from '@/domains/pulso/components/organisms/pulso-device';
import {
  PULSO_ALL_SCREENS,
  findPulsoBoardScreen
} from '@/domains/pulso/components/organisms/pulso-flow-screens';

type PulsoScreenPageProps = {
  params: Promise<{ screen: string }>;
};

export function generateStaticParams() {
  return PULSO_ALL_SCREENS.map(item => ({ screen: item.key }));
}

// Una sola pantalla con su estado fijo, sin marco: para capturas o para
// mostrarla dentro del caso
export default async function PulsoScreenPage({
  params
}: PulsoScreenPageProps) {
  const { screen } = await params;
  const item = findPulsoBoardScreen(screen);
  if (!item) notFound();

  return (
    <main className="pl-stage">
      {item.isDesktop ? (
        item.screen
      ) : (
        <PulsoDevice tab={item.tab} isBare>
          {item.screen}
        </PulsoDevice>
      )}
    </main>
  );
}

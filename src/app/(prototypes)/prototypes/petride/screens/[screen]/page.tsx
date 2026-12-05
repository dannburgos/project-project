import { PetrideFlowScreenView } from '@/domains/petride/components/organisms/petride-flow-screen-view';
import { PETRIDE_ALL_SCREENS } from '@/domains/petride/components/organisms/petride-flow-screens';

type PetrideScreenPageProps = {
  params: Promise<{ screen: string }>;
};

export function generateStaticParams() {
  return PETRIDE_ALL_SCREENS.map(item => ({ screen: item.key }));
}

// Una sola pantalla de los flujos, sin marco: el caso la muestra dentro de cada
// celular del módulo Flow
export default async function PetrideScreenPage({
  params
}: PetrideScreenPageProps) {
  const { screen } = await params;
  return <PetrideFlowScreenView screenKey={screen} />;
}

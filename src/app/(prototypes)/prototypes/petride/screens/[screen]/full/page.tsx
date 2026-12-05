import { PetrideFlowScreenView } from '@/domains/petride/components/organisms/petride-flow-screen-view';
import { PETRIDE_ALL_SCREENS } from '@/domains/petride/components/organisms/petride-flow-screens';

type PetrideFullScreenPageProps = {
  params: Promise<{ screen: string }>;
};

export function generateStaticParams() {
  return PETRIDE_ALL_SCREENS.map(item => ({ screen: item.key }));
}

// La misma pantalla sin hora ni isla: en celular llena la pantalla de quien
// mira el caso, que ya tiene su propia barra de estado
export default async function PetrideFullScreenPage({
  params
}: PetrideFullScreenPageProps) {
  const { screen } = await params;
  return <PetrideFlowScreenView screenKey={screen} hasStatusBar={false} />;
}

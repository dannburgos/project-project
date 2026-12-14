import { ToyotaVisual } from '@/components/atoms/toyota-visual';
import { ToyotaChapter } from '@/components/molecules/toyota-chapter';
import { ToyotaHead } from '@/components/molecules/toyota-head';
import { ToyotaOpener } from '@/components/molecules/toyota-opener';
import type { ToyotaWireframes as ToyotaWireframesContent } from '@/content/toyota-story.types';

type ToyotaWireframesProps = {
  index: number;
  label: string;
  wireframes: ToyotaWireframesContent;
};

// 05 · Wireframes: el espacio para las pantallas en baja fidelidad
export function ToyotaWireframes({
  index,
  label,
  wireframes
}: ToyotaWireframesProps) {
  return (
    <ToyotaChapter index={index} world="light" label={label}>
      <ToyotaOpener opener={wireframes.opener} />

      <div className="ty-module">
        <ToyotaHead head={wireframes.head} size="large" />
        <ToyotaVisual
          visual={wireframes.visual}
          className="ty-media ty-media--wide"
        />
      </div>
    </ToyotaChapter>
  );
}

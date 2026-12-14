import { ToyotaVisual } from '@/components/atoms/toyota-visual';
import { ToyotaChapter } from '@/components/molecules/toyota-chapter';
import { ToyotaHead } from '@/components/molecules/toyota-head';
import { ToyotaOpener } from '@/components/molecules/toyota-opener';
import type { ToyotaPrototype as ToyotaPrototypeContent } from '@/content/toyota-story.types';

type ToyotaPrototypeProps = {
  index: number;
  label: string;
  prototype: ToyotaPrototypeContent;
};

// 07 · Prototipo: su espacio y el enlace a las pantallas
export function ToyotaPrototype({
  index,
  label,
  prototype
}: ToyotaPrototypeProps) {
  return (
    <ToyotaChapter index={index} world="light" label={label}>
      <ToyotaOpener opener={prototype.opener} />

      <div className="ty-module">
        <ToyotaHead head={prototype.head} size="large" />
        <ToyotaVisual
          visual={prototype.visual}
          className="ty-media ty-media--wide"
        />
        <a
          className="ty-link"
          href={prototype.link.href}
          target="_blank"
          rel="noreferrer"
        >
          {prototype.link.label}
        </a>
      </div>
    </ToyotaChapter>
  );
}

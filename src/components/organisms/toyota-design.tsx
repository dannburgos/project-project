import { ToyotaChapter } from '@/components/molecules/toyota-chapter';
import { ToyotaDesignSystem } from '@/components/molecules/toyota-design-system';
import { ToyotaHead } from '@/components/molecules/toyota-head';
import { ToyotaOpener } from '@/components/molecules/toyota-opener';
import type { ToyotaDesign as ToyotaDesignContent } from '@/content/toyota-story.types';

type ToyotaDesignProps = {
  index: number;
  label: string;
  design: ToyotaDesignContent;
};

// 06 · Sistema de diseño del prototipo, documentado como un inspector
// interactivo
export function ToyotaDesign({ index, label, design }: ToyotaDesignProps) {
  return (
    <ToyotaChapter index={index} world="dark" mobileWorld="light" label={label}>
      <ToyotaOpener opener={design.opener} />

      <div className="ty-module">
        <ToyotaHead head={design.head} size="large" />
        <ToyotaDesignSystem system={design.system} />
      </div>
    </ToyotaChapter>
  );
}

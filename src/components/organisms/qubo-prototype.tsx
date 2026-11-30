import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboHotspots } from '@/components/molecules/qubo-hotspots';
import { QuboOpener } from '@/components/molecules/qubo-opener';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import type { QuboPrototype as QuboPrototypeContent } from '@/content/qubo-story.types';

type QuboPrototypeProps = {
  id: string;
  prototype: QuboPrototypeContent;
};

// 08 · Prototipo. Las dos pantallas héroe, cada una en su panel con puntos que explican
// qué resuelve cada parte (referencia: los puntos sobre la foto de Armor). Se
// llena con las pantallas reales cuando existan.
export function QuboPrototype({ id, prototype }: QuboPrototypeProps) {
  const titleId = `${id}-title`;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboOpener head={prototype.head} titleId={titleId} />
      {prototype.heroes.map(hero => (
        <QuboPanel key={hero.number} className="qb-spread qb-hero">
          <QuboHotspots hero={hero} hint={prototype.hotspotHint} />
        </QuboPanel>
      ))}
    </QuboChapter>
  );
}

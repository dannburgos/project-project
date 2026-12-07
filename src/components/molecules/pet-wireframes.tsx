import { PetWireframeSheet } from '@/components/atoms/pet-wireframe-sheet';
import type { PetWireframe } from '@/content/petride-story.types';

type PetWireframesProps = {
  wireframes: readonly PetWireframe[];
};

// Hojas de papel con la estructura de cuatro pantallas. Al llegar a la vista
// cada una se dibuja sola, trazo por trazo, en 1,9 segundos
export function PetWireframes({ wireframes }: PetWireframesProps) {
  return (
    <ol className="pet-wire" data-pet-wireframes>
      {wireframes.map((wireframe, index) => (
        <li key={wireframe.key} className="pet-wire__item">
          <figure className="pet-wire__sheet" data-wire-sheet>
            <PetWireframeSheet screen={wireframe.key} />
            <figcaption className="pet-wire__caption">
              <span className="pet-wire__step">
                {String(index + 1).padStart(2, '0')}
              </span>
              {wireframe.name}
            </figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}

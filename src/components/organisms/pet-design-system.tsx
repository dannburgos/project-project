import { PetModuleTitle } from '@/components/molecules/pet-module-title';
import { PetDsBehavior } from '@/components/organisms/pet-ds-behavior';
import { PetDsComponents } from '@/components/organisms/pet-ds-components';
import { PetDsFoundations } from '@/components/organisms/pet-ds-foundations';
import type { PetDesignSystem as PetDesignSystemContent } from '@/content/pet-design-system.types';

type PetDesignSystemProps = {
  system: PetDesignSystemContent;
};

// Sistema de diseño de la app, en tres categorías. En celular cada una es un
// desplegable; en pantallas grandes van todas abiertas
export function PetDesignSystem({ system }: PetDesignSystemProps) {
  const blocks = [
    {
      title: system.groups.foundations,
      content: <PetDsFoundations foundations={system.foundations} />
    },
    {
      title: system.groups.components,
      content: <PetDsComponents components={system.components} />
    },
    {
      title: system.groups.behavior,
      content: <PetDsBehavior behavior={system.behavior} />
    }
  ];

  return (
    <div className="pet-module pet-ds">
      <PetModuleTitle text={system.title} />
      <p className="pet-module__lead" data-pet-rise>
        {system.lead}
      </p>
      {blocks.map((block, index) => (
        <details
          key={block.title}
          className="pet-ds__block"
          open
          data-expanded="true"
        >
          <summary className="pet-ds__summary" data-pet-rise>
            <h4 className="pet-ds__block-title">
              <span className="pet-ds__block-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              {block.title}
            </h4>
          </summary>
          <div className="pet-ds__panel">{block.content}</div>
        </details>
      ))}
    </div>
  );
}

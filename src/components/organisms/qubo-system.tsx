import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboOpener } from '@/components/molecules/qubo-opener';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import { QuboDsComponents } from '@/components/organisms/qubo-ds-components';
import {
  QuboDsExplorer,
  type QuboDsCategory
} from '@/components/organisms/qubo-ds-explorer';
import { QuboDsFoundations } from '@/components/organisms/qubo-ds-foundations';
import type { QuboSystem as QuboSystemContent } from '@/content/qubo-story.types';

type QuboSystemProps = {
  id: string;
  system: QuboSystemContent;
};

// 07 · Sistema de diseño de la app en modo oscuro. Mismas categorías que el de
// PetRide. Se explora como brand.dropbox.com: un mosaico para elegir y un
// recorrido por fundamentos y componentes con submenú lateral.
export function QuboSystem({ id, system }: QuboSystemProps) {
  const titleId = `${id}-title`;
  const { foundations, components } = system;
  const categories: QuboDsCategory[] = [
    { id: 'color', name: foundations.color.title, group: foundations.title },
    { id: 'type', name: foundations.type.title, group: foundations.title },
    { id: 'shape', name: foundations.shape.title, group: foundations.title },
    { id: 'icons', name: foundations.icons.title, group: foundations.title },
    { id: 'motion', name: foundations.motion.title, group: foundations.title },
    { id: 'buttons', name: components.buttons.title, group: components.title },
    { id: 'fields', name: components.fields.title, group: components.title },
    { id: 'cards', name: components.cards.title, group: components.title },
    {
      id: 'navigation',
      name: components.navigation.title,
      group: components.title
    },
    {
      id: 'feedback',
      name: components.feedback.title,
      group: components.title
    },
    { id: 'screens', name: components.screens.title, group: components.title }
  ];
  const blocks = [
    {
      title: system.foundations.title,
      content: <QuboDsFoundations foundations={system.foundations} />
    },
    {
      title: system.components.title,
      content: <QuboDsComponents components={system.components} />
    }
  ];

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboOpener head={system.head} titleId={titleId} />

      <QuboPanel className="qb-spread">
        <QuboDsExplorer categories={categories} labels={system.explorer}>
          {blocks.map((block, index) => (
            <section
              key={block.title}
              className="qb-ds-block"
              aria-label={block.title}
            >
              <h3 className="qb-ds-block__title" data-qb-reveal>
                <span className="qb-ds-block__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {block.title}
              </h3>
              {block.content}
            </section>
          ))}
        </QuboDsExplorer>
      </QuboPanel>
    </QuboChapter>
  );
}

import localFont from 'next/font/local';

import { QuboMotion } from '@/components/atoms/qubo-motion';
import { QuboIndex } from '@/components/molecules/qubo-index';
import { QuboArchitecture } from '@/components/organisms/qubo-architecture';
import { QuboClosing } from '@/components/organisms/qubo-closing';
import { QuboCover } from '@/components/organisms/qubo-cover';
import { QuboOpportunity } from '@/components/organisms/qubo-opportunity';
import { QuboProblem } from '@/components/organisms/qubo-problem';
import { QuboPrototype } from '@/components/organisms/qubo-prototype';
import { QuboResearch } from '@/components/organisms/qubo-research';
import { QuboStrategy } from '@/components/organisms/qubo-strategy';
import { QuboSystem } from '@/components/organisms/qubo-system';
import { QuboUser } from '@/components/organisms/qubo-user';
import { QuboUserFlow } from '@/components/organisms/qubo-user-flow';
import type { QuboStory as QuboStoryContent } from '@/content/qubo-story.types';
import { cn } from '@/lib/utils';

// General Sans es la tipografía de Qubo (Regular, Medium y Bold, de
// Fontshare, servida desde el proyecto). Bold va en el nombre de la portada y en
// las comillas.
const generalSans = localFont({
  src: [
    {
      path: '../../fonts/general-sans/GeneralSans-Regular.woff2',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../../fonts/general-sans/GeneralSans-Medium.woff2',
      weight: '500',
      style: 'normal'
    },
    {
      path: '../../fonts/general-sans/GeneralSans-Bold.woff2',
      weight: '700',
      style: 'normal'
    }
  ],
  variable: '--font-qubo',
  display: 'swap'
});

type QuboStoryProps = {
  story: QuboStoryContent;
};

// Caso Pulso by Qubo Bank, con la plantilla de later.com/made-you-look:
// portada, contexto, los capítulos (panel de marca, contenido y cita) y el
// cierre. Todo baja en vertical.
export function QuboStory({ story }: QuboStoryProps) {
  const section = (index: number) => story.sections[index];

  return (
    <div className={cn('qb-story', generalSans.variable)}>
      <QuboIndex sections={story.sections} labels={story.labels} />

      <div className="qb-track">
        <QuboCover cover={story.cover} />
        <QuboOpportunity id={section(0).id} opportunity={story.opportunity} />
        <QuboProblem id={section(1).id} problem={story.problem} />
        <QuboResearch id={section(2).id} research={story.research} />
        <QuboUser id={section(3).id} user={story.user} />
        <QuboStrategy id={section(4).id} strategy={story.strategy} />
        <QuboArchitecture
          id={section(5).id}
          architecture={story.architecture}
        />
        <QuboUserFlow id={section(6).id} userFlow={story.userFlow} />
        <QuboSystem id={section(7).id} system={story.system} />
        <QuboPrototype id={section(8).id} prototype={story.prototype} />
        <QuboClosing closing={story.closing} />
      </div>

      <QuboMotion />
    </div>
  );
}

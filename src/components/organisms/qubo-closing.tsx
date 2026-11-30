import { QuboPanel } from '@/components/molecules/qubo-panel';
import type { QuboClosing as QuboClosingContent } from '@/content/qubo-story.types';

type QuboClosingProps = {
  closing: QuboClosingContent;
};

// Cierre del recorrido: panel de marca con una pregunta y el paso siguiente
// (como el cierre de Made You Look)
export function QuboClosing({ closing }: QuboClosingProps) {
  return (
    <div className="qb-part">
      <QuboPanel className="qb-closing">
        <div className="qb-closing__body" data-qb-reveal>
          <p className="qb-closing__title">{closing.title}</p>
          <p className="qb-closing__text">{closing.text}</p>
          <a className="qb-closing__action" href={closing.href}>
            {closing.action}
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </QuboPanel>
    </div>
  );
}

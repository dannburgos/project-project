import { ArrowUpRight, Play } from 'lucide-react';

import { WorkCaseCover } from '@/components/atoms/work-hero';
import type { WorkFileCopy, WorkCase } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkPrototypePanelProps = {
  copy: WorkFileCopy;
  item: WorkCase | null;
};

// Pestaña «Prototipo» del panel: como en Figma, desde aquí se abre el
// prototipo navegable del caso elegido, si lo tiene
export function WorkPrototypePanel({ copy, item }: WorkPrototypePanelProps) {
  if (!item) {
    return <p className="wk-proto__empty">{copy.prototypeIdle}</p>;
  }
  if (!item.prototype) {
    return <p className="wk-proto__empty">{copy.prototypeEmpty}</p>;
  }
  return (
    <div className="wk-proto">
      <h3 className="wk-page__title">{copy.prototypeTitle}</h3>
      <span
        className={cn(
          'wk-proto__cover',
          item.kind === 'app' && 'wk-page__cover--phone'
        )}
      >
        <WorkCaseCover item={item} />
        <span className="wk-proto__play">
          <Play aria-hidden="true" />
        </span>
      </span>
      <p className="wk-proto__text">{copy.prototypeText}</p>
      <a
        className="wk-proto__open"
        href={item.prototype}
        target="_blank"
        rel="noreferrer"
      >
        {copy.prototypeOpen}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

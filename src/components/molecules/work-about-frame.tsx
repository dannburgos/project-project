import { ArrowUpRight, Monitor } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, MouseEvent } from 'react';

import type { WorkAboutFrame as WorkAboutFrameData } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkAboutFrameProps = {
  item: WorkAboutFrameData;
  // En la lista del celular el frame no se ubica en el lienzo
  isInList?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

// «Sobre mí» como una página más del archivo: un frame web con la
// presentación de Daniela (texto, etiquetas y la foto pendiente) que lleva a
// About. No se genera con el prompt ni cuenta como caso visto.
export function WorkAboutFrame({
  item,
  isInList = false,
  onClick
}: WorkAboutFrameProps) {
  const box: CSSProperties | undefined = isInList
    ? undefined
    : {
        left: item.frame.x,
        top: item.frame.y,
        width: item.frame.w,
        height: item.frame.h
      };

  return (
    <Link
      href={item.href}
      className={cn('wk-frame', 'wk-about', isInList && 'wk-frame--list')}
      style={box}
      aria-label={item.ariaLabel}
      onClick={onClick}
    >
      <span className="wk-frame__label">
        <Monitor aria-hidden="true" />
        {item.name}
        <em>{item.category}</em>
      </span>
      <span className="wk-frame__stage">
        <span className="wk-frame__fb">
          <span className="wk-about__page">
            <span className="wk-about__nav" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wk-about__body">
              <span className="wk-about__eyebrow">{item.eyebrow}</span>
              <span className="wk-about__title">{item.title}</span>
              <span className="wk-about__text">{item.text}</span>
              <span className="wk-about__tags">
                {item.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </span>
              <span className="wk-about__action">
                {item.action}
                <ArrowUpRight aria-hidden="true" />
              </span>
            </span>
            <span className="wk-about__photo">{item.photoLabel}</span>
          </span>
        </span>
      </span>
    </Link>
  );
}

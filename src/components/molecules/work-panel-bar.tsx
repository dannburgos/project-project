'use client';

import { Check, ChevronDown, Copy, Mail, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import type { WorkFileCopy } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

export type WorkPanelTab = 'design' | 'prototype';

type WorkPanelBarProps = {
  copy: WorkFileCopy;
  zoom: number;
  tab: WorkPanelTab;
  onTab: (tab: WorkPanelTab) => void;
  onPresent: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
};

// Un enlace solo se muestra si ya tiene dirección real
const hasLink = (href: string) => Boolean(href) && href !== '#';

// Barra de arriba del panel derecho, como la de Figma: tu avatar, ▶ para
// presentar, «Compartir» (los datos de contacto), las pestañas Diseño y
// Prototipo y el zoom del lienzo con su menú.
export function WorkPanelBar({
  copy,
  zoom,
  tab,
  onTab,
  onPresent,
  onZoomIn,
  onZoomOut,
  onFit
}: WorkPanelBarProps) {
  const [menu, setMenu] = useState<'share' | 'zoom' | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  // Clic afuera o Esc cierran el menú abierto
  useEffect(() => {
    if (!menu) return;
    const handlePointer = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setMenu(null);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(null);
    };
    window.addEventListener('pointerdown', handlePointer);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('pointerdown', handlePointer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menu]);

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(copy.email).catch(() => undefined);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), 1400);
  };

  const runZoom = (action: () => void) => {
    action();
    setMenu(null);
  };

  return (
    <div ref={barRef} className="wk-bar" data-wk-ui>
      <div className="wk-bar__top">
        <span className="wk-bar__avatar" aria-label={copy.avatarLabel}>
          {copy.avatar}
        </span>
        <button
          type="button"
          className="wk-bar__icon"
          aria-label={copy.present}
          title={copy.present}
          onClick={onPresent}
        >
          <Play aria-hidden="true" />
        </button>
        <div className="wk-bar__share">
          <button
            type="button"
            className="wk-bar__share-button"
            aria-expanded={menu === 'share'}
            onClick={() => setMenu(menu === 'share' ? null : 'share')}
          >
            {copy.share}
          </button>
          {menu === 'share' && (
            <div className="wk-bar__menu wk-bar__menu--share" role="dialog">
              <p className="wk-bar__menu-title">{copy.shareTitle}</p>
              <a className="wk-bar__mail" href={`mailto:${copy.email}`}>
                <Mail aria-hidden="true" />
                {copy.email}
              </a>
              <button
                type="button"
                className="wk-bar__item"
                onClick={handleCopyEmail}
              >
                {isCopied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                {isCopied ? copy.emailCopied : copy.copyEmail}
              </button>
              {[copy.linkedin, copy.cv]
                .filter(link => hasLink(link.href))
                .map(link => (
                  <a
                    key={link.label}
                    className="wk-bar__item"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
            </div>
          )}
        </div>
      </div>
      <div className="wk-bar__tabs">
        <div className="wk-bar__tablist" role="tablist">
          {(['design', 'prototype'] as const).map(entry => (
            <button
              key={entry}
              type="button"
              role="tab"
              aria-selected={tab === entry}
              className={cn('wk-bar__tab', tab === entry && 'wk-bar__tab--on')}
              onClick={() => onTab(entry)}
            >
              {copy.tabs[entry]}
            </button>
          ))}
        </div>
        <div className="wk-bar__zoom">
          <button
            type="button"
            className="wk-bar__zoom-button"
            aria-expanded={menu === 'zoom'}
            onClick={() => setMenu(menu === 'zoom' ? null : 'zoom')}
          >
            {zoom}%
            <ChevronDown aria-hidden="true" />
          </button>
          {menu === 'zoom' && (
            <div className="wk-bar__menu wk-bar__menu--zoom" role="menu">
              <button
                type="button"
                role="menuitem"
                className="wk-bar__item"
                onClick={() => runZoom(onZoomIn)}
              >
                {copy.zoomMenu.zoomIn}
                <kbd>+</kbd>
              </button>
              <button
                type="button"
                role="menuitem"
                className="wk-bar__item"
                onClick={() => runZoom(onZoomOut)}
              >
                {copy.zoomMenu.zoomOut}
                <kbd>−</kbd>
              </button>
              <button
                type="button"
                role="menuitem"
                className="wk-bar__item"
                onClick={() => runZoom(onFit)}
              >
                {copy.zoomMenu.fit}
                <kbd>0</kbd>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

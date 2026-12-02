'use client';

import { Check, ChevronDown, Copy, FileText, Mail, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import type { WorkFileCopy } from '@/content/work-canvas.types';

export type WorkPanelTab = 'design' | 'prototype';

type WorkPanelBarProps = {
  copy: WorkFileCopy;
  zoom: number;
  // Los datos del archivo (la «página» de Figma sin selección)
  fileMenu: ReactNode;
  onPresent: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
};

type WorkBarMenu = 'zoom' | 'file' | 'share';

// Un enlace solo se muestra si ya tiene dirección real
const hasLink = (href: string) => Boolean(href) && href !== '#';

// Barra flotante arriba a la derecha del lienzo, como la de Figma: el zoom
// con su menú, ▶ para presentar, «Archivo» (los datos de la página) y
// «Compartir» (los datos de contacto).
export function WorkPanelBar({
  copy,
  zoom,
  fileMenu,
  onPresent,
  onZoomIn,
  onZoomOut,
  onFit
}: WorkPanelBarProps) {
  const [menu, setMenu] = useState<WorkBarMenu | null>(null);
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

  const handleToggle = (next: WorkBarMenu) =>
    setMenu(menu === next ? null : next);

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
      <div className="wk-bar__zoom">
        <button
          type="button"
          className="wk-bar__zoom-button"
          aria-expanded={menu === 'zoom'}
          onClick={() => handleToggle('zoom')}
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

      <span className="wk-bar__sep" />

      <button
        type="button"
        className="wk-bar__icon"
        aria-label={copy.present}
        title={copy.present}
        onClick={onPresent}
      >
        <Play aria-hidden="true" />
      </button>

      <div className="wk-bar__file">
        <button
          type="button"
          className="wk-bar__icon"
          aria-label={copy.fileMenu}
          title={copy.fileMenu}
          aria-expanded={menu === 'file'}
          onClick={() => handleToggle('file')}
        >
          <FileText aria-hidden="true" />
        </button>
        {menu === 'file' && (
          <div
            className="wk-bar__menu wk-bar__menu--file"
            role="dialog"
            data-wk-scroll
          >
            {fileMenu}
          </div>
        )}
      </div>

      <div className="wk-bar__share">
        <button
          type="button"
          className="wk-bar__share-button"
          aria-expanded={menu === 'share'}
          onClick={() => handleToggle('share')}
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
  );
}

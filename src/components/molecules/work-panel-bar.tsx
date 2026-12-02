'use client';

import { ArrowUpRight, ChevronDown, Mail } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { LinkedinLogo } from '@/components/atoms/linkedin-logo';
import { WhatsappLogo } from '@/components/atoms/whatsapp-logo';
import type { WorkFileCopy } from '@/content/work-canvas.types';

export type WorkPanelTab = 'design' | 'prototype';

type WorkPanelBarProps = {
  copy: WorkFileCopy;
  zoom: number;
  // Los datos del archivo (la «página» de Figma sin selección)
  // Las herramientas del archivo (mover, mano y comentar)
  tools: ReactNode;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
};

type WorkBarMenu = 'zoom' | 'share';

// Un enlace solo se muestra si ya tiene dirección real
const hasLink = (href: string) => Boolean(href) && href !== '#';

// Barra flotante arriba a la derecha del lienzo, como la de Figma: el zoom
// con su menú, las herramientas y «Contáctame» (correo, LinkedIn y
// WhatsApp).
export function WorkPanelBar({
  copy,
  zoom,
  tools,
  onZoomIn,
  onZoomOut,
  onFit
}: WorkPanelBarProps) {
  const [menu, setMenu] = useState<WorkBarMenu | null>(null);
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

      {tools}

      <span className="wk-bar__sep" />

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
            <a className="wk-bar__contact" href={`mailto:${copy.email}`}>
              <span className="wk-bar__badge wk-bar__badge--mail">
                <Mail aria-hidden="true" />
              </span>
              <span className="wk-bar__contact-text">
                <small>{copy.emailLabel}</small>
                {copy.email}
              </span>
              <ArrowUpRight className="wk-bar__go" aria-hidden="true" />
            </a>
            <a
              className="wk-bar__contact"
              href={copy.linkedin.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="wk-bar__badge wk-bar__badge--linkedin">
                <LinkedinLogo />
              </span>
              <span className="wk-bar__contact-text">
                <small>{copy.linkedin.label}</small>
                {copy.linkedinProfile}
              </span>
              <ArrowUpRight className="wk-bar__go" aria-hidden="true" />
            </a>
            <a
              className="wk-bar__contact"
              href={copy.whatsapp.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="wk-bar__badge wk-bar__badge--whatsapp">
                <WhatsappLogo />
              </span>
              <span className="wk-bar__contact-text">
                <small>{copy.whatsapp.label}</small>
                {copy.whatsappAction}
              </span>
              <ArrowUpRight className="wk-bar__go" aria-hidden="true" />
            </a>
            {hasLink(copy.cv.href) && (
              <a
                className="wk-bar__item"
                href={copy.cv.href}
                target="_blank"
                rel="noreferrer"
              >
                {copy.cv.label}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

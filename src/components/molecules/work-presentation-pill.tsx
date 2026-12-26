'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';
import { useEffect, useRef } from 'react';

import type {
  WorkCase,
  WorkPresentationCopy
} from '@/content/work-canvas.types';
import { useHideOnScrollDown } from '@/hooks/use-hide-on-scroll-down';
import { useReloadToTop } from '@/hooks/use-reload-to-top';
import { useSurfaceUnder } from '@/hooks/use-surface-under';
import {
  playLeaveTransition,
  releaseOpenTransition
} from '@/lib/work-open-transition';
import { markWorkReturn } from '@/lib/work-session';

type WorkPresentationPillProps = {
  item: WorkCase;
  copy: WorkPresentationCopy;
};

let isLeaving = false;

// Cuánto se espera al archivo antes de quitar la portada de todas formas
const LEAVE_SAFETY_MS = 8000;

// Vuelve al archivo: la portada cubre la pantalla (con un fundido si se
// estaba más abajo en el caso) y, ya en Work, se encoge hasta su frame
async function leaveCase(item: WorkCase, push: (href: string) => void) {
  if (isLeaving) return;
  isLeaving = true;
  markWorkReturn(item.slug);
  if (item.hero) await playLeaveTransition({ desktopSrc: item.hero.desktop });
  push('/work');
  // Por si el archivo no llega: la capa nunca se queda pegada
  window.setTimeout(() => releaseOpenTransition(0), LEAVE_SAFETY_MS);
  isLeaving = false;
}

// Un caso abierto desde Work es el archivo en «modo presentación»: el caso
// ocupa toda la pantalla con su marca y solo queda esta píldora flotando, con
// la vuelta al archivo y tu «Tú».
// Esc también devuelve al archivo, como al salir de presentar en Figma.
export function WorkPresentationPill({
  item,
  copy
}: WorkPresentationPillProps) {
  const router = useRouter();
  useReloadToTop();
  // La flecha de celular se va al bajar y vuelve al subir, junto con el logo
  // y el menú del sitio
  const isBackHidden = useHideOnScrollDown(false);
  // Como el botón del menú, se aclara sobre superficies claras
  const backRef = useRef<HTMLAnchorElement>(null);
  const backSurface = useSurfaceUnder(backRef, item.slug);

  // Si se llegó desde Work, la capa de apertura se va ahora que el caso está
  // Salir del caso por cualquier vía (también «atrás» del navegador) cuenta
  // como volver al archivo
  useEffect(() => {
    releaseOpenTransition();
    return () => markWorkReturn(item.slug);
  }, [item.slug]);

  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void leaveCase(item, router.push);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // Si hay un diálogo abierto, Esc es para cerrarlo
      if (document.querySelector('[aria-modal="true"], dialog[open]')) return;
      void leaveCase(item, router.push);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, router]);

  return (
    <>
      {/* En celular no cabe la píldora: queda una flecha a la izquierda del
          logo, siempre a mano */}
      <Link
        href="/work"
        ref={backRef}
        className="wk-present-back"
        data-hidden={isBackHidden}
        data-surface-light={backSurface === 'light'}
        aria-label={copy.backShortLabel}
        onClick={handleBack}
      >
        <ArrowLeft aria-hidden="true" />
      </Link>
      <nav className="wk-present" aria-label={item.name}>
        <Link
          href="/work"
          className="wk-present__back"
          aria-label={copy.backLabel}
          onClick={handleBack}
        >
          <ArrowLeft aria-hidden="true" />
          {copy.back}
        </Link>
        <span className="wk-present__you">{copy.you}</span>
      </nav>
    </>
  );
}

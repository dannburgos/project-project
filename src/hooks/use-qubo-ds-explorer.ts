'use client';

import { useEffect, useRef, useState } from 'react';

import { scrollPageTo } from '@/lib/page-scroll';

type ExplorerView = 'mosaic' | 'tour';
type RailState = 'open' | 'collapsed';

// Espacio que se deja arriba al llegar a una categoría (la barra del sitio)
const TOP_OFFSET = 120;

// Lleva la página a un punto: directo con «reducir movimiento», suave si no
function goTo(top: number) {
  const isReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (isReduced) window.scrollTo({ top });
  else scrollPageTo(top, { duration: 1.1 });
}

// Explorador del sistema de diseño (referencia: brand.dropbox.com). Empieza
// en el mosaico de categorías; al elegir una se abre el recorrido justo en
// ella, con el submenú lateral. Elegir en el submenú lo repliega a una franja,
// y tocar la franja vuelve al mosaico. Al llegar a la última categoría, o
// fuera del sistema, el submenú se oculta.
export function useQuboDsExplorer(ids: readonly string[]) {
  const ref = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<string | null>(null);
  const [view, setView] = useState<ExplorerView>('mosaic');
  const [rail, setRail] = useState<RailState>('open');
  const [activeId, setActiveId] = useState(ids[0]);
  const [isRailShown, setIsRailShown] = useState(false);
  const idsKey = ids.join(',');

  const scrollToCategory = (id: string) => {
    const target = ref.current?.querySelector<HTMLElement>(
      `[data-ds-id="${id}"]`
    );
    if (!target) return;
    goTo(target.getBoundingClientRect().top + window.scrollY - TOP_OFFSET);
  };

  // Al abrir el recorrido desde el mosaico, baja a la categoría elegida
  useEffect(() => {
    if (view !== 'tour' || !pendingRef.current) return;
    const id = pendingRef.current;
    pendingRef.current = null;
    const frameId = requestAnimationFrame(() => {
      const target = ref.current?.querySelector<HTMLElement>(
        `[data-ds-id="${id}"]`
      );
      if (!target) return;
      goTo(target.getBoundingClientRect().top + window.scrollY - TOP_OFFSET);
    });
    return () => cancelAnimationFrame(frameId);
  }, [view]);

  // En el recorrido: qué categoría se está viendo y si el submenú se muestra
  useEffect(() => {
    const root = ref.current;
    if (view !== 'tour' || !root) return;
    const list = idsKey.split(',');

    const update = () => {
      const marker = window.innerHeight * 0.4;
      let current = list[0];
      list.forEach(id => {
        const section = root.querySelector(`[data-ds-id="${id}"]`);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });
      setActiveId(current);

      const tour = root.querySelector('.qb-dsx__tour')?.getBoundingClientRect();
      const isInside = Boolean(
        tour && tour.top < marker && tour.bottom > window.innerHeight * 0.6
      );
      setIsRailShown(isInside && current !== list[list.length - 1]);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [view, idsKey]);

  const handleOpen = (id: string) => {
    setRail('open');
    setActiveId(id);
    if (view === 'tour') {
      scrollToCategory(id);
      return;
    }
    pendingRef.current = id;
    setView('tour');
  };

  const handlePick = (id: string) => {
    scrollToCategory(id);
    setRail('collapsed');
  };

  const handleBack = () => {
    setView('mosaic');
    setRail('open');
    setIsRailShown(false);
    const root = ref.current;
    if (root) {
      goTo(root.getBoundingClientRect().top + window.scrollY - TOP_OFFSET);
    }
  };

  return {
    ref,
    view,
    rail,
    activeId,
    isRailShown,
    handleOpen,
    handlePick,
    handleBack
  };
}

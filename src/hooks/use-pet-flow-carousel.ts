'use client';

import { useEffect, useRef, useState } from 'react';

// Mismo corte que el resto del caso: hasta aquí es celular
const COMPACT_QUERY = '(max-width: 767px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';
// Tamaño real de cada pantalla del prototipo
const SCREEN_WIDTH = 390;
const SCREEN_HEIGHT = 844;
const PHONE_SELECTOR = '.pet-flowshow__phone';

function indexOf(track: HTMLElement) {
  return Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
}

function scrollToIndex(
  track: HTMLElement | null,
  index: number,
  isSmooth: boolean
) {
  if (!track) return;
  const shouldAnimate = isSmooth && !window.matchMedia(MOTION_QUERY).matches;
  track.scrollTo({
    left: index * track.clientWidth,
    behavior: shouldAnimate ? 'smooth' : 'instant'
  });
}

// Carrusel de pantallas de un flujo en celular: cada pantalla se contiene en
// el espacio visible y se pasa deslizando. También se abre a pantalla completa, con
// la pantalla tan grande como quepa
export function usePetFlowCarousel() {
  const trackRef = useRef<HTMLOListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullTrackRef = useRef<HTMLDivElement>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullIndex, setFullIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(COMPACT_QUERY);
    const handleChange = () => setIsCompact(media.matches);
    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  // En el carrusel, el CSS contiene el teléfono en el espacio visible; aquí
  // solo se mide su ancho para escalar la pantalla del prototipo dentro.
  // Todos los teléfonos miden lo mismo: basta con observar el primero
  useEffect(() => {
    const track = trackRef.current;
    const phone = track?.querySelector<HTMLElement>(PHONE_SELECTOR);
    if (!track || !phone || !isCompact) return;
    const observer = new ResizeObserver(([entry]) => {
      track.style.setProperty(
        '--pet-flow-fit',
        String(entry.contentRect.width / SCREEN_WIDTH)
      );
    });
    observer.observe(phone);
    return () => {
      observer.disconnect();
      track.style.removeProperty('--pet-flow-fit');
    };
  }, [isCompact]);

  // A pantalla completa, lo más grande que quepa sin recortarse
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      dialog.style.setProperty(
        '--pet-flow-fit',
        String(Math.min(width / SCREEN_WIDTH, height / SCREEN_HEIGHT))
      );
    });
    observer.observe(dialog);
    // Arranca en la pantalla que se estaba viendo
    scrollToIndex(fullTrackRef.current, fullIndex, false);
    return () => observer.disconnect();
    // Solo al abrir: después la persona la mueve deslizando
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleTrackScroll = () => {
    if (trackRef.current) setActiveIndex(indexOf(trackRef.current));
  };

  const handleFullScroll = () => {
    if (fullTrackRef.current) setFullIndex(indexOf(fullTrackRef.current));
  };

  const handleGoTo = (index: number) => {
    scrollToIndex(trackRef.current, index, true);
  };

  const handleOpen = () => {
    setFullIndex(activeIndex);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const handleClose = () => dialogRef.current?.close();

  // Al cerrar (botón o tecla Escape), el carrusel queda donde iba
  const handleDialogClose = () => {
    setIsOpen(false);
    setActiveIndex(fullIndex);
    scrollToIndex(trackRef.current, fullIndex, false);
  };

  return {
    trackRef,
    dialogRef,
    fullTrackRef,
    isCompact,
    isOpen,
    activeIndex,
    fullIndex,
    handleTrackScroll,
    handleFullScroll,
    handleGoTo,
    handleOpen,
    handleClose,
    handleDialogClose
  };
}

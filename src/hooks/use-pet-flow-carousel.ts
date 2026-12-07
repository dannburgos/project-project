'use client';

import { useEffect, useRef, useState } from 'react';

// Mismo corte que el resto del caso: hasta aquí es celular
const COMPACT_QUERY = '(max-width: 767px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';
// Tamaño real de cada pantalla del prototipo
const SCREEN_WIDTH = 390;
const SCREEN_HEIGHT = 844;
const PHONE_SELECTOR = '.pet-flowshow__phone';
// Las pantallas empiezan a cargar cuando el flujo está a dos pantallas de
// distancia, antes de que la persona llegue: así ya están listas al verlas
const NEAR_MARGIN = '200% 0px';

// Cuánto avanza el carril de una pantalla a la siguiente. En el carrusel es
// menos que su ancho, porque las vecinas asoman; a pantalla completa, todo
function stepOf(track: HTMLElement) {
  const first = track.firstElementChild as HTMLElement | null;
  return Math.max(first?.offsetWidth ?? track.clientWidth, 1);
}

function indexOf(track: HTMLElement) {
  return Math.round(track.scrollLeft / stepOf(track));
}

function scrollToIndex(
  track: HTMLElement | null,
  index: number,
  isSmooth: boolean
) {
  if (!track) return;
  const shouldAnimate = isSmooth && !window.matchMedia(MOTION_QUERY).matches;
  track.scrollTo({
    left: index * stepOf(track),
    behavior: shouldAnimate ? 'smooth' : 'instant'
  });
}

// Carrusel de pantallas de un flujo en celular: cada pantalla se contiene en
// el espacio visible, con las vecinas asomando, y se pasa deslizando. También
// se abre a pantalla completa, con la pantalla tan grande como quepa
export function usePetFlowCarousel() {
  const trackRef = useRef<HTMLOListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullTrackRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  // Mientras los controles están a la vista, la flor del submenú (fija abajo
  // a la izquierda) se esconde para no taparlos
  const [isControlsVisible, setIsControlsVisible] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullIndex, setFullIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  // Cada pantalla es una página aparte. Dentro del carrusel horizontal, el
  // navegador no empieza a cargar las que están fuera de vista hasta que se
  // desliza hacia ellas, y entonces se ven tardar. Por eso, ya cerca del
  // carrusel, se cargan la pantalla a la vista y sus vecinas, y al avanzar se
  // precarga la siguiente. Las ya cargadas se quedan
  const [isNear, setIsNear] = useState(false);
  const [warmIndexes, setWarmIndexes] = useState<ReadonlySet<number>>(
    () => new Set([0, 1])
  );

  const warmAround = (index: number) => {
    setWarmIndexes(current => {
      const around = [index - 1, index, index + 1].filter(
        item => item >= 0 && !current.has(item)
      );
      return around.length ? new Set([...current, ...around]) : current;
    });
  };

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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: NEAR_MARGIN }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !isCompact) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsControlsVisible(entry.isIntersecting)
    );
    observer.observe(controls);
    return () => observer.disconnect();
  }, [isCompact]);

  // Ya cerca del flujo, en escritorio se cargan todas sus pantallas (van una
  // debajo de otra); en celular, solo la que se ve y sus vecinas del carrusel.
  // Lo demás queda en manos de la carga diferida del navegador
  const loadingOf = (index: number) => {
    if (!isNear) return 'lazy';
    if (!isCompact) return 'eager';
    return warmIndexes.has(index) ? 'eager' : 'lazy';
  };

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
    if (!trackRef.current) return;
    const index = indexOf(trackRef.current);
    setActiveIndex(index);
    warmAround(index);
  };

  const handleFullScroll = () => {
    if (!fullTrackRef.current) return;
    const index = indexOf(fullTrackRef.current);
    setFullIndex(index);
    warmAround(index);
  };

  const handleGoTo = (index: number) => {
    scrollToIndex(trackRef.current, index, true);
  };

  const handleOpen = () => {
    setFullIndex(activeIndex);
    warmAround(activeIndex);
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
    controlsRef,
    isCompact,
    // Solo cuenta en celular, donde se ven los controles
    isControlsVisible: isCompact && isControlsVisible,
    isOpen,
    activeIndex,
    fullIndex,
    loadingOf,
    handleTrackScroll,
    handleFullScroll,
    handleGoTo,
    handleOpen,
    handleClose,
    handleDialogClose
  };
}

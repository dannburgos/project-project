'use client';

import { useEffect, useRef, useState } from 'react';

// Pestañas del benchmark por marca en celular: la marca se elige tocando su
// pestaña o deslizando los paneles de lado; las dos cosas quedan en sintonía
export function useSonoBrandTabs() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  // El carrusel mide lo que la marca a la vista: así, debajo de "Lo tomamos"
  // queda el mismo espacio en las tres
  useEffect(() => {
    const track = trackRef.current;
    const panel = track?.children[current] as HTMLElement | undefined;
    if (!track || !panel) return;
    const observer = new ResizeObserver(() => {
      track.style.height = panel.offsetHeight ? `${panel.offsetHeight}px` : '';
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, [current]);

  const handleSelect = (index: number) => {
    const track = trackRef.current;
    const panel = track?.children[index] as HTMLElement | undefined;
    if (!track || !panel) return;
    track.scrollTo({
      left: panel.offsetLeft - track.offsetLeft,
      behavior: 'smooth'
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setCurrent(Math.round(track.scrollLeft / track.clientWidth));
  };

  return { trackRef, current, handleSelect, handleScroll };
}

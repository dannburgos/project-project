import type {
  PulsoHotspotKey,
  PulsoPlayerRect,
  PulsoPlayerZone
} from './types/pulso.types';

const HOTSPOT_ATTRIBUTE = 'data-pulso-hotspot';

// Cuánto se amplía una zona para que el resaltado no toque el borde del botón
const ZONE_PADDING_PX = 4;

export function findPulsoHotspot(
  device: HTMLElement,
  key: PulsoHotspotKey
): HTMLElement | null {
  return device.querySelector<HTMLElement>(`[${HOTSPOT_ATTRIBUTE}="${key}"]`);
}

// Si la zona está dentro de la lista que se desplaza y queda fuera de la vista,
// desplaza solo esa lista (sin mover el tablero) hasta dejarla a la vista
export function revealPulsoHotspot(element: HTMLElement) {
  const scroller = element.closest<HTMLElement>('.pl-body');
  if (!scroller) return;
  const view = scroller.getBoundingClientRect();
  const box = element.getBoundingClientRect();
  if (box.top < view.top) {
    scroller.scrollTop -= view.top - box.top + 16;
  } else if (box.bottom > view.bottom) {
    scroller.scrollTop += box.bottom - view.bottom + 16;
  }
}

// Mide un elemento en píxeles del celular (360 × 800). El tablero se acerca y
// se aleja con `zoom`, así que se divide por la escala real del celular: las
// coordenadas valen igual a 50 %, 75 % o 100 %
export function measurePulsoElement(
  device: HTMLElement,
  element: HTMLElement
): PulsoPlayerRect {
  const deviceBox = device.getBoundingClientRect();
  const box = element.getBoundingClientRect();
  const scale = deviceBox.width / device.offsetWidth || 1;
  const width = box.width / scale + ZONE_PADDING_PX * 2;
  const height = box.height / scale + ZONE_PADDING_PX * 2;
  const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;

  return {
    x: (box.left - deviceBox.left) / scale - ZONE_PADDING_PX,
    y: (box.top - deviceBox.top) / scale - ZONE_PADDING_PX,
    width,
    height,
    radius: Math.min(radius + ZONE_PADDING_PX, height / 2)
  };
}

export function measurePulsoHotspot(
  device: HTMLElement,
  key: PulsoHotspotKey
): PulsoPlayerRect | null {
  const element = findPulsoHotspot(device, key);
  return element ? measurePulsoElement(device, element) : null;
}

// Todas las zonas tocables que hay ahora en la pantalla
export function measurePulsoZones(device: HTMLElement): PulsoPlayerZone[] {
  return Array.from(
    device.querySelectorAll<HTMLElement>(`[${HOTSPOT_ATTRIBUTE}]`)
  ).map(element => ({
    key: element.getAttribute(HOTSPOT_ATTRIBUTE) as PulsoHotspotKey,
    ...measurePulsoElement(device, element)
  }));
}

export function getPulsoRectCenter(rect: PulsoPlayerRect) {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

// Dos medidas iguales (al píxel): evita volver a pintar cuadro a cuadro
export function isSamePulsoRect(
  a: PulsoPlayerRect | null,
  b: PulsoPlayerRect | null
): boolean {
  if (a === null || b === null) return a === b;
  return (
    Math.round(a.x) === Math.round(b.x) &&
    Math.round(a.y) === Math.round(b.y) &&
    Math.round(a.width) === Math.round(b.width) &&
    Math.round(a.height) === Math.round(b.height)
  );
}

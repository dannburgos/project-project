'use client';

import { siteContent } from '@/content/site';
import { useCustomCursor } from '@/hooks/use-custom-cursor';

// Cursor propio en todo el sitio: la flecha naranja con «Tú», la misma de
// Work (allí y en la 404 la dibuja su propio lienzo, con el chat). Solo se ve
// con mouse; es decorativo, así que los lectores de pantalla lo ignoran.
export function CustomCursor() {
  const { cursorRef } = useCustomCursor();

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      data-visible="false"
      aria-hidden="true"
    >
      <svg className="custom-cursor__arrow" viewBox="0 0 16 16">
        <path d="M1 1 L14 7 L8 8.5 L6 15 Z" />
      </svg>
      <span className="custom-cursor__label">{siteContent.cursor.you}</span>
    </div>
  );
}

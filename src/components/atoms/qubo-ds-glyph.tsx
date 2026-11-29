// Ilustración de cada categoría del sistema de diseño (como los dibujos de
// las tarjetas de brand.dropbox.com). Trazo y relleno salen del color de la
// tarjeta; cada pieza tiene su clase para moverse al pasar el cursor.
type QuboDsGlyphProps = {
  id: string;
};

const MOTION_PATH = 'M20 96 C 56 96, 64 24, 100 24';

export function QuboDsGlyph({ id }: QuboDsGlyphProps) {
  return (
    <svg
      className="qb-glyph"
      data-glyph={id}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 'color' && (
        <>
          <circle
            className="qb-glyph__a"
            cx="44"
            cy="50"
            r="26"
            fill="currentColor"
            fillOpacity="0.9"
            stroke="none"
          />
          <circle
            className="qb-glyph__b"
            cx="76"
            cy="50"
            r="26"
            fill="currentColor"
            fillOpacity="0.5"
            stroke="none"
          />
          <circle
            className="qb-glyph__c"
            cx="60"
            cy="78"
            r="26"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="none"
          />
        </>
      )}

      {id === 'type' && (
        <>
          <line
            className="qb-glyph__guide"
            x1="8"
            y1="40"
            x2="112"
            y2="40"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line
            className="qb-glyph__guide"
            x1="8"
            y1="62"
            x2="112"
            y2="62"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line
            className="qb-glyph__guide qb-glyph__guide--base"
            x1="8"
            y1="88"
            x2="112"
            y2="88"
            strokeWidth="1.5"
          />
          <text
            className="qb-glyph__cap"
            x="14"
            y="88"
            fontSize="64"
            fontWeight="700"
            fill="currentColor"
            stroke="none"
          >
            A
          </text>
          <text
            className="qb-glyph__low"
            x="58"
            y="88"
            fontSize="64"
            fontWeight="700"
            fill="currentColor"
            stroke="none"
          >
            a
          </text>
        </>
      )}

      {id === 'shape' && (
        <>
          <rect
            className="qb-glyph__outer"
            x="18"
            y="18"
            width="84"
            height="84"
            rx="8"
          />
          <rect
            className="qb-glyph__mid"
            x="32"
            y="32"
            width="56"
            height="56"
            rx="16"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <rect
            className="qb-glyph__inner"
            x="46"
            y="46"
            width="28"
            height="28"
            rx="4"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {id === 'icons' && (
        <>
          <circle className="qb-glyph__a" cx="38" cy="38" r="14" />
          <path className="qb-glyph__b" d="M82 24 L97 50 L67 50 Z" />
          <rect
            className="qb-glyph__c"
            x="24"
            y="68"
            width="28"
            height="28"
            rx="6"
          />
          <path
            className="qb-glyph__d"
            d="M82 68 V96 M68 82 H96"
            strokeWidth="3"
          />
        </>
      )}

      {id === 'motion' && (
        <>
          <line x1="20" y1="96" x2="56" y2="96" strokeWidth="1" />
          <line x1="100" y1="24" x2="64" y2="24" strokeWidth="1" />
          <rect
            className="qb-glyph__handle"
            x="52"
            y="92"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            stroke="none"
          />
          <rect
            className="qb-glyph__handle"
            x="60"
            y="20"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            stroke="none"
          />
          <path d={MOTION_PATH} strokeWidth="2.5" />
          <circle
            className="qb-glyph__dot"
            r="6"
            fill="currentColor"
            stroke="none"
            style={{ offsetPath: `path('${MOTION_PATH}')` }}
          />
        </>
      )}

      {id === 'buttons' && (
        <>
          <g className="qb-glyph__press">
            <rect
              x="14"
              y="42"
              width="92"
              height="36"
              rx="18"
              fill="currentColor"
              fillOpacity="0.9"
              stroke="none"
            />
            <rect
              x="38"
              y="58"
              width="44"
              height="4"
              rx="2"
              fill="var(--tile-bg-solid)"
              stroke="none"
            />
          </g>
          <circle
            className="qb-glyph__ripple"
            cx="80"
            cy="66"
            r="18"
            strokeWidth="2"
          />
          <path
            className="qb-glyph__cursor"
            d="M80 66 L80 94 L87 87 L93 99 L98 97 L92 85 L101 85 Z"
            fill="var(--tile-bg-solid)"
            strokeWidth="2"
          />
        </>
      )}

      {id === 'fields' && (
        <>
          <rect x="12" y="44" width="96" height="32" rx="8" />
          <rect
            className="qb-glyph__typed"
            x="22"
            y="58"
            width="16"
            height="4"
            rx="2"
            fill="currentColor"
            stroke="none"
          />
          <line
            className="qb-glyph__caret"
            x1="44"
            y1="52"
            x2="44"
            y2="68"
            strokeWidth="2.5"
          />
          <rect
            x="12"
            y="84"
            width="40"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.4"
            stroke="none"
          />
        </>
      )}

      {id === 'cards' && (
        <>
          <rect
            className="qb-glyph__back"
            x="28"
            y="38"
            width="64"
            height="44"
            rx="8"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            className="qb-glyph__mid"
            x="28"
            y="38"
            width="64"
            height="44"
            rx="8"
            fill="currentColor"
            fillOpacity="0.4"
          />
          <g className="qb-glyph__front">
            <rect
              x="28"
              y="38"
              width="64"
              height="44"
              rx="8"
              fill="var(--tile-bg-solid)"
            />
            <rect
              x="38"
              y="48"
              width="24"
              height="4"
              rx="2"
              fill="currentColor"
              stroke="none"
            />
            <rect
              x="38"
              y="66"
              width="40"
              height="6"
              rx="3"
              fill="currentColor"
              fillOpacity="0.5"
              stroke="none"
            />
          </g>
        </>
      )}

      {id === 'navigation' && (
        <>
          <rect x="10" y="46" width="100" height="32" rx="16" />
          <rect
            className="qb-glyph__indicator"
            x="16"
            y="51"
            width="30"
            height="22"
            rx="11"
            fill="currentColor"
            fillOpacity="0.9"
            stroke="none"
          />
          <circle
            cx="31"
            cy="62"
            r="3.5"
            fill="var(--tile-bg-solid)"
            stroke="none"
            className="qb-glyph__first"
          />
          <circle cx="60" cy="62" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="89" cy="62" r="3.5" fill="currentColor" stroke="none" />
        </>
      )}

      {id === 'feedback' && (
        <>
          <g className="qb-glyph__bell">
            <path
              d="M60 24 C46 24 38 34 38 48 V64 L30 76 H90 L82 64 V48 C82 34 74 24 60 24 Z"
              fill="currentColor"
              fillOpacity="0.15"
            />
            <path d="M52 86 A8 8 0 0 0 68 86" />
          </g>
          <circle
            className="qb-glyph__badge"
            cx="84"
            cy="30"
            r="8"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {id === 'screens' && (
        <>
          <circle cx="60" cy="60" r="32" strokeOpacity="0.25" strokeWidth="6" />
          <path
            className="qb-glyph__arc"
            d="M60 28 A32 32 0 0 1 92 60"
            strokeWidth="6"
          />
          <path
            className="qb-glyph__check"
            d="M46 61 L56 71 L75 50"
            strokeWidth="5"
          />
        </>
      )}
    </svg>
  );
}

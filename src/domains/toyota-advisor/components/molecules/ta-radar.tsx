import Image from 'next/image';

import { cn } from '@/lib/utils';

export type TaRadarMode = 'rest' | 'scan' | 'lock' | 'off';

type TaRadarProps = {
  // Reposo (barrido lento), busca (barrido rápido), blanco fijado o sin
  // conexión (en gris)
  mode: TaRadarMode;
  // La fila de arriba (qué hace el radar y el conteo). Sin ellos no se muestra
  top?: string;
  count?: string;
  carCode?: string;
  carLabel?: string;
  // Foto del carro; reemplaza el lugar de la imagen (carLabel pasa a ser su
  // texto alternativo)
  photo?: string;
  // Contenido animado en lugar de la imagen (el loader)
  stage?: React.ReactNode;
  status?: string;
  text?: string;
  // Titular grande (home)
  lines?: readonly string[];
  className?: string;
};

const MODE_CLASS: Record<TaRadarMode, string> = {
  rest: 'ta-radar--rest',
  scan: 'ta-radar--scan',
  lock: 'ta-radar--lock',
  off: 'ta-radar--off'
};

const CORNERS = [
  'ta-radar__corner--tl',
  'ta-radar__corner--tr',
  'ta-radar__corner--bl',
  'ta-radar__corner--br'
] as const;

// El radar. Arriba qué hace y cuántos modelos mira; al centro el carro entre
// esquinas rojas; abajo lo que va entendiendo o quién quedó fijado
export function TaRadar({
  mode,
  top,
  count,
  carCode,
  carLabel,
  photo,
  stage,
  status,
  text,
  lines,
  className
}: TaRadarProps) {
  const hasSweep = mode === 'rest' || mode === 'scan';

  return (
    <div
      className={cn('ta-radar', MODE_CLASS[mode], className)}
      aria-live="polite"
    >
      {(top || count) && (
        <div className="ta-radar__top">
          <span>{top}</span>
          <span>{count}</span>
        </div>
      )}

      <div
        className={cn(
          'ta-radar__car',
          (photo || stage) && 'ta-radar__car--photo'
        )}
      >
        {photo && (
          <Image
            src={photo}
            alt={carLabel ?? ''}
            width={1254}
            height={784}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="ta-radar__photo"
          />
        )}
        {carCode && !photo && <b className="ta-radar__code">{carCode}</b>}
        {CORNERS.map(corner => (
          <i
            key={corner}
            className={cn('ta-radar__corner', corner)}
            aria-hidden="true"
          />
        ))}
        {stage}
        {!photo && !stage && carLabel}
      </div>

      {hasSweep && <div className="ta-radar__sweep" aria-hidden="true" />}

      {(status || text || lines) && (
        <div className="ta-radar__bottom">
          {status && <span className="ta-radar__status">{status}</span>}
          {lines && (
            <p className="ta-radar__name ta-radar__name--lines">
              {lines.map(line => (
                <span key={line}>{line}</span>
              ))}
            </p>
          )}
          {text && <p className="ta-radar__text">{text}</p>}
        </div>
      )}
    </div>
  );
}

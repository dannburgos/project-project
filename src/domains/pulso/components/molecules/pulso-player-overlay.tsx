import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type {
  PulsoHotspotKey,
  PulsoPlayerPoint,
  PulsoPlayerRect,
  PulsoPlayerZone
} from '../../types/pulso.types';

type PulsoPlayerOverlayProps = {
  // La zona que se toca en este paso
  aim: PulsoPlayerRect | null;
  aimKey?: PulsoHotspotKey;
  pointer: PulsoPlayerPoint;
  isPointerVisible: boolean;
  isPressing: boolean;
  isPlaying: boolean;
  tapCount: number;
  // Todas las zonas tocables de la pantalla, si se piden
  zones: PulsoPlayerZone[];
  areZonesVisible: boolean;
};

// Capa que va sobre el celular: oscurece lo que no se toca, resalta la zona,
// la rotula, muestra el dedo que viaja hasta ella y la onda del toque. Todo en
// píxeles del celular, así que se ve igual con cualquier zoom del tablero
export function PulsoPlayerOverlay({
  aim,
  aimKey,
  pointer,
  isPointerVisible,
  isPressing,
  isPlaying,
  tapCount,
  zones,
  areZonesVisible
}: PulsoPlayerOverlayProps) {
  const hotspots = pulsoMessages.player.hotspots;
  // La etiqueta va arriba de la zona; si no cabe, abajo
  const isTagBelow = aim !== null && aim.y < 96;

  return (
    <div className="pl-player-layer" aria-hidden="true">
      {areZonesVisible &&
        zones
          .filter(zone => zone.key !== aimKey)
          .map(zone => (
            <span
              key={zone.key}
              className="pl-zone"
              style={{
                left: zone.x,
                top: zone.y,
                width: zone.width,
                height: zone.height,
                borderRadius: zone.radius
              }}
            >
              <i className="pl-zone__tag">{hotspots[zone.key].label}</i>
            </span>
          ))}
      {aim && aimKey && (
        <>
          <span
            key={`${aimKey}-${Math.round(aim.x)}`}
            className={cn('pl-spot', isPressing && 'pl-spot--pressed')}
            style={{
              left: aim.x,
              top: aim.y,
              width: aim.width,
              height: aim.height,
              borderRadius: aim.radius
            }}
          />
          <span
            className={cn('pl-tag', isTagBelow && 'pl-tag--below')}
            style={{
              left: Math.min(Math.max(aim.x + aim.width / 2, 112), 248),
              top: isTagBelow ? aim.y + aim.height + 10 : aim.y - 10
            }}
          >
            <b>{pulsoMessages.player.tapLabel}</b>
            {hotspots[aimKey].label}
          </span>
        </>
      )}
      {isPointerVisible && (
        <>
          {tapCount > 0 && (
            <span
              key={tapCount}
              className="pl-ripple"
              style={{ left: pointer.x, top: pointer.y }}
            />
          )}
          <span
            className={cn(
              'pl-pointer',
              isPressing && 'pl-pointer--down',
              !isPlaying && 'pl-pointer--idle'
            )}
            style={{ translate: `${pointer.x}px ${pointer.y}px` }}
          ></span>
        </>
      )}
    </div>
  );
}

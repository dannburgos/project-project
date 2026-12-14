import Image from 'next/image';

import { cn } from '@/lib/utils';

type TaVisualProps = {
  // Código de la imagen en la lista de recursos (IMG 01…)
  code?: string;
  label: string;
  // Con foto se muestra la foto; sin ella, el lugar gris con código y nota
  src?: string;
  tone?: 'light' | 'dark';
  className?: string;
  // Ancho con el que se pide la foto
  sizes?: string;
  children?: React.ReactNode;
};

// Una imagen del prototipo. Si aún no está, una card gris con su código
// arriba y, abajo, qué foto va ahí
export function TaVisual({
  code,
  label,
  src,
  tone = 'light',
  className,
  sizes = '(min-width: 1024px) 33vw, 100vw',
  children
}: TaVisualProps) {
  if (src) {
    return (
      <div className={cn('ta-img ta-img--photo', className)}>
        <Image
          src={src}
          alt={label}
          fill
          sizes={sizes}
          className="ta-img__photo"
        />
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn('ta-img', tone === 'dark' && 'ta-img--dark', className)}
      role="img"
      aria-label={label}
    >
      {code && <span className="ta-img__code">{code}</span>}
      {children}
      <span className="ta-img__label">{label}</span>
    </div>
  );
}

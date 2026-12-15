import { cn } from '@/lib/utils';

type PulsoTextProps = {
  variant: 'figure' | 'title' | 'subtitle' | 'body' | 'label' | 'note';
  tone?: 'muted' | 'positive';
  as?: 'p' | 'h2' | 'h3' | 'span';
  className?: string;
  children: React.ReactNode;
};

// Escala tipográfica de la app: cifra 40, título 28, subtítulo 20, cuerpo 16,
// etiqueta 14 y nota 12
export function PulsoText({
  variant,
  tone,
  as: Tag = 'p',
  className,
  children
}: PulsoTextProps) {
  return (
    <Tag
      className={cn(
        'pl-text',
        `pl-text--${variant}`,
        tone && `pl-text--${tone}`,
        className
      )}
    >
      {children}
    </Tag>
  );
}

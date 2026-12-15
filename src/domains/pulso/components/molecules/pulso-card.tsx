import { cn } from '@/lib/utils';

type PulsoCardProps = {
  // card: vidrio con filo de luz · offer: gradiente de marca · block: más
  // sobrio, para agrupar información de apoyo
  variant?: 'card' | 'offer' | 'block';
  className?: string;
  children: React.ReactNode;
};

export function PulsoCard({
  variant = 'card',
  className,
  children
}: PulsoCardProps) {
  return (
    <section className={cn('pl-card', `pl-card--${variant}`, className)}>
      {children}
    </section>
  );
}

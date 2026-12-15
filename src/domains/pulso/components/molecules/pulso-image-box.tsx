import { cn } from '@/lib/utils';

type PulsoImageBoxProps = {
  className?: string;
  children: React.ReactNode;
};

// Caja gris con rótulo: lo que irá en la imagen, mientras no haya foto
export function PulsoImageBox({ className, children }: PulsoImageBoxProps) {
  return <div className={cn('pl-image-box', className)}>{children}</div>;
}

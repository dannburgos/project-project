import { cn } from '@/lib/utils';
import type { ToyotaSaidItem } from '../../toyota-view.util';

type TaSaidProps = {
  items: readonly ToyotaSaidItem[];
  tone?: 'dark' | 'light';
};

// Lo ya respondido como dato, no como control: «Tu uso Ciudad · Familia»
export function TaSaid({ items, tone = 'dark' }: TaSaidProps) {
  return (
    <div className={cn('ta-said', tone === 'light' && 'ta-said--light')}>
      {items.map(item => (
        <span key={item.label} className="ta-said__item">
          <b>{item.label}</b> {item.value}
        </span>
      ))}
    </div>
  );
}

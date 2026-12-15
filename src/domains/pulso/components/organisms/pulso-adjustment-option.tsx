import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type {
  PulsoAdjustmentKey,
  PulsoHotspotKey,
  PulsoIconName
} from '../../types/pulso.types';
import { PulsoIconBadge } from '../atoms/pulso-icon-badge';

type PulsoAdjustmentOptionProps = {
  value: PulsoAdjustmentKey;
  icon: PulsoIconName;
  tone: 'mint' | 'amber';
  title: string;
  rows: { label: string; before: string; after: string }[];
  isSelected: boolean;
  onSelect: (value: PulsoAdjustmentKey) => void;
};

// Una salida del día malo: qué cambia, con el antes y el después en pesos
export function PulsoAdjustmentOption({
  value,
  icon,
  tone,
  title,
  rows,
  isSelected,
  onSelect
}: PulsoAdjustmentOptionProps) {
  const copy = pulsoMessages.adjustmentOptions;

  return (
    <label
      className={cn('pl-option', isSelected && 'pl-option--selected')}
      data-pulso-hotspot={`option-${value}` satisfies PulsoHotspotKey}
      data-pulso-on={isSelected}
    >
      <input
        type="radio"
        name="adjustment"
        className="pl-visually-hidden"
        value={value}
        checked={isSelected}
        onChange={() => onSelect(value)}
      />
      <span className="pl-option__head">
        <PulsoIconBadge icon={icon} tone={tone} />
        <b>{title}</b>
        <span className="pl-option__radio" />
      </span>
      <span className="pl-compare">
        <span className="pl-compare__head">{copy.change}</span>
        <span className="pl-compare__head">{copy.before}</span>
        <span className="pl-compare__head">{copy.after}</span>
        {rows.map(row => (
          <span key={row.label} className="pl-compare__line">
            <span>{row.label}</span>
            <s>{row.before}</s>
            <strong>{row.after}</strong>
          </span>
        ))}
      </span>
    </label>
  );
}

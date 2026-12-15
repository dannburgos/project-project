import type { PulsoHotspotKey } from '../../types/pulso.types';

type PulsoSegmentProps<Value extends string> = {
  label: string;
  value: Value;
  options: { value: Value; label: string; hotspot?: PulsoHotspotKey }[];
  onChange: (value: Value) => void;
};

// Control segmentado: la opción activa se rellena con el gradiente de marca
export function PulsoSegment<Value extends string>({
  label,
  value,
  options,
  onChange
}: PulsoSegmentProps<Value>) {
  return (
    <div className="pl-segment" role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          data-pulso-hotspot={option.hotspot}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

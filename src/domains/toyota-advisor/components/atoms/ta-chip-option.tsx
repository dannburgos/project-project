import { cn } from '@/lib/utils';

type TaChipOptionProps = {
  label: string;
  isSelected: boolean;
  isSoft?: boolean;
  isDisabled?: boolean;
  onSelect?: () => void;
};

// Una respuesta corta en chip: elegida, blanca con un cuadro rojo
export function TaChipOption({
  label,
  isSelected,
  isSoft,
  isDisabled,
  onSelect
}: TaChipOptionProps) {
  return (
    <button
      type="button"
      className={cn(
        'ta-chip-option',
        isSelected && 'ta-chip-option--on',
        isSoft && 'ta-chip-option--soft'
      )}
      aria-pressed={isSelected}
      disabled={isDisabled}
      onClick={onSelect}
    >
      {label}
    </button>
  );
}

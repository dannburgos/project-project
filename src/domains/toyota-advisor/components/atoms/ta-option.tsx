import { cn } from '@/lib/utils';

type TaOptionProps = {
  label: string;
  isSelected: boolean;
  // «Aún no lo sé»: borde punteado
  isSoft?: boolean;
  isDisabled?: boolean;
  onSelect?: () => void;
};

// Una respuesta en tarjeta con su casilla: al elegirla se vuelve blanca y la
// casilla roja
export function TaOption({
  label,
  isSelected,
  isSoft,
  isDisabled,
  onSelect
}: TaOptionProps) {
  return (
    <button
      type="button"
      className={cn(
        'ta-option',
        isSelected && 'ta-option--on',
        isSoft && 'ta-option--soft'
      )}
      aria-pressed={isSelected}
      disabled={isDisabled}
      onClick={onSelect}
    >
      <span className="ta-option__mark" aria-hidden="true" />
      {label}
    </button>
  );
}

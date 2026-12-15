import type { PulsoIconName } from '../../types/pulso.types';
import { PulsoIcon } from '../atoms/pulso-icon';

type PulsoToastProps = {
  icon: PulsoIconName;
  children: React.ReactNode;
};

// Confirmación breve que sube desde abajo, sobre la barra de pestañas
export function PulsoToast({ icon, children }: PulsoToastProps) {
  return (
    <div className="pl-toast" role="status">
      <PulsoIcon name={icon} />
      {children}
    </div>
  );
}

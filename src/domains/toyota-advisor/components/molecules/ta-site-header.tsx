import { cn } from '@/lib/utils';
import { toyotaAdvisorMessages as copy } from '../../messages';

const ADVISOR_ITEM = 1;

// Encabezado del sitio de Toyota: la marca y el menú, con «Encuentra tu
// Toyota» marcado como la sección actual
type TaSiteHeaderProps = {
  // El home: fondo oscuro
  isDark?: boolean;
  // Botón a la derecha
  action?: React.ReactNode;
};

export function TaSiteHeader({ isDark, action }: TaSiteHeaderProps) {
  return (
    <header className={cn('ta-site', isDark && 'ta-site--dark')}>
      <b className="ta-site__wordmark">{copy.site.wordmark}</b>
      <nav className="ta-site__nav">
        {copy.site.menu.map((item, index) => (
          <span
            key={item}
            className={cn(
              'ta-site__link',
              index === ADVISOR_ITEM && 'ta-site__link--on'
            )}
            aria-current={index === ADVISOR_ITEM ? 'page' : undefined}
          >
            {item}
          </span>
        ))}
      </nav>
      {action && <div className="ta-site__action">{action}</div>}
    </header>
  );
}

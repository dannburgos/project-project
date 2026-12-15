import { pulsoMessages } from '../../messages';
import { PulsoIconButton } from '../atoms/pulso-icon-button';
import { PulsoText } from '../atoms/pulso-text';

type PulsoHomeHeaderProps = {
  // Hay avisos sin leer: la campana lleva un punto
  hasNotice?: boolean;
  onOpenNotifications?: () => void;
};

// Encabezado del inicio: saludo, campana y avatar (el perfil vive en el avatar)
export function PulsoHomeHeader({
  hasNotice = false,
  onOpenNotifications
}: PulsoHomeHeaderProps) {
  const copy = pulsoMessages.common;

  return (
    <header className="pl-header pl-header--home">
      <div>
        <PulsoText variant="note" tone="muted">
          {copy.today}
        </PulsoText>
        <PulsoText variant="subtitle" as="h2">
          {copy.greeting}
        </PulsoText>
      </div>
      <div className="pl-header__actions">
        <PulsoIconButton
          icon="bell"
          label={hasNotice ? copy.notificationsNew : copy.notifications}
          hasDot={hasNotice}
          onClick={onOpenNotifications}
          hotspot="bell"
        />
        <PulsoIconButton label={copy.profile} initial={copy.avatarInitial} />
      </div>
    </header>
  );
}

import { PulsoButton } from '../atoms/pulso-button';
import { PulsoIconBadge } from '../atoms/pulso-icon-badge';
import { PulsoText } from '../atoms/pulso-text';

type PulsoAlertBannerProps = {
  title: string;
  text: string;
  action: string;
  onAction?: () => void;
};

// Aviso ámbar sobre el inicio: las ventas bajaron y hay salidas sin culpa
export function PulsoAlertBanner({
  title,
  text,
  action,
  onAction
}: PulsoAlertBannerProps) {
  return (
    <div className="pl-banner">
      <PulsoIconBadge icon="alert" tone="amber" />
      <div className="pl-banner__text">
        <PulsoText variant="label">{title}</PulsoText>
        <PulsoText variant="note" tone="muted">
          {text}
        </PulsoText>
      </div>
      <PulsoButton isCompact onClick={onAction} hotspot="alert-action">
        {action}
      </PulsoButton>
    </div>
  );
}

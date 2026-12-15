import { PulsoIconBadge } from '../atoms/pulso-icon-badge';
import { PulsoText } from '../atoms/pulso-text';

type PulsoPushProps = {
  source: string;
  title: string;
  text: string;
};

// Notificación push que cae sobre el inicio
export function PulsoPush({ source, title, text }: PulsoPushProps) {
  return (
    <div className="pl-push" role="status">
      <PulsoIconBadge icon="alert" tone="amber" />
      <div>
        <PulsoText variant="note" tone="muted">
          {source}
        </PulsoText>
        <PulsoText variant="label">{title}</PulsoText>
        <PulsoText variant="note" tone="muted">
          {text}
        </PulsoText>
      </div>
    </div>
  );
}

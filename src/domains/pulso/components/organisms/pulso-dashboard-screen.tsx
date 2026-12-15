import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type { PulsoIconName } from '../../types/pulso.types';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';

const MENU_ICONS: PulsoIconName[] = ['credit', 'alert', 'shield', 'home'];

// Vista interna de Qubo (escritorio): la salud de la cartera Pulso, los
// comercios en modo día malo y la mora. Es el único frame que no es un celular
export function PulsoDashboardScreen() {
  const copy = pulsoMessages.dashboard;

  return (
    <div className="pl-desktop">
      <aside className="pl-desktop__side">
        <b>{copy.brand}</b>
        {copy.menu.map((item, index) => (
          <a
            key={item}
            className={cn(
              'pl-desktop__link',
              index === 0 && 'pl-desktop__link--on'
            )}
            aria-current={index === 0 ? 'page' : undefined}
          >
            <PulsoIcon name={MENU_ICONS[index]} />
            {item}
          </a>
        ))}
      </aside>
      <main className="pl-desktop__main">
        <div>
          <PulsoText variant="title" as="h2">
            {copy.title}
          </PulsoText>
          <PulsoText variant="note" tone="muted">
            {copy.note}
          </PulsoText>
        </div>
        <div className="pl-desktop__kpis">
          {copy.kpis.map(kpi => (
            <PulsoCard key={kpi.label} className="pl-card--kpi">
              <PulsoText variant="note" tone="muted">
                {kpi.label}
              </PulsoText>
              <PulsoText
                variant="title"
                className={cn(kpi.tone === 'alert' && 'pl-text--alert')}
              >
                {kpi.value}
              </PulsoText>
            </PulsoCard>
          ))}
        </div>
        <table className="pl-table">
          <thead>
            <tr>
              {copy.columns.map(column => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.rows.map(row => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>
                  <PulsoProgressBar
                    percent={row.paid}
                    label={`${row.paid} %`}
                    isThin
                  />
                </td>
                <td>
                  <PulsoChip tone={row.tone}>{row.status}</PulsoChip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

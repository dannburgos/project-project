import { cn } from '@/lib/utils';
import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';
import { buildCompareRows } from '../../toyota-compare.util';
import { rankModels } from '../../toyota-score.util';
import type { ToyotaAnswers } from '../../types/toyota-advisor.types';
import { TaVisual } from '../atoms/ta-visual';

type TaResultCompareProps = {
  answers: ToyotaAnswers;
};

// La ganadora (primera columna) frente a todas las demás opciones
export function TaResultCompare({ answers }: TaResultCompareProps) {
  const text = copy.resultPage;
  const ranked = rankModels(answers);
  const rows = buildCompareRows(ranked, answers);

  return (
    <section id="ta-compare" className="ta-versus">
      <span className="ta-why__eyebrow">{text.compareEyebrow}</span>
      <h3 className="ta-why__title">{text.compareTitle}</h3>
      <p className="ta-versus__lead">{text.compareLead}</p>

      <table className="ta-versus__table">
        <thead>
          <tr>
            <th />
            {ranked.map(({ model }, index) => (
              <th
                key={model.id}
                className={cn(index === 0 && 'ta-versus__win')}
              >
                <TaVisual
                  code={copy.visual.codes[model.id]}
                  label={fillTemplate(text.cardImage, { model: model.name })}
                  className="ta-versus__visual"
                />
                <b className="ta-versus__name">{model.name}</b>
                {index === 0 && (
                  <span className="ta-versus__badge">{text.winner}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.key}>
              <th>{row.label}</th>
              {row.cells.map((cell, index) => (
                <td
                  key={ranked[index].model.id}
                  className={cn(
                    index === 0 && 'ta-versus__win',
                    cell.isBest && 'ta-versus__best',
                    cell.isMuted && 'ta-versus__muted'
                  )}
                >
                  {cell.lines.map(line => (
                    <span key={line}>{line}</span>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ta-legal">{copy.result.legal}</p>
    </section>
  );
}

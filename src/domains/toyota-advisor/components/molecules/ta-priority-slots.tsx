import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';

type TaPrioritySlotsProps = {
  chosen: readonly { id: string; label: string; hint: string }[];
  max: number;
};

// Las prioridades elegidas ocupan casillas; las que quedan, punteadas
export function TaPrioritySlots({ chosen, max }: TaPrioritySlotsProps) {
  const left = max - chosen.length;
  const leftLabel =
    left === 1
      ? copy.advisor.slotLeftOne
      : fillTemplate(copy.advisor.slotLeftMany, { count: left });

  return (
    <div className="ta-slots">
      {chosen.map(item => (
        <div key={item.id} className="ta-slots__slot">
          <div>
            <p>{item.label}</p>
            <small>{item.hint}</small>
          </div>
        </div>
      ))}
      {Array.from({ length: left }, (_, index) => (
        <div key={index} className="ta-slots__slot ta-slots__slot--empty">
          {index === 0 && <p>{leftLabel}</p>}
        </div>
      ))}
    </div>
  );
}

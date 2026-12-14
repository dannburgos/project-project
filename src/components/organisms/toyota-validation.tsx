import { ToyotaCells } from '@/components/molecules/toyota-cells';
import { ToyotaChapter } from '@/components/molecules/toyota-chapter';
import { ToyotaChips } from '@/components/molecules/toyota-chips';
import { ToyotaHead } from '@/components/molecules/toyota-head';
import { ToyotaOpener } from '@/components/molecules/toyota-opener';
import type { ToyotaValidation as ToyotaValidationContent } from '@/content/toyota-story.types';

type ToyotaValidationProps = {
  index: number;
  label: string;
  validation: ToyotaValidationContent;
};

// 08 · Validation & Learnings. Aún no hay pruebas: presenta el plan, las metas
// y las hipótesis. Los resultados solo se publican con evidencia real.
export function ToyotaValidation({
  index,
  label,
  validation
}: ToyotaValidationProps) {
  const { plan, next, closing } = validation;

  return (
    <ToyotaChapter index={index} world="light" label={label}>
      <ToyotaOpener opener={validation.opener} />

      <div className="ty-module">
        <ToyotaHead head={plan.head} size="large" />
        <p className="ty-body ty-body--large ty-body--measure" data-ty-rise>
          {plan.statement}
        </p>
        <h4 className="ty-subtitle">{plan.tasksLabel}</h4>
        <ToyotaCells items={plan.tasks} columns={4} />
        <h4 className="ty-subtitle">{plan.participants.label}</h4>
        <ToyotaCells items={plan.participants.items} columns={3} />
        <h4 className="ty-subtitle">{plan.metrics.label}</h4>
        <ToyotaCells
          items={plan.metrics.items}
          columns={3}
          badge={plan.metrics.badge}
        />
        <h4 className="ty-subtitle">{plan.findings.label}</h4>
        <ToyotaCells
          items={plan.findings.items}
          columns={2}
          badge={plan.findings.badge}
        />
        <ToyotaChips items={next.steps} label={next.head.eyebrow} />
      </div>

      <footer className="ty-closing" data-surface="dark">
        <p className="ty-closing__title" data-ty-mask>
          {closing.title}
        </p>
        <p className="ty-closing__note">{closing.note}</p>
      </footer>
    </ToyotaChapter>
  );
}

import { cn } from '@/lib/utils';
import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_QUESTIONS } from '../../toyota-questions';

type TaStepRailProps = {
  currentNumber: number;
};

// Avance con cuadros: hecho en blanco, el actual en rojo y más largo. El
// nombre de cada paso queda solo para lector de pantalla
export function TaStepRail({ currentNumber }: TaStepRailProps) {
  return (
    <ol className="ta-rail">
      {TOYOTA_QUESTIONS.map(question => (
        <li
          key={question.id}
          className={cn(
            'ta-rail__step',
            question.number < currentNumber && 'ta-rail__step--done',
            question.number === currentNumber && 'ta-rail__step--current'
          )}
          aria-current={question.number === currentNumber ? 'step' : undefined}
        >
          <i aria-hidden="true" />
          <span className="sr-only">{copy.advisor.blocks[question.block]}</span>
        </li>
      ))}
    </ol>
  );
}

import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_SAMPLE_ANSWERS } from '../../toyota-questions';
import { buildRecommendations } from '../../toyota-recommendation.util';
import type { ToyotaAnswers } from '../../types/toyota-advisor.types';
import { TaBoardFrame } from '../molecules/ta-board-frame';
import { TaAnalysisScreen } from './ta-analysis-screen';
import { TaHomeScreen } from './ta-home-screen';
import { TaProfileScreen } from './ta-profile-screen';
import { TaQuestionScreen } from './ta-question-screen';
import { TaResultScreen } from './ta-result-screen';

const SAMPLE: ToyotaAnswers = TOYOTA_SAMPLE_ANSWERS;

// La misma persona, ahora con presupuesto de $150 a $220 millones
const SAMPLE_EDITED: ToyotaAnswers = { ...SAMPLE, budget: ['from150to220'] };

const { frames } = copy.board;

// Las respuestas de cada pregunta del tablero
const QUESTION_FRAMES: readonly {
  key: keyof typeof frames;
  questionId: string;
  answers: ToyotaAnswers;
}[] = [
  {
    key: 'useCity',
    questionId: 'use',
    answers: { use: ['city'] }
  },
  {
    key: 'useFamily',
    questionId: 'use',
    answers: { use: SAMPLE.use }
  },
  {
    key: 'car',
    questionId: 'car',
    answers: {
      use: SAMPLE.use,
      people: SAMPLE.people,
      body: SAMPLE.body,
      engine: SAMPLE.engine
    }
  },
  {
    key: 'priorities',
    questionId: 'priorities',
    answers: { ...SAMPLE, budget: [] }
  },
  { key: 'budget', questionId: 'budget', answers: SAMPLE }
];

// Tablero de las 10 pantallas de «Encuentra tu Toyota», a tamaño real y una
// debajo de otra, con la persona de ejemplo del caso
export function TaBoard() {
  const recommendations = buildRecommendations(SAMPLE);
  const [featured] = recommendations;
  let step = 0;
  const nextStep = () => String(++step).padStart(2, '0');

  return (
    <main className="ta-board">
      <header className="ta-board__head">
        <span className="ta-board__eyebrow">{copy.board.eyebrow}</span>
        <h1 className="ta-board__title">{copy.board.title}</h1>
        <p className="ta-board__hint">{copy.board.hint}</p>
      </header>
      <ol className="ta-board__frames">
        <TaBoardFrame step={nextStep()} {...frames.home}>
          <TaHomeScreen />
        </TaBoardFrame>

        {QUESTION_FRAMES.map(frame => (
          <TaBoardFrame
            key={frame.key}
            step={nextStep()}
            {...frames[frame.key]}
          >
            <TaQuestionScreen
              questionId={frame.questionId}
              initialAnswers={frame.answers}
            />
          </TaBoardFrame>
        ))}

        <TaBoardFrame step={nextStep()} {...frames.profile}>
          <TaProfileScreen answers={SAMPLE} />
        </TaBoardFrame>
        <TaBoardFrame step={nextStep()} {...frames.edit}>
          <TaProfileScreen answers={SAMPLE} editedAnswers={SAMPLE_EDITED} />
        </TaBoardFrame>
        <TaBoardFrame step={nextStep()} {...frames.searching}>
          <TaAnalysisScreen />
        </TaBoardFrame>
        <TaBoardFrame step={nextStep()} {...frames.result}>
          <TaResultScreen answers={SAMPLE} featured={featured} />
        </TaBoardFrame>
      </ol>
    </main>
  );
}

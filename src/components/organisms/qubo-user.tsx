import { QuboVisual } from '@/components/atoms/qubo-visual';
import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import { QuboQuote } from '@/components/molecules/qubo-quote';
import type { QuboUser as QuboUserContent } from '@/content/qubo-story.types';

type QuboUserProps = {
  id: string;
  user: QuboUserContent;
};

// 04 · Usuario. Marta en una tarjeta de persona, como de app: su foto a
// sangre, su nombre, lo que la define en chips y quién es. Al lado, su voz:
// la cita en grande con las comillas y, debajo, sus rasgos en primera persona.
export function QuboUser({ id, user }: QuboUserProps) {
  const titleId = `${id}-title`;
  const { head, persona } = user;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboPanel className="qb-persona">
        <p className="qb-opener__meta qb-persona__meta">
          <span className="qb-opener__number">{head.number}</span>
          {head.eyebrow}
        </p>
        <article className="qb-persona__card" data-qb-reveal>
          <QuboVisual visual={persona.photo} className="qb-persona__photo" />
          <div className="qb-persona__info">
            <h2 id={titleId} className="qb-persona__name">
              {persona.name}
            </h2>
            <p className="qb-persona__role">{persona.role}</p>
            <ul className="qb-persona__tags">
              {persona.tags.map(tag => (
                <li key={tag} className="qb-persona__tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </article>
        <div className="qb-persona__voice">
          <QuboQuote text={persona.quote} variant="inline" />
          <dl className="qb-persona__traits" data-qb-reveal>
            {persona.traits.map(trait => (
              <div key={trait.label} className="qb-persona__trait">
                <dt className="qb-persona__label">{trait.label}</dt>
                <dd className="qb-persona__text">{trait.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </QuboPanel>
    </QuboChapter>
  );
}

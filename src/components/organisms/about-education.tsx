import { ArrowDown } from 'lucide-react';

import { AboutHeading } from '@/components/molecules/about-heading';
import { journeyContent } from '@/content/journey';
import { siteContent } from '@/content/site';

// Formación: estudios y certificaciones, del más reciente al más antiguo
// (salen de Trayectoria). El botón de la hoja de vida aparece cuando tenga
// archivo real.
export function AboutEducation() {
  const { education } = siteContent.about;
  const { cv } = siteContent.closingContact;
  const hasCv = Boolean(cv.href) && cv.href !== '#';
  const stages = journeyContent.stages
    .filter(stage => stage.lane === 'academic')
    .toReversed();

  return (
    <section
      className="about-block about-education"
      aria-labelledby="about-education-title"
      data-surface="light"
    >
      <AboutHeading
        id="about-education-title"
        eyebrow={education.eyebrow}
        titleStart={education.titleStart}
        titleAccent={education.titleAccent}
        aside={
          hasCv ? (
            <a className="about-education__cv" href={cv.href}>
              {cv.label}
              <ArrowDown aria-hidden="true" />
            </a>
          ) : undefined
        }
      />
      <div className="about-education__card">
        <h3 className="about-heading__eyebrow">{education.label}</h3>
        <ul className="about-education__list">
          {stages.map(stage => (
            <li key={stage.id} className="about-education__row">
              <p>
                <b>{stage.title}</b>
                <span>{stage.organization}</span>
              </p>
              <span className="about-education__period">{stage.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

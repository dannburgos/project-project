import { AboutHeading } from '@/components/molecules/about-heading';
import { siteContent } from '@/content/site';

// «Cómo trabajo»: cuatro pasos en fila, unidos por una línea. Cada paso es un
// verbo en cursiva serif, la cualidad que lo acompaña y una frase.
export function AboutProcess() {
  const { process } = siteContent.about;

  return (
    <section
      className="about-block"
      aria-labelledby="about-process-title"
      data-surface="light"
    >
      <AboutHeading
        id="about-process-title"
        eyebrow={process.eyebrow}
        titleStart={process.titleStart}
        titleAccent={process.titleAccent}
      />
      <ol className="about-process">
        {process.steps.map(step => (
          <li key={step.number} className="about-process__step">
            <span className="about-process__number">{step.number}</span>
            <h3 className="about-process__verb">{step.verb}</h3>
            <p className="about-process__trait">{step.trait}</p>
            <p className="about-process__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

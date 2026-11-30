import { AboutHeading } from '@/components/molecules/about-heading';
import { siteContent } from '@/content/site';

// «Lo que hago»: tres tarjetas numeradas, una por frente de trabajo, con sus
// habilidades como etiquetas
export function AboutServices() {
  const { services } = siteContent.about;

  return (
    <section
      className="about-block"
      aria-labelledby="about-services-title"
      data-surface="light"
    >
      <AboutHeading
        id="about-services-title"
        eyebrow={services.eyebrow}
        titleStart={services.titleStart}
        titleAccent={services.titleAccent}
        aside={<p className="about-heading__text">{services.text}</p>}
      />
      <ol className="about-services">
        {services.groups.map((group, index) => (
          <li key={group.name} className="about-services__card">
            <span className="about-services__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="about-services__name">{group.name}</h3>
            <ul className="about-services__skills">
              {group.items.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

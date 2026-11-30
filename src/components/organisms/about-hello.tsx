import { siteContent } from '@/content/site';

// «Hola, soy Daniela»: la foto a un lado y, al otro, el saludo, qué hace y
// tres datos de su trayectoria. Mientras llega la foto, una caja gris con lo
// que va ahí.
export function AboutHello() {
  const { hello } = siteContent.about;

  return (
    <section
      className="about-hello"
      aria-labelledby="about-hello-title"
      data-surface="light"
    >
      <div
        className="about-hello__photo"
        role="img"
        aria-label={hello.photoLabel}
      >
        <span>{hello.photoLabel}</span>
      </div>
      <div className="about-hello__body">
        <p className="about-heading__eyebrow">{hello.eyebrow}</p>
        <h2 id="about-hello-title" className="about-hello__title">
          {hello.titleStart} <em>{hello.titleAccent}</em>
        </h2>
        <p className="about-hello__text">{hello.text}</p>
        <dl className="about-hello__facts">
          {hello.facts.map(fact => (
            <div key={fact.label}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

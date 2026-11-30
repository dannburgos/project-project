import type { ReactNode } from 'react';

type AboutHeadingProps = {
  id: string;
  eyebrow: string;
  titleStart: string;
  // La palabra en cursiva serif y naranja, el acento editorial del título
  titleAccent: string;
  // Texto o acciones que acompañan el título a la derecha
  aside?: ReactNode;
};

// Encabezado de cada sección de About: un antetítulo pequeño y un título
// grande donde la última palabra va en cursiva serif, en naranja
export function AboutHeading({
  id,
  eyebrow,
  titleStart,
  titleAccent,
  aside
}: AboutHeadingProps) {
  return (
    <div className="about-heading">
      <div className="about-heading__main">
        <p className="about-heading__eyebrow">{eyebrow}</p>
        <h2 id={id} className="about-heading__title">
          {titleStart} <em>{titleAccent}</em>
        </h2>
      </div>
      {aside && <div className="about-heading__aside">{aside}</div>}
    </div>
  );
}

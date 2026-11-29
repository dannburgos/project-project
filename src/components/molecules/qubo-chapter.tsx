import type { ReactNode } from 'react';

type QuboChapterProps = {
  id: string;
  titleId: string;
  children: ReactNode;
};

// Capítulo del caso: una fila de paneles en la pista horizontal, o una
// columna en celular
export function QuboChapter({ id, titleId, children }: QuboChapterProps) {
  return (
    <section id={id} className="qb-part" aria-labelledby={titleId}>
      {children}
    </section>
  );
}

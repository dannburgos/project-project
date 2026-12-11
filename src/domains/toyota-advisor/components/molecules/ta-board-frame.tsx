type TaBoardFrameProps = {
  step: string;
  title: string;
  note?: string;
  children: React.ReactNode;
};

// Id del marco, para enlazar una pantalla desde otra (p. ej. «frame-02»)
export function getFrameId(step: string): string {
  return `frame-${step}`;
}

// Un marco del tablero: «01 · Home con el inicio del módulo» y, debajo, la
// pantalla de 1440 px
export function TaBoardFrame({
  step,
  title,
  note,
  children
}: TaBoardFrameProps) {
  return (
    <li id={getFrameId(step)} className="ta-board__frame">
      <h2 className="ta-board__label">
        {step} · {title}
        {note && <span className="ta-board__note">{note}</span>}
      </h2>
      <div className="ta-board__screen">{children}</div>
    </li>
  );
}

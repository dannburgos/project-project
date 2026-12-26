// Salto entre secciones del escenario de Sonopizza (desde el submenú o el
// contador)
export type StepJump = {
  // Título que muestra la franja (el de la sección o el de una parte) y si el
  // salto va hacia adelante en el recorrido
  section: number;
  isForward: boolean;
  // Deja el escenario en la sección nueva; se llama cuando la pantalla está
  // tapada
  swap: () => void;
};

// Tramo de la línea de tiempo (en segundos) en el que el escenario puede
// quedarse quieto: una escena entera, o una pantalla del abanico
export type TimeRange = {
  start: number;
  end: number;
};

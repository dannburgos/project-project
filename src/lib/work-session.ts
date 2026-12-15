// Lo que Work recuerda mientras se navega entre el archivo y los casos (solo
// en memoria; al recargar la página se empieza de cero): qué casos ya se
// vieron, dónde estaba la cámara antes de abrir uno y desde qué caso se vuelve.

export type WorkCamera = { x: number; y: number; s: number };

// Cuánto se movió cada sección del tablero (por su nombre), en px del mundo
export type WorkSectionOffsets = Readonly<
  Record<string, { x: number; y: number }>
>;

type WorkSession = {
  seen: readonly number[];
  revealed: readonly number[];
  hasCascaded: boolean;
  camera: WorkCamera | null;
  sectionOffsets: WorkSectionOffsets;
  returnSlug: string | null;
  returnAt: number;
};

// Tiempo máximo entre salir del caso y que el archivo cargue para contar
// como «volver». Holgado: si la carga tarda, igual se anima la vuelta
const RETURN_WINDOW_MS = 15000;

const session: WorkSession = {
  seen: [],
  revealed: [],
  hasCascaded: false,
  camera: null,
  sectionOffsets: {},
  returnSlug: null,
  returnAt: 0
};

export function getWorkSeen() {
  return session.seen;
}

export function saveWorkSeen(seen: readonly number[]) {
  session.seen = seen;
}

// Portadas ya reveladas y si la cascada de entrada ya pasó en esta visita
export function getWorkRevealed() {
  return session.revealed;
}

export function saveWorkRevealed(revealed: readonly number[]) {
  session.revealed = revealed;
}

export function hasWorkCascaded() {
  return session.hasCascaded;
}

export function markWorkCascaded() {
  session.hasCascaded = true;
}

// Dónde dejó el usuario las secciones; al recargar vuelven a su lugar
export function getWorkSectionOffsets() {
  return session.sectionOffsets;
}

export function saveWorkSectionOffsets(offsets: WorkSectionOffsets) {
  session.sectionOffsets = offsets;
}

export function saveWorkCamera(camera: WorkCamera) {
  session.camera = camera;
}

// Se marca al salir de un caso
export function markWorkReturn(slug: string) {
  session.returnSlug = slug;
  session.returnAt = Date.now();
}

// El archivo lo lee al cargar: de qué caso se vuelve y a qué cámara. Si no
// se viene de un caso, no hay nada que restaurar.
export function peekWorkReturn() {
  const slug = session.returnSlug;
  const isRecent = Date.now() - session.returnAt < RETURN_WINDOW_MS;
  if (!slug || !isRecent || !session.camera) return null;
  return { slug, camera: session.camera };
}

// Ya se usó: un nuevo ingreso al archivo no vuelve a animar
export function clearWorkReturn() {
  session.returnSlug = null;
}

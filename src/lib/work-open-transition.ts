// Apertura y regreso de un caso desde Work: el frame se vuelve la pantalla y,
// al volver, la pantalla se encoge de nuevo hasta su frame.
//
// Se monta una capa fija encima de todo, del tamaño exacto del frame, con su
// hero, y la capa se estira
// hasta llenar la pantalla mientras el hero de celular se funde con el de
// escritorio. Al terminar, la página del caso carga debajo y la capa se va.
// Vive fuera de React porque sobrevive al cambio de página.

type OpenTransitionOptions = {
  frame: HTMLElement;
  isPhone: boolean;
  mobileSrc: string;
  desktopSrc: string;
  // Lo que dura el acercamiento de la cámara: la capa lo acompaña
  duration: number;
};

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

let current: HTMLElement | null = null;

// Si la página siguiente tarda en llegar una vez cubierta la pantalla, la
// capa muestra que está cargando: sin esto, la portada quieta parece un error
const WAITING_DELAY_MS = 400;
const WAITING_CLASS = 'wk-open--waiting';

function showWaitingLater(layer: HTMLElement) {
  window.setTimeout(() => {
    if (layer === current && layer.isConnected) {
      layer.classList.add(WAITING_CLASS);
    }
  }, WAITING_DELAY_MS);
}

function stopWaiting(layer: HTMLElement) {
  layer.classList.remove(WAITING_CLASS);
}

function createImage(src: string, className: string) {
  const image = document.createElement('img');
  image.src = src;
  image.alt = '';
  image.className = className;
  return image;
}

// Radio de las esquinas del frame tal como se ve (el lienzo lo escala)
function getScreenRadius(frame: HTMLElement) {
  const radius = parseFloat(getComputedStyle(frame).borderRadius) || 0;
  const scale = frame.getBoundingClientRect().width / (frame.offsetWidth || 1);
  return radius * scale;
}

// La curva de la cámara del archivo (ver más abajo): la capa y la cámara se
// mueven con el mismo ritmo
const easeCamera = (k: number) =>
  k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;

const mix = (from: number, to: number, k: number) => from + (to - from) * k;

// El frame se vuelve la pantalla en un solo movimiento: mientras la cámara se
// acerca, la capa persigue al frame en cada cuadro y se va estirando hasta
// llenar la pantalla. Termina a la vez que la cámara, sin pausa entre una y
// otra. Resuelve cuando ya la llena.
export async function playOpenTransition({
  frame,
  isPhone,
  mobileSrc,
  desktopSrc,
  duration
}: OpenTransitionOptions) {
  current?.remove();
  const rect = frame.getBoundingClientRect();
  const radius = getScreenRadius(frame);
  const layer = document.createElement('div');
  layer.className = 'wk-open';
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius: `${radius}px`,
    // Hasta que la portada esté lista se ve el frame de abajo, que es igual
    opacity: '0'
  });
  const desktop = createImage(
    desktopSrc,
    'wk-open__shot wk-open__shot--desktop'
  );
  layer.appendChild(desktop);
  const mobile = isPhone
    ? createImage(mobileSrc, 'wk-open__shot wk-open__shot--mobile')
    : null;
  if (mobile) {
    layer.appendChild(mobile);
  }
  document.body.appendChild(layer);
  current = layer;
  const ready = desktop.decode().catch(() => undefined);
  void ready.then(() => {
    if (layer.isConnected) layer.style.opacity = '1';
  });

  const width = window.innerWidth;
  const height = window.innerHeight;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    await ready;
    Object.assign(layer.style, {
      left: '0px',
      top: '0px',
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: '0px'
    });
    mobile?.remove();
    showWaitingLater(layer);
    return;
  }

  await new Promise<void>(resolve => {
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const e = easeCamera(k);
      // El frame se mueve con la cámara: se mide en cada cuadro
      const box = frame.getBoundingClientRect();
      Object.assign(layer.style, {
        left: `${mix(box.left, 0, e)}px`,
        top: `${mix(box.top, 0, e)}px`,
        width: `${mix(box.width, width, e)}px`,
        height: `${mix(box.height, height, e)}px`,
        borderRadius: `${mix(radius, 0, e)}px`
      });
      if (mobile) {
        mobile.style.opacity = String(
          Math.min(1, Math.max(0, 1 - (k - 0.15) / 0.6))
        );
      }
      if (k < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
  await ready;
  showWaitingLater(layer);
}

// Cuando la página del caso ya está debajo, la capa se desvanece
export function releaseOpenTransition(delay = 150) {
  const layer = current;
  if (!layer) return;
  current = null;
  stopWaiting(layer);
  window.setTimeout(() => {
    layer
      .animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 420,
        easing: EASE,
        fill: 'forwards'
      })
      .finished.then(() => layer.remove())
      .catch(() => layer.remove());
  }, delay);
}

type LeaveTransitionOptions = {
  desktopSrc: string;
};

const isReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// La misma curva que la cámara del archivo, para que todo se mueva junto
const easeInOut = (k: number) =>
  k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;

function createLayer(desktopSrc: string) {
  const layer = document.createElement('div');
  layer.className = 'wk-open';
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, {
    left: '0px',
    top: '0px',
    width: `${window.innerWidth}px`,
    height: `${window.innerHeight}px`
  });
  const desktop = createImage(
    desktopSrc,
    'wk-open__shot wk-open__shot--desktop'
  );
  layer.appendChild(desktop);
  return { layer, desktop };
}

// Al salir del caso, la portada cubre la pantalla con un fundido. Si se
// estaba más abajo en el caso, el fundido es más largo y con un leve
// acercamiento y desenfoque, para que el cambio de vista no sea brusco.
export async function playLeaveTransition({
  desktopSrc
}: LeaveTransitionOptions) {
  current?.remove();
  const { layer, desktop } = createLayer(desktopSrc);
  await desktop.decode().catch(() => undefined);
  document.body.appendChild(layer);
  current = layer;
  if (isReduced()) {
    showWaitingLater(layer);
    return;
  }
  const isAtCover = window.scrollY < 48;
  await layer.animate(
    isAtCover
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [
          { opacity: 0, transform: 'scale(1.04)', filter: 'blur(8px)' },
          { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
        ],
    {
      duration: isAtCover ? 260 : 520,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    }
  ).finished;
  showWaitingLater(layer);
}

type ReturnTransitionOptions = OpenTransitionOptions & {
  // Lo que dura el zoom out de la cámara: la capa lo acompaña
  duration: number;
};

const lerp = (from: number, to: number, k: number) => from + (to - from) * k;

// Ya en el archivo, la cámara hace zoom out desde el frame y la capa lo
// persigue en cada cuadro hasta quedar encima de él: un solo movimiento. En
// las apps el hero de escritorio se funde con el de celular.
export async function playReturnTransition({
  frame,
  isPhone,
  mobileSrc,
  desktopSrc,
  duration
}: ReturnTransitionOptions) {
  let layer = current;
  if (!layer) {
    // Se volvió con «atrás» del navegador: la capa se arma aquí
    const created = createLayer(desktopSrc);
    layer = created.layer;
    document.body.appendChild(layer);
    await created.desktop.decode().catch(() => undefined);
  }
  current = null;
  const target = layer;
  stopWaiting(target);
  target.getAnimations().forEach(animation => {
    animation.commitStyles();
    animation.cancel();
  });
  target.style.opacity = '1';
  target.style.transform = 'none';
  target.style.filter = 'none';
  const radius = getScreenRadius(frame);
  const mobile = isPhone
    ? createImage(mobileSrc, 'wk-open__shot wk-open__shot--mobile')
    : null;
  if (mobile) {
    mobile.style.opacity = '0';
    target.appendChild(mobile);
    await mobile.decode().catch(() => undefined);
  }

  if (!isReduced()) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    await new Promise<void>(resolve => {
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        const e = easeInOut(k);
        // El frame se mueve con la cámara: se mide en cada cuadro
        const rect = frame.getBoundingClientRect();
        Object.assign(target.style, {
          left: `${lerp(0, rect.left, e)}px`,
          top: `${lerp(0, rect.top, e)}px`,
          width: `${lerp(width, rect.width, e)}px`,
          height: `${lerp(height, rect.height, e)}px`,
          borderRadius: `${lerp(0, radius, e)}px`
        });
        if (mobile) {
          mobile.style.opacity = String(
            Math.min(1, Math.max(0, (k - 0.45) / 0.4))
          );
        }
        if (k < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  // El frame de abajo ya muestra lo mismo: la capa se va sin que se note
  await target
    .animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 260,
      easing: 'ease-out',
      fill: 'forwards'
    })
    .finished.catch(() => undefined);
  target.remove();
}

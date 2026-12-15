// Toma la portada (hero) de cada caso, en escritorio y en celular, para las
// miniaturas de /work. Correr con el servidor local encendido:
//
//   node scripts/capture-work-heroes.mjs            (todos los casos)
//   node scripts/capture-work-heroes.mjs toyota     (solo uno)
//   VIEW=mobile node scripts/capture-work-heroes.mjs sonopizza  (solo una vista)
//   EXTRA_CSS='...' suma estilos solo para la foto (no cambia el caso)
//   CLEAN=1 ...  esconde logo, menú, volver y contador para una portada limpia
//
// Abre Chrome sin ventana y le habla por su protocolo de depuración (no hace
// falta instalar nada): simula cada pantalla, espera a que terminen las
// animaciones de entrada y toma la foto. `sips` (viene con macOS) la pasa a
// JPG. Quedan en public/work/heroes/{caso}-desktop.jpg y -mobile.jpg.

import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';
const OUT_DIR = join(process.cwd(), 'public/work/heroes');
const PORT = 9333;
const SETTLE_MS = 6000;
const CASES = [
  'planti',
  'petride',
  'sonopizza',
  'toyota',
  'qubo-pulso',
  'design-system'
];
const VIEWS = [
  { name: 'desktop', width: 1440, height: 900, scale: 1, isMobile: false },
  { name: 'mobile', width: 390, height: 844, scale: 2, isMobile: true }
];

const onlyView = process.env.VIEW;
const CLEAN_CSS =
  '.site-header,.site-header__logo,.case-story__counter,.wk-present-back,.custom-cursor{visibility:hidden!important}';

const SCROLLBAR_CSS =
  'html{scrollbar-width:none!important}::-webkit-scrollbar{display:none!important}';

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Conexión mínima al protocolo de depuración de Chrome
async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise(resolve => socket.addEventListener('open', resolve));
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message.result);
      pending.delete(message.id);
    } else if (message.method && listeners.has(message.method)) {
      listeners.get(message.method)();
      listeners.delete(message.method);
    }
  });
  return {
    send: (method, params = {}) =>
      new Promise(resolve => {
        pending.set(++id, resolve);
        socket.send(JSON.stringify({ id, method, params }));
      }),
    once: method => new Promise(resolve => listeners.set(method, resolve)),
    close: () => socket.close()
  };
}

const only = process.argv[2];
const slugs = only ? CASES.filter(slug => slug === only) : CASES;
const scratch = join(tmpdir(), 'work-heroes');
mkdirSync(scratch, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(scratch, 'profile')}`,
    'about:blank'
  ],
  { stdio: 'ignore' }
);

try {
  let targets = [];
  for (let attempt = 0; attempt < 40 && !targets.length; attempt++) {
    await wait(250);
    targets = await fetch(`http://127.0.0.1:${PORT}/json`)
      .then(response => response.json())
      .catch(() => []);
  }
  const page = targets.find(target => target.type === 'page');
  const cdp = await connect(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');

  for (const slug of slugs) {
    for (const view of VIEWS) {
      if (onlyView && view.name !== onlyView) continue;
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: view.width,
        height: view.height,
        deviceScaleFactor: view.scale,
        mobile: view.isMobile
      });
      await cdp.send('Emulation.setTouchEmulationEnabled', {
        enabled: view.isMobile
      });
      const loaded = cdp.once('Page.loadEventFired');
      await cdp.send('Page.navigate', { url: `${BASE_URL}/work/${slug}` });
      await loaded;
      await wait(SETTLE_MS);
      // Sin barra de desplazamiento en la foto; con CLEAN también sin la
      // interfaz del sitio
      const css =
        SCROLLBAR_CSS +
        (process.env.CLEAN ? CLEAN_CSS + (process.env.EXTRA_CSS ?? '') : '');
      await cdp.send('Runtime.evaluate', {
        expression: `(()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(css)};document.head.append(s)})()`
      });
      await wait(300);
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'png'
      });
      const png = join(scratch, `${slug}-${view.name}.png`);
      writeFileSync(png, Buffer.from(data, 'base64'));
      execFileSync(
        'sips',
        [
          '-s',
          'format',
          'jpeg',
          '-s',
          'formatOptions',
          '80',
          png,
          '--out',
          join(OUT_DIR, `${slug}-${view.name}.jpg`)
        ],
        { stdio: 'ignore' }
      );
      console.log(`✓ ${slug} · ${view.name}`);
    }
  }
  cdp.close();
} finally {
  chrome.kill();
  rmSync(scratch, { recursive: true, force: true });
}

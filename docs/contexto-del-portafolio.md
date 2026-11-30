# Contexto del portafolio de Daniela Burgos

Documento de traspaso: qué es el proyecto, cómo está construido, qué se ha trabajado y qué queda pendiente. Actualizado el 30 de noviembre de 2026, con todo unido a `main`.

---

## 1. Qué es

El portafolio personal de Daniela Burgos (Dann), Product Designer / UX-UI. Es un sitio en Next.js con 7 casos de estudio, cada uno con su propia identidad visual. La página de casos (/work) simula un archivo de Figma en el que los casos se «generan» con un prompt.

- **Repositorio:** `github.com/dannburgos/project-project` (público).
- **Idioma del sitio:** español. Los identificadores de código y los commits van en inglés.

## 2. Tecnología

| Pieza | Versión / uso |
|---|---|
| Next.js (App Router) | 16.3.6 (`next dev --webpack`) |
| React | 19.2.8 (con React Compiler: sin `useMemo` ni `useCallback` manuales salvo en hooks con efectos) |
| TypeScript | estricto, sin `any` |
| Tailwind CSS | v4, usado con `@apply` dentro de archivos CSS con nombres BEM |
| Lenis | scroll suave del sitio (`src/lib/page-scroll.ts`) |
| GSAP | animaciones de algunos casos |
| lucide-react | íconos |
| Zod + React Hook Form | formularios (regla del proyecto) |
| pnpm | gestor de paquetes |

### Comandos

```bash
pnpm dev                                  # servidor local en http://localhost:3000
pnpm build                                # compilación de producción
npx tsc --noEmit -p .                     # revisión de tipos
npx eslint src --quiet                    # lint
node scripts/capture-work-heroes.mjs      # recaptura los heroes de /work (servidor encendido)
```

Antes de unir una rama a `main` se revisa que compile con `next build --webpack`. Si falla al descargar una tipografía de Google, suele ser la red: se repite.

## 3. Estructura de carpetas

```
src/
  app/
    (site)/            # el sitio: layout con header, cursor, scroll suave
      page.tsx         # Home
      work/page.tsx    # /work, el archivo tipo Figma
      work/[slug]/     # cada caso de estudio
      about/           # About
      journey/         # Trayectoria
    (prototypes)/prototypes/   # prototipos navegables y tableros de pantallas
  components/
    atoms/ molecules/ organisms/   # Atomic Design (30 / 95 / 51 archivos)
  content/             # TODO el texto y los datos (sin textos dentro de componentes)
    site.ts            # textos globales: menú, Home, About, cierre de contacto
    journey.ts         # Trayectoria (experiencia y formación)
    work-canvas.ts     # /work: casos, frames, heroes, copy del archivo
    cases/*.ts         # contenido de cada caso
  hooks/               # lógica (los componentes son presentacionales)
  lib/                 # utilidades y lógica compartida (scroll, transiciones de /work)
  styles/
    main.css           # importa todos los CSS en orden
    components/{atoms,molecules,organisms,layout}/   # un CSS por componente
    domains/           # estilos de prototipos por proyecto
public/                # imágenes por caso (planti, petride, sonopizza, toyota, pulso, work/heroes)
scripts/               # capture-work-heroes.mjs
docs/                  # este documento
.claude/
  knowledge/           # documentos maestros de cada caso, reglas, CV en PDF
  memory/              # copia de la memoria de trabajo con Claude
  rules/ agents/ skills/
design-exports/        # SOLO LOCAL: propuestas HTML y exportaciones (no va a git)
```

### Convenciones (resumen; las completas están en `CLAUDE.md` y `.claude/rules/`)

- **Estilos:** Tailwind con `@apply` o CSS plano, siempre con clases BEM cortas (`wk-frame__label`, `about-hello__photo`). Sin estilos en línea salvo valores dinámicos (colores de marca, posiciones calculadas). Clases condicionales siempre con `cn()`.
- **Tamaños:** siempre en múltiplos de 2 px.
- **Textos:** nunca escritos en el componente; viven en `src/content/`.
- **Componentes:** presentacionales; la lógica va en hooks.
- **Archivos:** kebab-case; hooks con `use-`; tipos en `*.types.ts`.

## 4. Elementos globales del sitio

- **Header** (`site-header.tsx`): logo fijo arriba a la izquierda y píldora de menú centrada (Home, Work, About, Trayectoria). Cambia de color según la superficie de abajo, que cada sección marca con `data-surface="light"` o `"dark"` (`use-surface-under.ts`).
- **Cursor propio** del sitio (`custom-cursor.tsx`). En /work se esconde y lo reemplaza la flecha naranja «Tú».
- **Scroll suave** con Lenis, desactivado en /work y en /journey.
- **Cortina de página** (`page-curtain.tsx`): el contenido sube como cortina y deja ver el **cierre de contacto** (`closing-contact.tsx`: «Trabajemos juntos», correo, LinkedIn y CV).
- **Ambiente** (`site-ambient.tsx`): fondos y degradados del sitio.
- **Marca:** naranja `#F2541B` (llama), `#FF7A2F`, `#FFB067`, `#C2410C`, tinta `#160803`. Tipografías Geist (interfaz) y Playfair Display (títulos editoriales).

## 5. Páginas

### Home (`/`)
Módulos de pantalla completa: entrada del sitio (`SiteIntro`) → portada → presentación → proyectos → imagen a pantalla completa (espacio reservado) → adelanto de Trayectoria → cierre de contacto.

### Work (`/work`): el archivo tipo Figma
Es la pieza más elaborada del sitio. Simula un archivo de Figma con colaboradores y un prompt de IA.

**Distribución:** barra superior flotante (avatares Ana, Leo y Tú, ojo para mostrar u ocultar colaboradores, contador «N / 07 vistos») · panel de **Capas** a la izquierda · **lienzo** al centro · **panel de propiedades** a la derecha · abajo, en una fila, minimapa y barra de prompt.

**El lienzo**
- 7 frames en secciones: *Apps · Mobile* (Planti, PetRide, Sonopizza, Pulso), *Web · Desktop* (Toyota), *Sistemas* (Sistema de diseño), *En proceso* (Nodus).
- Los celulares se ven como celulares y la web en 16:10, con el mismo trazo fino.
- Cada frame muestra el **hero real** de su caso (captura) o su **wireframe** con la misma estructura.
- Herramientas como en Figma: **V** mover (solo selecciona), **H** o espacio = mano (arrastra), **C** comentar (pines), **0** ajustar, ⌘ + rueda = zoom, **Alt** = distancias en rojo, **/** = cursor chat, **Tab** y **Enter** = navegar y abrir, **Esc** = cancelar.
- Colaboradores simulados: **Ana · PM** (morado) y **Leo · Dev** (verde) se mueven, miran frames y comentan. Sus comentarios son reales o neutros, nunca logros inventados.

**Al entrar:** una **cascada** genera los 6 casos con hero (Nodus se queda en wireframe). El prompt escribe la orden y cada frame recorre sus capas, seleccionando cada bloque con borde naranja y manijas, antes de pintar su portada. Pasa una sola vez por visita.

**Al tocar un caso:** su miniatura vuela al chip del prompt (con la misma forma del frame) y el caso queda «generado» de una vez: el prompt aparece completo, el botón pasa a «Listo» y el panel muestra las specs.

**Abrir un caso** (Enter, «Abrir caso» o ▶): la cámara se acerca y el frame se estira hasta llenar la pantalla. En las apps, el hero de celular se funde con el de escritorio (opción A, «el celular se abre»). La página del caso aparece debajo sin salto.

**Volver** («← Archivo», Esc o «atrás»): la portada cubre la pantalla, con un fundido si estabas más abajo en el caso. Luego la cámara hace zoom out desde el frame hasta donde estaba, mientras los paneles entran suaves. Los casos vistos conservan su portada.

**Panel derecho (como Figma)**
- Barra: avatar «D», ▶ Presentar, **Compartir** (correo, copiar correo; LinkedIn y CV cuando tengan enlace), pestañas **Diseño / Prototipo**, menú de zoom.
- Sin selección («página»): nombre del archivo y una línea sobre Dann, fondo del lienzo, caso destacado (Pulso), Variables (07 casos · 04 apps · 01 sistema), Estilos locales (colores y tipografías del sitio) y Exportar (cuando haya hoja de vida).
- Con un caso: specs (rol, tipo, plataforma, categoría, dispositivos, la idea, componentes que se ubican en el frame, colores de marca copiables) y «Abrir caso».
- Pestaña Prototipo: abre el tablero del prototipo del caso, si lo tiene.

**Cursor chat:** con **/** se abre una burbuja naranja pegada a la flecha «Tú». Enter la deja 4 segundos y se desvanece; Esc la cierra. Ana o Leo responden algo neutro, con su nube de «…» en su color.

**Celular:** los casos se ven en lista, con la barra de prompt fija abajo y las specs debajo del caso tocado.

**Archivos clave de /work**

| Archivo | Qué hace |
|---|---|
| `components/organisms/work-canvas.tsx` | compone todo el archivo |
| `content/work-canvas.ts` (+ `.types.ts`) | casos, posiciones, heroes, wireframes, textos |
| `hooks/use-work-camera.ts` | cámara: pan, zoom, ajustar, acercar a un frame |
| `hooks/use-work-generation.ts` | cascada, generación, apertura, revelado por capas |
| `hooks/use-work-presence.ts` | Ana y Leo, tu cursor, pines, distancias |
| `hooks/use-work-shortcuts.ts` | atajos de teclado |
| `hooks/use-work-cursor-chat.ts` | burbuja del cursor chat |
| `lib/work-open-transition.ts` | capas de abrir, salir y volver (viven fuera de React) |
| `lib/work-session.ts` | memoria de la visita: vistos, revelados, cámara, regreso |
| `molecules/work-frame.tsx`, `work-specs.tsx`, `work-panel-bar.tsx`, `work-page-panel.tsx`, `work-prototype-panel.tsx`, `work-prompt-bar.tsx`, `work-layers.tsx`, `work-top-bar.tsx`, `work-presentation-pill.tsx` | piezas de la interfaz |
| `atoms/work-hero.tsx` | captura del hero, wireframe y piezas ubicables |
| `styles/components/organisms/work-canvas.css` | todos los estilos `wk-*` |

**Heroes:** `scripts/capture-work-heroes.mjs` abre Chrome sin ventana, simula escritorio (1440 × 900) y celular (390 × 844), espera las animaciones y guarda JPG en `public/work/heroes/{caso}-desktop.jpg` y `-mobile.jpg`. Si cambia el hero de un caso, se recaptura y, si cambió su estructura, se ajustan sus bloques `hero.wireframe` en `work-canvas.ts`.

### Caso de estudio (`/work/[slug]`)
Cada caso abre en **modo presentación**: pantalla completa con su marca y solo una píldora flotante arriba a la derecha («← Archivo · caso · anillo de avance · Tú»). Esc vuelve al archivo.

| Caso | Slug | Componente | Capítulos | Tipografía | Colores | Prototipo |
|---|---|---|---|---|---|---|
| 01 Planti | `planti` | `case-story.tsx` (genérico) | Introducción, Problema, Usuario, Benchmark, Concepto, Sistema de diseño, Flujos, Prototipo | Poppins | verde `#678E35` / `#23330E` / `#EEF4E2` | `/prototypes/planti` |
| 02 PetRide | `petride` | `petride-story.tsx` | Introducción, Investigación, Usuario, Arquitectura, Diseño | Outfit | `#4849E8` / `#0B0C24` / `#DDF344` | `/prototypes/petride/board` |
| 03 Sonopizza | `sonopizza` | `sonopizza-story.tsx` | Introducción, El reto, Lo que encontramos, La experiencia propuesta, Sistema de diseño, El producto en acción | Anton, Bowlby One SC, DM Sans, Titan One | `#FF5A00` / `#002B8F` / `#F4F4F4` | `/prototypes/sonopizza/board` |
| 04 Toyota · Beyond the Model | `toyota` | `toyota-story.tsx` | Contexto, Descubrimiento, Estrategia, Producto, Validación | Figtree | `#EB0A1E` / `#3A0509` / `#FFE5E7` | `/prototypes/toyota/board` |
| 05 Pulso by Qubo Bank | `qubo-pulso` | `qubo-story.tsx` | Contexto, Problema, Research, Usuario, Estrategia, User flow, Sistema, Prototipo | General Sans (local) | verde y negro, modo oscuro | — |
| 06 Sistema de diseño | `design-system` | `design-system-story.tsx` | mosaico de temas (color, voz y tono, etc.) | Space Grotesk | `#FFD23F` / `#161615` / `#F2F2EE` | — |
| 07 Nodus | `nodus` | `case-chapters` (ejemplo) | en proceso | — | violeta | — |

Los documentos maestros de cada caso están en `.claude/knowledge/<caso>/`. Debajo de cada caso van «Más proyectos» y el cierre de contacto.

### About (`/about`)
Rediseñado el 30 de noviembre de 2026, con estilo claro y editorial (referencia: el HTML «about-me azul» de Dann) en naranja.

1. **Portada «About Me»:** las letras son ventanas en una capa oscura, con una nota por letra. Al bajar, la cámara entra por la «o» y deja ver «Quién soy».
2. **Soy Daniela:** espacio para la foto (caja gris por ahora), qué hace y 3 datos sacados de Trayectoria (+5 años en producto digital, 07 cursos y certificaciones, fintech y e-commerce).
3. **Lo que hago:** 3 tarjetas numeradas con sus habilidades en etiquetas.
4. **Cómo trabajo:** 4 pasos (Pregunto, Imagino, Diseño, Valido), cada uno con su cualidad (Adaptable, Conceptual, Estructurada, Intuitiva).
5. **Herramientas:** tira grande con estrellas naranjas.
6. **Formación:** «Siempre aprendiendo», con los estudios y certificaciones de Trayectoria.
7. **Cierre de contacto.**

Componentes: `about-banner`, `about-hello`, `about-services`, `about-process`, `about-tools`, `about-education` (organisms) y `about-heading` (molecule). Estilos en `about-page.css`, `about-banner.css` y `about-tools.css`.

### Página 404
Cualquier dirección inexistente (y los casos que no existen, como `/work/nodus-2`) muestra la 404 del sitio, con su header y código 404. Es el lienzo de /work con un frame seleccionado cuya única capa es un «404» grande en contorno naranja (etiqueta «Texto»). Ana y Leo comentan con su cursor chat, aparece tu cursor «Tú» y el prompt intenta generar la dirección pedida, falla con «No encontrada» y sugiere Work, About, Trayectoria y Home. Archivos: `app/(site)/not-found.tsx`, `app/(site)/[...missing]/page.tsx`, `organisms/not-found-canvas.tsx`, `hooks/use-not-found-scene.ts`, `styles/components/organisms/not-found.css`; textos en `site.ts` (`notFound`).

### Trayectoria (`/journey`)
Línea de tiempo de experiencia y formación (`journey-timeline.tsx`, datos en `content/journey.ts`): 3k Concept Events, Di Paola, Psigma Corp, Kushki (UX/UI desde 2021), Mercado Libre y Omnicom Production, más los estudios y certificaciones.

### Prototipos (`/prototypes/...`)
Grupo de rutas aparte, con su propio layout y `styles/prototypes.css`. Tableros de pantallas para PetRide, Sonopizza y Toyota; prototipo navegable y línea de tiempo de Planti; pantallas individuales de PetRide y Sonopizza.

## 6. Git y forma de trabajo

### Estado al 30 de noviembre de 2026
- Unido a `main` y subido: casos, Toyota completo, /work, About y la página 404.
- **Sin unir todavía: `feat/brand-symbol`** (el símbolo del logo reordenado en «D D / O D»: tres formas D y un círculo abajo a la izquierda; cambia el header, la entrada del sitio y el favicon). Está subido; falta unirlo a `main` cuando Dann lo apruebe.
- Ramas conservadas (no se borran): `feat/header-brand`, `feat/design-system-case`, `feat/planti-flow-2`, `feat/petride-*`, `feat/sonopizza*`, `feat/toyota`, `feat/toyota-prototype`, `feat/qubo-bank`, `feat/work-page`, `feat/about-page`, `feat/not-found-page`.
- Sin unir, a propósito: `feat/work-grid` (la cuadrícula de /work que reemplazó el lienzo).

### Flujo acordado
1. Cada trabajo va en **una rama nueva desde `main`** (por ejemplo `feat/toyota-ajustes`).
2. Se une a `main` **cuando Dann lo dice**. El criterio: compila, no hay páginas rotas y es mejor que lo que hay en `main`. No tiene que estar 100 % terminado.
3. Antes de unir se revisa con `next build`. Después de unir, las ramas abiertas traen `main`.
4. No se vuelve a trabajar en una rama ya unida.
5. Commits con Conventional Commits en inglés (`feat(work): …`, `chore(main): merge …`).

### «Guarda y sube» (rutina)
Copiar la memoria a `.claude/memory/`, hacer commit y push de la rama actual y rehacer el zip liviano `~/Desktop/portafolio-proyecto.zip`.

### Archivos que NO van a git (`.git/info/exclude`)
Pesados u originales, solo en el computador de trabajo y en `~/Desktop/portafolio-originales.zip`:

| Carpeta | Tamaño aprox. |
|---|---|
| `public/petride/img ` (con espacio al final) | 392 MB |
| `public/toyota/originales/` | 43 MB |
| `design-exports/` | 42 MB |
| `public/sonopizza/pizzas/` | 24 MB |
| `public/pulso/originales/` | 5,5 MB |
| `public/sketches/` | 68 KB |

El zip de originales es del 26 de noviembre: no incluye `public/pulso/originales/` ni lo nuevo de `design-exports/`. Hay que actualizarlo antes de cambiar de computador.

## 7. Preferencias de Dann para trabajar

- Todo en español (incluidos los prompts de imagen); solo el código y los commits en inglés.
- Tamaños en múltiplos de 2 px.
- Los cambios pedidos van directo al código. Las propuestas se dibujan en el chat; en HTML solo si las pide.
- Revisar referentes de a uno y no construir hasta que estén todos.
- No recordar commits; ella los pide.
- Imágenes: libres de derechos o hechas con IA; mientras no estén, cajas grises con la descripción.
- No volver a proponer scroll horizontal.
- Cada caso lleva la marca de su proyecto.
- En Planti: texto mínimo de 16 px y sin palabras huérfanas en texto centrado.
- Mantener el navegador en el tablero que se está mostrando; las pruebas, en otra pestaña.

## 8. Pendientes para retomar en la próxima sesión

### 8.1 Primero
- **Unir `feat/brand-symbol` a `main`** (el logo «D D / O D»), después de que Dann lo revise.

### 8.2 Lo esencial de la web que falta (orden recomendado: 2 → 4 → 3 → 5 → resto → 1 al final)
Revisión hecha el 30 de noviembre de 2026. **Ya existe:** favicon, página 404 con estilo de Figma, diseño adaptable, «reducir movimiento», idioma marcado como español y correo de contacto copiable.

1. **Vista previa al compartir (Open Graph), lo último por decisión de Dann.** Hoy, al compartir cualquier página, sale «Daniela Burgos» y la descripción de relleno «Prototipo · contenido de ejemplo», sin imagen. Hacer:
   - un título por página (por ejemplo «Toyota · Beyond the Model — Daniela Burgos»);
   - descripciones reales (sitio: «Product Designer · UX/UI…»; cada caso, su frase);
   - tarjetas generadas con código (`next/og`), sin archivos de imagen nuevos: una general con el naranja y una por caso con sus colores.
2. **LinkedIn y hoja de vida descargable.** Los botones llevan a `#` (`closingContact` en `site.ts`). El PDF ya está en `.claude/knowledge/DANIELABURGOS_CV_UXUI_.pdf`: falta copiarlo a `public/` y conectar el enlace de LinkedIn. Se activan solos en el cierre de contacto, en «Compartir» y «Exportar» de /work y en Formación de About.
3. **Publicar con dominio propio y HTTPS** (por ejemplo `danielaburgos.com`), lo más simple es Vercel. Confirmar si ya está publicado.
4. **Quitar restos de la plantilla y de ejemplo:**
   - el texto «Prototipo · contenido de ejemplo» (`prototypeNotice`, usado como descripción del sitio);
   - los íconos de la plantilla en `public/`: `next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`;
   - decidir qué hacer con **Nodus** (completarlo, dejarlo «en proceso» o esconderlo).
5. **Que Google lo encuentre:** `robots.txt` y `sitemap.xml` (con `app/robots.ts` y `app/sitemap.ts`) y los títulos por página del punto 1.
6. **Ícono para iPhone y Android** (`apple-icon` y manifest): hoy solo existe el favicon.
7. **Analítica que respete la privacidad** (Vercel Analytics o Plausible), sin cookies.
8. **Revisión de textos y ortografía** de todo el sitio (UX writing).
9. **Accesibilidad básica:** textos alternativos, contrastes y navegación con teclado.
10. **Velocidad:** medir con Lighthouse y aligerar las fotos más pesadas.
11. *Opcional:* versión en inglés.
12. *Opcional:* resumen al inicio de cada caso (rol, duración, resultado).
13. *Opcional:* pie de página con © 2026 y el nombre.

### 8.3 Contenido que debe entregar Dann
- **Foto** para «Soy Daniela» en About.
- **Validar los 3 datos** de About (+5 años, 07 cursos y certificaciones, fintech y e-commerce).
- **Enlace de LinkedIn.**
- **Logos de herramientas** para About (hoy van los nombres escritos).
- **Imágenes principales** de Planti y Pulso: sus heroes muestran la caja de «imagen pendiente». Cuando estén, recapturar con `node scripts/capture-work-heroes.mjs <caso>`.
- **Datos de Nodus** (tipo, plataforma, categoría).

### 8.4 Mantenimiento
- **Zip de originales** desactualizado (ver sección 6): faltan 5 fotos de `public/pulso/originales/` y 3 archivos de `design-exports/`.
- Limpieza opcional: un `git stash` viejo del 6 de noviembre (formato del carrusel eliminado) y la rama `feat/work-grid`.

### 8.5 Otras ideas ya conversadas (sin tocar imágenes)
- Ajustar /work para tablet (entre 900 y 1180 px los paneles aprietan el lienzo).
- Llevar Trayectoria al estilo claro y editorial del nuevo About.

## 9. Cronología resumida

| Fecha | Hito |
|---|---|
| abr–sep 2026 | Base del proyecto: plantilla Next.js con Atomic Design, reglas y agentes (commits de JoseCortezz25) |
| 21 oct – 19 nov | Caso y prototipo de Planti; luego PetRide y Sonopizza con sus prototipos |
| 23 nov | Pila de ramas unida a `main` (header, sistema de diseño, Planti, Sonopizza, Toyota inicial) |
| 24–25 nov | Toyota completo (fotos, sistema de diseño, persona) y su prototipo |
| 29 nov | Pulso by Qubo Bank (8 capítulos) unido a `main` |
| 30 nov | Toyota completo unido a `main`; /work como archivo de Figma (heroes, cascada, apertura y regreso, cursor chat, panel tipo Figma); casos en modo presentación; About rediseñado; página 404 con estilo de Figma. Todo unido a `main`. Logo «D D / O D» en `feat/brand-symbol`, pendiente de unir. |

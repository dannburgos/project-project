# Pulso by Qubo Bank · Contexto del proyecto y guía para construir el prototipo

Resumen de todo lo trabajado en el caso Pulso hasta el 1 de diciembre de 2026 y de lo que hace falta para construir su prototipo. Sale del documento base de esta carpeta, del código del caso, de la memoria del proyecto (`.claude/memory/project-qubo-case.md`) y del historial de git.

**Estado en una línea:** el caso está construido y unido a `main` (`/work/qubo-pulso`, 8 capítulos). **El prototipo no existe todavía:** no hay dominio, tablero ni pantallas. En el caso, las dos pantallas héroe son cajas grises.

---

## 0. Cómo usar este documento en otro chat

1. **Adjunta este archivo** y, si quieres el texto completo, también `qubo-bank-pulso-caso-de-estudio.md` (de esta misma carpeta).
2. **Dile al chat que trabaje en el proyecto** `~/Documents/project-project`, rama nueva desde `main` (por ejemplo `feat/pulso-prototype`).
3. **Pídele que lea primero** `CLAUDE.md` y `.claude/knowledge/critical-constraints.md` (reglas del proyecto) y la sección 13 de este documento (cómo se construyeron los otros prototipos).
4. **Ojo con el sistema de diseño:** el documento base trae una paleta vieja (azules, lima y Manrope). **La vigente es la de la sección 11** (menta, verde, grafito, negro y General Sans, en modo oscuro).

---

## 1. Qué es

| Campo | Definición |
|---|---|
| Producto | **Pulso**: crédito para microcomercios que se paga con un porcentaje de cada venta |
| Banco | **Qubo Bank**, un banco ficticio |
| Idea | «El crédito que late con tu tienda y se adapta a tu caja diaria.» |
| Tipo | Proyecto conceptual de portafolio · Fintech, crédito para microcomercios |
| Rol | Product Designer: estrategia, research, UX y UI |
| Plataforma | App móvil del comercio (Android primero). El documento base suma una vista web interna de Qubo (desktop) |
| Herramientas | Figma · Claude |
| Competidor real | El gota a gota (préstamo informal) |

---

## 2. Contexto, problema y propuesta

- **Dato principal:** el **81,2 %** de los micronegocios en Colombia decide no pedirle crédito al banco; el **14,2 %** usa gota a gota (cifras de 2023, no exclusivas de tenderos).
- **Contexto:** más de 450.000 tiendas de barrio; más del 85 % usa el celular para trabajar. Bre-B opera desde oct. 2025 con más de 100 millones de llaves.
- **Oportunidad:** cada cobro por QR o Bre-B deja un rastro de ventas. Ese rastro puede ser el historial crediticio que el tendero nunca tuvo, y el canal por el que paga.
- **Problema replanteado:** no es falta de acceso. El crédito formal no se siente hecho para ellos y no encaja con su ritmo de caja (vende y gasta todos los días; le temen a la cuota fija del mes).
- **Insight:** quien sí necesita plata acaba en el informal, que cobra caro pero se sincroniza con su caja: plata el mismo día, sin papeles y pagos al ritmo de las ventas.
- **How might we:** ¿Cómo podríamos convertir las ventas diarias en historial crediticio y forma de pago?
- **Propuesta:** plata hoy, sin papeles, que se paga sola con un porcentaje de cada venta. El tendero sabe en pesos cuánto recibe y cuánto devuelve.

---

## 3. Research (lo que hay)

**Competencia (3):**

| | Gota a gota | Treinta | Nequi | **Pulso** |
|---|---|---|---|---|
| Evalúa con | Confianza personal | Ventas registradas en la app | Comportamiento de la persona | **Ventas cobradas con Qubo** |
| Quién inicia | El tendero lo busca | El tendero compra en el marketplace | Oferta preaprobada | **Oferta preaprobada** |
| Cómo paga | Cuota diaria o semanal fija | Pago único a 15 días | Cuotas fijas o pago a 30 días | **% de cada venta** |
| Costo visible | Oculto en la cuota | Sin intereses | Tasa + seguro | **Total en pesos** |
| Uso | Libre | Solo inventario | Libre | **Libre** |
| Regulación | Ilegal | No confirmada | Vigilada por Superfinanciera | **Banco regulado** |

**Hipótesis (todas por validar):**
- **H1:** no pide crédito por papeles, tiempo y porque siente que el banco no es para él → el banco hace la oferta.
- **H2:** la barrera es la cuota fija mensual → pago como % de cada venta.
- **H3:** la tasa EA no se entiende → costo en pesos, no en tasa.

**Métodos:** desk research hecho. Entrevistas (6 tenderos), prueba del prototipo y observación en tienda: **por hacer**. No hay hallazgos reales todavía.

---

## 4. Usuario

**Marta**, dueña de una tienda de barrio (proto-persona, hipótesis). Vende todos los días y decide sola.

- **Quién es:** atiende sola y cobra en efectivo, QR y transferencia. Android de gama media, WhatsApp todo el día.
- **Hoy resuelve con:** gota a gota, proveedores que le fían o su familia.
- **Dolores:** trámites largos, miedo a no tener la cuota y tasas que no entiende.
- **Valora:** rapidez, trato sin juicio y saber cuánto paga.
- **Momento crítico:** vende poco y el cobrador igual llega.
- **Lo que busca (JTBD):** «Si me falta plata para surtir, la necesito hoy y quiero pagarla a medida que vendo, sin poner en riesgo la tienda ni pasar pena con un cobrador.»

**Usuario secundario:** el analista de riesgo de Qubo, en la vista interna desktop.

---

## 5. Estrategia y reglas de negocio

**North Star:** % de créditos Pulso pagados por completo sin mora mayor a 30 días.

**Cómo gana Qubo (como está en el caso):**
1. **Paga con sus ventas:** Qubo retiene el 8 % de cada venta, con piso semanal y plazo de 6 meses.
2. **Qubo la conoce mejor:** cada pago y cada cobro mejoran su evaluación. Entra con 90 días cobrando; un crédito a la vez.
3. **Recibe una mejor oferta:** montos mayores sobre sus ventas, con cargo fijo en pesos dentro del tope legal.

**Reglas del MVP** (valores de referencia, supuestos del prototipo):

| Regla | Valor |
|---|---|
| Elegibilidad | Mínimo 90 días cobrando con Qubo |
| Monto | Calculado sobre las ventas de los últimos 90 días |
| Retención | 8 % de cada venta cobrada por Qubo |
| Piso semanal | Pago mínimo por semana, para que el crédito no se congele |
| Plazo máximo | 6 meses; lo pendiente pasa a cuota fija |
| Costo | Cargo fijo en pesos; tasa EA visible por regulación |
| Créditos activos | Uno a la vez por comercio |

**Tensión abierta (para un experto regulatorio):** con un cargo fijo, si el comercio paga más rápido, la tasa efectiva anual sube. Hay que garantizar que nunca supere el tope de usura (cargo máximo o tarifa escalonada).

**Fuera del MVP:** crédito para personas, varios créditos a la vez, ventas en efectivo como fuente de evaluación, datáfonos de otros bancos.

---

## 6. Principios de diseño (deciden cada pantalla)

| # | Principio | Qué significa | Dónde se ve |
|---|---|---|---|
| 1 | **Pesos, no tasas** | Todo costo se muestra primero en pesos. La tasa EA existe, pero nunca es lo principal | Pantalla 2: «Recibes $X, devuelves $Y» |
| 2 | **El ritmo lo pone el comercio** | Nada exige un monto fijo en una fecha fija si las ventas no lo permiten | Pantallas 3 y 10 |
| 3 | **Avisar antes, no cobrar después** | El producto detecta el problema antes que el comercio y le ofrece salidas | Pantallas 9 a 11 |
| 4 | **Una mano, al sol, entre clientes** | Cada tarea se hace con el pulgar, en pantalla pequeña y con interrupciones | Pantallas 4 y 5 |

---

## 7. Decisiones de producto (del documento base)

1. **Cómo se paga:** % de cada venta (no cuota fija mensual ni diaria). El plazo se vuelve variable; se controla con piso semanal y plazo máximo.
2. **Cómo se muestra el costo:** total en pesos, «Recibes $X, devuelves $Y». La tasa EA queda en el resumen legal.
3. **Quién inicia:** oferta preaprobada de Qubo (no solicitud). El consentimiento sobre los datos va claro.
4. **Qué pasa en un mal día:** alerta proactiva con opciones de ajuste (no esperar la mora).
5. **Identidad:** selfie guiada de reconfirmación, sin volver a pedir documentos (ya se verificó al abrir la cuenta Qubo). Si falla: reintento guiado (luz, encuadre) y luego ayuda humana.

---

## 8. Cronología

| Fecha | Qué se hizo |
|---|---|
| 26 nov 2026 | Caso creado en la rama `feat/qubo-bank`, con identidad de marca. Se reestructura en 8 capítulos con la marca nueva (menta, verde, grafito, negro; General Sans; modo oscuro) |
| 27 nov 2026 | Plantilla editorial de later.com/made-you-look; se probó recorrido horizontal y se volvió a scroll vertical. Sistema de diseño como mosaico explorable (estilo brand.dropbox.com) |
| 29 nov 2026 | Rediseño del layout y las interacciones; la arquitectura se volvió un mapa pequeño dentro de User flow; estrategia más corta. Se quitaron los nombres gigantes de capítulo. **Se une a `main`** |

---

## 9. El caso en el sitio (`/work/qubo-pulso`)

Daniela recortó mucho del documento base: el caso **no** muestra decisiones, validación, aprendizajes ni fuentes. Poco texto y menos scroll.

| # | Capítulo | Qué contiene hoy |
|---|---|---|
| — | Portada | «Pulso by Qubo Bank», «El crédito que late con tu tienda y se adapta a tu caja diaria.», créditos (Rol, Tipo, Plataforma, Herramientas) e imagen principal (caja gris: celular con el Pulso avanzando, pantalla 7, junto a la tarjeta de la oferta, pantalla 2) |
| 01 | Contexto | Titular, cifra 81,2 %, la oportunidad, la propuesta y foto de Marta en su tienda |
| 02 | Problema | Insight, tres razones del informal (plata el mismo día, sin papeles, pagos al ritmo de las ventas) y el HMW |
| 03 | Research | Tabla comparativa de los 3 competidores (con logos) y la hipótesis H1 con señal, evidencia y decisión |
| 04 | Usuario | Tarjeta oscura de Marta: foto a la izquierda, etiquetas, cita y seis rasgos |
| 05 | Estrategia | «Pulso gana si el comercio paga sin mora y vuelve»: tres tarjetas (cómo gana Qubo, decisión y propuesta de valor) |
| 06 | User flow | «Dónde vive Pulso» (mapa) y el flujo en dos etapas con píldoras y ramas punteadas |
| 07 | Sistema | Sistema de diseño explorable: mosaico de categorías que abre cada una con submenú lateral |
| 08 | Prototipo | «Dos pantallas que lo cuentan todo»: pantalla 2 y pantalla 10 como **cajas grises** con puntos tocables que explican cada parte |
| — | Cierre | «¿Quieres ver otro caso?» |

**Imágenes listas** (`public/pulso/fotos/`): `marta-tienda.webp`, `marta-perfil.webp`, `gota-a-gota.webp`, `treinta-logo.webp`, `nequi-logo.webp`. Las demás son cajas grises.

**En Work:** frame 05 «Pulso by Qubo Bank», Fintech · App, **caso destacado** del archivo. Sin pestaña de prototipo (no hay tablero).

---

## 10. Flujo y arquitectura (como está en el caso)

### Dónde vive Pulso dentro de la app

Pulso no es una app aparte: vive dentro de la app del comercio que ya existe.

| Punto de entrada | Qué hace |
|---|---|
| **Inicio** | La tarjeta de la oferta, el progreso del crédito y la alerta de un mal día |
| **Campana** | Avisa la oferta preaprobada y las ventas bajas |
| **Cobrar** | Cada cobro por QR o Bre-B paga una parte del crédito |

Lo nuevo con Pulso:
- **La oferta:** 2 Detalle · 3 Así se paga · 4 Resumen · 5 Identidad · 6 Desembolso
- **Mi crédito:** 8 Detalle · 10 Ajustes · 11 Confirmación · 12 Pagado
- **Estados:** No elegible todavía · Error de verificación

**Pestañas de la app:** el documento base dice cuatro (Inicio, Cobrar, Crédito, Perfil); el sistema de diseño del caso muestra tres (Inicio, Cobrar, Crédito). **Hay que decidir cuál va en el prototipo.**

### Etapa 1 · La oferta
*De «no sabía que podía» a «ya tengo la plata».*

1. **Cobra con Qubo** → si aún no es elegible: ve cuánto le falta y su avance, y sigue cobrando.
2. **Recibe la oferta** (pantalla 1).
3. **Entiende el costo** (pantallas 2 y 3) → si la rechaza: dice por qué con una pregunta corta, y la oferta queda disponible.
4. **Resumen y consentimiento** (pantalla 4).
5. **Selfie guiada** (pantalla 5).
6. **Validación** → si hay error: reintento guiado (luz y encuadre) y ayuda humana; vuelve a la selfie.
7. **Desembolso** (pantalla 6).

### Etapa 2 · El día malo
*De «me van a cobrar» a «el banco me cubrió».*

1. **Paga sola con sus ventas** (pantallas 7 y 8). Sin conexión ve guardados la oferta y el progreso.
2. **Bajan las ventas** (varios días en cero activan el modo día malo) → si las ventas están estables: crédito pagado (pantalla 12), nueva oferta mayor y vuelve a «Recibe la oferta».
3. **Qubo avisa antes de la mora** (pantalla 9).
4. **Opciones de ajuste** (pantalla 10) → si no ajusta: sigue con su plan.
5. **Confirmación del ajuste** (pantalla 11).
6. **Sigue pagando.**

---

## 11. Pantallas del prototipo

**Estado de todas: por construir.** Prioridad del documento base:
- **Nivel A:** pantallas héroe, alta fidelidad completa con todos sus estados. Son cuatro: **2, 3, 7 y 10**.
- **Nivel B:** alta fidelidad estándar.
- **Si el tiempo aprieta:** primero el nivel A y el prototipo navegable del flujo; después el resto en orden de flujo.

### 11.1 Momento 1 · La oferta

| # | Pantalla | Qué resuelve (contenido clave) | Microinteracción o estado | Nivel |
|---|---|---|---|---|
| 1 | Home del comercio | Mostrar la oferta sin interrumpir la operación: ventas del día y tarjeta de oferta | La tarjeta aparece con animación suave | B |
| 2 | **Detalle de la oferta** | Entender el trato en 5 segundos: «Recibes / devuelves» en pesos, % por venta y selector de monto | El total a devolver se recalcula al mover el selector | **A** |
| 3 | **Así se paga** | Quitar el miedo a la cuota: ejemplo de un día bueno y uno malo | Animación de una venta que descuenta el 8 % | **A** |
| 4 | Resumen y consentimiento | Cumplir regulación sin abrumar: resumen simple; legal y tasa EA expandibles; uso de datos | El botón se activa solo tras aceptar | B |
| 5 | Verificación de identidad | Reconfirmar que es el titular con una selfie guiada, sin documentos | Guía de encuadre en vivo; cargando; error con reintento guiado | B |
| 6 | Desembolso | Dar certeza: monto recibido, dónde está la plata y qué sigue | Contador del dinero llegando | B |

### 11.2 Momento 2 · El día malo

| # | Pantalla | Qué resuelve (contenido clave) | Microinteracción o estado | Nivel |
|---|---|---|---|---|
| 7 | **Pulso en el home** | Ver el avance sin buscarlo: barra de progreso del crédito | La barra avanza con cada venta | **A** |
| 8 | Detalle del crédito | Dar control total: pagado, pendiente, fecha estimada y movimientos | La fecha estimada se ajusta al ritmo de ventas | B |
| 9 | Alerta proactiva | Avisar antes de que haya problema: «Tus ventas bajaron esta semana» | Notificación push y banner en el home | B |
| 10 | **Opciones de ajuste** | Dar salidas sin culpa: pausar el piso una semana o extender el plazo, con el impacto en pesos | Comparador antes / después | **A** |
| 11 | Confirmación del ajuste | Dar tranquilidad: nuevo plan y próxima revisión | Check animado | B |
| 12 | Crédito pagado | Cerrar el ciclo: celebración, historial ganado y nueva oferta mayor | Celebración breve que no bloquea | B |

### 11.3 Estados y pantallas de apoyo

- **No elegible todavía** (pantalla propia): qué le falta y un avance visible.
- **Error de verificación** (pantalla propia): causa en lenguaje simple, reintento y ayuda humana.
- **Dentro de otras pantallas:** sin conexión (oferta y progreso guardados; las acciones esperan) · oferta rechazada (una pregunta corta, sin insistir) · ventas en cero varios días (se activa el modo día malo).
- **Apoyo (nivel B):** cobrar con QR o Bre-B · onboarding del comercio · centro de notificaciones (desde la campana).
- **Vista interna de Qubo (desktop, nivel B):** un solo frame de dashboard con la salud de la cartera Pulso, comercios en modo día malo y mora.

**Total:** 12 pantallas principales, 2 de estado, 3 de apoyo y 1 frame desktop.

### 11.4 Lo que ya dice el caso de las pantallas héroe

El capítulo 08 explica cada héroe con puntos tocables. Sirven como especificación:

**Pantalla 2 · Detalle de la oferta** (principio «Pesos, no tasas»)
- *Recibes $X, devuelves $Y:* el costo se lee en pesos, sin hacer cálculos. La tasa EA queda en el resumen legal.
- *8 % de cada venta:* el pago sigue el ritmo de la caja, no una fecha fija.
- *Selector de monto:* slider con botones − y +. El total a devolver se recalcula al moverlo.

**Pantalla 10 · Opciones de ajuste** (principio «Avisar antes, no cobrar después»)
- *Aviso sin culpa:* Qubo detecta la semana floja antes de que haya mora y ofrece salidas.
- *Pausar el piso o extender el plazo:* dos salidas claras, cada una con su impacto en pesos.
- *Comparador antes / después:* se ve qué cambia en el plan antes de confirmar.

Cuando existan, sus capturas reemplazan las cajas grises (campo `prototype.heroes[].visual` en `src/content/cases/qubo-story.ts`). La portada también espera la pantalla 7 junto a la 2.

---

## 12. Sistema de diseño vigente (el del caso)

> El documento base propone azules (`#2B2A6F`, `#5454EA`, `#B5CAFF`, `#04042A`), lima `#E1F44B` y Manrope. **Eso ya no aplica.** Desde el 26 nov 2026 la marca es la siguiente, y la app va en **modo oscuro**.

### Color

| Grupo | Nombre | Hex | Uso |
|---|---|---|---|
| Marca | Menta | `#55D396` | Acento y botón principal |
| Marca | Verde | `#169A50` | Superficies de marca |
| Marca | Grafito | `#272C2A` | Tarjetas y barras |
| Marca | Negro | `#040605` | Fondo de la app |
| Marca | Blanco | `#FFFFFF` | Texto principal |
| Neutros | Niebla | `#A3ADA8` | Texto secundario |
| Neutros | Ceniza | `#6B7570` | Placeholder e íconos |
| Neutros | Línea | `#3A403D` | Bordes y divisores |
| Neutros | Carbón | `#141816` | Campos y bloques |
| Neutros | Elevada | `#323835` | Hojas y modales |
| Estados | Éxito | `#55D396` | Abonos y confirmaciones |
| Estados | Alerta | `#F5B544` | Ventas a la baja |
| Estados | Error | `#F2555A` | Fallos y bloqueos |
| Estados | Info | `#7AB8F5` | Avisos del crédito |

- Blanco sobre verde `#169A50` da 3,6:1: **solo en texto grande**.
- El degradado menta va **solo** en el botón principal y en las barras de avance; los demás menta van planos.

### Tipografía

**General Sans**, Regular y Medium (en `src/fonts/general-sans/`, también hay Bold; hoy la carga `qubo-story.tsx` con `next/font/local`).

| Rol | Muestra | Tamaño · peso · interlineado |
|---|---|---|
| Cifra | $2.000.000 | 40 · Medium · 44 |
| Título | Tu Pulso | 28 · Medium · 32 |
| Subtítulo | Recibes y devuelves | 20 · Medium · 26 |
| Cuerpo | Se paga solo con tus ventas. | 16 · Regular · 24 |
| Etiqueta | 8 % por venta | 14 · Medium · 20 |
| Nota | Hoy, 10:42 a. m. | 12 · Regular · 16 |

Las cifras en pesos son lo más grande de cada pantalla, con formato colombiano: **$2.000.000**.

### Forma

- **Espaciado:** 4, 8, 12, 16, 24, 32, 48.
- **Radios:** chip 8 · campo 12 · tarjeta 16 · botón en píldora.
- **Sombras:** tarjeta con borde de 1 px al 8 % · flotante 0 12 32 al 40 %.

### Iconos (12)

Tienda · Crédito · Cobrar (QR) · Ventas · Por venta · Abono · Fechas · Seguridad · Chat · Avisos · Perfil · Ayuda. Están en `src/components/atoms/qubo-icon.tsx`.

### Motion

- **Responde al toque:** rápida, 160 ms.
- **Acompaña el cambio:** lenta, 400 ms.
- **Late con cada abono:** media, 240 ms.

### Componentes

| Componente | Variantes y estados | Textos de ejemplo |
|---|---|---|
| Botones | Principal, Secundario, Texto × Normal, Presionado, Inactivo, Cargando | «Aceptar» |
| Campos | Vacío, Foco, Lleno, Error | «Monto que necesitas» · «Hasta $2.000.000» · error: «Tu tope hoy es $2.000.000» |
| Tarjeta Pulso | Progreso | «Tu Pulso» · $2.000.000 · 62 % · «Llevas el 62 % pagado» |
| Tarjeta de oferta | Preaprobado | Recibes $2.000.000 · Devuelves $2.240.000 · «8 % de cada venta» |
| Tarjeta de venta | — | «Venta con QR» · «Hoy, 10:42 a. m.» · +$45.000 · «Abonó $3.600» |
| Navegación | Encabezado con volver y pasos («Paso 2 de 3»); barra de pestañas | «Pedir Pulso» · Inicio, Cobrar, Crédito |
| Avisos | Toast, banner, modal, hoja inferior | Toast «Abono registrado» · banner «Tus ventas bajaron» / «Ver opciones» · modal «¿Pausar los abonos?» · hoja «Elige tu monto» |
| Estados de pantalla | Vacío, Cargando, Error | «Aún no tienes oferta» · «Calculando tu oferta» · «No cargó tu crédito» / «Reintentar» |

Todo el sistema está en el capítulo 07 del caso: `src/components/organisms/qubo-ds-*.tsx` y `src/components/molecules/qubo-ds-*.tsx`, estilos en `src/styles/components/organisms/qubo-ds-explorer.css`.

### Accesibilidad (del documento base; sigue aplicando)

- El color nunca es el único portador de significado: siempre con texto o ícono.
- Áreas táctiles de al menos 48 × 48.
- El slider tiene alternativa con botones − y +.
- Las cifras se leen completas en lector de pantalla («recibes dos millones de pesos»).
- Texto ampliado hasta 200 % sin romper el diseño.
- «Reducir movimiento»: la celebración y las animaciones tienen versión estática.
- Lenguaje claro: frases cortas y sin jerga financiera.

La tabla de contrastes del documento base es de la paleta vieja: **hay que recalcularla** con la vigente.

---

## 13. Cómo construir el prototipo en este proyecto

Así se construyeron PetRide, Sonopizza, Planti y Toyota. Seguir el mismo patrón:

| Pieza | Dónde va (propuesta para Pulso) |
|---|---|
| Dominio del prototipo | `src/domains/pulso/` con `components/{atoms,molecules,organisms}`, `hooks/`, `types/`, `messages.ts` (todos los textos) y archivos de datos de ejemplo |
| Estilos | `src/styles/domains/pulso/`, importados en `src/styles/prototypes.css`. **Crear el archivo CSS antes de añadir su `@import`**, o el tablero se queda sin estilos |
| Tablero | `/prototypes/pulso/board` (`src/app/(prototypes)/prototypes/pulso/board/page.tsx`): todas las pantallas en fila, a tamaño real |
| Pantallas sueltas | `/prototypes/pulso/screens/[screen]`, para capturas o para mostrarlas dentro del caso |
| Registro de pantallas | Un archivo con la lista de pantallas que comparten el tablero y el caso (como `petride-flow-screens.tsx` o `sonopizza-flow-screens.tsx`) |
| Fuente | General Sans con `next/font/local` desde `src/fonts/general-sans/` (el layout de prototipos hoy no la carga) |
| Llevarlo al caso | Capítulo 08: reemplazar las cajas grises por las pantallas reales (captura o iframe de `/prototypes/pulso/screens/<key>`), y la imagen de la portada |
| En Work | Agregar `prototype: '/prototypes/pulso/board'` al caso `qubo-pulso` en `src/content/work-canvas.ts`, para que aparezca su pestaña de prototipo |

**Datos de ejemplo** (los que ya usa el caso; son supuestos, no datos reales):
- Comercio: la tienda de Marta, con 90 días o más cobrando con Qubo.
- Oferta: recibe **$2.000.000** y devuelve **$2.240.000** (cargo de $240.000), 8 % de cada venta. El documento base no fija el cargo: es un valor de ejemplo.
- Venta con QR de **$45.000** que abona **$3.600** (8 %).
- Progreso del crédito: **62 %** pagado.
- Tope de monto hoy: **$2.000.000**.

**Reglas del proyecto y de Daniela para trabajar:**
- Todo el texto en español; los identificadores de código en inglés.
- Textos fuera de los componentes (en `messages.ts`); componentes que solo dibujan y lógica en hooks.
- Tamaños siempre en múltiplos de 2 px.
- Imágenes: cajas grises con la descripción de lo que va, hasta tener fotos libres de derechos o hechas con IA.
- No inventar datos, resultados ni investigación. Los valores del prototipo se marcan como ejemplo.
- Lo que Daniela pide va directo al código. Propuestas solo si las pide, en la cantidad que diga y dibujadas en el chat.
- Mantener el tablero visible en el navegador; las pruebas, en otra pestaña.
- Una rama nueva desde `main`. Los commits los pide ella.
- En la interfaz y los textos, ella es **Daniela**, no «Dann».

---

## 14. Pendientes

**Del prototipo**
1. Construirlo, empezando por el nivel A (2, 3, 7 y 10) y el flujo navegable.
2. Decidir si la app tiene 3 o 4 pestañas (con o sin Perfil).
3. Decidir el cargo del crédito para los ejemplos (hoy $240.000 sobre $2.000.000) y cómo se muestra la tasa EA en el resumen legal.
4. Recalcular los contrastes con la paleta vigente.
5. Dibujar los íconos que el documento pide y aún faltan: alerta, pausa y calendario (QR y fechas ya existen en el set de 12).
6. Llevar las pantallas al caso (capítulo 08 y portada) y agregar el tablero en Work.

**Del caso y la investigación (documento base)**
7. Entrevistas y prueba del prototipo con tenderos; completar hallazgos, iteraciones y aprendizajes (hoy no están en el caso).
8. Confirmar con un experto regulatorio la tensión cargo fijo frente a tope de usura y la reconfirmación biométrica.
9. Verificar el Crédito Negocios de Nequi y el estado de Treinta en 2026.
10. Ubicar la fuente original del +85 % (Servipunto) y del 68 % de Nequi.
11. Ajustar el bloque de uso de IA a lo que de verdad se hizo.

---

## 15. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Documento base (texto completo, 14 módulos) | `.claude/knowledge/qubo-bank/qubo-bank-pulso-caso-de-estudio.md` |
| Referente visual del caso | `.claude/knowledge/qubo-bank/referencias-web.md` (later.com/made-you-look) |
| Memoria del caso | `.claude/memory/project-qubo-case.md` |
| Contenido del caso | `src/content/cases/qubo-story.ts` (tipos en `src/content/qubo-story.types.ts`) |
| Recorrido del caso | `src/components/organisms/qubo-story.tsx` y los `qubo-*` de átomos, moléculas y organismos |
| Estilos del caso | `src/styles/components/organisms/qubo-story.css`, `qubo-layout.css`, `qubo-blocks.css`, `qubo-diagrams.css`, `qubo-ds-explorer.css` |
| Fotos | `public/pulso/fotos/` |
| Fuente | `src/fonts/general-sans/` |
| Frame en Work | `src/content/work-canvas.ts`, caso `qubo-pulso` |
| Este resumen | `.claude/knowledge/qubo-bank/PULSO_CONTEXTO_Y_PROTOTIPO.md` |

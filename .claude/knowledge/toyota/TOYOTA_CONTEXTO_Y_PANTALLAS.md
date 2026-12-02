# Toyota — Beyond the Model · Contexto del proyecto y pantallas

Resumen de todo lo trabajado en el caso Toyota hasta el 1 de diciembre de 2026: qué es, cómo está el caso en el sitio y qué pantallas se definieron frente a las que se llegaron a construir. Sale de los documentos de esta carpeta, del código y del historial de git. El detalle completo sigue en los documentos de origen (ver sección 9).

---

## 1. Qué es

| Campo | Definición |
|---|---|
| Proyecto | **Toyota — Beyond the Model** (nombre del caso) |
| Producto | **«Encuentra tu Toyota»**: un módulo de asesoría dentro del home de Toyota Colombia, también accesible desde el menú |
| Tipo | Concepto independiente de portafolio. No es un producto oficial de Toyota ni una iniciativa aprobada por la marca |
| Plataforma | Web de escritorio (desktop) |
| Mercado | Colombia, vehículos nuevos, español de Colombia |
| Rol | Product Designer |
| Idea | Pasar de «elegir un modelo» a «descubrir el vehículo adecuado»: la persona cuenta cómo se mueve y qué le importa, y el módulo le recomienda modelos con sus razones |

**Problema:** el sitio de Toyota está organizado por catálogo (modelos y categorías). Quien no sabe de carros tiene que traducir sus necesidades a modelos por su cuenta.

**Solución:** una asesoría corta que interpreta necesidades y devuelve un modelo destacado y dos alternativas, explicando por qué, y luego lleva a las herramientas que Toyota ya tiene (cotizador y prueba de manejo). Complementa el catálogo, no lo reemplaza.

**Usuario:** personas que piensan comprar un carro nuevo y necesitan orientación (primer carro, cambio de necesidades, renovación), con cualquier nivel de conocimiento.

**IA:** sutil y contextual, no un chatbot. Se separan la IA, la lógica y los datos para que las recomendaciones sean consistentes y explicables. Nunca inventa datos, precios ni beneficios.

---

## 2. Decisiones clave del proyecto

1. De una plataforma multimarca a una sola marca (Toyota): catálogo variado, ideal para demostrar la recomendación.
2. Solo vehículos nuevos, Colombia y escritorio, para acotar el alcance.
3. Módulo en el home, accesible desde el menú, sin rediseñar todo el sitio.
4. Un solo recorrido que siempre termina en un resultado; «Aún no lo sé» nunca bloquea.
5. Se recomiendan **modelos** y se consultan **versiones**, para no atribuir a todas las versiones lo que tiene una.
6. Lógica por puntos con el presupuesto como único filtro: simple, explicable y siempre con respuesta.
7. Seis modelos en el prototipo: Yaris HB, Corolla, Corolla Cross, RAV4, Hilux y Fortuner (de $89,9 M a $326,9 M).
8. Baúl y consumo aparecen como «No disponible»: las fichas oficiales no los traen y no se inventan.
9. Fuera del MVP: calculadora de costos, favoritos y la RAV4 enchufable.

---

## 3. Cronología

| Fecha | Qué se hizo |
|---|---|
| 18–19 nov 2026 | Documento maestro del caso, ficha de datos del prototipo (precios y fichas técnicas de toyota.com.co) y primer prototipo en HTML (`prototipo-encuentra-tu-toyota.html`) |
| 23 nov 2026 | Se construye el caso en el sitio (`/work/toyota`) con capítulos animados por scroll. Primera «versión esencial»: de 61 a ~31 pantallas de scroll. Auto de avance (GR Yaris), diagrama del flujo, módulo de usuario y fotos de las aperturas. Se une a `main` |
| 24 nov 2026 | Capítulos reorganizados (de 6 a 5), contenido compactado, aperturas más cortas, pista horizontal del benchmark, bloque de la persona usuaria y sistema de diseño en hojas vivas |
| 25 nov 2026 | Ajustes de aperturas, pilares y escala de texto; sistema de diseño simplificado (iconos y demos de movimiento); lógica con un ejemplo en vez de la matriz. **Prototipo «Encuentra tu Toyota»: tablero de 13 pantallas** (rama `feat/toyota-prototype`) |
| 30 nov 2026 | El prototipo se une a `main`. Todo Toyota queda en `main` |

---

## 4. El caso en el sitio (`/work/toyota`)

### 4.1 Capítulos actuales (5)

| # | Capítulo | Pregunta de la apertura | Qué contiene hoy |
|---|---|---|---|
| 01 | Contexto | ¿Qué es Beyond the Model y qué problema aborda? | Recorrido actual del sitio en 4 pasos · problema y oportunidad en dos recuadros · «Solución»: tres pilares sobre una foto larga de la Land Cruiser Prado |
| 02 | Descubrimiento | — | Análisis de referentes en pista horizontal (Hyundai, Renault, Autocosmos, cada uno con su fortaleza, oportunidad y criterios) · definición del problema en 4 pasos · persona usuaria (foto, 4 segmentos, puntos de dolor como hipótesis y trabajo por hacer) |
| 03 | Estrategia | La propuesta de valor y la estrategia de IA. | Promesa «Encuentra el Toyota que se adapta a tu vida.», tabla de cinco cambios (experiencia tradicional → Beyond the Model) y canvas · estrategia de IA en 4 capas con sus garantías |
| 04 | Producto | La lógica, el flujo y el sistema de diseño del MVP. | Lógica de recomendación con un ejemplo en 3 pasos · flujo propuesto de 8 pasos con sus 6 etapas y salidas a Toyota · sistema de diseño en hojas vivas (5 fundamentos: Color, Tipografía, Iconos, Movimiento, Accesibilidad; 4 componentes: Botón, Etiqueta y opción, Panel de pregunta, Tarjeta de modelo) |
| 05 | Validación | — | Plan, criterios y tareas; resultados e iteraciones como «Por completar con evidencia real» · próximos pasos · aviso de concepto independiente |

El caso pasó por varias rondas de recorte: hoy mide unas 25 pantallas de scroll a 1068 × 817 (empezó en 61).

### 4.2 Piezas de interacción

- **Portada:** foto de la Hilux roja como tarjeta que crece a pantalla completa; titular «Toyota — / Beyond the Model» y descripción sobrepuestos a sus esquinas; velocímetro «Baja para acelerar».
- **Aperturas de capítulo:** foto de fondo que se recorre con el scroll, palabra gigante en movimiento y una retícula de celdas con «Capítulo 0N» y su pregunta.
- **Auto de avance:** una GR Yaris blanca recorre el borde de abajo, deja una línea roja, gira sus llantas con el scroll, tiene suspensión, luces e hitos por capítulo, y se puede arrastrar para recorrer el caso.
- **Índice:** botón «01 / 05» abajo a la derecha que despliega los capítulos.
- **Tres pilares:** una foto larga que baja dentro de un marco mientras pasan los tres pilares.
- **Benchmark:** pista horizontal fija que avanza con el scroll de la página, con freno al final.
- **Mundos:** claro para entender a las personas, oscuro con estética de plano técnico para el sistema (IA y lógica).

### 4.3 Reglas del caso

- Rojo Toyota #EB0A1E plano y solo para destacar; negro, blanco y gris #58595B; esquinas rectas.
- Figtree en lugar de Toyota Type; nunca texto alineado a la derecha; mayúsculas solo con 7 palabras o menos.
- Una sola escala de texto (14 / 16 / 18 / 20 / 24 px y titulares de 32–56 px); tamaños en múltiplos de 2 px.
- Todo en español; nada de códigos internos en la página.
- No se inventan cifras, entrevistas ni resultados: lo que no se midió queda como «Por completar con evidencia real».

### 4.4 Fotos listas (`public/toyota/fotos/`)

Portada (Hilux roja en los Andes) · apertura 01 (mujer con el Yaris azul en Bogotá, vertical) · tres pilares (Land Cruiser Prado amarilla) · apertura 02 (parqueadero panorámico) · benchmark (Hyundai, Renault y multimarca, hechas con IA) · persona usuaria (conductor sonriente al volante) · apertura 03 (RAV4 en un puente) · apertura 04 (Corolla Cross en movimiento y detalle del faro). Los originales están solo en el computador de trabajo (`public/toyota/originales/`, fuera de git).

---

## 5. Pantallas: definidas frente a construidas

### 5.1 Lo que se definió

En el documento maestro (Parte D, copy de la interfaz) se definieron estas pantallas del prototipo:

| Pantalla definida | Contenido definido |
|---|---|
| Home | Menú, hero («VEHÍCULOS NUEVOS / Toyota en Colombia»), marquesina, índice «01 — Encuentra tu Toyota», catálogo y pie con el aviso de concepto |
| Inicio del módulo | «Encuentra el Toyota que se adapta a tu vida», chips (4 preguntas · 1 minuto · Sin registrarte), «Empezar asesoría» y los 3 pasos |
| Asesoría (4 preguntas) | ¿Cómo te mueves? · ¿Cómo te imaginas tu carro? · ¿Qué es lo que más te importa? · ¿Cuánto tienes pensado invertir? (pasó de 9 preguntas en 5 bloques a 4 el 25 nov) |
| Tu perfil | «Esto es lo que entendimos», cada respuesta con su «Editar» y «Ver resultados» |
| Análisis | «Buscando tu Toyota» con tres mensajes. **Propuesta pendiente de aprobación** |
| Resultado | Un destacado y dos alternativas, razones por modelo, «Cumple n de tus n prioridades» y barra para comparar hasta 3 |
| Resultado · Similar a tu perfil | «Estos se acercan a lo que buscas»: Fortuner (7 puestos) frente a RAV4 (híbrida) |
| Resultado · Con ventajas | «La opción más cercana»: Fortuner que se pasa $22.900.000 del presupuesto |
| Detalle del vehículo | Por qué es para ti, versiones y precios, ficha técnica y banda final con «Test drive» y «Cotizar» |
| Comparación | «Compara tus opciones», con las filas de la ficha técnica |

Para el capítulo de experiencia del caso se pidió además una secuencia de 6 pantallas: inicio, pregunta, perfil, resultado, detalle y comparación.

### 5.2 Lo que se construyó

**Tablero del prototipo:** `/prototypes/toyota/board`. Son 13 pantallas de 1440 px de ancho, una debajo de otra, con la persona de ejemplo «Coincidencia total» (familia, ciudad y carretera, hasta $150 M, híbrido y SUV). Usan los datos reales del catálogo y la lógica de puntos real.

| # | Pantalla construida | Qué muestra | Estado |
|---|---|---|---|
| 1 | Home de Toyota | El módulo dentro del home: hero con recorte y atajo «¿No sabes cuál elegir?», marquesina, sección 01 con la retícula que se escanea (incluye el inicio del módulo y sus 3 pasos), catálogo de 6 modelos y pie | Construida. El «Inicio del módulo» quedó dentro del home, no como pantalla aparte |
| 2 | Asesoría · Pregunta 1 | ¿Cómo te mueves? Varias opciones, cada una muestra qué suma | Construida |
| 3 | Asesoría · Pregunta 2 | Personas, tipo y motor en tres filas, como un configurador | Construida |
| 4 | Asesoría · Pregunta 3 | Prioridades (hasta 3). A la derecha, en vivo, qué suma cada respuesta y el ranking de los 6 modelos | Construida |
| 5 | Asesoría · Pregunta 4 | Presupuesto sobre una regla con el precio real de cada modelo | Construida |
| 6 | Tu perfil | Respuestas, lo que suma cada una y la lectura del sistema marcada como interpretación | Construida |
| 7 | Tu perfil · Editando | Panel oscuro al costado con el efecto en el ranking antes de guardar | Construida. **Nueva**, no estaba definida |
| 8 | Análisis | El perfil se cruza con los 6 modelos mientras una línea los recorre | Construida, **pendiente de aprobación** |
| 9 | Resultado | Destacado Corolla Cross («Cumple 2 de tus 2 prioridades»), cada razón unida a la respuesta que la pidió; alternativas Yaris HB y Corolla con «Le falta»; barra de comparar fija | Construida |
| 10 | Resultado · Se acercan | Fortuner y RAV4 enfrentados, con lo que cumple y lo que no | Construida (variante «Similar a tu perfil») |
| 11 | Resultado · La opción más cercana | Fortuner sobre una barra de presupuesto con el exceso de $22.900.000 en rojo | Construida (variante «Con ventajas») |
| 12 | Detalle del vehículo | Por qué es para ti, recorrido con 4 puntos sobre la foto unidos a las prioridades, versiones con tu presupuesto marcado, ficha técnica, foto de contexto y banda final | Construida |
| 13 | Comparación | Columnas fijas, «Solo diferencias» encendido (oculta 4 filas iguales) y el mejor valor de cada fila en rojo | Construida |

**Interacción:** algunas pantallas tienen partes que responden, según el código: elegir opciones de las preguntas, editar el perfil, marcar modelos para comparar, la tabla de comparación y los puntos sobre la foto del detalle. Pero el tablero no es un recorrido navegable de una pantalla a otra: cada pantalla está fija en su momento del recorrido.

**Imágenes del prototipo:** cada recurso visual es una caja gris con su rótulo. Todavía no hay fotos.

**Referencia visual:** la vitrina de Honda (panel oscuro con retícula técnica, tarjeta de producto con escenario gris y marquesina), llevada a la marca Toyota sin copiarla.

### 5.3 Las pantallas dentro del caso

- El capítulo 05 «Experience Design» se fusionó con 04 Producto el 24 nov. Hoy el 04 cierra con el **sistema de diseño**, no con las pantallas.
- Las seis cajas grises de pantallas que hubo en el caso se quitaron el 24 nov. Quedó la idea de que, si se agregan capturas reales del prototipo, irían en otro módulo.
- En Work, el frame de Toyota tiene la pestaña de prototipo que lleva al tablero.

---

## 6. Datos del prototipo

| Modelo | Tipo | Motor | Desde | Puestos |
|---|---|---|---|---|
| Yaris HB | Automóvil · Hatchback | Híbrido 1.5 L | $89.900.000 | 5 |
| Corolla | Automóvil · Sedán | Híbrido 1.8 L | $109.900.000 | 5 |
| Corolla Cross | SUV compacta | Híbrido 1.8 L o gasolina 2.0 L | $139.900.000 | 5 |
| RAV4 | SUV mediana | Híbrido 2.5 L | $207.500.000 | 5 |
| Hilux | Pick-up doble cabina | Gasolina 2.7 L o diésel 2.4 / 2.8 L | $196.500.000 | 5 |
| Fortuner | SUV grande · 3 filas | Gasolina 2.7 L o diésel 2.8 L | $242.900.000 | 7 |

- **Fuente:** toyota.com.co y fichas técnicas oficiales, consultadas el 18 nov 2026. Los datos de la RAV4 vienen de Autocosmos y están marcados «por confirmar».
- **Precios:** vigentes del 1 al 30 de noviembre de 2026, así que **ya vencieron** (hoy es 1 dic 2026).
- **Lógica:** cada respuesta suma etiquetas; solo entran los modelos cuyo precio «desde» no supera el presupuesto; se ordenan por puntos y, si empatan, gana el de menor precio. Se muestran 1 destacado y hasta 2 alternativas.

---

## 7. Pendientes

1. **Análisis («Buscando tu Toyota»):** aprobarla o quitarla.
2. **Validación:** probar el prototipo con personas o declarar la limitación en el caso; completar resultados e iteraciones solo con evidencia real.
3. **Precios:** vencieron el 30 nov 2026. Actualizarlos o indicar la fecha de consulta en el caso y el prototipo.
4. **RAV4:** confirmar medidas, potencia y altura al piso en la ficha oficial.
5. **Baúl y consumo:** siguen sin dato oficial.
6. **Prototipo:** hacerlo navegable de pantalla a pantalla, si se quiere un recorrido; hoy es un tablero.
7. **Imágenes del prototipo:** reemplazar las cajas grises por fotografía con permiso de uso.
8. **Pantallas en el caso:** decidir si se agregan capturas reales del prototipo y en qué módulo.
9. **Tipografía:** usar Toyota Type en la versión final, si hay acceso.
10. **Uso de marca:** mantener visible que es un concepto de portafolio, no un sitio oficial.
11. **Fuentes de investigación secundaria:** verificarlas antes de citarlas.

---

## 8. Dónde está cada cosa en el código

| Qué | Dónde |
|---|---|
| Contenido del caso | `src/content/cases/toyota-story.ts` (tipos en `src/content/toyota-story.types.ts`) |
| Recorrido del caso | `src/components/organisms/toyota-story.tsx` y un organismo por capítulo (`toyota-*`) |
| Movimiento del caso | `src/lib/case-story/toyota-motion.ts`, `src/lib/case-story/toyota-progress-car.ts`, `src/hooks/use-progress-car.ts`, `src/hooks/use-sticky-sequence.ts` |
| Estilos del caso | `src/styles/components/organisms/toyota-story.css`, `src/styles/components/molecules/toyota-blocks.css`, `toyota-design.css` |
| Prototipo | `src/domains/toyota-advisor/` (catálogo, preguntas, lógica de puntos, detalles por modelo, textos en `messages.ts`) |
| Tablero | `src/app/(prototypes)/prototypes/toyota/board/page.tsx` → `ta-board.tsx` |
| Estilos del prototipo | `src/styles/domains/toyota-advisor/` |
| Fotos | `public/toyota/fotos/` (publicadas) y `public/toyota/originales/` (solo local) |

---

## 9. Documentos de esta carpeta

| Archivo | Qué es |
|---|---|
| `caso-de-estudio-beyond-the-model.md` | Documento maestro: reglas, copy de cada sección, investigación, copy del prototipo (Parte D), datos y lógica, decisiones y pendientes. Es la fuente del texto completo |
| `beyond-the-model-contexto.md` | Contexto del proyecto, módulo por módulo, con su estado de aprobación |
| `TOYOTA_CASO.md` | Bitácora de construcción del caso en el sitio: cada ajuste con fecha y medidas |
| `ficha-datos-prototipo.md` | Datos, versiones y precios de los 6 modelos, rangos de presupuesto y vacíos de información |
| `referencias-web.md` | Referentes web analizados y patrones de composición y movimiento |
| `prototipo-encuentra-tu-toyota.html` | Primer prototipo en HTML; de ahí salieron los valores del sistema de diseño |
| `copy/` | Perfil de producto, terminología aprobada y registro de cambios del copy |
| `TOYOTA_CONTEXTO_Y_PANTALLAS.md` | Este resumen |

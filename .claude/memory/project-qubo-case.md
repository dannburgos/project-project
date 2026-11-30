---
name: project-qubo-case
description: "Caso Pulso by Qubo Bank — rama feat/qubo-bank, slug qubo-pulso, 8 capítulos, marca verde/negro con General Sans, app en dark mode"
metadata:
  node_type: memory
  type: project
  originSessionId: 773f3a32-d5e9-488d-88f6-fd48446db17d
  modified: 2026-11-30T01:06:52.746Z
---

Caso de estudio «Pulso by Qubo Bank» (crédito para microcomercios, banco ficticio) en la rama `feat/qubo-bank`, creada desde `main` (Toyota sigue aparte en `feat/toyota-prototype`, sin terminar).

- Documento base: `.claude/knowledge/qubo-bank/qubo-bank-pulso-caso-de-estudio.md`. Es guía: Dann recortó mucho del caso (sin decisiones, sin validación, sin aprendizajes, sin fuentes).
- Ruta: `/work/qubo-pulso`. Contenido en `src/content/cases/qubo-story.ts`; componentes `qubo-*`; estilos `qubo-story.css`, `qubo-blocks.css` y `qubo-diagrams.css`.
- Capítulos (29 nov): 01 Contexto · 02 Problema · 03 Research · 04 Usuario · 05 Estrategia · 06 User flow · 07 Sistema · 08 Prototipo. Arquitectura se quitó como capítulo (la app es ficticia; mostrarla entera era de más): quedó como un mapa pequeño «Dónde vive Pulso» al inicio de User flow.
- Marca desde el 26 nov: menta #55D396, verde #169A50, grafito #272C2A, negro #040605, blanco; General Sans Regular y Medium (descargada de Fontshare en `src/fonts/general-sans/`). La app y el caso van en dark mode. Blanco sobre #169A50 da 3,6:1: solo texto grande.
- Estilos que Dann eligió: user flow con píldoras y ramas punteadas (referencia «Creación de una cuenta de ahorros»); persona en tarjeta oscura con foto a la izquierda; sistema de diseño con las mismas categorías y cantidad de elementos que el de PetRide (Fundamentos: color marca/neutros/estados, tipografía de 6 pasos, forma, 12 íconos, motion; Componentes: botones 3×4, campos, tarjetas, navegación, avisos, estados de pantalla), estático y sin hoja de contraste. Degradado menta solo en el CTA principal y barras de avance; los demás menta van planos.
- El prototipo de pantallas queda para después; el capítulo 08 tiene las dos pantallas héroe en cajas grises.
- Desde el 27 nov el caso usa la plantilla de later.com/made-you-look: portada a pantalla completa (título, créditos e imagen), contexto, índice en tarjetas y, por capítulo, nombre gigante, panel de marca, contenido y cita de remate; cierre con CTA. Se probó como recorrido horizontal y Dann pidió volver al **scroll vertical** el mismo día: no proponer scroll horizontal de nuevo. El 29 nov Dann quitó los nombres gigantes de todos los capítulos (cada uno abre con su etiqueta «0X NOMBRE» de 30 px). El 29 nov se probó un paso horizontal de Contexto a Problema (con efecto imán) y Dann pidió volver a todo vertical. Análisis del referente en `.claude/knowledge/qubo-bank/referencias-web.md`.
- Sistema de diseño (27 nov) al estilo brand.dropbox.com: mosaico de 11 tarjetas en tonos de Pulso; al tocar una se abre el recorrido en esa categoría con submenú lateral de tarjetas; elegir en el submenú lo repliega a una franja; tocar la franja vuelve al mosaico; en la última categoría el submenú se oculta. Scroll normal, sin congelar.

**Why:** Dann quiso avanzar con un proyecto nuevo mientras Toyota no está terminado.
**How to apply:** trabajar Qubo en su rama; no mezclar con Toyota. Dann prefiere poco texto y menos scroll: sintetizar antes que agregar. Las imágenes son cajas grises con etiqueta.

---
name: project-work-canvas
description: /work es un archivo tipo Figma (feat/work-page); los frames muestran el hero real capturado por script; los casos abren en «modo presentación»
metadata:
  node_type: memory
  type: project
  originSessionId: 773f3a32-d5e9-488d-88f6-fd48446db17d
  modified: 2026-11-30T06:53:10.041Z
---

/work se rehízo (nov 2026, rama feat/work-page) como un archivo tipo Figma con prompt: capas, lienzo, specs, Ana y Leo, cursor «Tú» naranja. Decisiones de Dann:

- Los casos NO llevan interfaz de Figma adentro: abren en «modo presentación» con solo una píldora flotante (← Archivo · caso · avance · Tú; Esc vuelve).
- Cada frame muestra el wireframe del hero real del caso y, al generar, su captura real. Las apps siguen como celulares (catalogación Apps · Mobile / Web · Desktop se conserva).
- Apertura elegida: opción A, «el celular se abre» (borde se disuelve y el frame se estira a la pantalla, fundiendo hero de celular con el de escritorio).

**How to apply:** si cambia el hero de un caso, correr `node scripts/capture-work-heroes.mjs <slug>` con el servidor encendido y ajustar sus bloques `hero.wireframe` en src/content/work-canvas.ts. Nodus no tiene hero hasta que Dann dé sus datos. Relacionado: [[project-stacked-prs-main]].

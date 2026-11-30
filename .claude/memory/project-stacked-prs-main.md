---
name: project-stacked-prs-main
description: "Pila de 5 PRs hacia main (23 nov 2026) y Qubo unido el 29 nov; ramas conservadas; feat/work-page sale de ese main"
metadata:
  node_type: memory
  type: project
  originSessionId: 5a3dcf1a-edec-48ec-bc82-ba983a7c1218
  modified: 2026-11-30T08:05:24.841Z
---

El 2026-11-23 Dann pidió PRs apilados hacia main para unir todo, conservando las ramas. `gh` no está instalado, así que preparé las ramas y le di enlaces de GitHub con el título y la descripción ya llenos. Ella crea y mergea los PRs.

**Orden de la pila:** main ← feat/header-brand ← feat/design-system-case ← feat/planti-flow-2 ← feat/sonopizza ← feat/toyota.

- Cada rama recibió solo commits de merge (nada reescrito ni borrado). Se verificó que cada nivel compila con `next build --webpack`, tsc y lint.
- feat/sonopizza-case ya va dentro de feat/sonopizza.
- **Choques resueltos:**
  - main.css: los imports de los tres casos.
  - prototypes.css: los estilos nuevos de Planti más los de PetRide.
  - site.ts: Toyota en la tarjeta 4 y el sistema de diseño en la 5.
  - page.tsx: las dos rutas.
  - MEMORY.md: la versión de Toyota.
- **Cómo se mergea:** de abajo hacia arriba. Se mergea el PR 1 en main; luego, en cada PR siguiente, se cambia la base a main y se mergea. Nunca «Delete branch».

**Why:** Dann quiere todo en main sin perder las ramas.

**How to apply:** si otro chat trabaja en feat/sonopizza, debe hacer pull antes de seguir, porque la rama ahora trae Planti, el sistema de diseño y el encabezado. Cuando los PRs estén en main, las ramas nuevas salen de main como siempre ([[feedback-branch-per-feature]]).

**Actualización (2026-11-23):** Dann pidió mergear en orden de PR. Como los PRs no se habían creado en GitHub, uní las 5 ramas directo a main, en ese orden, con commits `chore(main): merge feat/x into main`, y subí main (1ca7abd). Main quedó idéntico a feat/toyota, que ya se había compilado, y ninguna rama quedó sin unir. Todas las ramas se conservan. Las ramas nuevas salen de este main.

**Ojo (revisado el 2026-11-30):** main tiene Toyota solo como estaba el 23 nov. Los 6 commits posteriores de feat/toyota (fotos en public/toyota/fotos, sistema de diseño, persona, del 24 al 25 nov) y el prototipo (feat/toyota-prototype, que contiene a feat/toyota) NO están en main ni en feat/work-page. Por eso el caso salía con cajas grises. **Resuelto el 30 nov:** feat/toyota-prototype se unió a main (4a41f09, compila con next build) y main a feat/work-page (1ed7818); ambas subidas. Solo queda fuera feat/work-grid, reemplazada por el lienzo. Antes de dar algo por unido, comprobarlo con `git merge-base --is-ancestor`.

**Actualización (2026-11-30):** feat/work-page (/work tipo Figma, modo presentación, heroes) se unió a main (371927c) tras compilar con next build; ambas subidas. De ese main salió **feat/about-page** para rediseñar About, que también se unió a main (1ff0efb). El contexto completo del proyecto quedó en docs/contexto-del-portafolio.md (en main). Luego feat/not-found-page (404 tipo Figma) se unió a main (879cfae); feat/brand-symbol (logo «D D / O D») quedó subido sin unir.

**Actualización (2026-11-29):** feat/qubo-bank (caso Pulso, 8 capítulos) se unió a main con `chore(main): merge feat/qubo-bank into main` (378f14e) y main se subió; tsc y lint pasaron. Se conserva la rama. Desde ese main salió **feat/work-page** (ya subida a GitHub) para trabajar la página /work.

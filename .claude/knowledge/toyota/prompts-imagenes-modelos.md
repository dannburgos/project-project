# Prompts · fotos de los modelos (IMG 03 → 07)

Las 5 fotos del catálogo de «Encuentra tu Toyota». Todas comparten la misma
toma, la misma luz y el mismo tipo de fondo para que se lean como una serie.
Solo cambian el modelo y el color.

## Reglas de la serie

- **Toma:** tres cuartos frontal, desde el lado del conductor (izquierdo), cámara a la altura de los faros (~1 m), lente de 50 mm, sin distorsión.
- **Encuadre:** el auto centrado y completo, ocupando ~70 % del ancho, con aire arriba y a los lados. Las ruedas delanteras giradas apenas hacia la cámara.
- **Luz:** de día, media mañana, cielo despejado, sol suave desde atrás de la cámara. Colores vivos y limpios, sin filtro ni HDR exagerado.
- **Fondo:** paisaje andino colombiano neutro y desenfocado (colinas verdes suaves, cielo azul claro), sin edificios, personas, letreros ni otros autos.
- **Formato:** 4:3, mínimo 2400 × 1800 px.

## Prompt base

Pega la línea del modelo en `{MODELO}`.

```
Professional automotive photograph of a {MODELO}, front three-quarter view from the driver's (left) side, camera at headlight height, 50mm lens, no distortion. The whole car is centered and fills about 70% of the frame width, with generous empty space around it, front wheels turned slightly toward the camera. Parked on a clean, empty asphalt road. Bright daytime, mid-morning sun, clear light-blue sky, soft natural light from behind the camera, crisp reflections on the paint. Neutral, softly out-of-focus Colombian Andean landscape in the background: gentle green hills, no buildings, no people, no signs, no other vehicles. Clean, vivid, true-to-life colors, high detail, catalog-quality, photorealistic. 4:3 aspect ratio.
```

Negativo (si la herramienta lo acepta):

```
text, watermark, license plate text, people, other cars, buildings, dramatic sunset, night, fog, rain, heavy HDR, fisheye, cropped car, cut-off wheels, motion blur
```

## Modelos

| Código | Modelo | `{MODELO}` |
| --- | --- | --- |
| IMG 03 | Yaris HB | `2026 Toyota Yaris hatchback in glossy bright red` |
| IMG 04 | Corolla Cross | `2026 Toyota Corolla Cross compact SUV in bright metallic blue` |
| IMG 05 | Hilux | `2026 Toyota Hilux double-cab pickup truck in glossy bright orange` |
| IMG 06 | RAV4 | `2026 Toyota RAV4 midsize SUV in vivid metallic green` |
| IMG 07 | Fortuner | `2026 Toyota Fortuner large 7-seat SUV in glossy bright pearl white` |

Los colores son una propuesta y se pueden cambiar. Si la herramienta genera
variaciones, conviene usar la misma semilla (seed) para las 5 y así mantener
la toma y la luz iguales.

---

# Radar · dibujo de líneas y foto de perfil

Dirección acordada el 7 dic 2026, a partir de los referentes (plano técnico,
Porsche en tiza y video de configurador con rin girando):

| Momento del radar | Qué se ve | Imagen |
| --- | --- | --- |
| En reposo | Dibujo de líneas precisas, blanco sobre negro. Pasa un modelo cada 3 s con fundido | Dibujo de líneas (5) |
| Buscando | El mismo dibujo, quieto. Solo la parte que se mide (alto, largo, altura al piso) se resalta en rojo **por código** | No se genera |
| Fijado | Foto real de perfil sobre estudio oscuro, del color del catálogo | Foto de perfil (5) |

## Reglas de la serie

- **Toma:** perfil lateral exacto del lado del conductor (izquierdo), auto mirando a la izquierda, cámara a media altura del auto, lente largo (85 mm o más) para que no haya perspectiva.
- **Encuadre:** el auto completo (hace falta para medir el largo), ocupando ~80 % del ancho, centrado en vertical y con el piso a ~70 % de la altura. Misma posición y tamaño en los 5 modelos y en los dos estilos, para que el paso del dibujo a la foto calce.
- **Dibujo de líneas:** solo contornos limpios de grosor uniforme: carrocería, ventanas, puertas, rines, lámparas y espejo. Sin malla interna, sin anotaciones, sin brillo ni azul, sin sombreado.
- **Foto de perfil:** estudio gris muy oscuro casi negro, luz suave de estudio, reflejos limpios, sombra suave bajo el auto. Sin paisaje.
- **Formato:** 16:10, mínimo 2400 × 1500 px.

**Orden recomendado:** primero la foto de perfil y luego el dibujo **a partir de esa foto** (imagen a imagen, o pidiendo «trace this photo as line art»). Así la silueta del dibujo y la de la foto quedan idénticas.

## Prompt · foto de perfil (radar fijado y detalle)

```
Professional automotive studio photograph of a {MODELO}, exact side profile view from the driver's (left) side, car facing left, camera at mid-height of the car, long 85mm lens, no perspective distortion. The whole car is visible, centered horizontally, filling about 80% of the frame width, ground line at about 70% of the frame height. Very dark charcoal gray seamless studio background, almost black, soft studio lighting, clean reflections on the paint, soft shadow under the car. No text, no people, no props. Photorealistic, high detail, catalog quality. 16:10 aspect ratio.
```

## Prompt · dibujo de líneas (radar en reposo y buscando)

```
Precise technical line drawing of a {MODELO_SIN_COLOR}, exact side profile view from the driver's (left) side, car facing left, orthographic, no perspective. Thin, clean, uniform white lines on a solid black background, like a clean automotive blueprint outline: body contour, windows, door lines, wheels and rims, headlights, taillights and mirror only. No internal mesh, no wireframe grid, no shading, no fill, no glow, no color, no annotations, no dimensions, no text. The whole car is visible, centered horizontally, filling about 80% of the frame width, ground line at about 70% of the frame height. 16:10 aspect ratio.
```

Negativo para el dibujo:

```
wireframe mesh, grid, hologram, blue, glow, neon, shading, gradient, sketchy strokes, hand-drawn, text, labels, dimension lines, perspective, three-quarter view
```

| Modelo | `{MODELO}` (foto) | `{MODELO_SIN_COLOR}` (dibujo) |
| --- | --- | --- |
| Yaris HB | `2026 Toyota Yaris hatchback in glossy bright red` | `2026 Toyota Yaris hatchback` |
| Corolla Cross | `2026 Toyota Corolla Cross compact SUV in bright metallic blue` | `2026 Toyota Corolla Cross compact SUV` |
| Hilux | `2026 Toyota Hilux double-cab pickup truck in glossy bright orange` | `2026 Toyota Hilux double-cab pickup truck` |
| RAV4 | `2026 Toyota RAV4 midsize SUV in vivid metallic green` | `2026 Toyota RAV4 midsize SUV` |
| Fortuner | `2026 Toyota Fortuner large 7-seat SUV in glossy bright pearl white` | `2026 Toyota Fortuner large 7-seat SUV` |

Para el tablero estático bastan: dibujo y foto del Corolla Cross, y foto de la Fortuner.

## Pendiente: mosaico del resultado

1 foto grande + 4 detalles por modelo (llanta, timón, lámparas y uno propio de cada modelo). Por definir.

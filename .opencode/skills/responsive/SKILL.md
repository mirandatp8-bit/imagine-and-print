---
name: responsive
description: Aplica y revisa el responsive de IMAGINE&PRINT (apartado 8) con los breakpoints 1200/992/768/480, sin scroll horizontal y áreas táctiles ≥44px. Úsala antes de entregar cualquier cambio visual y en la revisión página por página.
---

# Skill responsive — IMAGINE&PRINT

Normas del apartado 8 de `instrucciones-web.md`, adaptadas al CSS ya existente (enfoque *desktop-first* con `@media (max-width: …)`, ya asentado en el proyecto).

## Breakpoints del proyecto

| Ancho | Qué cambia |
|---|---|
| ≤ 1200px | El simulador se apila (visor arriba, panel debajo) |
| ≤ 1100px | Destacados y categorías a 2 columnas |
| ≤ 992px | Menú hamburguesa con desplegable a ancho completo; tienda a 2 columnas |
| ≤ 900px | Márgenes de secciones; contacto y «Cómo se hace» se apilan |
| ≤ 768px | Cabecera compacta (`--header-h: 66px`), carrito al 100 %, rejillas a 1 columna, áreas táctiles de 44px y campos ≥16px |
| ≤ 700px | Tienda a 2 columnas con hueco menor; ajustes finos del simulador |
| ≤ 560px | Formulario de contacto a 1 columna |
| ≤ 480px | Tienda y categorías a 1 columna |

Los breakpoints mínimos exigidos por la rúbrica son **1200 · 992 · 768 · 480**; el resto son intermedios justificados por cada página. Si añades un `@media` nuevo, anota aquí el porqué.

## Instrucciones paso a paso

1. **Encaja el cambio en el breakpoint correcto.** No crees valores nuevos sin necesidad: reutiliza 1200/992/768/480 o un intermedio ya usado (1100, 900, 700, 560).
2. **Nada de scroll horizontal.** Revisa los sospechosos habituales: la palabra decorativa «SHOP» (`.shop-hero` lleva `overflow: hidden`), la marquesina (`.marquee` recorta su pista) y las formas 3D del bloque «Créalo» (`.create-visual` recorta). Como red de seguridad, `body` lleva `overflow-x: hidden/clip`: si aparece un recorte raro, busca el elemento culpable en vez de taparlo.
3. **Títulos grandes con `clamp()`** (`.display-title`, `.shop-hero-title`, `.sim-title`, `.section-title`…): nunca tamaños fijos enormes ni recortes con `white-space: nowrap` en móvil.
4. **Rejillas:** productos 4 → 2 (≤992) → 1 (≤768) columnas; categorías 5 → 2 → 1; destacados 4 → 2 → 1. Bloques divididos (Créalo, Simulador, Contacto) siempre apilados en móvil, con el visor 3D arriba y el panel debajo.
5. **Cabecera y carrito:** ≤992px el menú pasa a hamburguesa (el enlace «Contacto» vive dentro del desplegable con `.nav-mobile-only`) y ≤768px el panel del carrito ocupa el 100 % del ancho.
6. **Áreas táctiles ≥ 44 × 44 px en móvil (≤768px).** Obligatorios: `.btn`, `.filter-btn`, `.segmented-btn`, `.cart-close`, `.cart-qty-btn`, `.cart-item-remove`, `.sim-icon-btn`, `.color-swatch`, `.extra-item` (y su checkbox a 22px), `.arrow-link`, `.banner-link`, `.footer-col a`, `.file-drop-label` y los enlaces del menú desplegable. Ya cumplen de base: `.cart-trigger`, `.menu-toggle` y `.product-add` (44 × 44).
7. **Filtros deslizables:** la fila de filtros de la tienda no rompe la página; en móvil (`.shop-filters`) no envuelve y se desplaza en horizontal dentro de su caja (`overflow-x: auto`).
8. **Formularios y simulador con el dedo:** campos y `select` con fuente ≥16px en móvil (evita el zoom de iOS), sliders con thumb grande (28px) y alto táctil de 44px, tarjetas de material generosas.
9. **Imágenes:** siempre `max-width: 100%` y `object-fit: cover` (tarjetas, miniaturas del carrito, fondos de categoría y hero).

## Lista de comprobación (página por página)

Recorre las 5 páginas en 1200, 992, 768 y 480px y confirma:

- [ ] Sin scroll horizontal en ninguna página (ni con el menú abierto ni con el carrito abierto).
- [ ] Títulos sin cortes ni desbordes; el texto nunca se sale por la derecha.
- [ ] Tienda: 4 → 2 → 1 columnas; categorías 5 → 2 → 1; filtros visibles y deslizables en horizontal.
- [ ] Inicio: hero legible, favoritos a 2/1 columnas, bloque «Créalo» apilado, formas recortadas dentro de su caja.
- [ ] Simulador: visor arriba y panel debajo en ≤1200px; el modelo se ve entero; sliders y swatches se tocan bien.
- [ ] Contacto: columnas apiladas, formulario a 1 columna, campos utilizables con el dedo.
- [ ] Menú hamburguesa funcional ≤992px (se cierra al pulsar un enlace y al volver a escritorio) y carrito al 100 % en móvil.
- [ ] Botones y enlaces táctiles ≥ 44 × 44 px en móvil (revisar la lista del punto 6).
- [ ] Portátil de pantalla baja (p. ej. 1366 × 768): el simulador cabe casi en una pantalla sin decimales de scroll raros (media `(min-width: 1201px) and (max-height: 900px)`).

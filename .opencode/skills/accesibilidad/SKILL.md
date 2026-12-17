---
name: accesibilidad
description: Accesibilidad de IMAGINE&PRINT: textos alternativos, aria-label en botones con icono, aria-pressed, foco visible, teclado y contraste. Úsala al añadir imágenes, botones o controles nuevos y en cada revisión.
---

# Skill accesibilidad — IMAGINE&PRINT

La web se usa con ratón, dedo y teclado. Todo elemento interactivo debe poder entenderse y operarse sin ver el icono que lo acompaña.

## Imágenes y elementos decorativos

- Toda imagen con significado lleva **texto alternativo** (`alt` en las fotos de producto generadas por JS; `role="img"` + `aria-label` en fondos con significado, como el hero).
- Lo puramente decorativo (iconos SVG junto a un texto, formas CSS, halo del simulador, palabra «SHOP», la segunda frase de la marquesina) lleva `aria-hidden="true"` o es invisible para el lector de pantalla.
- Si una imagen falla, el *placeholder* hereda el `aria-label` con el nombre del producto (`sustituirImagenRota` en `js/main.js`).

## Botones con solo icono

Todo botón sin texto visible lleva **`aria-label` descriptivo** y, si es de alternancia, `aria-pressed`:

- Cabecera: `aria-label="Abrir menú"`, `aria-label="Abrir carrito"`, `aria-label="Cerrar carrito"`.
- Producto: `aria-label="Añadir <nombre> al carrito"` (generado en JS).
- Simulador: reiniciar vista, giro automático y modo malla, con su `aria-pressed` sincronizado.
- Los grupos de opciones del simulador (material, color, calidad, acabado) y los filtros de la tienda sincronizan **siempre** la clase `is-active` con `aria-pressed`.

## Controles y formularios

- Cada campo con su `<label for="…">` enlazado por ID; los errores se muestran junto al campo (`data-error-for`) y el campo inválido se marca con `.is-invalid`.
- Controles sin etiqueta visible a la vista (sliders del simulador): `aria-label` claro («Tamaño de la pieza en centímetros», «Porcentaje de relleno de la pieza»).
- El lienzo 3D anuncia cómo se usa («arrastra para girar») y no se le pone `role="img"` (es interactivo, no una imagen).
- Los desplegables y el carrito se cierran con **Escape** y con clic fuera; el menú móvil anuncia `aria-expanded`.

## Teclado y foco

- **Foco siempre visible** (`:focus-visible` con contorno morado de 2px en `css/main.css`): prohibido `outline: none` sin sustituto. Excepciones ya resueltas: los campos de texto muestran el foco con el subrayado morado y el slider del simulador tiene su propio contorno explícito.
- Todo lo accionable es un `<a>` o `<button>` real (nunca `div` con clic), alcanzable con Tab en un orden lógico.
- El puntero personalizado se desactiva en táctil y con `prefers-reduced-motion`; el cursor nativo solo se oculta en punteros finos.

## Movimiento y contraste

- Con `prefers-reduced-motion: reduce` se detienen la marquesina, las formas flotantes y el puntero decorativo; las animaciones de aparición (`.reveal`) dejan el contenido visible.
- Textos pequeños nunca en tonos claros sobre claro: el cuerpo va en negro/`#333`, los textos secundarios en `#555–#666` sobre crema/blanco, y sobre fondos oscuros se usa blanco o la variante luminosa de la etiqueta (*eyebrow* `is-light`).
- Los elementos interactivos miden ≥44 × 44px en móvil (ver skill `responsive`): lo que no se puede tocar bien, tampoco es accesible.

## Lista de comprobación

- [ ] ¿Cada imagen tiene `alt` útil o es decorativa con `aria-hidden`?
- [ ] ¿Cada botón solo-icono tiene `aria-label` y, si alterna, `aria-pressed` sincronizado en HTML y en JS?
- [ ] ¿Puedes recorrer la página solo con Tab y ver siempre dónde está el foco?
- [ ] ¿Se puede cerrar el carrito y el menú móvil solo con Escape?
- [ ] ¿Los errores del formulario se asocian a su campo y se anuncian cerca de él?
- [ ] ¿Con `prefers-reduced-motion` no queda movimiento decorativo en marcha?
- [ ] ¿El contraste del texto nuevo ≥ el de los tonos ya usados (`#333/#555/#666` sobre crema)?

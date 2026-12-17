---
name: estilo-codigo
description: Normas de estilo de código de IMAGINE&PRINT: un solo CSS y un solo JS, indentación, nombres de clases e IDs, y comentarios en español. Úsala al escribir o revisar código HTML, CSS o JavaScript.
---

# Skill estilo de código — IMAGINE&PRINT

## Regla de oro: un solo CSS y un solo JS

- Todo el CSS vive en **`css/main.css`** y todo el JavaScript en **`js/main.js`**. Prohibido crear archivos CSS/JS nuevos (p. ej. `tienda.css`, `simulador.js`). Las únicas excepciones son la documentación y los archivos de la rúbrica (Markdown, `.gitignore`, `.gitattributes`).
- Three.js se carga por CDN con *importmap* en `simulador.html`; no se descarga ninguna librería al proyecto.
- No borrar `instrucciones-web.md` ni mover/renombrar archivos o carpetas existentes.

## Organización por secciones numeradas

- **HTML**: comentarios de bloque que delimitan cabecera, carrito, cada sección de la página y pie.
- **CSS** (`css/main.css`): 1 Común (1.1 variables, 1.2 reset, 1.2b puntero, 1.3 componentes, 1.4 cabecera, 1.5 carrito, 1.6 tarjetas, 1.7 pie, 1.8 animaciones), 2 Inicio, 3 Tienda, 4 Contacto, 5 Cómo se hace, 6 Simulador 3D, 7 Responsive. Los `@media` de cada página van dentro de su sección y los generales al final.
- **JS** (`js/main.js`): 1 Productos, 2 Utilidades y puntero, 3 Carrito, 4 Menú móvil, 5 Animaciones, 6 Destacados, 7 Tienda, 8 Simulador 3D, 9 Contacto. Cada función va precedida de su comentario de sección.

## Indentación y formato

- **2 espacios** por nivel, tanto en HTML y CSS como en JS. Nada de tabulaciones mezcladas.
- CSS: una propiedad por línea (salvo reglas de una sola línea ya existentes, como `.steps-rule`), llaves en la línea de la clase, y comas para agrupar selectores relacionados.
- HTML: atributos entrecomillados con comillas dobles; las etiquetas y los textos se identan según el anidamiento; los iconos SVG con `aria-hidden="true"`.
- JS: comillas dobles, punto y coma, funciones declaradas con `function nombre()` y referencias al DOM siempre con `document.getElementById`/`querySelector` guardadas al inicio de su función de inicialización.

## Nombres

- **Clases CSS** en inglés y *kebab-case* ya asentadas (`.site-header`, `.product-add`, `.sim-range`): reutilízalas antes de crear otras; las nuevas siguen el mismo patrón (componente + elemento/propósito).
- **IDs** en minúsculas con guiones (`cart-count`, `sim-price`): son el contrato con el JS. Nunca dupliques un ID en una misma página ni cambies uno sin buscar antes todos sus usos (`getElementById`, `data-*`, CSS).
- **Variables y funciones JS**: *camelCase* (`textContent`, `fitScaleAndMeasures`); constantes compartidas en MAYÚSCULAS (`CART_KEY`, `BASE_UNIT`).
- Estados visuales con prefijo: `.is-active`, `.is-open`, `.is-visible`, `.is-invalid`, `.has-*`.

## Comentarios en español

- Todos los comentarios de HTML, CSS y JS van **en español**, explicando el *qué* y, cuando no sea obvio, el *porqué* (p. ej. por qué el precio lleva una calibración o por qué un `overflow-x` de seguridad).
- Comentarios de bloque para secciones; de línea para el «truco» puntual. Sin dejar comentarios obsoletos: si cambias el código, actualiza su comentario en el mismo cambio.
- Nada de código comentado «por si acaso» ni restos de trabajo anterior: si algo no se usa, se borra (antes comprobar con una búsqueda que no se referencia desde HTML ni JS).

## Lista de comprobación antes de entregar

- [ ] ¿He creado algún archivo CSS/JS nuevo? Debe ser que no.
- [ ] ¿El código nuevo está en la sección numerada que le corresponde y con su comentario en español?
- [ ] ¿Indentación de 2 espacios y formato coherente con el archivo?
- [ ] ¿He reutilizado clases/IDs/funciones existentes antes de crear nombres nuevos?
- [ ] ¿Tras el cambio, `node --check js/main.js` pasa y las llaves del CSS están balanceadas?
- [ ] ¿El cambio está anotado en la bitácora de `PLAN.md`?

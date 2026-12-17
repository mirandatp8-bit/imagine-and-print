# PLAN.md — Plan e historial del proyecto IMAGINE&PRINT

> Diario del proyecto: objetivo, plan por fases (marcable), decisiones tomadas y bitácora de cada fase de trabajo. Se actualiza al cerrar cada fase; la última entrada corresponde a la revisión de la rúbrica (apartados 8–10).

## Objetivo del proyecto

Construir la web de **IMAGINE&PRINT**, una tienda ficticia de impresión 3D, usando solo **HTML, CSS y JavaScript** (sin frameworks), con un único archivo CSS (`css/main.css`) y un único archivo JS (`js/main.js`).

La web tiene 5 páginas:

1. **Inicio** — hero, franja lima, productos destacados, bloque «Créalo» y resumen de 5 pasos.
2. **Tienda** — hero lima, exploración por temáticas, filtros por categoría y catálogo de productos.
3. **Simulador 3D** — visor real con Three.js (giro 360°, zoom), 8 bloques de opciones, precio en tiempo real y subida de archivos STL.
4. **Cómo se hace** — el proceso de producción en 5 pasos con ilustraciones CSS.
5. **Contacto** — formulario con validación, subida de archivo 3D y confirmación en página.

Componentes comunes en todas las páginas: cabecera fija con menú en píldora y carrito (con contador), carrito lateral persistente (`localStorage`) y pie de página común.

## Plan por fases

### Fase 0 — Preparación (Git y documentación de la rúbrica)

- [x] Comprobar/crear el repositorio Git (`git init`)
- [x] Crear `.gitignore` con comentarios en español
- [x] Crear `.gitattributes` (texto LF + binarios)
- [x] Crear `PLAN.md` (este archivo) y mantenerlo actualizado
- [x] Crear `AGENTS.md` y los agentes en `.opencode/agents/`
- [x] Crear las skills en `.opencode/skills/`
- [x] Crear `README.md`

### Fase 1 — Componentes comunes y sistema de diseño

- [x] Variables CSS (`:root`), reset y tipografías de Google Fonts
- [x] Cabecera común (logo, menú píldora, hamburguesa, carrito, botón Contacto)
- [x] Carrito lateral común (panel, overlay, estado vacío, total, cierre con Escape/clic fuera)
- [x] Pie de página común
- [x] Botones, eyebrows, tarjetas de producto y animación de aparición (`.reveal`)

### Fase 2 — Página de Inicio

- [x] Hero a pantalla completa con imagen de fondo
- [x] Franja lima en movimiento (marquesina)
- [x] «Los favoritos»: tarjetas generadas desde el array `PRODUCTS` (`featured: true`)
- [x] Bloque «Créalo» en dos mitades con formas CSS animadas
- [x] Resumen de los cinco pasos

### Fase 3 — Página Tienda

- [x] Hero lima con palabra decorativa «SHOP»
- [x] Tarjetas de temática filtrantes (Coleccionables, Decoración, Navidad, Halloween, Oficina)
- [x] Filtros por categoría con contador de productos en directo
- [x] Catálogo completo (26 productos) y banner «La imprimimos para ti»
- [x] Añadir productos al carrito desde la tarjeta

### Fase 4 — Simulador 3D (Three.js)

- [x] Importmap con Three.js por CDN y carga dinámica (OrbitControls + STLLoader)
- [x] Escena: giro 360°, zoom, auto-rotación, modo malla, reiniciar vista, halo y sombra
- [x] 8 opciones: modelo (+STL), material, color, tamaño, calidad, relleno, acabado y extras
- [x] Precio en tiempo real con animación y fórmula documentada (defecto: 24,40 €)
- [x] Añadir la configuración al carrito como línea con las opciones elegidas

### Fase 5 — Página Cómo se hace

- [x] Hero oscuro «De una idea a algo real»
- [x] Los cinco pasos con ilustraciones CSS animadas
- [x] Cita de cierre sobre fondo lima

### Fase 6 — Página de Contacto

- [x] Layout dividido morado/blanco con datos de contacto
- [x] Formulario (nombre, email, asunto, mensaje) con validación y mensajes por campo
- [x] Subida de archivo .STL/.OBJ/.3MF/.ZIP (máx. 20 MB) con nombre del archivo
- [x] Confirmación en página sin servidor real

### Fase 7 — Revisión final y responsive (apartados 8–10)

- [x] Auditoría de las 5 páginas: enlaces, IDs HTML↔JS, duplicados y sintaxis
- [x] Breakpoints 1200/992/768/480 y rejillas 4 → 2 → 1 sin scroll horizontal
- [x] Áreas táctiles ≥44px, filtros deslizables y campos ≥16px en móvil
- [x] Accesibilidad: `aria-pressed`, `aria-label`, foco visible y `prefers-reduced-motion`
- [x] Imágenes: rutas exactas verificadas (32 archivos) y *placeholders* de respaldo
- [x] Último commit y resumen final de comprobación

## Agente responsable de cada fase

| Fase | Agente principal | Apoyo |
|---|---|---|
| 0. Preparación (Git y rúbrica) | `interactividad` (estructura) | `revisor` |
| 1. Componentes comunes | `maquetador` | `interactividad` (carrito) |
| 2. Inicio | `maquetador` | `interactividad` (destacados) |
| 3. Tienda | `maquetador` | `interactividad` (filtros, catálogo) |
| 4. Simulador 3D | `simulador-3d` | `maquetador` (panel) |
| 5. Cómo se hace | `maquetador` | — |
| 6. Contacto | `interactividad` | `maquetador` (layout) |
| 7. Revisión y responsive | `revisor` | `maquetador`, `simulador-3d`, `interactividad` |

## Decisiones importantes

- **Un solo CSS y un solo JS** (`css/main.css` y `js/main.js`): norma del proyecto; los agentes y skills se definen en `.opencode/` sin crear código nuevo.
- **Three.js por CDN con importmap** (`unpkg`, versión 0.160.0): OrbitControls para girar/zoom y STLLoader para archivos del usuario. El JS carga los módulos dinámicamente solo en `simulador.html`.
- **Fórmula de precio del simulador**: precio base por modelo × factor de tamaño `(altura/18)^1,6` × material (PLA 1,0 · PETG 1,2 · Resina 1,6) × calidad (Rápida 0,9 · Estándar 1,0 · Detalle 1,3) × calibración `1,6952`, más relleno (0–6 €) y extras (peana +3 €, pintado +8 €, texto +4 €). La configuración por defecto da **24,40 €**.
- **Catálogo único `PRODUCTS`** (26 productos) compartido por Inicio y Tienda; se añadió la categoría **Oficina** (4 productos) a las 6 iniciales en la ampliación del catálogo.
- **Carrito**: `localStorage` (`imagineprint_cart`); productos normales agrupados por ID y configuraciones del simulador como líneas separadas con su configuración escrita.
- **Imágenes**: primero *placeholders* de color con comentario HTML; después se generaron/adjuntaron las 32 imágenes reales con las rutas exactas previstas (26 PNG de producto, hero y 5 fondos de categoría). Si una imagen no cargase, el JS muestra el *placeholder* sin romper la página.
- **Puntero personalizado** global (punto + anillo + chispas) solo con puntero fino y sin `prefers-reduced-motion`; en táctil no aparece.
- **GitHub**: el repositorio `mirandatp8-bit/imagine-and-print` se creó y recibió el primer *push* **a petición expresa del usuario** (anterior a esta rúbrica). Desde el apartado 9.1.5, **no se hace `git push` sin preguntar**; los commits posteriores quedan locales hasta que el usuario lo pida.

## Historial / bitácora

> Nota: la bitácora de las fases iniciales se ha reconstruido a partir del historial de sesiones de trabajo (las fechas concretas de esa primera etapa son aproximadas). A partir de la entrada del 2026-12-17 el registro es directo.

### Fase 0+1 — Preparación, componentes comunes y sistema de diseño

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agente:** `maquetador` (con apoyo de `interactividad`)
- **Hecho:** se creó la estructura del proyecto (5 HTML, `css/main.css`, `js/main.js`), las variables de diseño del apartado 1 y los componentes comunes: cabecera con menú píldora y hamburguesa, carrito lateral con persistencia y pie común.
- **Archivos:** `css/main.css` (secciones 1–2), los 5 HTML, `js/main.js` (utilidades, carrito y menú).
- **Decisiones:** un único CSS/JS desde el primer día; carrito con `localStorage`; comentarios en español y secciones numeradas en ambos archivos.
- **Problemas:** al trabajar dos sesiones de IA sobre los mismos archivos aparecieron bloques duplicados (dos sistemas de cabecera y secciones CSS/JS repetidas). Se resolvió eligiendo el esquema común de las páginas y eliminando el código muerto.

### Fase 2 — Página de Inicio

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agente:** `maquetador` (con apoyo de `interactividad`)
- **Hecho:** hero a pantalla completa, marquesina lima, destacados («Los favoritos») generados desde `PRODUCTS`, bloque «Créalo» con formas CSS y resumen de 5 pasos.
- **Archivos:** `index.html`, `css/main.css` (sección 2), `js/main.js` (sección 6).
- **Decisiones:** los destacados salen del mismo array que la tienda (`featured: true`), para no duplicar datos.
- **Problemas:** la imagen del hero no existía todavía → se dejó preparada la ruta `images/hero-impresora-3d.jpg` con degradados de respaldo.

### Fase 3 — Página Tienda (y ampliación del catálogo)

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agentes:** `maquetador` + `interactividad`
- **Hecho:** hero lima, tarjetas de temática filtrantes, filtros con contador y catálogo. En una revisión posterior el catálogo creció de 13 a **26 productos** y se añadió la categoría **Oficina** (tarjeta temática, filtro y 4 productos), actualizando el contador a «26 PRODUCTOS».
- **Archivos:** `tienda.html`, `css/main.css` (sección 3), `js/main.js` (sección 7 y array `PRODUCTS`).
- **Decisiones:** nombres de producto nuevos y «chulos» para los añadidos (Dragón Articulado, Castillo Pixel, Portavelas Aurora…); rutas de imagen reales en `images/` con *placeholder* automático si faltasen.
- **Problemas:** el contador inicial estaba fijo en el HTML (13) → pasó a actualizarse («26 PRODUCTOS») y el JS lo recalcula al filtrar.

### Fase 4 — Simulador 3D

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agente:** `simulador-3d`
- **Hecho:** visor Three.js con los 8 bloques de opciones, precio en tiempo real, carga de STL y botón para añadir la configuración al carrito.
- **Archivos:** `simulador.html`, `js/main.js` (sección 8), `css/main.css` (sección 6).
- **Decisiones:** Three.js por CDN con importmap (unpkg 0.160.0); fórmula de precio con calibración `1,6952` para que el defecto sea 24,40 €; escena sin fondo opaco para que se vea el halo de color.
- **Problemas:** la página «no funcionaba» por identificadores corruptos en el JS (`attributestá`, `requestáAnimationFrame`, `filestá`, `roughnestás`…) heredados de la mezcla de sesiones, y una cabecera con otro esquema de clases (`.header-inner`, `.nav-pill`) que dejaba el título bajo el header fijo. Se repararon los identificadores, se unificó la cabecera/carrito/footer con el patrón común y se entryó el contenido con `main-content`.

### Fase 5 — Página Cómo se hace

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agente:** `maquetador`
- **Hecho:** hero oscuro, los 5 pasos con ilustraciones CSS (anillos, rombo, línea fina) y cita de cierre.
- **Archivos:** `como-se-hace.html`, `css/main.css` (sección 5).
- **Decisiones:** ilustraciones con CSS/SVG en vez de imágenes, como pedía la especificación.
- **Problemas:** el *eyebrow* del hero era negro sobre fondo negro (invisible) → corregido a `is-lima is-light` en la auditoría final.

### Fase 6 — Página de Contacto

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agentes:** `interactividad` + `maquetador`
- **Hecho:** layout dividido morado/blanco, formulario validado campo a campo y subida de archivo 3D con confirmación en página.
- **Archivos:** `contacto.html`, `js/main.js` (sección 9), `css/main.css` (sección 4).
- **Decisiones:** sin servidor real: la confirmación se muestra en la propia página y el formulario se limpia.
- **Problemas:** el JS buscaba IDs que no existían (`contact-*`/`err-*`) mientras el HTML usaba `cf-*`. Se reescribió la validación contra los IDs reales (`cf-name`…, `data-error-for`, `form-success`).

### Fase 7a — Puntero personalizado interactivo

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agente:** `interactividad`
- **Hecho:** cursor personalizado global (punto + anillo con retardo, estados al pasar sobre elementos interactivos/campos/canvas y chispas de colores), creado desde JS sin tocar los HTML.
- **Archivos:** `js/main.js` (`initCustomCursor`), `css/main.css` (sección 1.2b).
- **Decisiones:** solo con puntero fino (`hover: hover` y `pointer: fine`) y desactivado con `prefers-reduced-motion`; en táctil no se crea nada.
- **Problemas:** ninguno; se verificó con `node --check` y balance de llaves CSS.

### Fase 7b — Imágenes reales y preparación del repositorio GitHub

- **Fecha:** diciembre de 2026 (reconstruida)
- **Agentes:** `revisor` + `interactividad`
- **Hecho:** se listaron las 32 rutas de imagen exactas que usa la web y se intentó generarlas con IA; los modelos de imagen disponibles exigían saldo de OpenCode API (sin modelos en OpenCode Go), así que **las imágenes las adjuntó el usuario** en `images/` y se verificó que las 32 rutas existen, sin faltas, sobrantes ni archivos vacíos. Después, **a petición expresa del usuario**, se creó el repositorio público `mirandatp8-bit/imagine-and-print` y se subió todo (commit `9da87b6`).
- **Archivos:** `images/` (32 archivos), `.gitignore`, `.gitattributes` (versión inicial).
- **Decisiones:** rutas y nombres de archivo exactos acordados antes de generar/adjuntar; el *push* fue una excepción autorizada por el usuario antes de conocer la rúbrica 9.1.5.
- **Problemas:** generación de imágenes bloqueada por saldo → resuelto con las imágenes del usuario; `gh` no estaba instalado → se instaló con winget y se usó la credencial ya guardada en Git Credential Manager.

### Fase 7c — Auditoría completa y corrección de errores menores

- **Fecha:** 2026-12-17
- **Agente:** `revisor` (correcciones de `maquetador`, `simulador-3d` e `interactividad`)
- **Hecho:** revisión de las 5 páginas (IDs HTML↔JS, enlaces internos, duplicados, sintaxis) y arreglo de todo lo encontrado aunque no rompiera: CSS muerto de la otra sesión, **dos numeraciones «7»** en el CSS, clases sin estilos (`btn-primary`, `eyebrow-dot`), *eyebrow* invisible de «Cómo se hace», «Contacto» inalcanzable en el menú móvil, `aria-pressed` sin sincronizar en el simulador, descripciones meta ausentes, comentario corrupto «Botonestá», `localStorage` sin protección y lectura STL sin `onerror`.
- **Archivos:** los 5 HTML, `css/main.css`, `js/main.js`.
- **Decisiones:** numeración única de secciones en CSS (1–7) y HTML; una sola fuente para el menú móvil (≤992px); los comentarios «IMAGEN PENDIENTE» pasaron a indicar la ruta real de cada imagen.
- **Problemas:** resueltos y verificados (`node --check` OK, CSS balanceado, sin IDs ni enlaces rotos).

### Fase 7d — Apartados 8–10: responsive a detalle, rúbrica y comprobación final

- **Fecha:** 2026-12-17
- **Agentes:** `revisor` + `maquetador` + `simulador-3d` + `interactividad`
- **Hecho:**
  - **Responsive (apartado 8):** breakpoints alineados a **1200/992/768/480** (el JS del menú se sincronizó a >992px); rejillas de productos 4 → 2 → 1; **áreas táctiles ≥44px** en los controles que quedaban cortos (cantidad del carrito, cerrar, swatches, iconos del visor, enlaces del pie…); filtros de la tienda deslizables en horizontal dentro de su caja; campos a 16px en móvil (sin zoom de iOS) y sliders del simulador con thumb de 28px; `overflow-x: clip` de seguridad en `body`.
  - **Accesibilidad:** foco visible global con `:focus-visible` y animaciones decorativas desactivadas con `prefers-reduced-motion`.
  - **Rúbrica (apartado 9):** `.gitignore` y `.gitattributes` reescritos con comentarios en español según 9.1; este `PLAN.md` (9.2); `AGENTS.md` + 4 agentes en `.opencode/agents/` (9.3); 5 skills en `.opencode/skills/` (9.4); `README.md` completo (9.5). Las instrucciones actualizadas (apartados 8–10) se integraron en `instrucciones-web.md`.
- **Archivos:** `css/main.css`, `js/main.js` (umbral del menú), `.gitignore`, `.gitattributes`, `AGENTS.md`, `.opencode/agents/*.md`, `.opencode/skills/*/SKILL.md`, `PLAN.md`, `README.md`, `instrucciones-web.md`.
- **Decisiones:** no rehacer las páginas (ya estaban hechas); aplicar el responsive sobre el enfoque *desktop-first* existente; commits locales con prefijos `docs:`/`style:` y **sin `git push`** (apartado 9.1.5).
- **Problemas:** el archivo de instrucciones actualizado llegó como `instrucciones-web2.md` → su contenido (apartados 8–10) se integró en `instrucciones-web.md` y se eliminó el duplicado temporal.
- **Pendiente:** el usuario debe añadir las **capturas de pantalla** al `README.md` (huecos preparados) y confirmar si quiere que los nuevos commits se suban a GitHub.

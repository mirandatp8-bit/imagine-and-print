# Instrucciones para crear la web IMAGINE&PRINT

Eres un desarrollador web. Vas a crear la web de **IMAGINE&PRINT**, una tienda de impresión 3D, usando solo **HTML, CSS y JavaScript** (sin frameworks como React, ni Tailwind, ni Bootstrap). No puedes ver el diseño original, así que todo lo que necesitas está descrito en este documento con mucho detalle. Síguelo con fidelidad.

---

## 0. REGLAS OBLIGATORIAS (léelas antes de empezar)

1. **Respeta la estructura de carpetas y archivos que ya existe.** Antes de escribir nada, revisa el proyecto y hazme una lista de las carpetas y archivos que hay. Trabaja SOLO con esos archivos.
2. **NO crees archivos CSS ni JS nuevos.** Todo el CSS va en el archivo CSS que ya existe y todo el JavaScript en el archivo JS que ya existe. Si hay varios, usa los que ya existen según su nombre. Nada de crear `simulador.js`, `tienda.css`, etc. **Excepción:** sí debes crear los archivos de documentación y de Git que pide la rúbrica del apartado 9 (`.gitignore`, `.gitattributes`, `README.md`, `PLAN.md`, `AGENTS.md`, agentes y skills).
3. Si falta algún archivo HTML para alguna página, **pregúntame antes de crearlo**. No cambies los nombres ni muevas archivos o carpetas.
4. **No borres** este archivo de instrucciones.
5. Se permite cargar librerías desde un CDN con una etiqueta `<script>` o `import` (por ejemplo, Three.js para el simulador), porque eso no crea archivos nuevos en el proyecto.
6. **Imágenes:** busca en las carpetas de imágenes del proyecto. Si hay una imagen cuyo nombre encaje con un producto o sección, úsala. Si no hay, pon un hueco (placeholder) con un fondo de color y un comentario en el HTML diciendo qué imagen va ahí. No inventes rutas de imágenes que no existen.
7. **Trabaja página por página** en este orden: preparación de Git y archivos de la rúbrica (apartado 9) → estilos comunes (cabecera, pie, carrito) → Inicio → Tienda → Simulador 3D → Cómo se hace → Contacto. Al terminar cada página, explícame brevemente lo que has hecho antes de seguir.
8. Código limpio, bien indentado y con **comentarios en español** que expliquen cada sección (estoy aprendiendo).
9. La web tiene que ser **responsive** (verse bien en móvil, tablet y ordenador).

---

## 1. ESTILO GENERAL (sistema de diseño)

Define estos valores como variables CSS en `:root` y úsalas en toda la web.

### Colores
| Nombre | Código | Uso |
|---|---|---|
| Lima (color de marca) | `#D7FF3F` | Botones principales, franjas, acentos, palabras destacadas |
| Morado (color de marca) | `#8B5CF6` | Acentos, puntos de las etiquetas, números, fondos de secciones |
| Negro | `#161616` | Textos, botones oscuros, secciones oscuras, pie de página |
| Crema (fondo principal) | `#F4F3EF` | Fondo general de las páginas |
| Gris claro | `#E7E6E1` | Cajas de ilustraciones, fondos secundarios |
| Gris simulador | `#DEDDD8` | Fondo de la página del simulador |
| Blanco | `#FFFFFF` | Tarjetas, formularios, panel del simulador |
| Coral (extra para etiquetas) | `#FF7A59` | Etiquetas de categorías |
| Cian (extra para etiquetas) | `#5CE1E6` | Etiquetas de categorías |

### Tipografías (cárgalas desde Google Fonts)
Si el proyecto ya tiene tipografías elegidas, respétalas. Si no, usa estas:
- **Títulos y textos:** `Manrope`. Los títulos grandes van en peso 500, muy grandes y con letras muy juntas (`letter-spacing: -0.04em`; `line-height: 0.95`).
- **Palabras destacadas en cursiva:** `Fraunces` en *italic*. Se usa en frases como "*lo imposible.*", "*Créalo.*", "*a algo real.*", "*imaginar?*". Suelen ir en color lima (o morado si el fondo es lima).
- **Etiquetas pequeñas (eyebrows):** `JetBrains Mono`, en MAYÚSCULAS, tamaño pequeño (11-12px) y con letras separadas (`letter-spacing: 0.15em`).

### Elementos que se repiten
- **Eyebrow (etiqueta sobre los títulos):** un punto pequeño redondo (morado, o lima si el fondo es oscuro/morado) + texto monoespaciado en mayúsculas. Ej.: `● LOS FAVORITOS`.
- **Botón principal:** rectángulo sin bordes redondeados, fondo lima o negro, texto en negrita pequeña y una flecha `→` a la derecha.
- **Enlace con flecha:** texto en negrita pequeña con una línea debajo y flecha `→` a la derecha (ej.: "Ver todos los productos →").
- **Tarjeta de producto** (se usa en Inicio y Tienda):
  - Imagen casi cuadrada (un poco más alta que ancha), sin bordes redondeados.
  - Arriba a la izquierda de la imagen: etiqueta tipo "píldora" con la categoría en mayúsculas monoespaciada, con fondo de color (lima, morado, coral o cian).
  - Abajo a la derecha de la imagen: botón redondo blanco con un icono de bolsa de compra. Al pulsarlo, **añade el producto al carrito**.
  - Debajo de la imagen: nombre del producto a la izquierda (negrita) y precio a la derecha (negrita, formato `24,90 €`).
  - Debajo del nombre: texto monoespaciado pequeño gris "IMPRESO BAJO PEDIDO".
  - Al pasar el ratón: la imagen hace un pequeño zoom suave.
- Animaciones suaves de aparición al hacer scroll (fade + subir un poco). Sutiles, nada exagerado.

---

## 2. COMPONENTES COMUNES (en todas las páginas)

### Cabecera (header)
- Fija arriba al hacer scroll, fondo crema `#F4F3EF`, con una línea fina abajo.
- **Izquierda:** logo en texto "IMAGINE&PRINT" en negrita, negro, donde el símbolo **&** va en **morado**.
- **Centro:** menú dentro de una "píldora" gris claro con bordes muy redondeados. Enlaces: **Inicio · Simulador 3D · Tienda · Cómo se hace**. El enlace de la página en la que estás tiene un fondo blanco redondeado (estado activo).
- **Derecha:** botón redondo con icono de bolsa (carrito) y un **círculo pequeño lima con el número de productos** del carrito (empieza en 0). Al lado, botón negro redondeado tipo píldora "**Contacto →**" que lleva a la página de contacto.
- En móvil: el menú se convierte en un botón de hamburguesa que abre un menú desplegable.

### Carrito (panel lateral)
Al pulsar el icono de la bolsa se abre un panel desde la derecha (ancho ~40% en ordenador, 100% en móvil) y el resto de la página se oscurece.
- Arriba: etiqueta morada monoespaciada "TU SELECCIÓN", título "**Carrito (0)**" (el número cambia) y una **X** para cerrar.
- **Si está vacío:** en el centro un icono de bolsa, el texto "**Aún no hay nada aquí.**" y debajo "Explora la tienda o crea tu propia figura."
- **Si tiene productos:** lista con nombre, precio, cantidad (con botones − y +) y opción de eliminar. Los productos que vienen del simulador muestran también su configuración (modelo, material, color, tamaño…).
- Abajo: "Total estimado" a la izquierda y el total grande a la derecha (ej. `0,00 €`). Botón ancho "**Finalizar pedido →**" (gris y desactivado si el carrito está vacío; negro si hay productos). Debajo, texto pequeño monoespaciado: "Envío calculado al finalizar".
- El carrito se guarda en **localStorage** para que no se pierda al cambiar de página, y el contador de la cabecera se actualiza en todas las páginas.
- Se cierra con la X, pulsando fuera del panel o con la tecla Esc.

### Pie de página (footer)
Fondo negro `#161616`, texto blanco/gris.
- Izquierda: logo "IMAGINE&PRINT" (& en morado) y debajo, en gris: "Objetos con imaginación. / Fabricados capa a capa." (en dos líneas).
- Columna "EXPLORA" (título monoespaciado pequeño gris): Tienda, Simulador, Cómo se hace.
- Columna "AYUDA": Contacto, Envíos y devoluciones, Preguntas frecuentes.
- Línea divisoria fina y debajo, en monoespaciado muy pequeño: a la izquierda "© 2026 IMAGINE&PRINT" y a la derecha "DISEÑADO E IMPRESO EN ESPAÑA".

---

## 3. PÁGINA INICIO

### 3.1 Hero (primera pantalla)
- Ocupa casi toda la pantalla. Fondo: **foto oscura de una impresora 3D** iluminada con luces moradas y verdes/turquesa (si no hay imagen, usa un degradado oscuro de negro a morado oscuro). Encima, una capa oscura semitransparente para que se lea el texto.
- Contenido alineado a la izquierda y centrado en vertical:
  - Eyebrow con punto lima: "DISEÑADO POR TI. IMPRESO POR NOSOTROS."
  - Título enorme en dos líneas: "**Dale forma a**" en blanco, y debajo "***lo imposible.***" en cursiva Fraunces color lima.
  - Párrafo blanco: "Figuras, objetos y regalos únicos fabricados con impresión 3D de alta calidad."
  - Dos botones: "**Crea tu figura →**" (fondo lima, texto negro, lleva al Simulador 3D) y "**Explora la tienda ↗**" (texto blanco subrayado, lleva a la Tienda).
- Abajo a la derecha, texto monoespaciado pequeño: "**01** PRODUCCIÓN LOCAL / Y BAJO PEDIDO" (el 01 en lima).

### 3.2 Franja lima
- Franja estrecha de fondo lima, de lado a lado, con texto monoespaciado negro en mayúsculas: "HECHO A MEDIDA • IMPRESIÓN RESPONSABLE • DISEÑO SIN LÍMITES".
- Hazla en movimiento continuo (efecto marquesina infinita que se desliza en horizontal).

### 3.3 Los favoritos (productos destacados)
- Fondo crema.
- Eyebrow con punto morado: "LOS FAVORITOS".
- Título grande en dos líneas: "Piezas que ya / están dando que hablar."
- A la derecha, a la altura del título: enlace "**Ver todos los productos →**" (lleva a la Tienda).
- **Fila de 4 tarjetas de producto** (2 en tablet, 1 en móvil).
- **Tienes libertad para elegir y cambiar estos productos destacados** (nombres, precios, categorías), siempre que tengan sentido para una tienda de impresión 3D. Como referencia, el diseño usa: Colección Mini Pop (Coleccionables, 24,90 €), Jarrón Twist (Decoración, 36,00 €), Set Wave (Hogar, 42,50 €) y Dragón Orbe Rubí (Coleccionables, 42,90 €). Lo ideal es que los destacados salgan de la misma lista de productos de la tienda (un único array de productos en el JS, con una propiedad `destacado: true`).

### 3.4 Bloque "Créalo" (dos mitades)
Bloque dividido al 50% (en móvil, una mitad encima de la otra):
- **Mitad izquierda:** fondo morado `#8B5CF6`. Composición decorativa con **formas 3D**: un cubo grande inclinado y otro pequeño con degradado lima (de lima claro a verde oscuro), una esfera lima y un círculo fino blanco semitransparente detrás. Haz que las formas **giren o floten lentamente** con animaciones CSS. Abajo a la izquierda, texto monoespaciado pequeño "360°".
- **Mitad derecha:** fondo lima. Contenido a la izquierda y centrado en vertical:
  - Eyebrow con punto morado: "TU IDEA EMPIEZA AQUÍ".
  - Título grande: "**No lo encuentres.**" en negro y debajo "***Créalo.***" en cursiva Fraunces color morado.
  - Párrafo: "Elige la figura, el material, el color y el acabado. Nuestro simulador calcula tu pieza al instante."
  - Botón negro: "**Abrir simulador 3D →**" (lleva al Simulador).

### 3.5 Cinco pasos (resumen)
- Fondo blanco/crema.
- Eyebrow con punto morado: "DEL ARCHIVO A TUS MANOS".
- Título grande en dos líneas: "Cinco pasos. / Una pieza única."
- A la derecha: enlace "**Descubre el proceso →**" (lleva a Cómo se hace).
- Debajo, una línea horizontal y **3 columnas** separadas por líneas verticales finas. Cada una tiene un número monoespaciado morado pequeño arriba, un título y un texto gris:
  - **01 – Elige modelo:** "Elige tu idea en el simulador, escoge uno de la tienda o envíanos tu propuesta. Si no tienes modelo, te ayudamos a elegirlo."
  - **02 – Escoge material y acabado:** "Selecciona el material (PLA, PETG, resina…), el color y el tamaño. Puedes usar el simulador para ver el precio al instante."
  - **03 – Revisamos tu diseño:** "Comprobamos que el modelo se pueda imprimir bien y te avisamos si hay que ajustar alguna parte de tu pieza."

### 3.6 Pie de página (el común).

---

## 4. PÁGINA SIMULADOR 3D  ⭐ (la más importante)

**Muy importante:** esta página es un **simulador 3D de verdad**, no una imagen. La pieza se muestra en 3D, **se puede girar 360 grados** arrastrando con el ratón (o con el dedo en móvil) y se puede acercar o alejar con la rueda del ratón. Además tiene **muchas opciones de configuración** para que el cliente pueda crear la pieza que quiera e imprimirla en 3D. Todo cambio en las opciones se ve **al instante** en el modelo 3D y en el precio.

### Tecnología
- Usa **Three.js** cargado desde un CDN (por ejemplo con un `<script type="importmap">` en el HTML del simulador) y sus **OrbitControls** para girar 360° y hacer zoom. Si necesitas leer archivos STL, usa el **STLLoader** de Three.js desde el mismo CDN.
- **Todo el código del simulador va en el archivo JS que ya existe** (no crees otro). Haz que ese código solo se ejecute cuando la página tenga el contenedor del simulador (por ejemplo, comprobando si existe `#simulador-3d`), y si hace falta usa `import()` dinámico para cargar Three.js solo en esa página.

### Diseño de la página
- Fondo gris `#DEDDD8`.
- Arriba: eyebrow con punto morado "SIMULADOR DE FIGURAS 3D", título enorme "**Hazla tuya.**" a la izquierda y, a la derecha, un texto gris: "Configura tu pieza y descubre el precio en tiempo real."
- Debajo, un **gran bloque** dividido en dos (en móvil, uno encima del otro):

**Izquierda (≈ 63% del ancho) – Vista previa 3D**
- Fondo gris muy claro `#EAE8E5`.
- Arriba a la izquierda, texto monoespaciado pequeño: "VISTA PREVIA". Arriba a la derecha: "ARRASTRA PARA GIRAR · SCROLL PARA ACERCAR".
- En el centro, el **modelo 3D** con un brillo suave de color detrás (un halo difuminado del color elegido) y una **sombra difuminada en el suelo** debajo de la pieza.
- La pieza gira lentamente sola cuando no se está tocando (rotación automática que se pueda desactivar).
- Abajo: dos medidas con una línea fina encima, en monoespaciado pequeño: ancho a la izquierda (ej. "12,5 cm") y alto a la derecha (ej. "18 cm"). **Se actualizan según el tamaño elegido.**
- Botones pequeños para: reiniciar la vista, activar/desactivar el giro automático y ver la pieza en modo "malla" (wireframe).

**Derecha (≈ 37%) – Panel "Configura tu pieza"**
Fondo blanco. Arriba: "CONFIGURA TU PIEZA" (monoespaciado) y a la derecha el rango de pasos en morado (ej. "01 — 08"). Cada opción va numerada (número morado monoespaciado + título en mayúsculas en negrita pequeña) y separada por una línea fina:

1. **01 MODELO:** desplegable con fondo gris claro. Opciones con formas generadas en Three.js: Figura orgánica (forma redondeada tipo "gota/blob", es la que sale por defecto), Jarrón ondulado (tipo Twist, con ondas), Esfera, Cubo redondeado, Toroide (dónut), Nudo (torus knot), Pirámide, Cilindro/Maceta. Añade también la opción **"Subir mi archivo (STL)"**: el usuario carga su archivo .STL y se muestra en el visor.
2. **02 MATERIAL:** 3 tarjetas rectangulares en fila. La seleccionada tiene fondo negro y texto blanco; las demás, borde gris fino:
   - **PLA** – "Ligero y sostenible"
   - **PETG** – "Fuerte y resistente"
   - **Resina** – "Máximo detalle"
   El material cambia el aspecto del modelo (PLA mate, PETG algo más brillante, resina muy lisa y brillante).
3. **03 COLOR:** fila de círculos de color. La seleccionada lleva un anillo alrededor. Colores: negro `#161616`, crema `#F4F3EF`, lima `#D7FF3F`, morado `#8B5CF6`, coral `#FF7A59`, azul `#3B82F6`, naranja `#FF9F1C`, verde `#2E7D4F`.
4. **04 TAMAÑO:** barra deslizante (slider) para la altura, de 5 cm a 30 cm. Muestra el valor elegido. Cambia la escala del modelo y las medidas de la vista previa.
5. **05 CALIDAD DE IMPRESIÓN:** 3 botones unidos en fila: **Rápida · Estándar · Detalle**. El seleccionado tiene fondo lima. Por defecto: Estándar.
6. **06 RELLENO:** slider de 10% a 100%, con el porcentaje en negrita a la derecha del título (por defecto 20%). Debajo, en monoespaciado pequeño gris: "Ligero" a la izquierda y "Resistente" a la derecha.
7. **07 ACABADO:** opciones Mate · Brillo · Metalizado. Cambia el brillo del material en 3D.
8. **08 EXTRAS:** casillas para: añadir peana/base, pintado a mano y texto personalizado grabado (con un campo para escribirlo).

Al final del panel:
- "PRECIO ESTIMADO" (monoespaciado pequeño) y debajo el precio grande en negrita (ej. "**24,40 €**").
- A la derecha, botón negro "**Añadir al carrito**" con icono de bolsa. Añade al carrito la pieza con toda su configuración.
- Debajo, texto pequeño gris: "Precio final sujeto a la revisión del archivo 3D."

### Cálculo del precio
Inventa una fórmula sencilla y lógica, y explícala con comentarios en el código. Por ejemplo: precio base del modelo + (tamaño × factor) × multiplicador del material (PLA 1, PETG 1,2, Resina 1,6) × multiplicador de calidad (Rápida 0,9, Estándar 1, Detalle 1,3) + extra por relleno + extras (peana, pintado, texto). Con la configuración por defecto (Figura orgánica, PLA, Estándar, 20%) el precio debería salir más o menos **24,40 €**. El precio se actualiza con una pequeña animación cada vez que cambia algo.

---

## 5. PÁGINA TIENDA

### 5.1 Hero lima
- Fondo lima, de lado a lado.
- Detrás, a la derecha, la palabra "**SHOP**" gigante en un lima un poco más oscuro (decorativa, casi transparente, que se sale por el borde derecho).
- Eyebrow con punto morado: "OBJETOS CON PERSONALIDAD".
- Título enorme: "**La tienda**".
- Texto: "Piezas impresas a medida, en pequeñas series y siempre bajo pedido."

### 5.2 Explora por temática
- Fondo negro.
- Eyebrow con punto morado "EXPLORA POR TEMÁTICA" a la izquierda y, a la derecha, texto gris claro: "De mundos en miniatura a objetos que transforman tu casa."
- **4 tarjetas altas** en fila, con imagen de fondo y una capa oscura degradada abajo. Cada una tiene: número arriba a la izquierda (01, 02…), abajo un subtítulo monoespaciado pequeño, el nombre de la categoría en blanco y negrita y, a la derecha, un **botón redondo lima con flecha →**:
  - 01 · "Personajes con historia" · **Coleccionables**
  - 02 · "Formas para tu espacio" · **Decoración**
  - 03 · "Una Navidad diferente" · **Navidad**
  - 04 · "Diseños para otra dimensión" · **Halloween**
- Al pulsar una tarjeta, se **filtran los productos** de esa categoría y la página baja hasta el listado.

### 5.3 Filtros y listado de productos
- Fondo crema.
- Fila de filtros tipo píldora: **Todos · Coleccionables · Decoración · Hogar · Navidad · Halloween**. El activo va con fondo negro y texto blanco; los demás, con borde gris. A la derecha, el contador en monoespaciado: "13 PRODUCTOS" (se actualiza al filtrar).
- Una línea fina debajo y luego la **cuadrícula de productos**: 4 columnas en ordenador, 2 en tablet y 1 en móvil. Usa la tarjeta de producto descrita en el punto 1.
- Los productos se generan con JavaScript a partir de un **array de objetos** (nombre, categoría, precio, imagen, destacado). El filtrado tiene que tener una pequeña animación.
- **Tienes libertad para cambiar los productos** (nombres, precios, cantidad, categorías), siempre que encajen con una tienda de impresión 3D y usen esas categorías. Como referencia, el diseño tiene estos 13:
  - Astronauta Orbit – Coleccionables – 31,90 €
  - Robot N-01 – Coleccionables – 39,90 €
  - Calaveras Pop – Halloween – 28,50 €
  - Villa Fantasma – Halloween – 46,90 €
  - Colección Mini Pop – Coleccionables – 24,90 €
  - Jarrón Twist – Decoración – 36,00 €
  - Set Wave – Hogar – 42,50 €
  - Jarrón Helix – Decoración – 29,90 €
  - Bosque de Invierno – Navidad – 34,90 €
  - Lámpara Jack – Halloween – 26,90 €
  - Guardianes Blue – Coleccionables – 32,50 €
  - Araña Neon – Halloween – 21,90 €
  - Dragón Orbe Rubí – Coleccionables – 42,90 €

### 5.4 Banner "La imprimimos para ti"
- Caja morada grande (con margen a los lados, no de borde a borde).
- Izquierda: eyebrow con punto lima "¿NO ENCUENTRAS TU IDEA?" y título grande blanco "**La imprimimos para ti.**"
- Derecha: texto blanco "Sube tu modelo en el simulador o cuéntanos lo que imaginas." Con dos enlaces: Simulador y Contacto.

### 5.5 Pie de página (el común).

---

## 6. PÁGINA CÓMO SE HACE

### 6.1 Hero oscuro
- Fondo negro.
- Eyebrow con punto morado: "ASÍ TRABAJAMOS".
- Título enorme: "**De una idea**" en blanco y debajo "***a algo real.***" en cursiva Fraunces color lima.
- Texto gris: "Cinco pasos sencillos desde tu idea hasta la pieza final."

### 6.2 Los 5 pasos
Fondo crema. Cada paso es una fila separada por una línea fina horizontal y tiene 3 partes:
- **Izquierda:** número monoespaciado pequeño morado (01, 02…).
- **Centro:** "Paso 01" (morado, pequeño), título grande y texto gris.
- **Derecha:** caja rectangular gris claro `#E7E6E1` con una **ilustración hecha con CSS o SVG**: dos anillos gruesos que se cruzan, uno morado y otro lima, con un cuadradito negro en el centro que lleva un texto blanco monoespaciado. Haz que los anillos se muevan suavemente.

Pasos:
1. **Elige modelo** – "Elige tu idea en el simulador, escoge uno de la tienda o envíanos tu propuesta. Si no tienes modelo, te ayudamos a elegirlo." – texto del cuadradito: **STL**
2. **Escoge material y acabado** – "Selecciona el material (PLA, PETG, resina…), el color y el tamaño. Puedes usar el simulador para ver el precio al instante." – **PLA**
3. **Revisamos tu diseño** – "Comprobamos que el modelo se pueda imprimir bien y te avisamos si hay que ajustar alguna parte de tu pieza." – **OK** (aquí la forma morada es un rombo en vez de un anillo)
4. **Imprimimos tu pieza** – "Preparamos la impresora y fabricamos tu pieza capa a capa, con control de calidad en cada trabajo." – **0.2** (aquí el anillo lima es solo una línea fina)
5. **Acabado y envío** – "Retiramos soportes, pulimos si hace falta y te la enviamos a casa bien embalada." – **→**

### 6.3 Cita
- Bloque de fondo lima, texto centrado.
- Arriba, unas comillas grandes "“" en morado.
- Frase grande en negro, en dos líneas: "Cada objeto empieza como una línea. / Nosotros imprimimos todas las demás."

### 6.4 Pie de página (el común).

---

## 7. PÁGINA CONTACTO

Pantalla dividida en dos (en móvil, una encima de otra):

### Izquierda (≈ 45%) – fondo morado `#8B5CF6`
- Eyebrow con punto lima: "HABLEMOS DE TU IDEA".
- Título enorme en tres líneas: "**¿Qué**" / "**quieres**" en blanco y "***imaginar?***" en cursiva Fraunces color lima.
- Texto blanco: "Cuéntanos qué tienes en mente. Si puedes imaginarlo, seguramente podamos imprimirlo."
- Línea fina blanca semitransparente.
- Datos (etiqueta monoespaciada pequeña + dato en blanco):
  - EMAIL: hola@imagineandprint.es (enlace `mailto:`)
  - HORARIO: Lun — Vie / 09:00 — 18:00
  - TALLER: Madrid, España (al lado del horario, en dos columnas)

### Derecha (≈ 55%) – fondo blanco
- Arriba: "01" morado pequeño a la izquierda y el título "**Cuéntanos tu proyecto**" a la derecha, con una línea debajo.
- Formulario con campos **solo con línea inferior** (sin cajas), etiquetas monoespaciadas pequeñas en mayúsculas encima:
  - NOMBRE ("Tu nombre") y EMAIL ("tu@email.com"), en dos columnas.
  - ASUNTO ("¿En qué podemos ayudarte?").
  - MENSAJE: textarea alto ("Háblanos de tu idea, medidas, acabados...").
- Caja con **borde discontinuo** para subir archivos: "**Adjuntar archivo 3D**" y debajo, en monoespaciado pequeño: "STL, OBJ, 3MF O ZIP — MÁXIMO 20 MB". Al elegir un archivo, muestra su nombre. Comprueba la extensión y el tamaño y muestra un error si no son válidos.
- Botón negro de ancho completo: "**Enviar mensaje →**".
- Validación con JavaScript (campos obligatorios y email válido) y, al enviar, un mensaje de confirmación en la página (no hace falta un servidor real).

### Pie de página (el común).

---

## 8. RESPONSIVE A DETALLE

El proyecto se va a evaluar revisando con detalle el responsive, así que cuida especialmente estos puntos:
- Puntos de corte (breakpoints) mínimos: **1200px**, **992px**, **768px** y **480px**. Diseña pensando primero en móvil (mobile first) o, si ya hay CSS hecho, sigue el enfoque que ya tenga.
- Ningún elemento puede provocar **scroll horizontal** en móvil (cuidado con la palabra "SHOP", la franja de la marquesina y las formas 3D).
- Los títulos enormes se escalan con `clamp()` para que no se corten ni se salgan de la pantalla.
- Las cuadrículas de productos pasan de 4 a 2 y luego a 1 columna. Los bloques divididos (Créalo, Simulador, Contacto) se apilan uno encima del otro.
- El menú pasa a hamburguesa, y el carrito ocupa el 100% del ancho en móvil.
- Los botones y los enlaces tienen un área táctil de **al menos 44 × 44 px** en móvil.
- Las imágenes usan `max-width: 100%` y `object-fit: cover` para no deformarse.
- Los formularios y los controles del simulador se pueden usar con el dedo sin problemas. En móvil, el visor 3D va arriba y el panel de opciones debajo.
- Las tablas o filas de filtros que no quepan se pueden desplazar horizontalmente dentro de su caja, sin mover la página.

---

## 9. RÚBRICA DE EVALUACIÓN (obligatoria)

El proyecto se va a corregir con esta rúbrica, así que **tienes que cumplir todos los puntos**. Esto va **antes** de empezar a programar las páginas, y luego se mantiene actualizado durante todo el trabajo.

### 9.1 GIT (5 puntos): trabajar el proyecto con Git usando `.gitignore` y `.gitattributes`
1. Comprueba si el proyecto ya es un repositorio Git. Si no lo es, ejecuta `git init`.
2. Crea un archivo **`.gitignore`** en la raíz con comentarios en español que expliquen cada línea. Que incluya, como mínimo: archivos del sistema (`.DS_Store`, `Thumbs.db`, `desktop.ini`), carpetas de dependencias (`node_modules/`), registros (`*.log`), archivos de entorno (`.env`) y archivos temporales del editor (`*.swp`, `.vscode/` salvo que haya configuración que convenga compartir).
3. Crea un archivo **`.gitattributes`** en la raíz con comentarios que normalice los saltos de línea (`* text=auto eol=lf`), marque como texto `*.html`, `*.css`, `*.js` y `*.md`, y marque como binarios las imágenes (`*.png`, `*.jpg`, `*.jpeg`, `*.webp`, `*.gif`, `*.ico`), los PDF y los archivos 3D (`*.stl`, `*.obj`, `*.3mf`).
4. Haz un **commit** al terminar cada fase (preparación, componentes comunes, cada página, revisión final), con mensajes claros en español. Ejemplo: `feat: añade página de la tienda con filtros por categoría`. Usa prefijos como `feat:`, `fix:`, `style:` y `docs:`.
5. **No hagas `git push`** ni conectes repositorios remotos sin preguntarme.

### 9.2 PLAN (4 puntos): un archivo Markdown que guarde todo el historial del proyecto
Crea **`PLAN.md`** en la raíz con:
- **Objetivo** del proyecto y resumen de lo que hay que construir.
- **Plan por fases**, con una lista de tareas marcables (`- [ ]` / `- [x]`) para cada fase y página.
- **Historial / bitácora**: cada vez que termines una fase, añade una entrada con la fecha, lo que se ha hecho, los archivos modificados, las decisiones que se han tomado (por ejemplo, la fórmula del precio o los productos elegidos), los problemas encontrados y cómo se han resuelto.
- Ve actualizándolo **durante todo el proyecto**, no solo al final. Tiene que quedar como el diario completo del trabajo.

### 9.3 AGENTS (3 puntos): archivos Markdown con la definición de los agentes que han trabajado en el proyecto
1. Crea **`AGENTS.md`** en la raíz con las reglas generales del proyecto para cualquier agente de IA: descripción del proyecto, estructura de carpetas, tecnologías, normas (no crear CSS/JS nuevos, comentarios en español, responsive…) y la lista de agentes con un enlace a cada uno.
2. Crea un archivo Markdown por cada agente en la carpeta de agentes de OpenCode (`.opencode/agent/`, o la que indique la documentación de tu versión de OpenCode), con su cabecera de configuración (descripción y modo `subagent`) y, debajo, su rol, sus responsabilidades, los archivos que puede tocar y las reglas que debe seguir. Como mínimo:
   - **`maquetador.md`** – estructura HTML semántica y estilos CSS de las páginas.
   - **`simulador-3d.md`** – especialista en Three.js, encargado del visor 3D, las opciones y el cálculo del precio.
   - **`interactividad.md`** – JavaScript del carrito, los filtros, el formulario y las animaciones.
   - **`revisor.md`** – revisa el responsive, la accesibilidad, los enlaces y la calidad del código, sin modificar archivos.
3. En `PLAN.md`, indica qué agente ha trabajado en cada fase.

### 9.4 SKILLS (2 puntos): archivos Markdown con la definición de los ajustes que se tienen que hacer en el proyecto
Crea skills en la carpeta de skills de OpenCode (`.opencode/skill/<nombre>/SKILL.md`, o la que indique la documentación de tu versión), cada una con su cabecera (`name` y `description`) y, debajo, instrucciones paso a paso y una lista de comprobación. Como mínimo:
- **`responsive`** – breakpoints, reglas y lista de comprobación del apartado 8.
- **`sistema-diseno`** – colores, tipografías, eyebrows, botones y tarjetas del apartado 1, para que cualquier cambio respete el diseño.
- **`estilo-codigo`** – normas de código: indentación, nombres de clases, comentarios en español y la regla de no crear CSS/JS nuevos.
- **`accesibilidad`** – textos alternativos en imágenes, contraste, `aria-label` en los botones con icono, foco visible y navegación con teclado.
- **`git-commits`** – cómo y cuándo hacer commits y el formato de los mensajes.

### 9.5 ARCHIVO README: un archivo Markdown con la documentación del proyecto
Crea **`README.md`** en la raíz, bien formateado (títulos, listas, tablas y bloques de código), con:
1. **Título y descripción** del proyecto IMAGINE&PRINT.
2. **Capturas de pantalla:** deja preparados los huecos con su texto alternativo, por ejemplo `![Página de inicio](ruta/a/la/captura.png)`, y avísame de que tengo que añadir las capturas.
3. **Funcionalidades** principales: simulador 3D con giro de 360° y todas sus opciones, tienda con filtros, carrito con localStorage, formulario con validación y diseño responsive.
4. **Tecnologías** usadas (HTML5, CSS3, JavaScript, Three.js por CDN, Google Fonts).
5. **Estructura de carpetas y archivos**, en un árbol dentro de un bloque de código, explicando para qué sirve cada archivo.
6. **Cómo abrir o ejecutar el proyecto**, paso a paso (por ejemplo, con la extensión Live Server de VS Code, porque Three.js con `import` necesita un servidor local).
7. **Páginas** de la web y una breve descripción de cada una.
8. **Sistema de diseño:** tabla de colores con sus códigos y las tipografías.
9. **Cálculo del precio del simulador**, explicado de forma sencilla.
10. **Uso de IA en el proyecto:** que se ha hecho con OpenCode y enlaces a `PLAN.md`, `AGENTS.md` y las skills.
11. **Autoría** (deja un hueco para mi nombre) y año 2026.

---

## 10. COMPROBACIÓN FINAL

Cuando termines todo:
1. Revisa que **no hayas creado ningún archivo CSS ni JS nuevo** (los archivos de documentación y de Git del apartado 9 sí son obligatorios).
2. Revisa que estén todos los archivos de la rúbrica: `.gitignore`, `.gitattributes`, `PLAN.md` (con el historial completo), `AGENTS.md`, los archivos de agentes, las skills y `README.md`. Confirma también que hay commits hechos.
3. Recorre la lista de comprobación de la skill `responsive` página por página.
4. Revisa que todos los enlaces del menú, los botones y el pie de página lleven a la página correcta.
5. Comprueba que el carrito funcione en todas las páginas y que se mantenga al cambiar de página.
6. Comprueba que el simulador gire 360°, haga zoom y que todas las opciones cambien el modelo y el precio.
7. Revisa la versión móvil de cada página.
8. Haz el último commit, actualiza `PLAN.md` y dame un resumen de lo que has hecho, en qué archivo está cada cosa y qué imágenes faltan por añadir.

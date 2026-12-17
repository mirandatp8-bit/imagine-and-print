# IMAGINE&PRINT — Tienda de impresión 3D

**IMAGINE&PRINT** es una tienda web de objetos impresos en 3D: figuras coleccionables, decoración, hogar, piezas de temporada (Navidad y Halloween) y oficina. El usuario puede comprar piezas del catálogo o **crear la suya** en un simulador 3D con precio en tiempo real.

El proyecto está construido solo con **HTML5, CSS3 y JavaScript** (sin frameworks), con un único archivo de estilos (`css/main.css`) y un único archivo de JavaScript (`js/main.js`). Three.js se carga desde CDN.

## Capturas de pantalla

> ⚠️ **Pendiente de añadir por tu parte:** haz capturas de cada página y colócalas en la carpeta `capturas/` con los nombres indicados. Los huecos de abajo ya tienen el texto alternativo preparado.

![Página de inicio](capturas/inicio.png)

![Página de la tienda con filtros](capturas/tienda.png)

![Simulador 3D con el panel de opciones](capturas/simulador.png)

![Página de contacto](capturas/contacto.png)

## Funcionalidades

- **Simulador 3D** con Three.js: la pieza se gira 360° arrastrando, tiene zoom con la rueda, auto-rotación desactivable, modo malla (wireframe) y reinicio de vista.
  - 8 bloques de opciones: **modelo** (incluida subida de archivo `.STL` propio), **material** (PLA, PETG, Resina), **color** (8 colores con halo luminoso), **tamaño** (5–30 cm), **calidad de impresión**, **relleno** (10–100 %), **acabado** (mate, brillo, metalizado) y **extras** (peana, pintado a mano y texto grabado).
  - El precio se calcula y se anima **en tiempo real** con cada cambio (ver [Cálculo del precio](#cálculo-del-precio-del-simulador)).
  - Botón «Añadir al carrito» que guarda la configuración completa elegida.
- **Tienda** con 26 productos: hero lima, 5 tarjetas de temática que filtran al pulsarlas, filtros por categoría con contador en directo y catálogo con buscador de categorías (Coleccionables, Decoración, Hogar, Navidad, Halloween y Oficina).
- **Inicio** con los productos destacados («Los favoritos», generados desde el mismo catálogo), marquesina lima, bloque «Créalo» y resumen del proceso.
- **Carrito lateral** común a todas las páginas: contador en la cabecera, cantidades, eliminar líneas, total estimado y **persistencia con `localStorage`** (el carrito se conserva al cambiar de página y al recargar).
- **Formulario de contacto** con validación campo a campo (nombre, email, asunto y mensaje), subida de archivo 3D (`.STL`, `.OBJ`, `.3MF`, `.ZIP`, máx. 20 MB) y mensaje de confirmación en la página.
- **Diseño responsive** (móvil primero en lo que revisa la rúbrica): breakpoints 1200/992/768/480, menú hamburguesa, rejillas 4 → 2 → 1, áreas táctiles ≥44px y sin scroll horizontal.
- **Puntero personalizado interactivo**: punto y anillo que reacciona sobre enlaces, botones y controles, con chispas de colores (solo con ratón; desactivado en táctil y con `prefers-reduced-motion`).

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica de las 5 páginas |
| CSS3 | Sistema de diseño, responsive y animaciones (único archivo) |
| JavaScript | Carrito, filtros, formulario, animaciones y puntero (único archivo) |
| [Three.js](https://threejs.org) (CDN, vía *importmap*) | Visor 3D del simulador: OrbitControls y STLLoader |
| Google Fonts | Manrope, Fraunces (cursiva) y JetBrains Mono |
| Git | Control de versiones del proyecto |

## Instrucciones: cómo abrir o ejecutar el proyecto

El simulador carga Three.js como módulos (`import`) desde CDN, por lo que conviene abrir el proyecto desde un **servidor local** (al abrir el archivo con doble clic puede fallar el visor 3D; el resto de páginas sí funcionarían).

**Opción 1 — Extensión Live Server (VS Code):**

1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión **Live Server**.
3. Pulsa «Go Live» (abajo a la derecha) o clic derecho sobre `index.html` → «Open with Live Server».

**Opción 2 — Servidor con cualquier herramienta:**

```bash
# Con Python (si lo tienes instalado)
python -m http.server 8000

# …o con Node.js, sin instalar nada
npx serve .
```

Después abre `http://localhost:8000` (o el puerto que indique la herramienta) en tu navegador. Necesitas conexión a internet la primera vez para cargar Three.js y las fuentes de Google.

## Páginas de la web

| Página | Descripción |
|---|---|
| `index.html` — Inicio | Hero «Dale forma a lo imposible», marquesina, productos destacados, bloque «Créalo» con formas CSS y resumen de los 5 pasos |
| `simulador.html` — Simulador 3D | Visor 3D con las 8 opciones de configuración, precio en tiempo real y subida de STL |
| `tienda.html` — Tienda | Hero lima, temáticas filtrantes, filtros por categoría con contador y 26 productos |
| `como-se-hace.html` — Cómo se hace | El proceso en 5 pasos con ilustraciones CSS animadas y cita de cierre |
| `contacto.html` — Contacto | Datos de contacto y formulario con validación y adjuntar archivo 3D |

## Estructura de carpetas y archivos

```text
imagine-and-print/
├── index.html                 → Página de inicio
├── tienda.html                → Tienda con filtros y catálogo
├── simulador.html             → Simulador 3D (importmap de Three.js)
├── como-se-hace.html          → El proceso en 5 pasos
├── contacto.html              → Formulario de contacto
├── css/
│   └── main.css               → Único CSS: variables, componentes y páginas
├── js/
│   └── main.js                → Único JS: productos, carrito, tienda, simulador y contacto
├── images/                    → 32 imágenes (26 productos + hero + 5 categorías)
├── instrucciones-web.md       → Especificación original (apartados 1–10)
├── PLAN.md                    → Plan por fases, decisiones e historial/bitácora
├── AGENTS.md                  → Reglas para agentes de IA (+ enlaces a cada agente)
├── README.md                  → Este archivo
├── .opencode/
│   ├── agents/                → maquetador, simulador-3d, interactividad, revisor
│   └── skills/                → responsive, sistema-diseno, estilo-codigo,
│                                accesibilidad y git-commits (SKILL.md)
├── .gitignore                 → Archivos que Git no versiona
└── .gitattributes             → Finales de línea LF y binarios (imágenes, 3D…)
```

### Qué hay en cada archivo de código

| Archivo | Secciones |
|---|---|
| `css/main.css` | 1 Común (variables, reset, puntero, cabecera, carrito, tarjetas, pie) · 2 Inicio · 3 Tienda · 4 Contacto · 5 Cómo se hace · 6 Simulador 3D · 7 Responsive |
| `js/main.js` | 1 Productos (`PRODUCTS`) · 2 Utilidades y puntero · 3 Carrito (`localStorage`) · 4 Menú móvil · 5 Animaciones · 6 Destacados · 7 Tienda y filtros · 8 Simulador 3D (Three.js) · 9 Contacto |

Las 26 imágenes de producto están en `images/` (`astronauta-orbit.png`, `robot-n01.png`, …). Si alguna no cargase, el JS muestra automáticamente un *placeholder* de color sin romper la tarjeta.

## Sistema de diseño

### Colores

| Color | Código | Uso principal |
|---|---|---|
| Lima | `#D7FF3F` | Acentos, botones lima, contador del carrito |
| Morado | `#8B5CF6` | Marca (`&` del logo), enlaces, foco, detalles |
| Casi negro | `#161616` | Textos, botones oscuros, secciones oscuras, pie |
| Crema | `#F4F3EF` | Fondo general y cabecera |
| Gris claro | `#E7E6E1` | Píldora del menú, fondos suaves |
| Gris simulador | `#DEDDD8` | Fondo de la página del simulador |
| Blanco | `#FFFFFF` | Panel del simulador, tarjetas, menú activo |
| Coral | `#FF7A59` | Acentos y etiquetas secundarios |
| Cian | `#5CE1E6` | Acentos y etiquetas secundarios |

### Tipografías

| Fuente | Uso |
|---|---|
| **Manrope** | Texto general y titulares |
| **Fraunces** (cursiva) | Palabras destacadas en los títulos («lo imposible», «Créalo»…) |
| **JetBrains Mono** | Etiquetas en mayúsculas, precios y contadores |

## Cálculo del precio del simulador

El precio se recalcula solo cada vez que cambia una opción:

```
precio = base(modelo) × factor(tamaño) × material × calidad × calibración
       + extra por relleno + extras elegidos
```

- **Base por modelo:** de 11 € (Esfera, Pirámide) a 16 € (Nudo, archivo propio).
- **Factor de tamaño:** `(altura en cm / 18) ^ 1,6` — al crecer la altura, el volumen (y el material) crece más deprisa.
- **Material:** PLA ×1,0 · PETG ×1,2 · Resina ×1,6.
- **Calidad:** Rápida ×0,9 · Estándar ×1,0 · Detalle ×1,3.
- **Calibración:** ×1,6952 sobre el producto anterior.
- **Relleno:** de 0 € (10 %) a 6 € (100 %).
- **Extras:** peana +3 €, pintado a mano +8 €, texto grabado +4 € (solo si hay texto).

Con la configuración por defecto (Figura orgánica, PLA, 18 cm, Estándar, 20 %, mate, sin extras): (14 × 1 × 1 × 1 × 1,6952) + 0,67 ≈ **24,40 €**. La fórmula completa está comentada en la sección 8 de `js/main.js`.

## Uso de IA en el proyecto

La web se ha construido y revisado con **OpenCode**, trabajando por fases con agentes especializados y skills reutilizables:

- **[PLAN.md](PLAN.md)** — objetivo, plan por fases marcable, decisiones (fórmula de precio, productos, imágenes) y bitácora completa del trabajo, con el agente responsable de cada fase.
- **[AGENTS.md](AGENTS.md)** — reglas generales del proyecto para cualquier agente de IA y enlaces a los 4 agentes definidos en [`.opencode/agents/`](.opencode/agents/): `maquetador` (HTML/CSS), `simulador-3d` (Three.js), `interactividad` (JS) y `revisor` (solo lectura).
- **[Skills](.opencode/skills/)** — instrucciones paso a paso reutilizables: `responsive`, `sistema-diseno`, `estilo-codigo`, `accesibilidad` y `git-commits`, en `.opencode/skills/<nombre>/SKILL.md`.

## Autoría

**Autoría:** [Tu nombre y apellidos] — 2026 · Proyecto PEC06 (impresión 3D).

> IMAGINE&PRINT es una tienda ficticia creada con fines educativos: el carrito y el formulario son demostrativos y no procesan pedidos reales.

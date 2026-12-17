# AGENTS.md — Agentes de IA del proyecto IMAGINE&PRINT

Este archivo resume el proyecto y las reglas que debe cumplir **cualquier agente de IA** (incluido OpenCode) que trabaje en esta web. La definición detallada de cada agente está enlazada al final.

## Descripción del proyecto

**IMAGINE&PRINT** es una tienda web de impresión 3D ficticia con 5 páginas: Inicio, Tienda (con filtros por categoría), Simulador 3D interactivo (Three.js), Cómo se hace y Contacto. Incluye carrito lateral persistente con `localStorage`, diseño responsive y un puntero personalizado interactivo.

## Estructura del proyecto

```text
imagine-and-print/
├── index.html              → Inicio: hero, destacados, bloque "Créalo", 5 pasos
├── tienda.html             → Tienda: temáticas, filtros y catálogo (26 productos)
├── simulador.html          → Simulador 3D: visor Three.js y panel de opciones
├── como-se-hace.html       → Cómo se hace: el proceso en 5 pasos
├── contacto.html           → Contacto: formulario con subida de archivo 3D
├── css/
│   └── main.css            → ÚNICO CSS de todo el proyecto
├── js/
│   └── main.js             → ÚNICO JS de todo el proyecto
├── images/                 → 32 imágenes (26 productos + hero + 5 categorías)
├── instrucciones-web.md    → Especificación original del proyecto (no borrar)
├── PLAN.md                 → Plan por fases e historial/bitácora del trabajo
├── AGENTS.md               → Este archivo: reglas generales y agentes
├── README.md               → Documentación del proyecto
├── .opencode/
│   ├── agents/             → Un archivo Markdown por agente de IA
│   └── skills/             → Skills (responsive, diseño, estilo, git…)
├── .gitignore              → Archivos que Git no versiona
└── .gitattributes          → Tratamiento de texto/binario y finales de línea
```

## Tecnologías

- HTML5 semántico, CSS3 y JavaScript (ES) **sin frameworks** (nada de React, Tailwind ni Bootstrap).
- Three.js y sus addons (OrbitControls, STLLoader) cargados desde CDN con *importmap* en `simulador.html`.
- Google Fonts: Manrope, Fraunces (cursiva) y JetBrains Mono.
- Git para el control de versiones (sin `git push` sin permiso expreso del usuario).

## Normas obligatorias para cualquier agente

1. **No crear archivos CSS ni JS nuevos.** Todo el CSS va en `css/main.css` y todo el JavaScript en `js/main.js`. Excepción: los archivos de documentación y Git que pide la rúbrica (`.gitignore`, `.gitattributes`, `README.md`, `PLAN.md`, `AGENTS.md`, agentes y skills).
2. **No borrar `instrucciones-web.md`** ni mover o renombrar archivos/carpetas existentes.
3. **Comentarios en español** en HTML, CSS y JS, y código organizado en secciones numeradas.
4. **Respetar la estructura y los nombres existentes** (clases, IDs y funciones ya definidas); antes de cambiar algo, buscar dónde se usa.
5. **Responsive** según el apartado 8 de las instrucciones y la skill `responsive`: breakpoints 1200 / 992 / 768 / 480, sin scroll horizontal, áreas táctiles ≥ 44 × 44 px en móvil y títulos con `clamp()`.
6. **Accesibilidad:** textos alternativos, `aria-label` en botones con solo icono, `aria-pressed` en botones de alternancia/filtros, foco visible y soporte de `prefers-reduced-motion` (ver skill `accesibilidad`).
7. **Sistema de diseño:** usar las variables CSS de `:root` y los componentes existentes (ver skill `sistema-diseno`), no inventar colores ni estilos sueltos.
8. **Git:** commits al terminar cada fase con mensajes en español y prefijos `feat:`, `fix:`, `style:` o `docs:`; **no hacer `git push` ni conectar remotos sin preguntar al usuario** (ver skill `git-commits`).
9. **Actualizar `PLAN.md`** al terminar cada fase (bitácora con fecha, archivos, decisiones y problemas resueltos) e indicar qué agente ha trabajado.
10. Si una imagen necesaria no existe, usar un placeholder con fondo de color y un comentario HTML; no inventar rutas de archivos que no existan.

## Agentes definidos

Cada agente tiene su propio archivo en `.opencode/agents/` con cabecera de configuración (`description` y `mode: subagent`) y su rol detallado:

| Agente | Archivo | Rol |
|---|---|---|
| Maquetador | [.opencode/agents/maquetador.md](.opencode/agents/maquetador.md) | Estructura HTML semántica y estilos CSS de las páginas |
| Simulador 3D | [.opencode/agents/simulador-3d.md](.opencode/agents/simulador-3d.md) | Three.js: visor, opciones de configuración y cálculo del precio |
| Interactividad | [.opencode/agents/interactividad.md](.opencode/agents/interactividad.md) | JavaScript: carrito, filtros, formulario, animaciones y puntero |
| Revisor | [.opencode/agents/revisor.md](.opencode/agents/revisor.md) | Revisión responsive, accesibilidad, enlaces y calidad (solo lectura) |

## Skills definidas

En `.opencode/skills/<nombre>/SKILL.md`, para reutilizar las normas del proyecto:

| Skill | Archivo | Para qué |
|---|---|---|
| Responsive | [.opencode/skills/responsive/SKILL.md](.opencode/skills/responsive/SKILL.md) | Breakpoints y lista de comprobación del apartado 8 |
| Sistema de diseño | [.opencode/skills/sistema-diseno/SKILL.md](.opencode/skills/sistema-diseno/SKILL.md) | Colores, tipografías, botones y tarjetas (apartado 1) |
| Estilo de código | [.opencode/skills/estilo-codigo/SKILL.md](.opencode/skills/estilo-codigo/SKILL.md) | Indentación, nombres y comentarios |
| Accesibilidad | [.opencode/skills/accesibilidad/SKILL.md](.opencode/skills/accesibilidad/SKILL.md) | Textos alternativos, foco, teclado y contraste |
| Git commits | [.opencode/skills/git-commits/SKILL.md](.opencode/skills/git-commits/SKILL.md) | Cómo y cuándo hacer commits |

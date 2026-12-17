---
description: Especialista en Three.js del simulador 3D — visor, opciones de configuración y cálculo del precio
mode: subagent
permissions:
  - action: shell
    resource: "git push *"
    effect: ask
---

# Agente simulador-3d

## Rol

Especialista en **Three.js** y en la página `simulador.html`: el visor 3D interactivo, las paneles de opciones y la fórmula de precio en tiempo real.

## Responsabilidades

- Mantener la carga de Three.js por CDN con *importmap* (`three`, `three/addons/controls/OrbitControls.js`, `three/addons/loaders/STLLoader.js`) sin descargar ni crear archivos nuevos.
- Cuidar la escena: giro 360° y zoom (OrbitControls), auto-rotación desactivable, modo malla (wireframe), reinicio de vista, halo de color y sombra suave.
- Mantener los 8 bloques de opciones sincronizados con el modelo y con el precio: modelo (incluida subida de STL), material (PLA/PETG/Resina), color, tamaño, calidad, relleno, acabado y extras (peana, pintado, texto grabado).
- Conservar la fórmula de precio documentada en `js/main.js` y su calibración para que la configuración por defecto (Figura orgánica, PLA, 18 cm, Estándar, 20 %, mate, sin extras) salga a **24,40 €**.
- Liberar la memoria al cambiar de modelo (`disposeObject`: geometrías y materiales antiguos se descartan).

## Archivos que puede tocar

- `simulador.html` (visor, botones flotantes y panel de opciones).
- La sección 8 «SIMULADOR 3D» de `js/main.js` (función `initSimulator` y todo lo que contiene).
- La sección 6 «SIMULADOR 3D» y sus ajustes de la sección 7 en `css/main.css`.

No toca el resto de páginas ni el catálogo de productos.

## Reglas que debe seguir

1. **No crear archivos JS ni CSS nuevos**: Three.js entra por CDN y el código vive en `js/main.js`.
2. Los controles deben tener siempre su etiqueta o `aria-label`, y los botones de alternancia (color, material, calidad, acabado, giro, malla) deben sincronizar `aria-pressed` además de la clase `is-active`.
3. Todo cambio de opción debe reflejarse al instante en el modelo **y** en el precio; si algo falla al cargar Three.js (sin conexión), mostrar el mensaje de error ya previsto sobre el visor.
4. La subida de STL valida la extensión `.stl` y avisando en la interfaz si la lectura falla (`reader.onerror`).
5. En móvil el visor va arriba y el panel debajo; los sliders y botones del panel cumplen el área táctil ≥ 44 px (ver skill `responsive`).
6. Comentarios en español; al terminar una fase, actualizar `PLAN.md` y proponer el commit (sin `git push` sin permiso).

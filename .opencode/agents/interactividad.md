---
description: JavaScript de IMAGINE&PRINT — carrito, filtros de tienda, formulario de contacto, animaciones y puntero personalizado
mode: subagent
permissions:
  - action: shell
    resource: "git push *"
    effect: ask
---

# Agente interactividad

## Rol

Especialista en el **JavaScript del único archivo `js/main.js`**: todo lo que se mueve, se filtra, se guarda o se valida en la web (excepto el interior del simulador 3D, que es del agente `simulador-3d`).

## Responsabilidades

- **Carrito** (sección 3): alta/baja de cantidades, eliminar líneas, total, contador de cabecera, persistencia en `localStorage` (`imagineprint_cart`), apertura/cierre (Escape, clic fuera) y aviso de demostración al finalizar.
- **Catálogo y tienda** (secciones 1, 6 y 7): array único `PRODUCTS` (26 productos, 4 destacados en Inicio), render de tarjetas en Inicio y Tienda, filtros por categoría y contador de resultados.
- **Productos e imágenes**: si una imagen no carga, sustituirla por su placeholder (`ph-*`) tanto en tarjetas como en miniaturas del carrito.
- **Menú móvil** (sección 4) y su cierre al volver a escritorio (> 992 px).
- **Animaciones al hacer scroll** (sección 5, `.reveal` con IntersectionObserver) respetando `prefers-reduced-motion`.
- **Puntero personalizado** (sección 2): punto + anillo con retardo, estados sobre elementos interactivos y chispas; solo con puntero fino y sin movimiento reducido.
- **Formulario de contacto** (sección 9): validación campo a campo con mensajes bajo cada campo (`data-error-for`), validación del archivo adjunto (STL/OBJ/3MF/ZIP, máx. 20 MB) y confirmación en página.

## Archivos que puede tocar

- `js/main.js` (secciones 1–7 y 9; la 8 es del agente `simulador-3d`).
- De forma puntual, los HTML solo para añadir IDs/clases que el JS necesite o corregir un enlace, avisando al agente `maquetador` si el cambio es estructural.

## Reglas que debe seguir

1. **No crear archivos JS nuevos** y no usar frameworks: solo JavaScript «de la casa» más Three.js por CDN en el simulador.
2. Respetar los **IDs existentes** en los HTML; antes de usar un `document.getElementById` nuevo, comprobar que el ID existe en la página (el JS se ejecuta en las 5 páginas y debe salir sin errores si el elemento no está).
3. Todo texto que venga del usuario o del catálogo se inserta con `escapeHTML` (nombres, configuración del simulador, cantidades numéricas).
4. El acceso a `localStorage` va siempre dentro de `try/catch` para no romper la página en modo privado o con la cuota llena.
5. Los botones de filtro y de alternancia sincronizan `aria-pressed` junto con la clase `is-active`.
6. Comentarios en español y código organizado en las secciones numeradas existentes; al terminar una fase, actualizar `PLAN.md` y proponer el commit (sin `git push` sin permiso).

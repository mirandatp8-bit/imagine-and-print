---
name: sistema-diseno
description: Sistema de diseño de IMAGINE&PRINT (apartado 1): colores, tipografías, eyebrows, botones y tarjetas. Úsala antes de crear o modificar cualquier estilo para no romper la identidad visual.
---

# Skill sistema de diseño — IMAGINE&PRINT

Todo cambio visual debe salir de las **variables de `:root`** en `css/main.css` (sección 1.1) y de los componentes ya definidos en la sección 1.3. No inventes colores, sombras ni radios nuevos sueltos.

## Colores (variables en `:root`)

| Variable | Código | Uso |
|---|---|---|
| `--lima` | `#D7FF3F` | Acentos, botones lima, detalles del hero oscuro |
| `--morado` | `#8B5CF6` | Marca: `&` del logo, punto de los eyebrows, enlaces y foco |
| `--negro` | `#161616` | Textos, botones oscuros, secciones oscuras y pie |
| `--crema` | `#F4F3EF` | Fondo general del sitio y de la cabecera |
| `--gris-claro` | `#E7E6E1` | Píldora del menú, fondos suaves |
| `--gris-simulador` | `#DEDDD8` | Fondo de la página del simulador |
| `--blanco` | `#FFFFFF` | Panel del simulador, tarjetas y botón activo del menú |
| `--coral` | `#FF7A59` | Etiquetas y acentos secundarios |
| `--cian` | `#5CE1E6` | Etiquetas y acentos secundarios |

Regla práctica: si un color nuevo «se parece» a uno de la tabla, usa la variable. Los únicos colores fuera de `:root` admitidos son los fondos `ph-1…ph-26` y degradados de respaldo de imágenes.

## Tipografías (Google Fonts)

| Familia | Variable | Uso |
|---|---|---|
| Manrope | `--font-sans` | Texto general y titulares (pesos 400–800) |
| Fraunces (solo cursiva 500) | `--font-serif` | Palabras destacadas en cursiva (`.italic-accent`) |
| JetBrains Mono | `--font-mono` | Etiquetas cortas en mayúsculas, precios y contadores |

Las 5 páginas deben cargar **exactamente la misma URL** de fuentes (Manrope 400/500/600/700/800, Fraunces cursiva 500, JetBrains Mono 400/700). Cuidado con no cambiar los pesos entre páginas.

## Componentes existentes (no reinventar)

- **Eyebrow** (`.eyebrow`): punto morado + texto mono en mayúsculas. Variantes: `.is-lima` (punto lima) y `.is-light` (texto claro, para fondos oscuros). En fondos oscuros usar siempre ambas.
- **Botones**: base `.btn` (rectangular, sin radio) + variantes `.btn-lima`, `.btn-dark`, `.btn-outline-light`; píldora oscura `.header-contact` en la cabecera; `.arrow-link` y `.banner-link` para enlaces con flecha y subrayado.
- **Logo**: texto `IMAGINE<span class="amp">&</span>PRINT` con la `&` en morado; nunca una imagen.
- **Tarjetas de producto** (`.product-card`): foto 5:6, etiqueta de categoría (`.tag-lima/.tag-morado/.tag-coral/.tag-cian`), botón redondo de añadir (44px) y precio; el *hover* hace zoom suave a la imagen.
- **Tarjetas de categoría** (`.category-card`): foto de fondo a sangre completa, capa oscura inferior, número, subtítulo y flecha.
- **Cabecera**: logo izquierda, menú en píldora gris al centro (enlace activo con fondo blanco), bolsa del carrito con contador lima y botón «Contacto» a la derecha.

## Lista de comprobación

- [ ] ¿El color que necesito ya existe como variable? Úsala en vez de escribir el hexadecimal.
- [ ] ¿Estoy reutilizando un componente existente (botón, eyebrow, tarjeta) o creando uno casi igual? Si es lo segundo, replantéalo.
- [ ] ¿El texto nuevo necesita destacado en cursiva (Fraunces) o etiqueta mono? Usa `.italic-accent` / `.eyebrow`.
- [ ] ¿El fondo es oscuro? Eyebrow con `is-lima is-light` y texto claro; nunca texto negro sobre negro.
- [ ] ¿La URL de Google Fonts es idéntica en todas las páginas?
- [ ] ¿Los radios, sombras y espaciados salen de las variables (`--container`, `--header-h`, `--transition`) o de valores ya usados en el componente?

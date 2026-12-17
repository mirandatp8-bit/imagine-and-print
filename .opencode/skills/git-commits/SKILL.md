---
name: git-commits
description: Cómo y cuándo hacer commits en IMAGINE&PRINT con Git (9.1): mensajes en español con prefijos feat/fix/style/docs, un commit por fase y nunca git push sin permiso. Úsala al cerrar cualquier fase o corrección.
---

# Skill git-commits — IMAGINE&PRINT

## Cuándo hacer commit

- **Al terminar cada fase**, antes de seguir con la siguiente: preparación (Git + documentación de la rúbrica), componentes comunes, cada página (Inicio, Tienda, Simulador 3D, Cómo se hace, Contacto) y la revisión final/responsive.
- También tras una corrección relevante que no forme parte de una página completa (`fix:`) o un ajuste visual localizado (`style:`).
- Nunca dejes el trabajo de una fase sin commitear «para luego»: el historial debe poder reconstruir el proyecto fase a fase (y `PLAN.md` cuenta la misma historia en texto).

## Formato de los mensajes

Mensajes **en español**, claros y con prefijo del tipo de cambio:

| Prefijo | Para… | Ejemplo |
|---|---|---|
| `feat:` | Funcionalidad o página nueva | `feat: añade página de la tienda con filtros por categoría` |
| `fix:` | Corrección de un error | `fix: corrige el menú móvil que no se cerraba al hacer scroll` |
| `style:` | Ajustes visuales/responsive sin cambiar funcionalidad | `style: adapta el simulador a portátiles de 14 pulgadas` |
| `docs:` | Documentación solamente | `docs: añade PLAN.md con el historial del proyecto` |

Reglas:

- Una línea de asunto breve (imperativo o descripción corta), sin punto final.
- Si el cambio toca varias cosas, mejor varios commits pequeños que uno gigante.
- **No incluir nunca** secretos, tokens ni archivos ignorados por `.gitignore`; antes de commitear, revisar `git status` y el *diff*.

## Antes de commitear (orden de trabajo)

1. `git status` para ver qué ha cambiado y que no entra basura (`.env`, logs, temporales del editor).
2. Comprobar que `.gitignore` y `.gitattributes` cubren lo nuevo (ver abajo).
3. Actualizar la bitácora de `PLAN.md` en la misma fase (fecha, archivos, decisiones, problemas y agente responsable).
4. `git add <archivos de la fase>` (evita `git add -A` a ciegas si hay archivos dudosos).
5. `git commit -m "<prefijo>: <mensaje en español>"`.
6. Confirmar con `git log --oneline -3`.

## `.gitignore` y `.gitattributes` (resumen)

- `.gitignore`: sistema (`.DS_Store`, `Thumbs.db`, `desktop.ini`), `node_modules/`, `*.log`, `.env` y temporales de editor (`*.swp`, `.vscode/`). Cada bloque, comentado en español.
- `.gitattributes`: `* text=auto eol=lf`; texto para `*.html/.css/.js/.md`; binarios para imágenes (`png/jpg/jpeg/webp/gif/ico`), PDF y 3D (`stl/obj/3mf`). Cada bloque, comentado.

## Regla de oro: nada de push sin preguntar

**No hacer `git push` ni conectar repositorios remotos sin permiso expreso del usuario.** El trabajo vive en commits locales hasta que el usuario lo pida (así se hizo la primera subida a `mirandatp8-bit/imagine-and-print`, a petición expresa suya). Este skill se aplica también a subagentes: el agente `revisor` no usa shell, y el resto llevan `git push` marcado como `ask` en su configuración.

## Lista de comprobación

- [ ] El commit cierra una fase o corrección completa y compila/se ve bien.
- [ ] El mensaje lleva prefijo (`feat:`/`fix:`/`style:`/`docs:`) y está en español.
- [ ] `git status` limpio tras el commit; nada de archivos ignorados entrados por error.
- [ ] `PLAN.md` actualizado con la entrada de la fase (agente, archivos y decisiones).
- [ ] Sin `push` ni remoto nuevo sin permiso del usuario.

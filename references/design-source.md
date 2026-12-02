# Origen del diseño visual

La interfaz de este sitio (home de la cafetería) se implementó a partir de un diseño hecho en **Claude Design**.

## Referencia

- **Proyecto en Claude Design:** https://claude.ai/design/p/7f09fba6-a273-46f8-9092-8ea375f1df3f?file=Gabriels+Coffee+Home.dc.html
- **Archivo principal implementado:** `Gabriels Coffee Home.dc.html`
- **Archivos auxiliares que importa el diseño (leídos como contexto):**
  - `image-slot.js`
  - `support.js`
- **Cómo se importó:** con el MCP `claude_design` (`https://api.anthropic.com/v1/design/mcp`, autenticación con `/design-login`) desde Claude Code.

## Prompt usado para la implementación

```text
Use the claude_design MCP (https://api.anthropic.com/v1/design/mcp, auth via /design-login) to import this project:
https://claude.ai/design/p/7f09fba6-a273-46f8-9092-8ea375f1df3f?file=Gabriels+Coffee+Home.dc.html

Focus on these files (the whole project is readable):
- `Gabriels Coffee Home.dc.html`

Also read these files the selection imports:
- `image-slot.js`
- `support.js`

Implement: `Gabriels Coffee Home.dc.html`
```

## Relación con el código del proyecto

- El diseño se tradujo a componentes de Astro en `src/components/` (`home/`, `layout/`, `ui/`), con el layout en `src/layouts/BaseLayout.astro` y la página en `src/pages/index.astro`.
- Los estilos globales están en `src/styles/global.css`.
- Los textos y datos (productos, reseñas, datos del local) están en `src/configs/`.
- Las fotos de contenido están en `references/images/` (originales) y `public/images/` (las que usa el sitio).

## Notas

- El enlace de Claude Design es privado: para abrirlo hay que tener acceso a ese proyecto con la cuenta correspondiente.
- Si el diseño cambia en Claude Design, este documento sigue apuntando al mismo proyecto. Conviene anotar acá la fecha y qué se actualizó cada vez que se vuelva a sincronizar.

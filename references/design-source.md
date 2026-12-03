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

## Copia local del diseño

Guardada el 2026-12-02 (SPEC 01) en `references/design/`, idéntica byte a byte a los archivos del proyecto en Claude Design:

- `Gabriels Coffee Home.dc.html`
- `image-slot.js`
- `support.js`
- `.image-slots.state.json`: las fotos de cada `<image-slot>` (en base64) y su encuadre (`s`, `x`, `y`).

Para verla hay que servir la carpeta por HTTP, porque `image-slot.js` carga el `.json` con `fetch` y eso no funciona con `file://`. Por ejemplo: `npx serve references/design`. Con la copia servida, los siete slots cargan sus fotos y la consola no muestra errores.

Las capturas de Playwright para comparar (diseño y sitio) se guardan en `screenshots/`, que está en `.gitignore`.

## Imágenes

Relevado el 2026-12-02 (SPEC 01) desde `.image-slots.state.json` y desde `image-slot.js`.

Cómo encuadra `<image-slot>`: la foto se ajusta en modo cover y se escala por `s`. Su centro se ubica en `(50 + x)%` del ancho del marco y en `(50 + y)%` de su alto. El encuadre depende solo de la proporción del marco, así que no cambia entre breakpoints.

Pasado a coordenadas de la foto (0 a 1, origen arriba a la izquierda), el centro visible es:

```text
focus.x = 0.5 − (x / 100) / (kx · s)    kx = max(1, aspecto foto / aspecto marco)
focus.y = 0.5 − (y / 100) / (ky · s)    ky = max(1, aspecto marco / aspecto foto)
```

| Slot del diseño   | Componente                 | Marco | Foto (`references/images/`) | Foto en el diseño | `s`, `x`, `y`      | `focus`        |
| ----------------- | -------------------------- | ----- | --------------------------- | ----------------- | ------------------ | -------------- |
| `hero-latte`      | `Hero.astro` (split)       | 4:5   | `capuccino-and- hero.jpg`   | 956×637           | 1, −24.268, 0      | 0.6294, 0.5    |
| `prod-cappuccino` | `ProductCard` (Cappuccino) | 1:1   | `capuccino-and- hero.jpg`   | 486×324           | 1, −16.872, 0      | 0.6125, 0.5    |
| `prod-macchiato`  | `ProductCard` (Macchiato)  | 1:1   | `Macchiato.webp`            | 486×324           | 1, 0, 0            | 0.5, 0.5       |
| `prod-affogato`   | `ProductCard` (Affogato)   | 1:1   | `Affogato.jpg`              | 486×486           | 1, 0, 0            | 0.5, 0.5       |
| `prod-rose-brew`  | `ProductCard` (Rose Brew)  | 1:1   | `rose-brew.webp`            | 486×486           | 1, 0, 0            | 0.5, 0.5       |
| `historia-tueste` | `About.astro`              | 5:4   | `nuestra-historia.avif`     | 1000×1000         | 1, 0, 0            | 0.5, 0.5       |
| `local-frente`    | `Location.astro`           | 4:3   | `Local.jpg`                 | 900×584           | 1, 0, 0            | 0.5, 0.5       |

- Las fotos del diseño son los originales completos reducidos, con la misma proporción. Por eso el recorte se calcula directo sobre los originales de `references/images/`, que tienen más resolución.
- Las proporciones de los marcos del diseño coinciden con las de los componentes (`aspect-4/5`, `aspect-square`, `aspect-5/4`, `aspect-4/3`). No hace falta cambiar ninguna.
- El slot `hero-latte-full` (layout `full`) no tiene foto en el diseño.
- Estos valores están en `scripts/build-images.mjs`, que genera los recortes con `npm run images:build`.

## Notas

- El enlace de Claude Design es privado: para abrirlo hay que tener acceso a ese proyecto con la cuenta correspondiente.
- Si el diseño cambia en Claude Design, este documento sigue apuntando al mismo proyecto. Conviene anotar acá la fecha y qué se actualizó cada vez que se vuelva a sincronizar.

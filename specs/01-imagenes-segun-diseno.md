# SPEC 01 — Imágenes de la home iguales al diseño de Claude Design

> **Estado:** Approved
> **Depende de:** —
> **Fecha:** 2026-12-02
> **Objetivo:** Que las siete fotos de la home usen las imágenes de `references/images/`, recortadas con un script reproducible para que su encuadre coincida con el diseño de Claude Design.

## Por qué existe este spec

La implementación inicial (ver `references/design-source.md`) dejó dos problemas con las imágenes:

- **Faltan fotos.** Cinco marcos siguen mostrando el placeholder rayado de `ImageSlot`: Macchiato, Affogato, Rose Brew, Nuestra historia (`About.astro`) y El local (`Location.astro`). Las fotos ya están en `references/images/`.
- **Encuadre distinto.** Las dos fotos que sí aparecen no encuadran como en el diseño. `hero-latte.webp` (956×637, horizontal) va dentro de un marco vertical 4:5 con `object-cover`, y eso recorta mucho los costados. `prod-cappuccino.webp` (486×324) es una versión chica de la misma foto metida en un marco cuadrado.

El diseño es privado (`https://claude.ai/design/p/7f09fba6-a273-46f8-9092-8ea375f1df3f?file=Gabriels+Coffee+Home.dc.html`). El MCP `claude_design` ya no está configurado en el proyecto. Además, Claude Design standalone cierra el **14/12/2026**, así que la referencia tiene que quedar guardada en el repo.

## Alcance

**Entra:**

- Reconectar el MCP `claude_design` y guardar una copia local del diseño en `references/design/`.
- Sacar del diseño, para cada uno de los siete marcos, qué foto usa, la proporción del marco y el encuadre (punto focal o `object-position`).
- Un script `scripts/build-images.mjs` (con `sharp`) que lea `references/images/` y genere WebP recortados en `public/images/`.
- Conectar las cinco fotos que faltan: `src/configs/products.ts`, `About.astro` y `Location.astro`.
- Ajustar la proporción del marco en un componente solo si el diseño usa otra distinta de la implementada.
- Un test e2e de Playwright que verifique que las siete imágenes cargan y que no queda ningún placeholder.
- Capturas con Playwright (desktop y mobile) del diseño local y del sitio, para compararlos lado a lado. Se guardan en `screenshots/` (`screenshots/design/` y `screenshots/site/`), que está en `.gitignore`.

**Queda afuera (para futuros specs):**

- Migrar a `astro:assets` (`<Image>`, `srcset`, varios tamaños por imagen).
- Regresión visual con `toHaveScreenshot()` y baselines en el repo.
- El layout `full` del hero (`site.heroLayout = 'full'`). Hoy se usa `split`, y el recorte se hace para ese layout.
- Corregir diferencias del diseño que no sean imágenes (tipografía, espaciados, colores, textos).
- Retocar las fotos más allá de recortarlas y redimensionarlas (color, brillo, fondo).

## Modelo de datos

### Mapeo de fotos a marcos

| Marco (componente)                  | Foto de origen (`references/images/`) | Archivo generado (`public/images/`)          |
| ----------------------------------- | ------------------------------------- | -------------------------------------------- |
| Hero, layout `split` (`Hero.astro`) | `capuccino-and- hero.jpg`             | `hero-latte.webp` (reemplaza al actual)      |
| Producto Cappuccino (`ProductCard`) | `capuccino-and- hero.jpg`             | `prod-cappuccino.webp` (reemplaza al actual) |
| Producto Macchiato                  | `Macchiato.webp`                      | `prod-macchiato.webp`                        |
| Producto Affogato                   | `Affogato.jpg`                        | `prod-affogato.webp`                         |
| Producto Rose Brew                  | `rose-brew.webp`                      | `prod-rose-brew.webp`                        |
| Nuestra historia (`About.astro`)    | `nuestra-historia.avif`               | `about-historia.webp`                        |
| El local (`Location.astro`)         | `Local.jpg`                           | `location-local.webp`                        |

Se mantienen los nombres de los dos archivos que ya existen, para no tocar sus referencias.

### Configuración del script

La configuración vive al principio de `scripts/build-images.mjs`. Los valores de `aspect` y `focus` se toman del diseño en el paso 2. Los de abajo son solo ilustrativos.

```js
// scripts/build-images.mjs
const SOURCE_DIR = "references/images";
const OUTPUT_DIR = "public/images";

/** @type {Array<{ source: string; output: string; aspect: [number, number]; width: number; focus: { x: number; y: number } }>} */
const images = [
  {
    source: "capuccino-and- hero.jpg",
    output: "hero-latte.webp",
    aspect: [4, 5],
    width: 1000,
    focus: { x: 0.64, y: 0.45 },
  },
  {
    source: "capuccino-and- hero.jpg",
    output: "prod-cappuccino.webp",
    aspect: [1, 1],
    width: 800,
    focus: { x: 0.64, y: 0.4 },
  },
  // ... una entrada por fila de la tabla
];
```

Convenciones:

- `aspect` es `[ancho, alto]` y es igual a la proporción del marco en el componente (`aspect-4/5`, `aspect-square`, `aspect-5/4`, `aspect-4/3`).
- `focus` está normalizado entre 0 y 1, con el origen arriba a la izquierda. Es el centro del recorte, limitado para que el recorte no se salga de la foto.
- `width` es el ancho final en px. Alcanza para ~2× el ancho máximo que ocupa el marco en desktop.
- Salida: WebP con calidad 80.
- Como `public/images/` ya tiene la proporción correcta, `ImageSlot` sigue usando `object-cover` sin cambios.

## Plan de implementación

1. **Guardar la referencia del diseño.** Reconectar el MCP `claude_design` (`https://api.anthropic.com/v1/design/mcp`, autenticación con `/design-login`). Leer `Gabriels Coffee Home.dc.html`, `image-slot.js` y `support.js`, y guardarlos en `references/design/`. Abrir el `.dc.html` local con Playwright y sacar capturas desktop (1440 px) y mobile (Pixel 7) en `screenshots/design/` (ignorada por git). Si el diseño local no carga sus fotos (por ejemplo, porque apuntan a URLs de claude.ai), tomar las capturas desde la sesión del navegador del usuario y anotarlo en `references/design-source.md`.
2. **Relevar el encuadre.** Para cada marco de la tabla, anotar desde el `.dc.html` y las capturas: la proporción del marco, el `object-fit`/`object-position` o la zona de la foto que se ve. Volcarlo en una sección nueva, "Imágenes", de `references/design-source.md`. No cambia código.
3. **Crear el script.** Agregar `sharp` a `devDependencies`, crear `scripts/build-images.mjs` con la configuración del modelo de datos y el script npm `"images:build": "node scripts/build-images.mjs"`. Correrlo regenera `hero-latte.webp` y `prod-cappuccino.webp` con el encuadre nuevo. El sitio sigue funcionando y los placeholders siguen ahí.
4. **Conectar los productos.** En `src/configs/products.ts`, agregar `image` a Macchiato, Affogato y Rose Brew (`/images/prod-*.webp`).
5. **Conectar Nuestra historia y El local.** Pasar `src="/images/about-historia.webp"` en `About.astro` y `src="/images/location-local.webp"` en `Location.astro`. Si en el paso 2 algún marco resultó tener otra proporción, corregir su clase `aspect-*` y el `aspect` de su entrada en el script.
6. **Comparar y ajustar.** Con `astro dev --background`, sacar capturas del sitio (desktop y mobile) con Playwright en `screenshots/site/` y compararlas con las de `screenshots/design/`. Ajustar `focus` y `width` en el script y volver a correr `npm run images:build` hasta que el encuadre coincida.
7. **Test e2e.** Crear `tests/e2e/images.spec.ts`. Verifica que hay 7 `<img>` de contenido con `naturalWidth > 0` y el `src` esperado, y que no queda ningún placeholder (`[role="img"]` del `ImageSlot` con fondo rayado). Corre en los proyectos `chromium` y `mobile`.

## Criterios de aceptación

- [ ] `references/design/` contiene `Gabriels Coffee Home.dc.html`, `image-slot.js` y `support.js`.
- [ ] `.gitignore` incluye `/screenshots/` y `git status` no muestra ninguna captura de Playwright.
- [ ] `references/design-source.md` tiene una sección "Imágenes" con la foto, la proporción y el encuadre de cada uno de los siete marcos.
- [ ] `npm run images:build` termina sin errores y genera los siete archivos de la tabla en `public/images/`.
- [ ] Cada archivo generado tiene exactamente la proporción `aspect` de su entrada (por ejemplo, 4:5 para el hero) y el `width` configurado.
- [ ] Correr `npm run images:build` dos veces seguidas genera archivos idénticos.
- [ ] Ningún marco de la home muestra el placeholder rayado.
- [ ] Las siete imágenes cargan sin 404 (`naturalWidth > 0`) en desktop y en mobile.
- [ ] En las capturas del sitio, el sujeto de cada foto (taza, vaso, local) aparece en la misma zona del marco que en las capturas del diseño, en desktop y en mobile.
- [ ] `npm run test:e2e` pasa, incluido `tests/e2e/images.spec.ts`, en `chromium` y `mobile`.
  - Nota (2026-12-02): pasa con `npx playwright test --workers=1`. Con 4 o más workers falla toda la suite, también en `main`, porque el dev server se satura (ver Decisiones).
- [ ] La consola del navegador no muestra errores al cargar la home (lo cubre el test existente de `home.spec.ts`).

## Decisiones

- **Sí:** recortar las fotos de antemano a la proporción del marco. Lo pidió el usuario, y deja el encuadre fijo sin depender del `object-position` en cada breakpoint.
- **Sí:** un script con `sharp` en `scripts/build-images.mjs`. Es reproducible, y cambiar un encuadre es editar un número. `sharp` ya viene instalado con Astro, pero se declara en `devDependencies` para no depender de una dependencia indirecta.
- **No:** recortar a mano una sola vez. No es reproducible y se pierde cómo se llegó a cada recorte.
- **No:** `astro:assets` / `<Image>`. Obliga a refactorizar `ImageSlot` y mover las fotos a `src/assets/`. Queda para otro spec.
- **Sí:** reconectar el MCP `claude_design` y guardar una copia local del diseño. Es la referencia que pidió el usuario, y Claude Design standalone cierra el 14/12/2026.
- **No:** abrir el link privado de Claude Design con Playwright headless. No tiene la sesión de claude.ai del usuario.
- **Sí:** la misma foto (`capuccino-and- hero.jpg`) para el hero y para el Cappuccino, con dos recortes distintos. Así lo indica el nombre del archivo de referencia.
- **Sí:** test funcional y capturas para comparar a ojo.
- **No:** regresión visual con baselines (`toHaveScreenshot()`). Queda afuera por ahora.
- **Sí:** las capturas de Playwright (diseño y sitio) van en `screenshots/` y no se suben al repo (pedido del usuario al implementar). La referencia que se versiona es la copia del `.dc.html` en `references/design/`, de la que se pueden regenerar las capturas.
- **Sí:** se mantienen los nombres `hero-latte.webp` y `prod-cappuccino.webp`. Se evitan cambios en las referencias que ya funcionan.
- **No:** se ajusta el layout `full` del hero. No se usa hoy, y el recorte 4:5 no le sirve.
- **No:** arreglar en este spec que la suite e2e falle en paralelo. Ya pasaba en `main` antes de este spec: con 4 o más workers, el dev server de Astro deja colgadas peticiones y el `page.goto` no llega a `load`. Decisión del usuario: por ahora se corre con `npx playwright test --workers=1`. Si se arregla, va en otro spec (por ejemplo, `astro build && astro preview` como `webServer`, o limitar `workers`).

## Riesgos

| Riesgo                                                                                                      | Mitigación                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| El MCP `claude_design` no reconecta o el proyecto ya cerró (Claude Design standalone cierra el 14/12/2026). | Hacer el paso 1 primero y cuanto antes. Si falla, el usuario deja el `.dc.html` en `references/design/` a mano.          |
| El `.dc.html` local no muestra las fotos porque apuntan a recursos de claude.ai.                            | Tomar las capturas del diseño desde la sesión del navegador del usuario. La proporción y el encuadre igual se pueden leer del HTML/CSS. |
| `sharp` no lee el `.avif` (`nuestra-historia.avif`).                                                        | `sharp` incluye soporte HEIF/AVIF en sus binarios precompilados. Si falla, convertir esa foto a JPG una vez y documentarlo.             |
| Un marco cambia de proporción entre breakpoints (por ejemplo, la grilla `auto-fit`).                        | Revisar las capturas mobile en el paso 6. Si el diseño usa otra proporción en mobile, se anota y se resuelve en otro spec.              |
| Pasar a `heroLayout: 'full'` muestra un recorte 4:5 en un hero apaisado.                                    | Está documentado como fuera de alcance. Si se activa ese layout, hace falta otra entrada en el script.                                  |

## Lo que **no** entra en este spec

- Migrar a `astro:assets` y `srcset`.
- Regresión visual con baselines.
- El layout `full` del hero.
- Diferencias del diseño que no sean imágenes.
- Retoques de color o de edición sobre las fotos.

Si alguno de estos llega a hacerse, va en su propio spec.

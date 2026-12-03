// Genera las fotos de la home recortadas a la proporción de su marco (SPEC 01).
// Lee los originales de references/images/ y escribe WebP en public/images/.
// Uso: npm run images:build
//
// `aspect` es la proporción del marco en el componente ([ancho, alto]).
// `focus` es el centro del recorte en coordenadas de la foto (0 a 1, origen arriba a la izquierda).
//   Sale del encuadre del diseño de Claude Design (`.image-slots.state.json`).
//   La conversión está documentada en references/design-source.md, sección "Imágenes".
// `width` es el ancho final en px; el alto sale de `aspect`. Nunca supera el recorte del original.
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = 'references/images';
const OUTPUT_DIR = 'public/images';
const QUALITY = 80;

/** @type {Array<{ source: string; output: string; aspect: [number, number]; width: number; focus: { x: number; y: number } }>} */
const images = [
  // Diseño: hero-latte, x = -24.268 → foto corrida a la izquierda, se ve más del lado derecho.
  { source: 'capuccino-and- hero.jpg', output: 'hero-latte.webp', aspect: [4, 5], width: 1000, focus: { x: 0.6294, y: 0.5 } },
  // Diseño: prod-cappuccino, x = -16.872.
  { source: 'capuccino-and- hero.jpg', output: 'prod-cappuccino.webp', aspect: [1, 1], width: 800, focus: { x: 0.6125, y: 0.5 } },
  { source: 'Macchiato.webp', output: 'prod-macchiato.webp', aspect: [1, 1], width: 800, focus: { x: 0.5, y: 0.5 } },
  { source: 'Affogato.jpg', output: 'prod-affogato.webp', aspect: [1, 1], width: 800, focus: { x: 0.5, y: 0.5 } },
  { source: 'rose-brew.webp', output: 'prod-rose-brew.webp', aspect: [1, 1], width: 800, focus: { x: 0.5, y: 0.5 } },
  // Original 1000×1000: el recorte 5:4 mide 1000×800, no se agranda.
  { source: 'nuestra-historia.avif', output: 'about-historia.webp', aspect: [5, 4], width: 1000, focus: { x: 0.5, y: 0.5 } },
  // Original 900×584: el recorte 4:3 mide ~778×584; 776×582 es el mayor 4:3 exacto que entra.
  { source: 'Local.jpg', output: 'location-local.webp', aspect: [4, 3], width: 776, focus: { x: 0.5, y: 0.5 } },
];

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

async function build({ source, output, aspect, width, focus }) {
  const input = sharp(path.join(SOURCE_DIR, source));
  const { width: sw, height: sh } = await input.metadata();
  const [aw, ah] = aspect;
  const height = (width * ah) / aw;
  if (!Number.isInteger(height)) throw new Error(`${output}: ${width}px de ancho no da un alto entero para ${aw}:${ah}`);

  // Recorte más grande con la proporción del marco, centrado en `focus` y sin salirse de la foto.
  const fits = sw / sh > aw / ah;
  const cw = fits ? Math.round((sh * aw) / ah) : sw;
  const ch = fits ? sh : Math.round((sw * ah) / aw);
  if (width > cw) throw new Error(`${output}: ${width}px supera el recorte del original (${cw}px)`);
  const left = clamp(Math.round(focus.x * sw - cw / 2), 0, sw - cw);
  const top = clamp(Math.round(focus.y * sh - ch / 2), 0, sh - ch);

  await input
    .extract({ left, top, width: cw, height: ch })
    .resize(width, height, { fit: 'fill' })
    .webp({ quality: QUALITY })
    .toFile(path.join(OUTPUT_DIR, output));

  console.log(`${output.padEnd(22)} ${width}×${height}  (recorte ${cw}×${ch} en ${left},${top} de ${sw}×${sh})`);
}

await mkdir(OUTPUT_DIR, { recursive: true });
for (const image of images) await build(image);

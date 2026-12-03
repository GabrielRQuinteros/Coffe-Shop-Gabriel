# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Vecinos de Lomas del Mirador y barrios cercanos (Villa Madero, Ramos Mejía) que buscan una cafetería de especialidad de barrio. Vienen al sitio para saber dónde queda, qué horarios tiene, qué cafés venden y decidir si pasar a tomar uno o a retirar un paquete. La compra online con envío existe en el sitio, pero es secundaria frente a esta visita local.

## Product Purpose

Sitio de una cafetería de especialidad ficticia, Gabriel's Coffee, hecho como proyecto de práctica y portfolio. Muestra el local, el café que se tuesta en el barrio y las formas de comprarlo (en el local, con envío o con suscripción). El éxito es que el sitio se sienta como un negocio de barrio creíble y bien resuelto, no que genere ventas reales.

## Positioning

Una tostaduría de barrio: tuestan cada semana en tandas chicas, a pocas cuadras del cliente, y el paquete llega con fecha de tueste reciente. La cercanía ("a dos cuadras de tu casa", "atención de barrio") es lo que la diferencia de una marca de café online genérica.

## Operating Context

- Proyecto de práctica: no hay operación real, stock, pagos ni clientes.
- La interfaz inicial salió de un diseño de Claude Design (ver `references/design-source.md`); hay una copia local en `references/design/`. Claude Design standalone cierra el 14/12/2026, así que esa copia es la referencia que queda.
- El trabajo avanza por specs en `specs/` (por ejemplo `specs/01-imagenes-segun-diseno.md`).

## Capabilities and Constraints

- Stack: Astro 7 + Tailwind CSS 4, sitio estático de una sola página (`src/pages/index.astro`). Tests e2e con Playwright (desktop Chrome y Pixel 7).
- Contenido y datos en `src/configs/` (`site.ts`, `products.ts`, `reviews.ts`).
- Funciones actuales: contador de carrito en `localStorage` (sin checkout real), formulario de newsletter, bloque de suscripción (cada 15 o 30 días, 10% off), mapa embebido y botón "Cómo llegar" a Google Maps.
- Idioma: español rioplatense (voseo: "pasá", "elegís", "sumate"). Precios en pesos argentinos.
- Abierto: el sitio hoy da mucho peso a la tienda online (envío a todo el país, cuotas, suscripción) aunque el usuario principal es el vecino. Sin decidir si eso se reequilibra.

## Brand Commitments

- Nombre: Gabriel's / Gabriel's Coffee. Tagline: "COFFEE · DESDE EL BARRIO".
- Voz cercana y de barrio, en voseo, frases cortas y concretas.
- Dirección ficticia usada en el sitio: Las Heras 3776, Lomas del Mirador, Buenos Aires. Horario: lunes a viernes de 9 a 18 h.

## Evidence on Hand

- Fotos de contenido en `references/images/` (originales) y `public/images/` (recortes que usa el sitio, generados con `npm run images:build`).
- Todo el resto es de relleno: reseñas (Marina G., Diego R., Lucía F.), productos, precios, medios de pago y datos del local. No presentarlos como verdaderos fuera del contexto de práctica, y no inventar más evidencia (clientes, premios, cifras, prensa) como si fuera real.

## Product Principles

1. El barrio primero: dónde queda, cuándo abre y qué se puede tomar ahí tienen que encontrarse sin buscar.
2. La frescura es el argumento: tueste semanal, tandas chicas y fecha de tueste son el núcleo del mensaje.
3. Credible como negocio real, honesto como práctica: el sitio puede verse como una cafetería de verdad, pero no suma pruebas inventadas más allá del relleno existente.
4. Hablar como el barrio: voseo, tono cercano, sin jerga de marketing.

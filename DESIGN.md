---
name: Gabriel's Coffee
description: Tostaduría de especialidad de barrio en Lomas del Mirador. Cálida, serena, artesanal.
colors:
  espresso: "#1a1715"
  cream: "#f4e9da"
  paper: "#faf2e6"
  sand: "#e8d5b5"
  ink: "#2b1d14"
  roast: "#5c3a21"
  roast-muted: "#6e5846"
  caramel: "#c8894a"
  caramel-light: "#d89a5b"
  caramel-dark: "#b57a3e"
  placeholder: "#75604f"
typography:
  display:
    fontFamily: "Cormorant Garamond, ui-serif, Georgia, serif"
    fontSize: "clamp(44px, 6.2vw, 84px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, ui-serif, Georgia, serif"
    fontSize: "clamp(36px, 4.5vw, 56px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Cormorant Garamond, ui-serif, Georgia, serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.05
  price:
    fontFamily: "Cormorant Garamond, ui-serif, Georgia, serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "\"tnum\""
  quote:
    fontFamily: "Cormorant Garamond, ui-serif, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.3
  lead:
    fontFamily: "Lora, ui-serif, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Lora, ui-serif, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Lora, ui-serif, Georgia, serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  frame: "10px"
  xl: "12px"
  full: "9999px"
spacing:
  page-gutter: "clamp(20px, 4vw, 48px)"
  page-max: "1240px"
  section-y: "clamp(56px, 7vw, 96px)"
  grid-gap: "28px"
  frame-inset: "8px"
  heading-gap: "40px"
components:
  button-primary:
    backgroundColor: "{colors.caramel}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.md}"
    padding: "14px 28px"
  button-primary-hover-on-dark:
    backgroundColor: "{colors.caramel-light}"
    textColor: "{colors.espresso}"
  button-primary-hover-on-light:
    backgroundColor: "{colors.caramel-dark}"
    textColor: "{colors.espresso}"
  button-primary-sm:
    backgroundColor: "{colors.caramel}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-outline-dark:
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "14px 28px"
  button-outline-light:
    textColor: "{colors.roast}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-outline-light-hover:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
  input-email:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "50px"
  card-product:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
    padding: "10px"
  photo-frame:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "{spacing.frame-inset}"
  badge-product:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.sand}"
    rounded: "{rounded.full}"
    padding: "5px 10px"
  nav-header:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.cream}"
    padding: "14px 0"
  plan-option:
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "18px"
---

# Design System: Gabriel's Coffee

## Overview

**Creative North Star: "La tostaduría de barrio"**

Una tostaduría chica de barrio a la hora en que se apaga la máquina: paredes color espresso, papel crema sobre el mostrador, una luz caramelo que marca lo importante. El sistema es cálido, sereno y artesanal. El oficio se nota en la contención, no en el adorno: tipografía serif con itálicas que suavizan cada titular, fotos enmarcadas como en un passe-partout de papel y un único color de acento que señala la acción.

La página respira en bandas. Bandas oscuras (espresso, tueste) alternan con bandas claras (crema, papel) y esa alternancia hace todo el trabajo de profundidad y de ritmo; no hay sombras, gradientes decorativos ni tarjetas flotando. La densidad es baja: secciones con mucho aire vertical, grillas de tres o cuatro columnas que se apilan solas en mobile, textos cortos en voseo.

El sitio tiene que parecer un negocio de barrio creíble y bien resuelto, no una marca de café online genérica. Lo que lo distingue es lo táctil y lo local (papel, tueste, fecha, dirección), no un efecto visual.

**Key Characteristics:**
- Paleta de café real: espresso, crema, arena, tueste y un solo acento caramelo.
- Cormorant Garamond para todo lo que se lee como titular o precio; Lora para el cuerpo.
- Itálica como gesto de voz: la segunda mitad de cada titular va en itálica.
- Plano y tonal: profundidad por bandas alternadas y marcos de papel, nunca por sombras.
- Esquinas apenas suavizadas (6px en controles, 10px en marcos).
- Titulares solos: sin eyebrow ni etiqueta encima.

## Colors

Una paleta tostada y de baja saturación, toda en el rango ámbar-marrón, con el caramelo como única luz.

### Primary
- **Caramelo Tostado** (caramel): el acento único. Relleno de los botones primarios, estrellas de reseñas, subrayado de los links sueltos, el foco sobre fondo oscuro y el hover de links oscuros y tarjetas. Siempre lleva texto espresso encima, nunca blanco.
- **Caramelo Claro** (caramel-light): hover del botón primario sobre bandas oscuras (se aclara hacia la luz).
- **Caramelo Oscuro** (caramel-dark): hover del botón primario sobre bandas claras (se oscurece hacia el papel).

### Secondary
- **Tueste Medio** (roast): el marrón de la marca sobre fondos claros. Color base de links, íconos, foco en bandas claras, precios, barras de intensidad activas y bordes del botón outline claro. También fondo de la barra de anuncios y del bloque de newsletter.
- **Tueste Apagado** (roast-muted): metadatos secundarios sobre papel, como el peso del paquete bajo el precio.

### Neutral
- **Espresso Nocturno** (espresso): fondo de las bandas oscuras (header, hero, suscripción, footer) y texto sobre caramelo. Es un casi-negro cálido, nunca `#000`.
- **Crema de Leche** (cream): fondo base del sitio y texto sobre bandas oscuras.
- **Papel** (paper): superficie apenas más clara que la crema para marcos de foto, tarjetas de producto y la banda de reseñas.
- **Arena** (sand): bordes y divisores en bandas claras, texto secundario sobre bandas oscuras, itálicas resaltadas en titulares oscuros. Sobre espresso se usa con opacidad (14–40%) para bordes.
- **Tinta Tostada** (ink): color del texto de cuerpo sobre crema y papel.
- **Grano Gris** (placeholder): placeholders de inputs y el texto de las fotos pendientes.

### Named Rules
**The Una Sola Luz Rule.** El caramelo es la única luz de la página. Se usa para la acción principal, el foco y pequeños acentos (estrellas, subrayados). Si en una pantalla hay dos bloques grandes de caramelo compitiendo, uno sobra.

**The Sin Negro ni Blanco Rule.** No existen `#000` ni `#fff` en el sistema. Lo más oscuro es espresso y lo más claro es papel.

**The Bandas Rule.** Cada sección es una banda de un solo fondo (espresso, roast, cream o paper). Las bandas oscuras y claras se alternan; dos bandas oscuras seguidas se separan con un fondo de distinto tono (espresso vs. roast).

## Typography

**Display Font:** Cormorant Garamond (con ui-serif, Georgia)
**Body Font:** Lora (con ui-serif, Georgia)

**Character:** Una pareja de serif: Cormorant aporta la elegancia fina de carta de café, de contraste alto y con itálicas muy caligráficas; Lora sostiene la lectura con un cuerpo más robusto y cálido. No hay sans-serif ni monoespaciada en el sistema.

### Hierarchy
- **Display** (400, clamp(44px, 6.2vw, 84px), 0.98): solo el titular del hero. Tracking negativo y `text-wrap: balance`.
- **Headline** (400, clamp(36px, 4.5vw, 56px), 1): titulares de sección (`h2`). El newsletter usa una variante más chica (clamp(34px, 4vw, 50px), 1.05).
- **Title** (500, 28px, 1.05): nombres de producto en las tarjetas.
- **Price** (Cormorant 600, 28px, 1, cifras alineadas y tabulares): precios en tueste. El precio con descuento de suscripción va en caramelo.
- **Quote** (Cormorant itálica 400, 24px, 1.3): texto de reseñas.
- **Lead** (Lora 400, 17px, 1.65): bajada del hero, máximo 30em.
- **Body** (Lora 400, 16px, 1.65–1.75): párrafos de sección, con `text-wrap: pretty`. Botones, inputs y links sueltos en 16px; textos de soporte, navegación y legales en 14px; badges y pesos en 12px. No hay tamaños intermedios.
- **Label** (Lora 400, 14px, 1.5): metadatos. Los títulos de columna del footer usan el mismo tamaño en semibold crema. Solo el tagline del logo va en mayúsculas espaciadas.

### Named Rules
**The Segunda Mitad en Itálica Rule.** Los titulares de display y de sección se escriben en dos tiempos y el segundo va en `<em>`: "El placer de tomarte *un buen café*". Sobre bandas oscuras esa itálica se pinta en arena.

**The Titular Solo Rule.** Los titulares no llevan eyebrow, etiqueta ni número encima. Si la etiqueta dice algo útil, va en el titular o en el párrafo.

## Layout

Una sola columna de página con contenedor de 1240px de ancho máximo y gutter fluido (clamp(20px, 4vw, 48px)). Cada sección es una banda de ancho completo con padding vertical fluido (clamp(56px, 7vw, 96px)); el hero y el newsletter usan un padding propio algo más corto.

Las grillas son intrínsecas, sin breakpoints explícitos: `repeat(auto-fit, minmax(min(100%, N), 1fr))` con mínimos de 420–440px para los splits texto + imagen, 340px para el local, 300px para reseñas y 250px para productos; la franja de beneficios pasa de dos a cuatro columnas. Así se reacomodan de cuatro o tres columnas a una sola sin media queries. El gap estándar entre tarjetas es 28px; los splits usan clamp(36px, 5vw, 72–80px).

Los encabezados de sección se separan del contenido con 40px. Cuando un encabezado tiene un link de "Ver toda la tienda", ambos van en una fila con `justify-between` y comparten la línea de base. El header es sticky y las anclas llevan `scroll-margin-top` de 80px.

## Elevation & Depth

El sistema es plano. No hay `box-shadow` en ningún componente. La profundidad se construye con dos recursos: la alternancia de bandas oscuras y claras, y el marco de papel (un borde arena fino con 8px de papel adentro) que separa cada foto del fondo como un passe-partout.

### Named Rules
**The Plano y Enmarcado Rule.** Las superficies no flotan. Si algo necesita separarse del fondo, se enmarca (borde arena + inset de papel) o cambia de tono; nunca se le agrega sombra.

**The Movimiento Mínimo Rule.** Se mueve la luz, no las cosas. El único momento autoral es la foto del hero, que se ilumina desde su ventana al abrir la página (800ms, una vez). Las confirmaciones se revelan de izquierda a derecha: "Agregar" se tuesta de caramelo a tueste y el borde del carrito se enciende. Los únicos desplazamientos son el hover de la tarjeta de producto (sube 3px, borde caramelo, 200ms) y el contador que se abre en el carrito con el primer producto. El resto de los estados son cambios de color con `transition-colors`. Sin apariciones al hacer scroll.

## Shapes

Esquinas apenas suavizadas y consistentes. Los controles (botones, inputs, la foto dentro de su marco) usan 6px; los marcos de foto y las tarjetas de producto usan 10px; las opciones de suscripción, 8px. Las píldoras (badges, contador del carrito, botones de ícono del header) son totalmente redondeadas. Los bordes son siempre de 1px (1.5px solo para el anillo del logo).

El logo es la única forma ornamental: un sello circular con doble anillo caramelo y una "G" itálica de Cormorant.

## Components

### Buttons
Discretos y táctiles: un solo relleno caramelo para la acción, contornos para todo lo demás.
- **Shape:** esquinas suaves (6px).
- **Primary:** relleno caramelo, texto espresso en Lora semibold 16px, padding 14px 28px. Tamaño chico (también en tarjetas de producto): 14px, 12px 20px. Todos llevan borde de 1px, transparente en el primario, para medir lo mismo.
- **Hover / Focus:** sobre bandas oscuras el relleno se aclara a caramelo claro; sobre bandas claras se oscurece a caramelo oscuro. El foco es un contorno de 2px con 2px de separación: tueste en bandas claras, caramelo en oscuras.
- **Outline sobre oscuro:** borde arena al 40%, texto crema; en hover el borde pasa a caramelo.
- **Outline sobre claro:** borde tueste, texto tueste; en hover se rellena de arena y el texto pasa a tinta.

### Chips
- **Badge de producto:** píldora espresso con texto arena (12px, 0.08em) superpuesta arriba a la izquierda de la foto.
- **Medios de pago (footer):** rectángulo de 4px con borde arena al 30%, texto 12px.

### Cards / Containers
- **Tarjeta de producto:** fondo papel, borde arena de 1px, esquinas de 10px, padding exterior de 10px; foto cuadrada con esquinas de 6px; nombre en Title, notas en itálica tueste, una fila con el tueste y la barra de intensidad de 5 segmentos (18×4px, tueste activo / arena inactivo), precio y botón "Agregar" al pie. Hover: sube 3px y el borde pasa a caramelo.
- **Reseña:** sin caja, directo sobre la banda papel; estrellas caramelo de 16px, cita en Quote, nombre en semibold y barrio debajo.
- **Bloque de suscripción:** sin contenedor; las opciones, el precio y el botón van directo sobre espresso.

### Inputs / Fields
- **Email del newsletter:** fondo crema sobre banda tueste, borde arena al 40%, esquinas de 6px, 50px de alto mínimo, Lora 16px en tinta, placeholder en grano gris. El botón de envío se alinea en la misma fila y comparte el alto.
- **Opción de plan (radio):** tarjeta de 8px con borde arena al 25%; número de días en Cormorant 40px y descripción en arena 14px. Seleccionada: borde caramelo y fondo caramelo al 10%. El radio real queda oculto y el foco se ve en la tarjeta.
- **Focus:** el mismo contorno global.

### Navigation
- **Header:** banda espresso sticky con borde inferior arena al 14%. Logo a la izquierda, links en Lora 14px crema separados 24px, que pasan a caramelo en hover. Botones de ícono circulares de 40px con fondo arena al 10% en hover; el carrito es una píldora con borde arena al 25% y un contador caramelo.
- **Mobile:** logo e íconos en la primera fila y links en la segunda (no hay menú hamburguesa). El tagline del logo se oculta en pantallas chicas.
- **Footer:** banda espresso, texto arena 14px; títulos de columna en semibold crema; divisores arena al 15%.

### Marco de foto (componente distintivo)
Toda foto de contenido va dentro de un marco: contenedor papel (o transparente sobre espresso) con borde arena de 1px (arena al 20% sobre oscuro), esquinas de 10px y 8px de inset; la foto adentro lleva esquinas de 6px y `object-fit: cover`. Si la foto todavía no existe, el mismo espacio muestra un rayado diagonal tueste muy tenue con la descripción en itálica gris. Las proporciones en uso son 4:5 (hero), 5:4 (historia), 4:3 (local) y 1:1 (productos).

### Section Heading
`h2` en Headline, con la segunda mitad en itálica cuando hay dos tiempos. Siempre alineado a la izquierda.

## Do's and Don'ts

### Do:
- **Do** alternar bandas oscuras (espresso, roast) y claras (cream, paper) para separar secciones.
- **Do** poner el texto espresso sobre el caramelo y el crema o arena sobre espresso.
- **Do** enmarcar toda foto de contenido con el marco de papel (borde arena, 8px de inset, 10px / 6px de esquinas).
- **Do** escribir los titulares en dos tiempos con la segunda mitad en itálica.
- **Do** usar grillas intrínsecas `auto-fit / minmax(min(100%, N), 1fr)` antes que media queries.
- **Do** usar Cormorant para titulares, nombres de producto, precios y citas, y Lora para todo lo demás.
- **Do** mantener un solo botón primario caramelo por bloque; las acciones secundarias van en outline.

### Don't:
- **Don't** usar `box-shadow`, sombras de texto ni gradientes decorativos (las únicas excepciones son el velo del hero de fondo completo y el rayado de las fotos pendientes).
- **Don't** usar `#000`, `#fff` ni grises fríos: todos los neutros son cálidos.
- **Don't** introducir un segundo color de acento ni usar el caramelo como fondo de una banda entera.
- **Don't** sumar fuentes sans-serif o monoespaciadas.
- **Don't** redondear más allá de 12px salvo en píldoras totalmente redondas.
- **Don't** poner eyebrows sobre los titulares, filos de color en un lado de una caja ni flechas de texto (→) en los links.
- **Don't** poner texto blanco sobre caramelo.

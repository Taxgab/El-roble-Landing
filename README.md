# Carpintería El Roble

Landing page de una sola página para Carpintería El Roble (José Mármol, Zona Sur), pensada para presentar trabajos reales y llevar las consultas a WhatsApp.

## Incluye

- Portada con el mensaje de marca y dos accesos visibles: **Pedir presupuesto por WhatsApp** y **Ver proyectos**.
- Proyecto destacado y galería de cinco trabajos: cocina, baño, placar cerrado, living e interior de placar, cada uno con su descripción.
- Servicios con una consulta de WhatsApp propia por rubro (cocinas, placares, living, baños, escaleras).
- Bloque "Cómo trabajamos": consulta, medición, fabricación e instalación.
- "Dónde estamos": dirección, horario, mapa integrado y enlace para llegar.
- Navegación compacta en pantallas angostas, foco visible y opción de pausar la franja animada.
- Datos estructurados `HomeAndConstructionBusiness`, Open Graph y sitemap.

## Publicación local

Abrí `index.html` en un navegador o serví la carpeta con cualquier servidor estático. No requiere instalación ni proceso de compilación.

La publicación se hace en Vercel desde la rama `main`. El dominio canónico es `https://www.elroble.ar/`; `elroble.ar` redirige a `www`.

## Cómo mantener el sitio

- **WhatsApp y teléfono.** El número `5491131370003` está en nueve enlaces `wa.me` de `index.html` (navegación, portada, un enlace por servicio, contacto y botón flotante) y como `+54 9 11 3137-0003` en el JSON-LD. Si cambia, reemplazá todas las apariciones con el mismo formato: código de país sin `+`, espacios ni guiones. Cada enlace lleva su mensaje prearmado en el parámetro `text=` (codificado en URL); los cinco servicios tienen consultas distintas.
- **Fotos.** Están en `assets/`, con sufijo `-v2` en las siete que se reencuadraron sin la gráfica impresa; `tv-nuevo` conserva su nombre. Cada foto tiene `.webp` y `.jpg` en su ancho original (1086 o 941 px; `tv-nuevo`, 577) más variantes `-800` y `-480`. Para reemplazar una foto: usar un nombre nuevo (la caché de `/assets/*` es de un año), exportar los mismos anchos sin ampliar el original y actualizar `srcset`, `sizes`, `width` y `height` en `index.html`. El `sizes` debe reflejar el ancho real de la tarjeta: en móvil la cocina ocupa 88vw y el resto 44vw.
- **Galería.** Cada proyecto es un `<figure class="card card-…">` con su `<picture>`, `<figcaption>` y la descripción `.card-desc`. En móvil la grilla es de dos columnas: cocina a todo el ancho, baño y placar en una fila, living e interior de placar en la última.
- **Datos del negocio.** Dirección, horario, zona de atención y perfil social viven en el JSON-LD y en "Dónde estamos"; mantener ambos coherentes.
- **SEO.** `robots.txt`, `sitemap.xml` y la canónica apuntan a `https://www.elroble.ar/`. Actualizar `lastmod` del sitemap solo ante un cambio significativo de contenido.

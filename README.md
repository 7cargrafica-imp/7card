# 7CARD Imprenta — Catálogo Web

Sitio web del catálogo de promociones de **7CARD Imprenta**, con cotizador integrado hacia WhatsApp (`75306663`), dos versiones separadas por temática y un archivo autónomo para abrir directamente en teléfonos móviles.

## Estructura de archivos

- `index.html` — Versión estándar (punto de entrada para **GitHub Pages**).
- `index-navidad.html` — Versión independiente con **temática navideña** (copos de nieve, gorro navideño en el logo, listones y adornos).
- `7cargrafica.html` — Versión estándar autocontenida en un solo archivo (CSS, JS e imágenes embebidas en Base64) para abrir directamente en celulares sin carpetas externas.
- `css/styles.css` — Estilos base y adaptaciones móviles.
- `css/navidad.css` — Capa visual navideña utilizada únicamente por `index-navidad.html`.
- `js/data.js` — Catálogo de categorías, productos, precios y galería.
- `js/app.js` — Lógica interactiva (filtros, búsqueda, modal de detalle, cotización y envío por WhatsApp).
- `js/navidad.js` — Animación de copos de nieve en `<canvas>` para `index-navidad.html`.
- `img/` — Imágenes de productos y logotipos.
- `CAMBIOS.md` — Registro detallado de cambios realizados.

## Cómo publicar en GitHub Pages

1. Sube todos los archivos y carpetas (`index.html`, `index-navidad.html`, `7cargrafica.html`, `css/`, `js/`, `img/`, `README.md`, `CAMBIOS.md`) a la raíz de tu repositorio en GitHub.
2. En GitHub, ve a **Settings → Pages**.
3. En **Source / Branch**, selecciona la rama principal (`main`) y la carpeta `/ (root)`, luego haz clic en **Save**.
4. Tu sitio quedará publicado en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`:
   - Tema estándar: `/` (carga `index.html`).
   - Tema navideño: `/index-navidad.html`.
   - Para usar el tema navideño como portada principal en temporada, renombra los archivos intercambiando `index.html` e `index-navidad.html`.

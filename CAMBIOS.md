# Registro de cambios — 7CARD Imprenta

Resumen de todas las mejoras, nuevas promociones, correcciones móviles y la versión navideña agregadas al sitio web de **7CARD Imprenta**.

---

## 1. Nuevas promociones con precios
**Archivos:** `js/data.js`, `index.html`, `img/calendario-escritorio.jpg`, `img/tarjetas-personales.jpg`

- **Calendario de escritorio** (`id: 'cal-escritorio'`, categoría `calendarios`): **1.200 Bs** (`lote de 1000 unidades`, impresión a colores, incluye diseño).
- **Tarjetas personales** (`id: 'tarjetas-personales'`, nueva categoría `tarjetas`): **95 Bs** (`lote de 1000 unidades`, plastificado brillo, oferta especial).
- Se agregó el enlace de filtro **Tarjetas personales** (`data-filter-link="tarjetas"`) en el pie de página.
- Se actualizó el contador de promociones de `11` a `13` en el hero (`#factProducts`) y en las estadísticas (`#statProducts`).

---

## 2. Correcciones para dispositivos móviles
**Archivos:** `css/styles.css`, `js/app.js`, `index.html`

- **Menú hamburguesa (`#nav`):** se cambió a `position: absolute; top: 100%; left: 0; right: 0` dentro del encabezado fijo (`.header`) para que nunca se superponga al logo ni al botón `#burger`. Se agregó cierre automático al tocar fuera del encabezado o presionar `Escape`.
- **Desbordamiento horizontal eliminado (`375×812` y `360×640`):**
  - `overflow-x: clip` en `body` y `min-width: 0` en contenedores principales.
  - `flex-wrap: wrap` en `.hero__facts` y estadísticas `.stats` en 3 columnas iguales en pantallas pequeñas.
  - Barra de búsqueda y selector de orden a ancho completo en `@media (max-width:620px)`.
  - Pie de página (`.footer__top`) en una sola columna en móvil.
  - `font-size: 16px` en inputs, selects y textareas para evitar zoom automático en iOS.
- **Modal de producto móvil (`.modal`):**
  - Scroll trasladado al contenedor interno (`.modal__in`) para mantener fijo el botón de cierre (`#modalClose`) arriba a la derecha.
  - `.modal__img` con `display: flex` y altura limitada (`clamp(190px, 34dvh, 280px)`), mostrando la imagen completa centrada sin recortes ni superposición sobre el título.
  - `.opt select` con `min-height: 46px; height: auto` para evitar el recorte vertical en etiquetas largas.
- **Cajón de cotización, notificaciones y recursos:**
  - `.drawer` ajustado a `100dvh` y `z-index` de `.toast` bajado a `70` para no tapar los botones del carrito (`z-index: 90`).
  - Rutas `--bg:url('../img/...')` corregidas en la sección `#porque` (antes resolvían a `/css/img/...` con error 404).
  - Valores iniciales de `.stats` actualizados (`13`, `8`, `3`) y umbrales `IntersectionObserver` ajustados (`reveal: 0.01`, `count: 0.1`).

---

## 3. Compatibilidad móvil directa y preparación para GitHub Pages
**Archivos:** `index.html`, `7cargrafica.html`, `css/styles.css`, `js/app.js`

- **`index.html`** creado como punto de entrada estándar para GitHub Pages (enlazando `css/`, `js/` e `img/`).
- **`7cargrafica.html`** convertido en un archivo único autocontenido (CSS, JS y las 15 imágenes usadas embebidas en Base64 mediante `window.ASSETS` y `data:image/...`) para poder abrirlo directamente en teléfonos móviles sin carpetas externas.
- Bloque `<noscript>` agregado en `index.html`, `7cargrafica.html` e `index-navidad.html` para mostrar contenido legible y advertir si el visor básico del móvil desactiva JavaScript.
- Respaldos `vh` agregados antes de `dvh` en `css/styles.css`.
- Encadenamiento opcional (`?.`) eliminado en `js/app.js` para compatibilidad con WebViews antiguos y agregado helper `asset()` para resolver imágenes locales o embebidas.

---

## 4. Nueva temática navideña separada
**Archivos:** `index-navidad.html`, `css/navidad.css`, `js/navidad.js`

- Se creó **`index-navidad.html`** como página independiente para no modificar el diseño original de `index.html`.
- **Copos de nieve cayendo en el fondo:** `<canvas id="snowCanvas">` animado con movimiento suave y `pointer-events: none` (respeta `prefers-reduced-motion`).
- **Listones y objetos navideños:**
  - Cinta superior roja con borde dorado y estrella navideña (`.topbar--xmas`).
  - Listón esquinero `"Especial Navidad"` en el carrusel principal (`.xmas-ribbon-corner`).
  - Esferas colgantes animadas en `#nosotros` (`.xmas-ornaments`).
  - Guirnalda rayada, moño rojo y hojas de acebo en `#porque`.
  - Moño verde/dorado, cajas de regalo y acebo en `#cotiza-ya`.
- **Gorro navideño en el logo (encabezado y pie de página):** SVG personalizado (`viewBox="0 0 130 85"`) posicionado exactamente sobre la barra superior del `7` (`left: 27.6%; top: -14%; width: 21%`), igualando el ancho de `.footer__brand .logo-wrap` para mantener una alineación idéntica en escritorio y móvil sin tapar `CARD` ni el emblema izquierdo.

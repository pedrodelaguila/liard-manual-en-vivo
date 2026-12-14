# LIARD · Manual en vivo

Réplicas estáticas y clickeables de todas las pantallas de LIARD, por rol, ordenadas como el Manual de Usuario. Los datos son de ejemplo: empresas, personas, CUIT, correos y precios son inventados.

## Abrir

- Doble clic en `index.html`, o servir la carpeta: `python3 -m http.server 8000` y abrir `http://localhost:8000`.
- Cada pantalla es un `d-*.html` a 1440 × 994 y se puede abrir sola. Los estados van en la URL (`?estado=`, `?dialogo=`, `?paso=`, `?seccion=`, `?rol=proveedor`); la galería enlaza los principales.
- Nada se conecta a un servidor: lo que cambia se pierde al recargar.

## Galería

- `?s=<seccion>` muestra una sola sección (`publico`, `acceso`, `proyectos`, `revision`, `armado`, `cotizacion`, `pedidos`, `proveedor`, `organizacion`, `cuenta`, `admin`).
- `?full=1` hace crecer cada marco al alto de su pantalla; `?bare=1` oculta encabezado y navegación.
- Para sumar un video a una sección, completar `data-video="videos/archivo.mp4"` en su `<section>`.

## Archivos

- `tokens.css`, `ui.css`: tokens de diseño y componentes.
- `app.js`: barra lateral por rol, pestañas, diálogos, menús, filtros, orden, validación y avisos.
- `data.js`: los datos de ejemplo compartidos.
- `shoot.sh v2`: capturas con Chrome sin ventana en `shots/v2/` (`0-galeria.png` y una por sección).

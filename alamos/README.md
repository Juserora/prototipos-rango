# Mueblería Álamos · Prototipos web

- `index.html` portada con las 3 opciones
- `1-landing.html` Opción 1 · Básica
- `2-catalogo.html` Opción 2 · Intermedia (cotización por WhatsApp)
- `3-tienda.html` Opción 3 · Profesional (3D + carrito)
- `assets/productos.js` catálogo, precios de referencia y datos de contacto (editar aquí)

Sitio estático: no necesita compilación.

## Publicar en GitHub Pages
1. Subir el contenido de esta carpeta a la raíz de un repositorio.
2. Settings → Pages → Deploy from a branch → `main` / root.

## Publicar en Vercel
Importar el repositorio (Framework: Other, sin build command). O `npx vercel` desde esta carpeta.

## Después de publicar
Para que la vista previa del enlace en WhatsApp muestre la imagen, cambiar en cada HTML
`content="assets/og-alamos.jpg"` por la URL completa, p. ej. `https://<dominio>/assets/og-alamos.jpg`.

# Publicar los prototipos de CENIEL (GitHub Pages o Vercel)

La carpeta `web/` ya está lista: es un sitio estático, sin compilación.
- `index.html` — portada con los 3 prototipos
- `1-landing/`, `2-intermedia/`, `3-profesional/` (este trae `vendor/` con three.js y GSAP)

## GitHub Pages
1. Crea un repositorio (p. ej. `ceniel-prototipos`) y sube el contenido de `web/` a la raíz.
2. Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. Queda en `https://<usuario>.github.io/ceniel-prototipos/`.

## Vercel
1. "Add New → Project", importa el repositorio, Framework: "Other", sin build command, output: raíz.
2. Queda en `https://ceniel-prototipos.vercel.app` (o el nombre que elijas).

Antes de publicar: cambiar `WHATSAPP = "573000000000"` en cada `index.html` por el número real (en la profesional también se puede desde el panel Administrar, PIN 1234).

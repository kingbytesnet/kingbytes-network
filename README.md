# Kingbytes Network — Landing (dev)

Landing de 1 página de **Kingbytes Network** hecha en **React + Vite**, basada en la
guía de marca v1.0 (`../CoreProjects/Kingbytes.Core/02-branding/brand-guidelines.md`).

## Stack

- **React 18** + **Vite 5** (JavaScript, sin TypeScript para mantenerlo liviano).
- CSS puro con variables (custom properties) para tema **claro** y **oscuro**.
- **Modo oscuro nativo**: sigue `prefers-color-scheme` del sistema por defecto, con un
  toggle manual **Claro / Automático / Oscuro** (persistido en `localStorage`) y sin
  destello de tema en la primera carga (script inline en `index.html`).
- Logos oficiales en PNG (`imagotipo` + `isotipo`) con **variante blanca** para fondo
  oscuro, según la regla de marca que indica "logo en blanco sobre fondo oscuro".

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Entry de Vite + script anti-destello de tema |
| `vite.config.js` | Config con `base: './'` (funciona en subcarpeta) |
| `src/main.jsx` | Punto de entrada React |
| `src/App.jsx` | Composición de secciones |
| `src/index.css` | Estilos, paleta, tema claro/oscuro, glows |
| `src/useTheme.jsx` | Hook `useTheme` + `ThemeProvider` + `ThemeToggle` |
| `src/logos.js` | Resolución del logo según el tema resuelto |
| `src/data.js` | Copy y enlaces (nav, planes, FAQ, socials) |
| `src/components/` | Header, Hero, Sections, Footer, ui |

## Redes sociales

- Instagram → [@kingbytesnet](https://www.instagram.com/kingbytesnet/)
- X → [@kingbytesnet](https://x.com/kingbytesnet)
- TikTok → [@kingbytesnet](https://www.tiktok.com/@kingbytesnet)
- Facebook → [Kingbytes Network](https://www.facebook.com/profile.php?id=61588649617226)

## Cómo correrlo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve el build
```

## Despliegue

- **Producción:** https://kingbytesnet.github.io/kingbytes-network/
- Repo: https://github.com/kingbytesnet/kingbytes-network
- GitHub Pages con deploy automático vía Actions (`.github/workflows/deploy.yml`):
  cada `git push` a `main` rebuilda y publica solo.

## Pendientes antes de publicar

- [x] Número de WhatsApp configurado: `+57 315 1361062` → `https://wa.me/573151361062`.
- [ ] Reemplazar `hola@kingbytes.network` por el email real.
- [ ] Ajustar métricas (sección *stats*, *garantía*) con números reales de los 3–5 pilotos.
- [ ] Agregar testimonios con permiso cuando existan.

## Fuentes de verdad (no duplicar acá)

- Contexto: `../CoreProjects/Kingbytes.Core/CONTEXT.md`
- Marca: `../CoreProjects/Kingbytes.Core/02-branding/brand-guidelines.md`
- Precios/planes: `../CoreProjects/Kingbytes.Core/03-business-model/pricing.md`
- Producto P1: `../CoreProjects/Kingbytes.Core/03-business-model/products/product-1-clinics-whatsapp.md`

# Contexto consolidado — Kingbytes Network (dev)

> Archivo maestro de contexto del repositorio `.dev`. Úsalo como referencia única para no perder el hilo del desarrollo de la landing. Última actualización: 2026-11-07.
> ⚠️ El contexto de **negocio/marca/estrategia** vive en `../../Core Projects/C.C Kingbytes/CONTEXT.md` (fuente de verdad). Este archivo solo documenta la **implementación**.

## 1. Qué es este repositorio

Landing de 1 página de **Kingbytes Network** (mensaje central: *"Tu empleado digital que no duerme"*). Es el sitio de marketing que presenta la propuesta de valor y convierte por WhatsApp.

- **Repo:** `github.com/kingbytesnet/kingbytes-network`
- **URL producción:** https://kingbytesnet.github.io/kingbytes-network/
- **Email de cuenta GitHub:** thekingbytes@gmail.com

## 2. Stack técnico

- **React 18 + Vite 5** (JavaScript, sin TypeScript a propósito: mantenerlo liviano).
- **CSS puro con variables** (`:root` / `[data-theme]` / `@media (prefers-color-scheme)`).
- **Sin UI library, sin router, sin backend**: es una SPA estática de una sola vista.
- **Glows suaves** en acentos teal (botones, métricas, tarjetas, chat demo).
- No hay secretos ni variables de entorno: todo el contenido es público.

## 3. Estructura de archivos

| Ruta | Contenido |
|---|---|
| `index.html` | Entry de Vite + script anti-destello de tema |
| `vite.config.js` | `base: './'` (funciona en subruta/páginas) |
| `src/main.jsx` | Bootstrap React |
| `src/App.jsx` | Composición de secciones |
| `src/index.css` | Paleta, tema claro/oscuro, glows (único CSS global) |
| `src/useTheme.jsx` | `ThemeProvider`, `useTheme`, `ThemeToggle` |
| `src/logos.js` | Resuelve logo según tema (claro/oscuro) |
| `src/data.js` | Copy y enlaces: nav, stats, planes, FAQ, socials, WhatsApp |
| `src/components/` | `Header`, `Hero`, `Sections`, `Footer`, `ui` |
| `src/assets/logos/` | Logos oficiales PNG + variantes blancas |
| `.github/workflows/deploy.yml` | Deploy automático a GitHub Pages |

## 4. Marca

- Logos oficiales: `imagotipo.webp` (ícono + wordmark) e `isotipo.webp` (solo ícono).
- **Variantes blancas** (`*-white.webp`) para fondo oscuro: regla de marca = logo en blanco sobre oscuro. Se eligen automáticamente según el tema resuelto.
- Paleta: navy `#0B1F3A`, teal `#14B8A6`, verde `#16A64A`, oro `#B8860B`, fondo claro `#F8FAFC`, fondo oscuro `#0F172A`.
- Detalle: ver `../../Core Projects/C.C Kingbytes/02-branding/brand-guidelines.md`.

## 5. Modo oscuro (nativo)

- Sigue `prefers-color-scheme` por defecto (modo **nativo** del sistema).
- Toggle **Claro / Automático / Oscuro** en el header, persistido en `localStorage` (`theme`).
- Sin destello: script inline en `index.html` aplica el tema antes del primer pintado.
- Convención: `data-theme="light"|"dark"` en `<html>`; si no está el atributo = automático (`system`).

## 6. Datos de contacto (hardcodeados en `src/data.js`)

| Dato | Valor | Estado |
|---|---|---|
| WhatsApp | `+57 315 099 3050` → `https://wa.me/573150993050` | ✅ real |
| Email | `contact.kingbytesnet@gmail.com` | ✅ real |
| Instagram | `@kingbytesnet` | ✅ real |
| X | `@kingbytesnet` | ✅ real |
| TikTok | `@kingbytesnet` | ✅ real |
| Facebook | `facebook.com/profile.php?id=61588649617226` | ✅ real |

## 7. Despliegue

- **GitHub Pages** (gratis, CDN, HTTPS).
- Deploy **automático** por Actions: cada `git push` a `main` ejecuta `npm ci` → `npm run build` → publica `dist`.
- Branch de trabajo: `main`. Sin ramas de entorno separadas por ahora.

Comandos:
```bash
npm install      # instalar deps
npm run dev      # dev server local (http://localhost:5173)
npm run build    # generar dist/
npm run preview  # servir dist/ local
git push         # trigger deploy automático
```

## 8. Reglas / convenciones

1. **Un solo CSS global** (`src/index.css`): no crear archivos CSS por componente.
2. **Contenido editable solo en `src/data.js`** (copy, precios, socials, WhatsApp, email). No escribir texto suelto dentro de componentes.
3. **No duplicar decisiones de negocio acá**: precios/productos/marca se definen en `Core/`.
4. **Logo**: no editar los PNG a mano; las variantes de color se generan con script (PIL) desde el original.
5. **`base: './'` obligatorio** para que el build sirva en subruta de GitHub Pages.
6. Commit messages en español, prefijados (`feat:`, `fix:`, `docs:`, `ci:`).

## 9. Pendientes (antes de compartir ampliamente)

- [x] Email real: `contact.kingbytesnet@gmail.com`.
- [ ] Métricas reales de los 3–5 pilotos en la sección stats / garantía (hoy son ilustrativas: `<5 min`, `-80% no-shows`, etc.).
- [ ] Testimonios de clientes (cuando haya permiso).
- [ ] (Opcional, futuro) Dominio propio `kingbytes.network` vía Cloudflare (~$12/año).

## 10. Documentos clave

- Negocio/estrategia: `../../Core Projects/C.C Kingbytes/CONTEXT.md`
- Marca/diseño: `../../Core Projects/C.C Kingbytes/02-branding/brand-guidelines.md`
- Precios: `../../Core Projects/C.C Kingbytes/03-business-model/pricing.md`
- Producto P1: `../../Core Projects/C.C Kingbytes/03-business-model/products/product-1-clinics-whatsapp.md`
- README del repo: `./README.md`

# Portfolio — Thiago Sosa

Portfolio personal desarrollado con React, TypeScript, Vite y Tailwind CSS.

## Qué incluye

- **Filtro por área**: permite enfocar profesiones, tecnologías, formación y proyectos según el perfil (`Docencia`, `Ciberseguridad`, `Desarrollo`, `Técnico & Contable`).
- **Certificaciones filtrables**: búsqueda por texto, filtro por emisor o área y visor ampliado con navegación por teclado.
- **Atajos**: `Ctrl+K` para saltar entre secciones/acciones y `Ctrl+Alt+T` para abrir la terminal interactiva.
- **Bilingüe**: cambio directo entre español e inglés (`ES` / `EN`).
- **Seguridad del cliente**: CSP estricta en producción (`script-src 'self'`, `style-src 'self'`, `font-src 'self'`), fuentes empaquetadas localmente sin peticiones externas, `Referrer-Policy: no-referrer` y despliegue en GitHub Actions con permisos mínimos por job.

## Comandos

```bash
npm install
npm run dev      # desarrollo local
npm run build    # chequeo TypeScript + build en ./dist
npm run preview  # previsualizar el build
```

## Agregar certificaciones o proyectos

- Certificaciones: [src/data/certifications.ts](src/data/certifications.ts) (imágenes en `public/assets/`).
- Proyectos y recursos: [src/data/projects.ts](src/data/projects.ts).

## GitHub Pages

El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publica `./dist` automáticamente en cada push a `main` (requiere configurar **Settings → Pages → Source: GitHub Actions**).

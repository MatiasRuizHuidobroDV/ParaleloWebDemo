# PARALELO - Landing Page

Sitio de una sola página para la agencia multimedia PARALELO. Next.js (Pages Router, exportación estática), React 19, Tailwind CSS 4, Framer Motion y lucide-react.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # exporta el sitio estático a out/
```

## Estructura

```
pages/            index.tsx (metadatos SEO, JSON-LD), _app.tsx (fuentes), _document.tsx
src/components/   Header, Hero, About, Services, Portfolio, Testimonials (oculto), Footer
src/constants.ts  colores de marca, navegación, servicios, proyectos, testimonios
src/utils/        assetPath.ts (prefijo basePath para archivos de public/)
styles/           globals.css (Tailwind 4 + @theme)
scripts/          make-thumbs.js, compress-images.js, compress-videos.js
public/portfolio/ medios del portfolio (3D, Grafico, Motion, thumbs)
```

## Agregar un proyecto al portfolio

1. Copiar el archivo a `public/portfolio/<3D|Grafico|Motion>/` con nombre en minúsculas y sin acentos ni espacios.
2. Videos: `FFMPEG=ruta/ffmpeg node scripts/compress-videos.js <carpeta-salida>` y copiar el resultado de vuelta (máx. 1280px, H.264).
   Imágenes: `node scripts/compress-images.js <carpeta-salida>` (máx. 2000px).
3. Imágenes: `node scripts/make-thumbs.js` genera las miniaturas WebP que usa la grilla.
4. Agregar la entrada en `PORTFOLIO_PROJECTS` (`src/constants.ts`) con `width` y `height` reales; se usan para mantener la proporción en la grilla.

## Despliegue

GitHub Actions (`.github/workflows/gh-pages.yml`) ejecuta lint, typecheck y build en cada push a `main` y publica `out/` en GitHub Pages. El `basePath` se toma de `GITHUB_REPOSITORY` y se expone como `NEXT_PUBLIC_BASE_PATH`; usar siempre `assetPath()` para rutas a `public/`.

## Pendiente

- Reemplazar testimonios de ejemplo (`TESTIMONIALS`) y volver a montar `<Testimonials />` en `pages/index.tsx`.
- Teléfono y redes sociales reales en `Footer.tsx`.
- URL canónica, `og:image`, `sitemap.xml` (requieren el dominio final).

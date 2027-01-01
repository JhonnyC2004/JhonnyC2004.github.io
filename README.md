# Portfolio · Jhonny Coello

Portfolio interactivo Full-Stack & Cloud construido con **React + Vite + TypeScript + Three.js + GSAP + Lenis**, bilingüe (**ES / EN**), con escenas 3D procedurales estilo *clay / low-poly*, escaneo holográfico sincronizado con el scroll y vistas completas de caso de estudio por proyecto.

## Desarrollo local

```bash
npm install
npm run dev
```

## Verificación y build de producción

```bash
npm run typecheck
npm run build
npm run preview
```

## Personalización rápida

Todo el contenido personal, experiencia, educación, habilidades, proyectos y traducciones (`es` / `en`) vive en:

- `src/data/portfolio.ts`
  - `PROFILE.cvUrl`: actualmente apunta a `./cv.html` (CV imprimible). Si prefieres un PDF propio, colócalo en `public/Jhonny_Coello_CV.pdf` y actualiza esa línea.
  - `PROFILE.formspreeAction`: pega tu endpoint de Formspree (ej. `https://formspree.io/f/tu_id`) para envíos sin servidor; si queda vacío, el formulario abre el cliente de correo con los datos listos.
  - `EXPERIENCES`, `EDUCATION`, `SKILL_CATEGORIES` y `PROJECTS`: edita fechas, textos, métricas o agrega nuevos proyectos fácilmente.

## Despliegue en GitHub Pages

1. Ejecuta `npm run build` (genera `dist/` con rutas relativas `base: './'`).
2. Publica la carpeta `dist/` en GitHub Pages (o con un workflow de GitHub Actions hacia tu repo `<usuario>.github.io`).

# Portfolio de Ezequiel Martin

Sitio hecho con React y Vite.

## Cómo usarlo

1. Instalá [Node.js](https://nodejs.org) (versión 20 o más nueva).
2. Abrí una terminal en esta carpeta y corré:

```
npm install
npm run dev
```

3. Abrí en el navegador la dirección que aparece (normalmente http://localhost:5173).

## Dónde se cambia cada cosa

- **Tus datos, textos, contactos y el resumen del CV:** `src/data/profile.js`
- **CV en PDF:** `public/cv/CV-Ezequiel-Martin.pdf`. Para actualizarlo, reemplazá ese archivo con el mismo nombre.
- **Herramientas:** `src/data/skills.js` (los logos están en `public/icons`)
- **Proyectos:** `src/data/projects.js`. Cada proyecto tiene sus capturas para el carrete (en `public/proyectos/`), qué hace cada herramienta en ese proyecto y sus enlaces de documentación. Las capturas actuales son de ejemplo: reemplazalas por las tuyas.
- **Foto personal:** está en `public/foto.jpg`. Para cambiarla, reemplazá ese archivo por otro con el mismo nombre.
- **Animaciones al bajar:** el componente `src/components/Reveal.jsx` hace aparecer cada bloque cuando entra en pantalla.
- **Colores y estilos:** `src/index.css`

## Publicarlo

```
npm run build
```

Eso genera la carpeta `dist`, lista para subir a Netlify, Vercel o GitHub Pages.

Los logos son de [Devicon](https://devicon.dev) (licencia MIT).

## Trabajar en tu computadora y publicar en GitHub

1. Descomprimí esta carpeta y abrila en Visual Studio Code (Archivo > Abrir carpeta).
2. En la terminal de VS Code corré `npm install` y después `npm run dev` para verlo en vivo.
3. Creá un repositorio vacío en GitHub (sin README) y conectalo:

```
git remote add origin https://github.com/Pepxinho/portfolio.git
git push -u origin main
```

4. En GitHub, entrá a Settings > Pages y en Source elegí **GitHub Actions**.
5. Desde ahí, cada vez que hagas `git commit` y `git push`, el sitio se vuelve a publicar solo.
   Va a quedar en https://pepxinho.github.io/portfolio/

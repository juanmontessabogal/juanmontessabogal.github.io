# Portafolio — Juan Montes Sabogal

**🌐 https://juanmontessabogal.github.io/**

[![Portafolio de Juan Montes Sabogal](assets/og.jpg)](https://juanmontessabogal.github.io/)

**EN:** My personal portfolio: data, BI and software case studies, experience and resume. Bilingual
(Spanish/English), light and dark mode. Built from scratch with HTML, CSS and
JavaScript (no frameworks), generated with a small Node.js script and hosted on GitHub Pages.

**ES:** Mi portafolio personal: casos de datos, BI y software, experiencia y hoja de vida. Bilingüe,
con modo claro y oscuro. Hecho desde cero con HTML, CSS y JavaScript (sin
frameworks), generado con un pequeño script de Node.js y publicado con GitHub Pages.

---

## Notas para editar el sitio

Sitio estático (HTML, CSS y JavaScript sin frameworks), bilingüe ES/EN, con modo claro y oscuro,
publicado con GitHub Pages en **https://juanmontessabogal.github.io/**.

## Cómo editar textos

1. Abre `_src/content.mjs`: ahí están **todos** los textos en español (`es`) e inglés (`en`),
   los proyectos, la experiencia, las habilidades y los enlaces.
2. Regenera el sitio:
   ```bash
   npm install      # solo la primera vez
   npm run build    # rehace index.html, proyectos/*.html, 404.html y sitemap.xml
   ```
3. Revísalo en local: `npm run serve` y abre http://localhost:4174.
4. Súbelo: `git add . && git commit -m "Actualiza textos" && git push`.

## Imágenes

Los originales viven fuera del repositorio (`../_raw` y `../_photos`). `npm run images` crea las
versiones WebP optimizadas (sin metadatos) en `assets/img/`.

## Hojas de vida

`npm run cv` (script privado, fuera de git porque lleva el teléfono) parte de las hojas de vida de
`../` y genera:

- en `../`: las versiones privadas con y sin foto (ES/EN), para enviar por correo;
- en `cv/`: las versiones públicas del sitio, sin teléfono.

## Estructura

```
index.html            página principal (generada)
proyectos/*.html      un caso de estudio por proyecto (generados)
assets/css/main.css   sistema de diseño (claro/oscuro)
assets/js/main.js     idioma, tema, menú, filtros, galería
assets/img/           imágenes optimizadas
assets/fonts/         Instrument Serif, IBM Plex Sans y Plex Mono (locales, licencia OFL)
cv/                   hojas de vida públicas
_src/                 contenido y generador
```

🔒 Regla del contenido: de la práctica actual solo se cuenta el método y la escala técnica.
Nada de cifras del negocio, nombres de personas o proveedores, servidores, dominios ni capturas.

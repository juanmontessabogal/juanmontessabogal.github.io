// Genera index.html, proyectos/*.html, 404.html y sitemap.xml a partir de _src/content.mjs
// Uso: npm run build
import { writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { site, home, filters, projects, moreRepos, work, education, about, skills } from './content.mjs';

/* ---------------- utilidades ---------------- */
const attr = (s) => String(s).replace(/&(?!(#?\w+;))/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const en = (o) => (o && o.en && o.en !== o.es ? ` data-en="${attr(o.en)}"` : '');
const T = (tag, o, cls = '', extra = '') => `<${tag}${cls ? ` class="${cls}"` : ''}${extra}${en(o)}>${o.es}</${tag}>`;
const S = (o) => (typeof o === 'string' ? o : `<span${en(o)}>${o.es}</span>`);
const L = (es, enTxt) => ({ es, en: enTxt });

const dims = {};
async function size(name) {
  if (!dims[name]) { const m = await sharp(`assets/img/${name}.webp`).metadata(); dims[name] = [m.width, m.height]; }
  return dims[name];
}
async function img(name, alt, { base = '', sizes = '100vw', eager = false, cls = '' } = {}) {
  const [w, h] = await size(name);
  const [sw] = await size(`${name}-sm`);
  const altAttr = typeof alt === 'string' ? `alt="${attr(alt)}"` : `alt="${attr(alt.es)}" data-en-attr="alt|${attr(alt.en)}"`;
  return `<img src="${base}assets/img/${name}-sm.webp" srcset="${base}assets/img/${name}-sm.webp ${sw}w, ${base}assets/img/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" ${altAttr}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

/* Script mínimo en <head>: tema e idioma antes de pintar (evita parpadeo). Su hash va en la CSP. */
const EARLY = `(function(){var d=document.documentElement;d.className=d.className.replace('no-js','js');var t=null,l=null;try{t=localStorage.getItem('jm-theme');l=localStorage.getItem('jm-lang')}catch(e){}if(t!=='dark'&&t!=='light')t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.setAttribute('data-theme',t);if(l==='en')d.className+=' lang-pending'})();`;
const EARLY_HASH = createHash('sha256').update(EARLY).digest('base64');
const LANG_CSS = `.lang-pending body{visibility:hidden;animation:jm-show 0s .9s forwards}@keyframes jm-show{to{visibility:visible}}`;

const head = ({ title, desc, base, path, extra = '' }) => `<!DOCTYPE html>
<html lang="es" class="no-js" data-title-en="${attr(title.en)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-${EARLY_HASH}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; worker-src 'none'; manifest-src 'self'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${title.es}</title>
<meta name="description" content="${attr(desc.es)}">
<meta name="author" content="${site.name}">
<meta name="theme-color" content="#f6f5f1">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${attr(title.es)}">
<meta property="og:description" content="${attr(desc.es)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Juan Montes Sabogal — Data, BI &amp; Software">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
<link rel="preload" href="${base}assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/plex-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<script>${EARLY}</script>
<style>${LANG_CSS}</style>
<link rel="stylesheet" href="${base}assets/css/main.css">
<script src="${base}assets/js/main.js" defer></script>
${extra}
</head>`;

const navItems = [
  { id: 'proyectos', t: L('Proyectos', 'Work') },
  { id: 'experiencia', t: L('Experiencia', 'Experience') },
  { id: 'sobre-mi', t: L('Sobre mí', 'About') },
  { id: 'contacto', t: L('Contacto', 'Contact') },
];

const icons = {
  sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
};

const cvBtn = (base, cls = '') => `<a class="btn ${cls}" href="${base}${site.cv.es}" data-en-attr="href|${base}${site.cv.en}" download><span${en(L('Descargar CV', 'Download CV'))}>Descargar CV</span><span class="arrow" aria-hidden="true">↓</span></a>`;
const langSwitch = () => `<div class="lang" role="group" aria-label="Idioma / Language"><button type="button" data-lang="es" aria-pressed="true">ES</button><button type="button" data-lang="en" aria-pressed="false">EN</button></div>`;
const themeBtn = () => `<button class="icon-btn theme-btn" type="button" aria-pressed="false" aria-label="Modo oscuro" data-en-attr="aria-label|Dark mode">${icons.sun}${icons.moon}</button>`;

const header = (base, isHome = false) => {
  const href = (id) => (isHome ? `#${id}` : `${base}index.html#${id}`);
  return `<a class="skip" href="#main"${en(L('Saltar al contenido', 'Skip to content'))}>Saltar al contenido</a>
<header class="header">
  <div class="wrap header__inner">
    <a class="brand" href="${isHome ? '#top' : `${base}index.html`}" aria-label="Juan Montes Sabogal — inicio" data-en-attr="aria-label|Juan Montes Sabogal — home"><span class="brand__mark" aria-hidden="true">jm</span><span class="brand__name">Juan Montes</span></a>
    <nav class="nav" aria-label="Principal" data-en-attr="aria-label|Main">
      ${navItems.map((n) => `<a class="link" href="${href(n.id)}"${en(n.t)}>${n.t.es}</a>`).join('\n      ')}
    </nav>
    <div class="header__tools">
      ${langSwitch()}
      ${themeBtn()}
      ${cvBtn(base, 'btn--cv')}
      <button class="menu-btn" type="button" aria-label="Menú" data-en-attr="aria-label|Menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu">
  <nav aria-label="Móvil" data-en-attr="aria-label|Mobile">
    ${navItems.map((n, i) => `<a href="${href(n.id)}"><span class="num">0${i + 1}</span><span${en(n.t)}>${n.t.es}</span></a>`).join('\n    ')}
  </nav>
  <div class="tools">${cvBtn(base, 'btn--solid')}<span class="label muted">${site.email}</span></div>
</div>`;
};

const footer = (base) => `<footer class="footer">
  <div class="wrap">
    <span>© <span data-year>2026</span> ${site.name}</span>
    <span${en(L('Hecho a mano con HTML, CSS y JavaScript, sin frameworks', 'Hand-built with HTML, CSS and JavaScript, no frameworks'))}>Hecho a mano con HTML, CSS y JavaScript, sin frameworks</span>
    <a class="link" href="${base}index.html#top"${en(L('Volver arriba ↑', 'Back to top ↑'))}>Volver arriba ↑</a>
  </div>
</footer>`;

const personLd = () => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: 'Data & BI Analyst',
  url: site.url, email: `mailto:${site.email}`, image: `${site.url}assets/img/juan.webp`,
  address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de La Sabana' },
  knowsLanguage: ['es', 'en'], knowsAbout: ['Data analytics', 'Business intelligence', 'Python', 'SQL', 'Power BI', 'Machine learning'],
  sameAs: [site.linkedin, site.github],
}).replace(/</g, '\\u003c')}</script>`;

/* ---------------- Ilustraciones de tarjetas (SVG decorativo) ---------------- */
const grid = (w, h) => {
  let d = '';
  for (let x = 20; x < w; x += 24) for (let y = 20; y < h; y += 24) d += `<circle cx="${x}" cy="${y}" r="1.1" class="dot"/>`;
  return d;
};
const arts = {
  pipeline: () => `<svg class="art" viewBox="0 0 720 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="720" height="520" class="bg"/>${grid(720, 520)}
  ${[0, 1, 2].map((i) => `<g transform="translate(56 ${128 + i * 98})"><rect width="128" height="56" rx="6" class="card"/><text x="18" y="35" font-size="17">${['API', 'SQL', 'API'][i]}</text><circle cx="108" cy="28" r="5" class="acc"/></g>
  <path d="M184 ${156 + i * 98} C 236 ${156 + i * 98}, 236 254, 280 254" class="ln"/>`).join('')}
  <g transform="translate(280 214)"><rect width="148" height="80" rx="6" class="card strong"/><text x="20" y="35" font-size="17">ETL</text><text x="20" y="60" font-size="13" class="tm">python · diario</text></g>
  <path d="M428 254 H 470" class="accs"/>
  <g transform="translate(500 254) rotate(45)"><rect x="-26" y="-26" width="52" height="52" rx="4" class="acc"/></g>
  <path d="M488 248 l9 9 l17 -19" class="chk"/>
  <path d="M537 254 H 566" class="accs"/>
  <g transform="translate(566 150)"><rect width="128" height="208" rx="6" class="card strong"/>
    <text x="16" y="32" font-size="13" class="tm">07:00</text>
    ${[58, 92, 70, 118, 84].map((h, k) => `<rect x="${18 + k * 20}" y="${186 - h}" width="12" height="${h}" rx="2" class="${k === 3 ? 'acc' : 'base'}"/>`).join('')}
  </g>
</svg>`,
  bars: () => `<svg class="art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="640" height="400" class="bg"/>${grid(640, 400)}
  <path d="M80 320 H 580" class="ln"/>
  ${[['47', 'base', 0], ['85', 'acc', 1]].map(([v, c, k]) => `<rect x="${170 + k * 170}" y="${320 - v * 2.6}" width="110" height="${v * 2.6}" rx="4" class="${c}"/><text x="${225 + k * 170}" y="${308 - v * 2.6}" font-size="30" text-anchor="middle">${v}%</text>`).join('')}
  <text x="225" y="350" font-size="15" text-anchor="middle" class="tm">baseline</text>
  <text x="395" y="350" font-size="15" text-anchor="middle" class="tm">LightGBM</text>
  <text x="580" y="58" font-size="15" text-anchor="end" class="tm">recall · churn</text>
</svg>`,
  arch: () => `<svg class="art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="640" height="400" class="bg"/>${grid(640, 400)}
  ${[['React', 40], ['Spring', 250], ['MySQL', 460]].map(([n, x], k) => `<g transform="translate(${x} 150)"><rect width="140" height="88" rx="6" class="card strong"/><text x="70" y="52" font-size="19" text-anchor="middle">${n}</text></g>${k < 2 ? `<path d="M${x + 140} 194 H ${x + 210}" class="accs"/><circle cx="${x + 205}" cy="194" r="4" class="acc"/>` : ''}`).join('')}
  <rect x="40" y="284" width="560" height="44" rx="6" class="card"/>
  <text x="60" y="312" font-size="14" class="tm">docker · github actions · ci/cd</text>
  <text x="40" y="110" font-size="14" class="tm">REST · JSON</text>
</svg>`,
  cicd: () => `<svg class="art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="640" height="400" class="bg"/>${grid(640, 400)}
  <path d="M70 200 H 570" class="ln"/>
  ${['push', 'test', 'build', 'scan', 'deploy'].map((n, k) => `<g transform="translate(${70 + k * 125} 200)"><circle r="24" class="${k === 4 ? 'acc' : 'card strong'}"/><path d="M-9 0 l6 6 l12 -13" class="${k === 4 ? 'chk' : 'chk2'}"/><text y="58" font-size="15" text-anchor="middle" class="tm">${n}</text></g>`).join('')}
  <text x="70" y="110" font-size="15" class="tm">main ▸ docker hub ▸ server</text>
</svg>`,
};

/* ---------------- Figuras de los casos (HTML adaptable) ---------------- */
const figWrap = (title, cap, body, label) => `<figure class="fig" aria-labelledby="${label}">
      <div class="fig__head"><div>${T('h3', title, 'fig__title', ` id="${label}"`)}${cap ? T('p', cap, 'fig__cap') : ''}</div></div>
      ${body}
    </figure>`;

const flow = (steps, n) => `<ol class="flow" style="--n:${n || steps.length}">${steps.map((s, i) => `<li${s.hl ? ' class="hl"' : ''}><span class="k label">${String(i + 1).padStart(2, '0')}</span>${T('h4', s.h)}${s.p ? T('p', s.p) : ''}</li>`).join('')}</ol>`;

const barChart = ({ groups, max = 100, fmt = (v) => `${v} %`, fmtEn = (v) => `${v}%`, axis = [0, 25, 50, 75, 100], series }) => {
  const legend = series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i class="${s.cls}"></i>${S(s.name)}</span>`).join('')}</div>` : '';
  const rows = groups.map((g) => `<div class="bars__group"${g.name.hide ? '' : ` role="group" aria-label="${attr(strip(g.name.es))}" data-en-attr="aria-label|${attr(strip(g.name.en))}"`}>
        ${g.name.hide ? '' : T('h4', g.name)}
        ${g.vals.map((v, k) => {
          const s = series[k] || series[0];
          const label = g.rowLabel ? g.rowLabel : s.name;
          return `<div class="bar ${s.cls === 'sw-base' ? 'base' : ''}" title="${attr(strip(label.es))}: ${fmt(v)}"><span class="bar__name">${S(label)}</span><span class="bar__track"><span class="bar__fill" style="--v:${(v / max) * 100}%"></span></span><span class="bar__val"${fmt(v) !== fmtEn(v) ? ` data-en="${fmtEn(v)}"` : ''}>${fmt(v)}</span></div>`;
        }).join('')}
      </div>`).join('');
  return `${legend}<div class="bars" style="margin-top:18px">${rows}</div>
      <div class="axis" aria-hidden="true"><span></span><div>${axis.map((a) => `<span>${a}</span>`).join('')}</div><span></span></div>`;
};

const tableView = (head, rows) => `<details class="tableview"><summary${en(L('Ver como tabla', 'View as table'))}>Ver como tabla</summary>
      <table><thead><tr>${head.map((h) => `<th>${S(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${S(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;

const figures = {
  pipeline: () => figWrap(
    L('Del sistema al informe, cada mañana', 'From source system to report, every morning'),
    L('Arquitectura simplificada. Cada paso corre solo y deja registro.', 'Simplified architecture. Every step runs on its own and leaves a log.'),
    `${flow([
      { h: L('Fuentes', 'Sources'), p: L('Sistemas del negocio por APIs y bases SQL de solo lectura.', 'Business systems through APIs and read-only SQL databases.') },
      { h: L('ETL en Python', 'Python ETL'), p: L('Extrae, limpia y une los datos cada noche.', 'Extracts, cleans and joins the data every night.') },
      { h: L('Control de calidad', 'Quality gate'), p: L('¿Llegaron todas las fuentes y están al día?', 'Did every source arrive, and is it up to date?'), hl: true },
      { h: L('Modelo', 'Model'), p: L('Recalcula las medidas DAX del Power BI con un motor propio.', 'Recalculates the Power BI DAX measures with an in-house engine.') },
      { h: L('Informe web', 'Web report'), p: L('Se publica con los datos hasta ayer, con filtros.', 'Published with data up to yesterday, with filters.') },
    ])}
      <p class="flow-branch"${en(L('<b>Si una fuente falla:</b> el informe no se publica a medias. Espera, reintenta y muestra qué fuente falta.', '<b>If a source fails:</b> the report is never published half-done. It waits, retries and shows which source is missing.'))}><b>Si una fuente falla:</b> el informe no se publica a medias. Espera, reintenta y muestra qué fuente falta.</p>`,
    'fig-pipeline'
  ),
  gate: () => figWrap(
    L('Una cifra equivocada es peor que ninguna', 'A wrong number is worse than no number'),
    L('Dos controles automáticos antes de que alguien vea el informe.', 'Two automatic checks before anyone sees the report.'),
    `<div class="decision">
        ${T('p', L('¿Fuentes al día y cifras iguales a Power BI?', 'Sources up to date and figures equal to Power BI?'), 'decision__q')}
        <div class="decision__path yes"><span class="label"${en(L('Sí', 'Yes'))}>Sí</span>${T('p', L('Se publica la foto del día y queda registrada en el historial.', 'The day’s snapshot is published and logged in the history.'))}</div>
        <span class="decision__or label" aria-hidden="true">/</span>
        <div class="decision__path no"><span class="label">No</span>${T('p', L('Se queda el informe anterior, con un aviso claro, y la comparación diaria me avisa solo de lo nuevo.', 'The previous report stays, with a clear notice, and the daily comparison alerts me only about what’s new.'))}</div>
      </div>`,
    'fig-gate'
  ),
  privacy: () => figWrap(
    L('Privacidad desde el diseño', 'Privacy by design'),
    null,
    `<ul class="pillars">${[
      [L('Datos personales ocultos', 'Personal data hidden'), L('Teléfonos y correos de pacientes se tapan en el servidor, antes de llegar al navegador.', 'Patients’ phones and emails are masked on the server, before reaching the browser.')],
      [L('Acceso por permisos', 'Permission-based access'), L('Cada persona ve solo los informes que le corresponden.', 'Each person sees only the reports they should.')],
      [L('Sin secretos en el código', 'No secrets in code'), L('Credenciales fuera del repositorio y bases de producción en solo lectura.', 'Credentials outside the repository and production databases read-only.')],
    ].map(([h, p], i) => `<li><span class="label num">0${i + 1}</span>${T('h4', h)}${T('p', p)}</li>`).join('')}</ul>`,
    'fig-privacy'
  ),
  models: () => figWrap(
    L('LightGBM encuentra casi el doble de clientes que se van', 'LightGBM finds almost twice as many leaving customers'),
    L('Métricas en el conjunto de prueba (2.025 clientes). El recall es la que importa: cuántos de los que se van detecta el modelo.', 'Test-set metrics (2,025 customers). Recall is what matters: how many of the leavers the model catches.'),
    `${barChart({
      series: [{ name: L('Regresión logística (base)', 'Logistic regression (baseline)'), cls: 'sw-base' }, { name: L('LightGBM', 'LightGBM'), cls: 'sw-acc' }],
      groups: [
        { name: L('Recall · detecta a quien se va', 'Recall · catches leavers'), vals: [47, 85] },
        { name: L('Precisión', 'Precision'), vals: [62, 87] },
        { name: L('Exactitud', 'Accuracy'), vals: [89, 96] },
      ],
    })}
      ${tableView([L('Métrica', 'Metric'), L('Base', 'Baseline'), 'LightGBM'], [[L('Recall', 'Recall'), L('47 %', '47%'), L('85 %', '85%')], [L('Precisión', 'Precision'), L('62 %', '62%'), L('87 %', '87%')], [L('Exactitud', 'Accuracy'), L('89 %', '89%'), L('96 %', '96%')]])}
      ${T('p', L('Fuente: README del repositorio del proyecto.', 'Source: the project repository README.'), 'fig__note')}`,
    'fig-models'
  ),
  importance: () => figWrap(
    L('Lo que delata a un cliente que se va es su comportamiento', 'Behaviour is what gives a leaving customer away'),
    L('Importancia de las 3 variables que más pesan en LightGBM.', 'Importance of the 3 most influential variables in LightGBM.'),
    `${barChart({
      max: 0.2, axis: ['0', '0,05', '0,10', '0,15', '0,20'], fmt: (v) => v.toFixed(2).replace('.', ','), fmtEn: (v) => v.toFixed(2),
      series: [{ name: L('Importancia', 'Importance'), cls: 'sw-acc' }],
      groups: [
        { name: { es: '', en: '', hide: true }, rowLabel: L('Monto total', 'Total amount'), vals: [0.18] },
        { name: { es: '', en: '', hide: true }, rowLabel: L('N.º transacciones', 'No. of transactions'), vals: [0.16] },
        { name: { es: '', en: '', hide: true }, rowLabel: L('Meses inactivo', 'Months inactive'), vals: [0.12] },
      ],
    })}
      ${tableView([L('Variable', 'Variable'), L('Importancia', 'Importance')], [['Total_Trans_Amt', L('0,18', '0.18')], ['Total_Trans_Ct', L('0,16', '0.16')], ['Months_Inactive_12_mon', L('0,12', '0.12')]])}`,
    'fig-importance'
  ),
  arch: () => figWrap(
    L('Arquitectura', 'Architecture'),
    null,
    `<div class="arch">
        <div class="arch__box"><h4>React 18</h4>${T('p', L('Interfaz: productos, existencias y categorías.', 'UI: products, stock and categories.'))}</div>
        <div class="arch__link">REST · JSON</div>
        <div class="arch__box"><h4>Spring Boot 3</h4>${T('p', L('API REST con Spring Web y Data JPA.', 'REST API with Spring Web and Data JPA.'))}</div>
        <div class="arch__link">JPA</div>
        <div class="arch__box"><h4>MySQL</h4>${T('p', L('Base de datos; H2 en memoria para las pruebas.', 'Database; in-memory H2 for tests.'))}</div>
        <div class="arch__lane"><span class="label num">CI/CD</span>${T('span', L('GitHub Actions compila y prueba backend y frontend en cada cambio, y publica la imagen en Docker Hub.', 'GitHub Actions builds and tests backend and frontend on every change, and publishes the image to Docker Hub.'))}</div>
      </div>`,
    'fig-arch'
  ),
  cicd: () => figWrap(
    L('Del push al servidor, sin pasos manuales', 'From push to server, with no manual steps'),
    L('Flujo de .github/workflows/ci-cd.yml en cada push a main.', '.github/workflows/ci-cd.yml flow on every push to main.'),
    flow([
      { h: L('Push a main', 'Push to main'), p: L('Dispara el flujo.', 'Triggers the workflow.') },
      { h: 'CI', p: L('pytest + hadolint.', 'pytest + hadolint.') },
      { h: 'Build', p: L('Buildx con caché; etiqueta versión y latest.', 'Buildx with cache; version and latest tags.') },
      { h: L('Publica y escanea', 'Push & scan'), p: L('Docker Hub + Trivy.', 'Docker Hub + Trivy.'), hl: true },
      { h: L('Despliega', 'Deploy'), p: L('SSH + Docker Compose + healthcheck.', 'SSH + Docker Compose + healthcheck.') },
    ]),
    'fig-cicd'
  ),
};

/* ---------------- INICIO ---------------- */
async function buildHome() {
  const base = '';
  const cards = (
    await Promise.all(
      projects.map(async (p, i) => {
        const art = p.image ? await img(p.image, L(`Captura del sitio de ${p.title.es}`, `Screenshot of the ${p.title.en}`), { sizes: '(min-width:860px) 46vw, 100vw' }) : arts[p.figure]();
        return `
      <article class="work${i === 0 ? ' work--feature' : ''}" data-cats="${p.cats.join(' ')}">
        <a href="proyectos/${p.slug}.html">
          <div class="work__art">${art}${T('span', p.tag, 'work__tag label')}</div>
          <div class="work__body">
            <div class="work__meta label"><span><span class="num">0${i + 1}</span> · ${S(p.category)}</span><span>${p.year}</span></div>
            <h3 class="work__title"><span${en(p.title)}>${p.title.es}</span></h3>
            ${T('p', p.teaser, 'work__teaser')}
            <div class="tags">${p.stack.map((s) => `<span class="tag">${s}</span>`).join('')}</div>
            <span class="work__more"><span${en(L('Ver el caso', 'Read the case'))}>Ver el caso</span><span class="arrow" aria-hidden="true">→</span></span>
          </div>
        </a>
      </article>`;
      })
    )
  ).join('');

  const html = `${head({ title: home.title, desc: home.description, base, path: '', extra: personLd() })}
<body id="top">
${header(base, true)}
<main id="main">

  <!-- HERO -->
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero__grid">
      <div>
        <div class="hero__kicker label fade-in" style="--d:.05s">
          <span class="avail"><i aria-hidden="true"></i>${S(home.available)}</span>
          ${S(home.kicker)}
        </div>
        <h1 class="hero-name" id="hero-title">
          <span class="line"><span style="--d:.1s">Juan Montes</span></span>
          <span class="line"><span style="--d:.22s"><em>Sabogal</em></span></span>
        </h1>
        ${T('p', home.lead, 'hero__lead fade-in', ' style="--d:.55s"')}
        ${T('p', home.role, 'hero__role fade-in', ' style="--d:.7s"')}
        <div class="hero__cta fade-in" style="--d:.85s">
          <a class="btn btn--solid" href="#proyectos"><span${en(L('Ver proyectos', 'View work'))}>Ver proyectos</span><span class="arrow" aria-hidden="true">→</span></a>
          ${cvBtn(base)}
        </div>
      </div>
      <div class="hero__photo fade-in" style="--d:.35s">
        <figure class="portrait">${await img('juan', L('Juan Montes Sabogal en Miami, Florida', 'Juan Montes Sabogal in Miami, Florida'), { sizes: '(min-width:860px) 34vw, 90vw', eager: true })}</figure>
        <div class="whoami" role="note" aria-label="Datos rápidos" data-en-attr="aria-label|Quick facts">
          <div class="whoami__bar" aria-hidden="true"><i></i><i></i><i></i></div>
          <p class="whoami__cmd"><b>$</b> whoami</p>
          <dl>${home.whoami.map((w) => `<div><dt${en(w.k)}>${w.k.es}</dt><dd${en(w.v)}>${w.v.es}</dd></div>`).join('')}</dl>
          <p class="whoami__cmd" aria-hidden="true"><b>$</b> <span class="caret"></span></p>
        </div>
      </div>
    </div>

    <div class="stats" role="list">
      ${home.stats.map((s, i) => `<div class="stat reveal" role="listitem" style="--d:${i * 0.08}s"><b>${s.big}${s.unit ? `<small${en(typeof s.unit === 'string' ? null : s.unit)}>${typeof s.unit === 'string' ? s.unit : s.unit.es}</small>` : ''}</b>${T('p', s.label)}</div>`).join('\n      ')}
    </div>
  </section>

  <div class="stackline" aria-label="Herramientas" data-en-attr="aria-label|Tools">
    <ul class="wrap">${home.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
  </div>

  <!-- PROYECTOS -->
  <section class="section wrap" id="proyectos" aria-labelledby="work-title">
    <div class="sec-head">
      <div>
        <div class="sec-label label reveal"><span class="num">01</span><span${en(L('Proyectos seleccionados', 'Selected work'))}>Proyectos seleccionados</span></div>
        <h2 class="h2 reveal" id="work-title"${en(L('Datos, software <em>y web</em>', 'Data, software <em>and web</em>'))}>Datos, software <em>y web</em></h2>
      </div>
      <div class="filters reveal" role="group" aria-label="Filtrar proyectos" data-en-attr="aria-label|Filter projects">
        ${filters.map((f, i) => `<button class="chip" type="button" data-filter="${f.id}" aria-pressed="${i === 0}"${en(f.label)}>${f.label.es}</button>`).join('')}
      </div>
    </div>
    <p class="filter-status visually-hidden" aria-live="polite"></p>
    <div class="works">${cards}
    </div>
    <p class="more-repos reveal"><span class="label"${en(L('También en GitHub', 'Also on GitHub'))}>También en GitHub</span>${moreRepos.map((r) => `<a class="text-link" href="${r.href}" target="_blank" rel="noopener noreferrer">${S(r.name)}</a> <span class="muted">${r.meta}</span>`).join('')}<a class="text-link" href="${site.github}" target="_blank" rel="noopener noreferrer">github.com/juanmontessabogal ↗</a></p>
  </section>

  <!-- EXPERIENCIA -->
  <section class="section dark" id="experiencia" aria-labelledby="xp-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <div class="sec-label label reveal"><span class="num">02</span><span${en(L('Experiencia', 'Experience'))}>Experiencia</span></div>
          <h2 class="h2 reveal" id="xp-title"${en(L('Datos en la oficina,<br><em>servicio</em> en la calle', 'Data at the desk,<br><em>service</em> on the floor'))}>Datos en la oficina,<br><em>servicio</em> en la calle</h2>
        </div>
      </div>

      <div class="xp-grid">
        <article class="xp-card xp-card--wide reveal">
          <div>
            <span class="badge label"><i></i>${S(work.dn.badge)}</span>
            <h3 class="xp-org" style="margin-top:18px">Dental <em>Network</em></h3>
            ${T('p', work.dn.role, 'xp-role', ' style="margin-top:14px"')}
            ${T('p', work.dn.when, 'xp-when label', ' style="margin-top:6px"')}
            ${T('p', work.dn.note, 'muted', ' style="margin-top:14px"')}
          </div>
          <div>
            <ul class="bullets">${work.dn.bullets.map((b) => T('li', b)).join('')}</ul>
            <a class="text-link" href="proyectos/${work.dn.caseSlug}.html"${en(L('Ver cómo lo hice →', 'See how I did it →'))}>Ver cómo lo hice →</a>
          </div>
        </article>

        <article class="xp-card reveal">
          <span class="badge label"><i></i>${S(work.hershey.badge)}</span>
          <h3 class="xp-org">Hershey<em>park</em></h3>
          ${T('p', work.hershey.where, 'xp-when label')}
          <ol class="ladder" style="margin-top:8px">${work.hershey.roles.map((r) => `<li${r.up ? ' class="up"' : ''}>${T('p', r.when, 'label muted')}<h4>${S(r.title)}${r.up ? `<span class="up-tag label"${en(L('↑ ascenso', '↑ promoted'))}>↑ ascenso</span>` : ''}</h4>${T('p', r.text)}</li>`).join('')}</ol>
        </article>

        <article class="xp-card reveal" style="--d:.1s">
          <span class="badge label"><i></i>${S(work.pizza.badge)}</span>
          <h3 class="xp-org">La Fuente <em>de la Pizza</em></h3>
          ${T('p', work.pizza.role, 'xp-role')}
          ${T('p', work.pizza.text, 'muted')}
          <svg class="menu-art" viewBox="0 0 420 250" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="418" height="248" rx="8" class="m-card"/>
            <text x="210" y="46" text-anchor="middle" class="m-title">Menú</text>
            <path d="M150 62 H 270" class="m-rule"/>
            ${[0, 1, 2, 3].map((k) => { const y = 96 + k * 38; const w = [118, 92, 136, 104][k]; return `<rect x="40" y="${y - 8}" width="${w}" height="9" rx="4.5" class="m-item"/><path d="M${48 + w} ${y} H 330" class="m-dots"/><rect x="340" y="${y - 8}" width="40" height="9" rx="4.5" class="m-price"/>`; }).join('')}
          </svg>
        </article>
      </div>

      <div class="edu">
        <div class="sec-label label reveal"><span class="num">—</span><span${en(L('Formación', 'Education'))}>Formación</span></div>
        <div class="edu__list">
          ${education.map((e) => `<div class="edu__item reveal">${T('p', e.when, 'label muted')}${T('h3', e.title)}<p>${e.org}</p>${T('p', e.extra)}</div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- SOBRE MÍ -->
  <section class="section wrap" id="sobre-mi" aria-labelledby="about-title">
    <div class="sec-label label reveal" style="margin-bottom:28px"><span class="num">03</span><span id="about-title"${en(L('Sobre mí', 'About me'))}>Sobre mí</span></div>
    <div class="about">
      <div>
        ${T('p', about.lead, 'about__lead reveal')}
        <div class="prose reveal">${about.body.map((b) => T('p', b)).join('')}</div>
      </div>
      <dl class="facts reveal">
        ${about.facts.map((f) => `<div><dt class="label"${en(f.k)}>${f.k.es}</dt><dd${en(f.v)}>${f.v.es}</dd></div>`).join('')}
      </dl>
    </div>

    <div class="principles">
      ${about.principles.map((p, i) => `<div class="principle reveal" style="--d:${i * 0.08}s"><span class="label num">${p.n}</span>${T('h3', p.h)}${T('p', p.p)}</div>`).join('\n      ')}
    </div>

    <div style="margin-top:var(--section)">
      <div class="sec-label label reveal"><span class="num">—</span><span${en(L('Habilidades', 'Skills'))}>Habilidades</span></div>
      <div class="skills">
        ${skills.map((s, i) => `<div class="reveal" style="--d:${i * 0.06}s">${T('h3', s.title)}<ul>${s.items.map((it) => `<li>${S(it)}</li>`).join('')}</ul></div>`).join('\n        ')}
      </div>
    </div>
  </section>

  <!-- CONTACTO -->
  <section class="section contact" id="contacto" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="sec-label label reveal" style="margin-bottom:24px"><span class="num">04</span><span${en(L('Contacto', 'Contact'))}>Contacto</span></div>
      <h2 class="contact__big reveal" id="contact-title"${en(L('¿Construimos algo <em>confiable</em>?', 'Shall we build something <em>reliable</em>?'))}>¿Construimos algo <em>confiable</em>?</h2>
      <div class="contact__row">
        <div class="reveal">
          <p class="label muted" style="margin-bottom:10px"${en(L('Escríbeme', 'Write to me'))}>Escríbeme</p>
          <a class="contact__mail link" href="mailto:${site.email}">${site.email}</a><br>
          <button class="copy" type="button" data-copy="${site.email}"><span class="copy__label"${en(L('Copiar correo', 'Copy email'))}>Copiar correo</span><span aria-hidden="true">⧉</span></button>
        </div>
        <div class="contact__links reveal">
          <a class="btn btn--solid" href="${site.cv.es}" data-en-attr="href|${site.cv.en}" download><span${en(L('Descargar CV (PDF)', 'Download CV (PDF)'))}>Descargar CV (PDF)</span><span class="arrow" aria-hidden="true">↓</span></a>
          <a class="btn" href="${site.cvPage.es}" data-en-attr="href|${site.cvPage.en}"><span${en(L('Ver CV en línea', 'View CV online'))}>Ver CV en línea</span><span class="arrow arrow--ne" aria-hidden="true">↗</span></a>
          <a class="btn" href="${site.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn<span class="arrow arrow--ne" aria-hidden="true">↗</span></a>
          <a class="btn" href="${site.github}" target="_blank" rel="noopener noreferrer">GitHub<span class="arrow arrow--ne" aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>
</main>
${footer(base)}
</body>
</html>
`;
  await writeFile('index.html', html);
}

/* ---------------- CASO DE ESTUDIO ---------------- */
async function buildCase(p, i) {
  const base = '../';
  const next = projects[(i + 1) % projects.length];
  const total = String(projects.length).padStart(2, '0');
  const n = String(i + 1).padStart(2, '0');
  const title = L(`${strip(p.title.es)} | Juan Montes Sabogal`, `${strip(p.title.en)} | Juan Montes Sabogal`);

  const gallery = p.gallery
    ? `<div class="gallery">${(
        await Promise.all(
          p.gallery.map(async (g, k) => `<figure class="shot reveal">
        <button type="button" data-full="${base}assets/img/${g.img}.webp" aria-label="Ampliar: ${attr(g.cap.es)}" data-en-attr="aria-label|Enlarge: ${attr(g.cap.en)}">
          <div class="browser"><div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i><span>${g.url}</span></div>${await img(g.img, L(`${p.title.es}: ${g.cap.es}`, `${p.title.en}: ${g.cap.en}`), { base, sizes: '(min-width:1320px) 1180px, 92vw' })}</div>
        </button>
        <figcaption><span class="num">${String(k + 1).padStart(2, '0')}</span><span${en(g.cap)}>${g.cap.es}</span></figcaption>
      </figure>`)
        )
      ).join('\n      ')}</div>`
    : '';
  const figs = (p.figures || []).map((f) => figures[f]()).join('\n    ');

  const html = `${head({ title, desc: L(strip(p.sub.es), strip(p.sub.en)), base, path: `proyectos/${p.slug}.html` })}
<body>
<div class="progress" aria-hidden="true"></div>
${header(base)}
<main id="main">
  <section class="case-hero wrap">
    <div class="crumbs label">
      <a class="link" href="${base}index.html#proyectos"><span aria-hidden="true">← </span><span${en(L('Todos los proyectos', 'All work'))}>Todos los proyectos</span></a>
      <span><span class="num">${n}</span> / ${total}</span>
    </div>
    ${T('p', p.category, 'case-cat label fade-in', ' style="--d:.05s"')}
    <h1 class="case-title fade-in" style="--d:.12s"><span${en(p.title)}>${p.title.es}</span></h1>
    ${T('p', p.sub, 'case-sub fade-in', ' style="--d:.3s"')}
    <dl class="case-meta fade-in" style="--d:.45s">
      ${p.meta.map((m) => `<div><dt class="label"${en(m.k)}>${m.k.es}</dt><dd${en(m.v)}>${m.v.es}</dd></div>`).join('\n      ')}
    </dl>
    ${p.confidential ? `<p class="notice">${icons.lock}<span${en(p.confidential)}>${p.confidential.es}</span></p>` : ''}
  </section>

  <section class="wrap">
    <div class="block">
      <div class="block__label label reveal"><span class="num">01</span><span${en(L('El problema', 'The problem'))}>El problema</span></div>
      <div class="reveal">${T('p', p.challenge, 'lead')}</div>
    </div>
    <div class="block">
      <div class="block__label label reveal"><span class="num">02</span><span${en(L('Qué hice', 'What I did'))}>Qué hice</span></div>
      <div class="reveal"><ol class="steps">${p.did.map((d) => `<li><span${en(d)}>${d.es}</span></li>`).join('')}</ol></div>
    </div>
    <div class="block">
      <div class="block__label label reveal"><span class="num">03</span><span${en(L('Resultado', 'Outcome'))}>Resultado</span></div>
      <div class="result reveal">
        ${T('p', p.result, 'lead')}
        <div>
          <p class="label muted" style="margin-bottom:12px"${en(L('Herramientas y métodos', 'Tools & methods'))}>Herramientas y métodos</p>
          <div class="tags">${p.tools.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
        ${p.links.length ? `<div class="ext">${p.links.map((l) => `<a class="btn btn--solid" href="${l.href}" target="_blank" rel="noopener noreferrer"><span${en(l.label)}>${l.label.es}</span><span class="arrow arrow--ne" aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
      </div>
    </div>
  </section>

  <section class="wrap figs" aria-label="Detalle visual" data-en-attr="aria-label|Visual detail">
    ${figs}
    ${gallery}
  </section>

  <a class="next" href="${next.slug}.html">
    <div class="wrap">
      <span class="label"${en(L('Siguiente proyecto', 'Next project'))}>Siguiente proyecto</span>
      <span class="next__title"><span${en(next.title)}>${next.title.es}</span><span class="arrow" aria-hidden="true">→</span></span>
    </div>
  </a>
</main>
${footer(base)}
${p.gallery ? `
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Galería" aria-hidden="true">
  <div class="lightbox__top"><span class="lightbox__count">01 / 01</span><button class="lb-btn" type="button" data-lb="close" aria-label="Cerrar" data-en-attr="aria-label|Close">✕</button></div>
  <div class="lightbox__stage"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""></div>
  <div class="lightbox__bottom"><span class="lightbox__caption"></span><span style="display:flex;gap:8px"><button class="lb-btn" type="button" data-lb="prev" aria-label="Anterior" data-en-attr="aria-label|Previous">←</button><button class="lb-btn" type="button" data-lb="next" aria-label="Siguiente" data-en-attr="aria-label|Next">→</button></span></div>
</div>` : ''}
</body>
</html>
`;
  await writeFile(`proyectos/${p.slug}.html`, html);
}

/* ---------------- 404 y sitemap ---------------- */
async function build404() {
  const html = `${head({ title: L('Página no encontrada | Juan Montes Sabogal', 'Page not found | Juan Montes Sabogal'), desc: L('Esta página no existe.', 'This page does not exist.'), base: '/', path: '404.html' })}
<body>
${header('/')}
<main id="main" class="section wrap">
  <p class="label num">404</p>
  <h1 class="case-title"${en(L('Esta consulta no devolvió <em>filas</em>.', 'This query returned <em>zero rows</em>.'))}>Esta consulta no devolvió <em>filas</em>.</h1>
  <p class="case-sub"${en(L('La página que buscas no existe o cambió de lugar.', 'The page you’re looking for doesn’t exist or has moved.'))}>La página que buscas no existe o cambió de lugar.</p>
  <p style="margin-top:28px"><a class="btn btn--solid" href="/"><span${en(L('Volver al inicio', 'Back home'))}>Volver al inicio</span><span class="arrow" aria-hidden="true">→</span></a></p>
</main>
${footer('/')}
</body>
</html>
`;
  await writeFile('404.html', html);
}

const today = new Date().toISOString().slice(0, 10);
await mkdir('proyectos', { recursive: true });
await buildHome();
for (const [i, p] of projects.entries()) await buildCase(p, i);
await build404();
await writeFile('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...projects.map((p) => `proyectos/${p.slug}.html`)].map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
await writeFile('robots.txt', `User-agent: *\nAllow: /\nDisallow: /cv/\nSitemap: ${site.url}sitemap.xml\n`);
console.log(`Listo: index.html + ${projects.length} casos + 404 · CSP script sha256-${EARLY_HASH}`);

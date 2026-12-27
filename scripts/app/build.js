const fs = require("node:fs");
const path = require("node:path");
const categories = [
  { slug: "windows", label: "Aplicaciones para Windows", badge: "WINDOWS", description: "Aplicaciones de escritorio para trabajar con imágenes, documentos, bases de datos y video.", title: "Aplicaciones para Windows", apps: require("./windows") },
  { slug: "dev", label: "Apps para developers", badge: "DESARROLLO", description: "Herramientas para compilar, publicar y administrar tus aplicaciones.", title: "Herramientas para desarrollo", apps: require("./development") },
  { slug: "mobile", label: "Aplicaciones móviles", badge: "MÓVIL", description: "Aplicaciones para usar desde tu dispositivo móvil.", title: "Aplicaciones móviles", apps: require("./mobile") }
];
const output = path.join(__dirname, "../../docs/app");
const origin = "https://frankgp.com";
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const e = escapeHtml;
const icon = name => fs.readFileSync(path.join(__dirname, "../../node_modules/lucide-static/icons", name + ".svg"), "utf8").replace("<svg", '<svg aria-hidden="true" focusable="false"');
function header(category) {
  return `<header class="border-b border-slate-800"><div class="shell flex h-20 items-center justify-between gap-4"><a class="brand" href="/app/">Frank <span>GP</span><small> / ${e(category.badge)}</small></a><div class="header-actions"><a class="main-site-link" href="/">Inicio</a><button type="button" class="theme-switch" data-theme-toggle aria-label="Cambiar tema de color" aria-pressed="false"><span class="theme-light">${icon("sun")}</span><span class="theme-dark">${icon("moon")}</span></button><nav aria-label="Navegación de aplicaciones"><details class="app-switcher"><summary>Aplicaciones ${icon("chevron-down")}</summary><div class="app-switcher-menu">${categories.map(group => `<div class="app-switcher-group"><p>${e(group.label)}</p>${group.apps.map(app => `<a href="/app/${e(group.slug)}/${e(app.slug)}/">${icon(app.icon)} ${e(app.name)}</a>`).join("")}</div>`).join("")}<div class="app-switcher-group"><p>Aplicaciones web</p><a href="/app/password-manager/">${icon("lock-keyhole")} Password Manager</a></div><a class="app-switcher-all" href="/app/">Ver todas las aplicaciones ${icon("arrow-right")}</a></div></details></nav></div></div></header>`;
}
function footer(category) {
  return `<footer class="shell footer"><a href="/portfolio/">Diseñado y desarrollado por Frank GP ${icon("arrow-up-right")}</a></footer>`;
}
function page({title, description, canonical, content, category, head = ""}) {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${origin}${canonical}">
<script>(function(){try{var theme=localStorage.getItem("theme");if(theme==="light"||theme==="dark")document.documentElement.dataset.theme=theme;else document.documentElement.dataset.theme=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}})();</script>
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:type" content="website">${head}
<link rel="icon" href="/favicon-512.webp" type="image/webp"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/css/theme.css?v=20261227T183543"><link rel="stylesheet" href="/app/shared/styles.css?v=20270101T005937"></head>
<body><a class="skip-link" href="#contenido">Ir al contenido</a>${header(category)}<main id="contenido">${content}</main>${footer(category)}<script src="/app/shared/app-switcher.js?v=20261227T183543" defer></script><script src="/app/shared/theme.js?v=20261227T183543" defer></script></body></html>
`;
}
function card(app, category) {
  return `<a class="app-card group" href="/app/${category.slug ? e(category.slug) + "/" : ""}${e(app.slug)}/"><div class="flex items-start justify-between gap-4"><span class="app-icon">${icon(app.icon)}</span><span class="card-arrow">${icon("arrow-up-right")}</span></div><p class="eyebrow mt-8">${e(app.kind)}</p><h2 class="mt-2 text-2xl font-semibold text-white">${e(app.name)}</h2><p class="mt-3 text-sm leading-6 text-slate-400">${e(app.description)}</p><span class="card-link">Conocer aplicación ${icon("arrow-right")}</span></a>`;
}
const hubCategory = { badge: "APLICACIONES", title: "Aplicaciones de Frank GP" };
const webApps = [
  { slug: "password-manager", kind: "Aplicación web", name: "Password Manager", icon: "lock-keyhole", description: "Organiza tus credenciales en una bóveda local y consulta tus registros desde el navegador." }
];
const catalogSections = [
  ...categories.map(category => ({ id: category.slug, title: category.label, apps: category.apps, category })),
  { id: "web", title: "Aplicaciones web", apps: webApps, category: { slug: "" } }
];
const sections = catalogSections.map(section => `<section id="${e(section.id)}" class="shell catalog-section" data-catalog-section aria-labelledby="${e(section.id)}-title"><div class="section-heading"><h2 id="${e(section.id)}-title" class="section-title">${e(section.title)}</h2></div><div class="grid gap-5 md:grid-cols-2">${section.apps.map(app => card(app, section.category)).join("")}</div></section>`).join("");
const controls = `<section class="shell catalog-controls" id="catalog-controls" hidden aria-label="Buscar y filtrar aplicaciones"><label class="search-label" for="catalog-search">Buscar aplicaciones</label><div class="search-field">${icon("search")}<input id="catalog-search" type="search" placeholder="Buscar por nombre o descripción" autocomplete="off"></div><div class="filter-row" role="group" aria-label="Filtrar por categoría"><button type="button" class="filter-button" data-filter="all" aria-pressed="true">Todas</button>${catalogSections.map(section => `<button type="button" class="filter-button" data-filter="${e(section.id)}" aria-pressed="false">${e(section.title)}</button>`).join("")}</div><p id="catalog-count" class="catalog-count" role="status" aria-live="polite"></p></section><div class="shell empty-results" id="catalog-empty" hidden><p>No encontramos aplicaciones con esos filtros.</p><button type="button" id="catalog-clear">Limpiar búsqueda y filtros</button></div>`;
const hubContent = `<section class="shell catalog-hero catalog-home-hero"><p class="eyebrow">APLICACIONES DE FRANK GP</p><h1 class="hero-title">Herramientas para<br><span>hacer más, con menos.</span></h1><p class="hero-copy">Aplicaciones para Windows, móviles, desarrollo y la web.</p></section>${controls}${sections}<script src="/app/shared/catalog.js?v=20261227T183543" defer></script>`;
fs.writeFileSync(path.join(output, "index.html"), page({ title: "Aplicaciones | Frank GP", description: "Aplicaciones para Windows, móviles y herramientas para desarrollo.", canonical: "/app/", content: hubContent, category: hubCategory }));
for (const category of categories) {
const apps = category.apps;
const categoryOutput = path.join(output, category.slug);
fs.mkdirSync(categoryOutput, { recursive: true });
const catalog = `<section class="shell catalog-hero"><p class="eyebrow">${e(category.title.toUpperCase())}</p><h1 class="hero-title">Herramientas para<br><span>hacer más, con menos.</span></h1><p class="hero-copy">${e(category.description)}</p></section><section class="shell catalog-section" aria-labelledby="apps-title"><div class="section-heading"><div><p class="eyebrow">LA COLECCIÓN</p><h2 id="apps-title" class="section-title">Encuentra tu herramienta.</h2></div><p class="text-sm text-slate-400">${apps.length} aplicaciones en el catálogo.</p></div><div class="grid gap-5 md:grid-cols-2">${apps.map(app => card(app, category)).join("")}</div></section>`;
if (category.slug !== "windows") {
  fs.writeFileSync(path.join(categoryOutput, "index.html"), page({title:category.title + " | Frank GP",description:category.description,canonical:"/app/" + category.slug + "/",content:catalog,category}));
}
for (const app of apps) {
  const dir = path.join(categoryOutput, app.slug);
  fs.mkdirSync(dir, {recursive:true});
  const visual = app.image ? `<img class="product-image${app.imagePortrait ? " product-image-portrait" : ""}" src="${e(app.image)}" alt="${e(app.imageAlt)}" fetchpriority="high">` : `<div class="product-placeholder"><span class="placeholder-icon">${icon(app.icon)}</span><span>${e(app.name)}</span><small>${e(category.title.toUpperCase())}</small></div>`;
  const download = app.primaryUrl ? `<a class="primary-button" href="${e(app.primaryUrl)}">${icon(app.primaryIcon)} ${e(app.primaryLabel)}</a>` : app.download ? `<a class="primary-button" href="${e(app.download)}">${icon("download")} ${e(app.downloadLabel)}</a><p class="mt-3 text-sm text-slate-400">${e(app.downloadNote)}</p>${app.secondary ? `<a class="secondary-link" href="${e(app.secondary)}">${icon("download")} ${e(app.secondaryLabel)}</a>` : ""}` : `<p class="status"><span class="status-dot"></span>${e(app.status)}</p>`;
  const features = app.features.map(([title, description], index) => `<article class="feature"><span class="feature-number">0${index + 1}</span><h3>${e(title)}</h3><p>${e(description)}</p></article>`).join("");
  const gallery = app.gallery ? `<section class="shell gallery"><img class="gallery-image" src="${e(app.gallery)}" alt="${e(app.galleryAlt)}" loading="lazy"><div><p class="eyebrow">TU BIBLIOTECA</p><h2 class="section-title">Encuentra la imagen que buscas.</h2><p class="mt-4 leading-7 text-slate-400">Explora tus carpetas en cuadrícula y abre cualquier imagen para verla con detalle.</p></div></section>` : "";
  const video = app.videoId ? `<section class="shell video-section" aria-labelledby="video-title"><p class="eyebrow">EN VIDEO</p><h2 id="video-title" class="section-title">Conoce ${e(app.name)} en acción.</h2><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(app.videoId)}" title="Video de ${e(app.name)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></section>` : "";
  const install = app.install ? `<section class="shell requirements"><div><p class="eyebrow">INSTALACIÓN</p><h2 class="text-2xl font-semibold text-white">Instala con Go</h2></div><code>${e(app.install)}</code></section>` : "";
  const language = app.language ? `<a class="secondary-link" href="/app/windows/img-viewer/en/" lang="en">${icon("languages")} English version</a>` : "";
  const content = `<section class="shell product-hero"><div><a class="back-link" href="/app/#${e(category.slug)}">${icon("arrow-left")} Todas las aplicaciones</a><p class="eyebrow mt-10">${e(app.kind)} · ${e(category.badge)}</p><h1 class="product-title">${e(app.headline)}</h1><p class="hero-copy">${e(app.description)}</p><div class="mt-8">${download}</div>${language}</div>${visual}</section><section class="shell features-section"><p class="eyebrow">HECHO PARA TU DÍA A DÍA</p><h2 class="section-title">Conoce ${e(app.name)}.</h2><div class="feature-grid">${features}</div></section>${gallery}${video}${install}<section class="shell requirements"><div><p class="eyebrow">ANTES DE EMPEZAR</p><h2 class="text-2xl font-semibold text-white">Requisitos</h2></div><div><p>${e(app.requirements)}</p>${app.requirementsUrl ? `<a class="secondary-link" href="${e(app.requirementsUrl)}">${icon("download")} ${e(app.requirementsLabel)}</a>` : ""}</div></section>`;
  const extra = app.language ? `<link rel="alternate" hreflang="es" href="${origin}/app/windows/img-viewer/"><link rel="alternate" hreflang="en" href="${origin}/app/windows/img-viewer/en/"><link rel="alternate" hreflang="x-default" href="${origin}/app/windows/img-viewer/">` : "";
  fs.writeFileSync(path.join(dir, "index.html"), page({title:app.name+" | Frank GP",description:app.description,canonical:"/app/"+category.slug+"/"+app.slug+"/",content,category,head:extra}));
}
}
const tester = require("./internal-tester");
const mailto = "mailto:" + tester.email + "?subject=" + encodeURIComponent(tester.subject);
const testerCategory = { badge: "ACCESO ANTICIPADO", title: "Acceso anticipado" };
const preLaunchApps = require("./mobile").filter(app => app.preLaunch).map(({ slug, name }) => ({ slug, name }));
const preLaunchData = JSON.stringify(preLaunchApps).replace(/</g, "\\u003c");
const testerContent = `<section class="shell tester-hero"><div class="tester-hero-copy"><p class="eyebrow">ACCESO ANTICIPADO · ANDROID</p><h1 id="pre-launch-title">Accede antes del <span>lanzamiento.</span></h1><p class="tester-lead">Participa en el prelanzamiento y descubre la aplicación antes de su lanzamiento.</p><div class="tester-actions"><a class="primary-button" id="pre-launch-contact" href="${e(mailto)}">${icon("mail")} Solicitar acceso por correo</a><p>Escríbeme a <a href="mailto:${e(tester.email)}">${e(tester.email)}</a></p></div></div></section>
<section class="shell tester-steps" aria-labelledby="tester-steps-title"><p class="eyebrow">CÓMO PARTICIPAR</p><h2 id="tester-steps-title">Tres pasos para comenzar.</h2><div class="tester-grid"><article class="feature"><span class="feature-number">01</span><h3>Escríbeme</h3><p id="pre-launch-instructions">Envíame un correo indicando la aplicación que te interesa y la cuenta de Google que usas en Play Store.</p></article><article class="feature"><span class="feature-number">02</span><h3>Recibe las indicaciones</h3><p>Te responderé con los pasos para acceder cuando tu cuenta esté habilitada.</p></article><article class="feature"><span class="feature-number">03</span><h3>Explora a tu ritmo</h3><p>Accede a la aplicación y descubre sus funciones a tu ritmo.</p></article></div></section>
<script id="pre-launch-apps" type="application/json">${preLaunchData}</script>
<script src="/app/shared/pre-launch.js?v=20261227T183543" defer></script>
`;
const testerDir = path.join(output, "mobile", "pre-launch");
fs.mkdirSync(testerDir, { recursive: true });
fs.writeFileSync(path.join(testerDir, "index.html"), page({ title: "Acceso anticipado | Frank GP", description: "Solicita acceso anticipado a aplicaciones para Android.", canonical: "/app/mobile/pre-launch/", content: testerContent, category: testerCategory }));
console.log("Catálogos y fichas generados.");

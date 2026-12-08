```sh
http-server docs -c-1
```

# fgp555.github.io

> - https://frankgp.com
> - https://frankgp.com/app/call
> - https://frankgp.com/app/stats

# App

> - https://frankgp.com/app/md-to-pdf
> - https://frankgp.com/app/password-manager
> - https://frankgp.com/app/proyect-calc
> - https://frankgp.com/app/video-player

## Estructura y mantenimiento

- `docs/`: raíz pública del sitio (HTML, recursos, apps y CV).
- `scripts/`: mantenimiento local; ejecutar desde la raíz del repositorio.
- `docs/`: documentación interna, fuera del contenido publicado.
- `npm run build`: actualiza las versiones de caché en `docs/`.
- `npm run pdf`: genera el único PDF en español (máximo 3 páginas) en `docs/cv/`.
- `npm run linkedin:profile`: lee `docs/assets/js/data.js`.

## Publicación

El workflow `.github/workflows/pages.yml` publica únicamente `docs/` en GitHub Pages al hacer push a `main`, o mediante ejecución manual.
En GitHub, configurar **Settings → Pages → Build and deployment → Source → GitHub Actions** antes del despliegue.
Mantener el dominio personalizado `frankgp.com` en Pages; `docs/CNAME` conserva el archivo del dominio.
Las URLs públicas siguen siendo `/`, `/cv/`, `/portfolio/`, etc.; no llevan `/docs/`.

## Datos de proyectos

Editar únicamente `docs/assets/js/data.js`: `projects` alimenta todo el portafolio. Agregar `cv: { order, summary, achievements }` para incluir un proyecto en el CV y `featured: { order, badge, metric }` para destacarlo en portada. Los textos son solo en español; no se mantienen listas paralelas. Los logros completos se conservan en `details`.

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Borrador: la misma página armada desde la rama `edicion`, en /borrador/, para que la
// clienta vea lo que cambia en el panel antes de publicarlo (PUBLIC_BORRADOR=1).
const borrador = process.env.PUBLIC_BORRADOR === '1';

// En GitHub Actions las fotos ya procesadas se guardan entre publicaciones (ASTRO_CACHE_DIR),
// así no se vuelven a procesar todas cada vez.
const cacheDir = process.env.ASTRO_CACHE_DIR;

// TODO(clienta): dominio propio. Cuando exista, cambiar `site` y quitar `base`.
export default defineConfig({
  ...(cacheDir ? { cacheDir } : {}),
  site: 'https://elias2019d-commits.github.io',
  base: borrador ? '/boat-house-guatape/borrador' : '/boat-house-guatape',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: borrador ? [] : [sitemap()],
  image: { responsiveStyles: false },
  build: { inlineStylesheets: 'always' },
});

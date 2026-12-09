import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { quasar, transformAssetUrls } from '@quasar/vite-plugin'

// The booking prototype is a small app that imports the Presto components
// straight from ../src. Nothing is copied or forked. It is built into the
// Storybook's static folder, so the published site serves it at /prototype/.
const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const repoRoot = here('../../../')
const quiet = { silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] }

export default defineConfig({
  root: here('./'),
  // Relative asset paths, so the build works under any address.
  base: './',
  // The optional Google Maps key is read from the repository root .env
  // (gitignored), the same place the Storybook reads it from.
  envDir: repoRoot,
  plugins: [
    vue({ template: { transformAssetUrls } }),
    quasar({ sassVariables: here('../src/css/quasar.variables.scss') }),
  ],
  resolve: {
    alias: { '@lib': here('../src') },
  },
  css: {
    // Quasar's Sass still uses @import and the global built-ins.
    preprocessorOptions: { scss: quiet, sass: quiet },
  },
  server: {
    port: 6310,
    fs: { allow: [repoRoot] },
  },
  build: {
    outDir: here('../../../.storybook/static/prototype'),
    emptyOutDir: true,
  },
})

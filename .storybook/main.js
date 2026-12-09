import { mergeConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { quasar } from '@quasar/vite-plugin'
import remarkGfm from 'remark-gfm'
import { productSassVariables, scopeProductCss } from './product-scope.js'
import { STORY_ORDER } from './story-order.js'

/** @type { import('@storybook/vue3-vite').StorybookConfig } */
const config = {
  // Three sources, one sidebar. The case study comes first. Each product keeps
  // its own folder and sits under its own root, so nothing in one can collide
  // with the other (53 page ids and 17 component file names are shared).
  stories: [
    '../case-study/**/*.mdx',
    { directory: '../products/presto/src', files: '**/*.@(mdx|stories.@(js|jsx|ts|tsx))', titlePrefix: 'Presto Booking' },
    { directory: '../products/admin/src', files: '**/*.@(mdx|stories.@(js|jsx|ts|tsx))', titlePrefix: 'EventPipe Admin' },
  ],
  // Sidebar order. Storybook 11 sorts here; `parameters.options.storySort` in
  // preview.js is no longer read.
  storySorts: [{ order: STORY_ORDER }],
  addons: [
    '@storybook/addon-themes',
    {
      // MDX ships without GFM, so markdown tables would render as raw pipes.
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: { remarkPlugins: [remarkGfm] },
        },
      },
    },
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  docs: {},
  staticDirs: ['./static'],
  // The top of the sidebar is the work, not Storybook's own onboarding.
  features: { sidebarOnboardingChecklist: false },
  core: { disableWhatsNewNotifications: true, disableTelemetry: true },
  async viteFinal(baseConfig) {
    // Storybook 11 no longer adds the Vue plugin itself, so it is added here
    // (once: a second copy breaks .vue compilation). Quasar's plugin must come
    // after it. Quasar's single-theme `sassVariables` option is off:
    // productSassVariables() does that job per product.
    const hasVue = (baseConfig.plugins || []).flat(Infinity).some((p) => p && p.name === 'vite:vue')
    return mergeConfig(baseConfig, {
      plugins: [...(hasVue ? [] : [vue()]), quasar({ sassVariables: false }), productSassVariables()],
      css: {
        postcss: { plugins: [scopeProductCss()] },
        preprocessorOptions: {
          // Quasar's Sass still uses @import and the global built-ins.
          scss: { silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] },
          sass: { silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] },
        },
      },
    })
  },
}

export default config

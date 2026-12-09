import { setup } from '@storybook/vue3-vite'
import { addons } from 'storybook/preview-api'
import { Quasar, Notify, Dialog, Loading, Dark } from 'quasar'
import * as QComponents from 'quasar'

// Icons and the fallback font, shared by both products.
import '@quasar/extras/material-icons/material-icons.css'
import '@quasar/extras/roboto-font/roboto-font.css'

// Presto, the guest booking site: Quasar compiled with Presto's brand
// variables, its global styles, then its docs-page styles. Everything under
// products/presto is scoped to <html data-ds="presto"> at build time
// (.storybook/product-scope.js).
import '../products/presto/src/css/quasar-core.scss'
import '../products/presto/src/css/app.scss'
import '../products/presto/storybook/docs-theme.css'

// EventPipe Admin, the back office: the same three layers, scoped to
// <html data-ds="admin">.
import '../products/admin/src/css/quasar-core.scss'
import '../products/admin/src/css/app.scss'
import '../products/admin/storybook/preview-theme.css'
import { withQuasarTheme } from '../products/admin/storybook/withQuasarTheme.js'

// Shared docs-page styles (the case study pages and the page chrome).
import './preview.css'

/* ---- Which product is on screen -------------------------------------------
 * Page ids say which product they belong to: Presto's start with
 * "presto-booking-", the admin's with "eventpipe-admin-". The case study pages
 * belong to neither and get neither theme. */
const productOf = (id = '') =>
  id.startsWith('presto-booking-') ? 'presto' : id.startsWith('eventpipe-admin-') ? 'admin' : null

function showProduct(id) {
  const product = productOf(id || '')
  const html = document.documentElement
  if (product) html.dataset.ds = product
  else delete html.dataset.ds
  // Quasar's dark mode is page-global and only the admin has a dark theme.
  if (product !== 'admin' && Dark.isActive) Dark.set(false)
}

// Set it before the first paint, then again on every page change.
showProduct(new URLSearchParams(window.location.search).get('id'))
const channel = addons.getChannel()
channel.on('setCurrentStory', ({ storyId }) => showProduct(storyId))
channel.on('currentStoryWasSet', ({ storyId }) => showProduct(storyId))

// Register Quasar for every story and make every Q* component available, so
// story templates can use <q-*> tags without per-file imports.
setup((app) => {
  app.use(Quasar, { plugins: { Notify, Dialog, Loading } })

  for (const [name, component] of Object.entries(QComponents)) {
    if (
      /^Q[A-Z]/.test(name) &&
      component &&
      (component.render || component.setup || component.__name || component.name)
    ) {
      app.component(name, component)
    }
  }
})

/* ---- Per-product decorators ------------------------------------------------
 * Each product keeps the one decorator its own Storybook had. */

// Presto: docs pages show many stories at once, so overlay components (DsModal,
// DsSidePanel, the cart fly-out) render in place there instead of covering the page.
const prestoInline = (story, ctx) => {
  if (productOf(ctx.id) !== 'presto') return story()
  return { components: { story }, provide: { dsInline: ctx.viewMode === 'docs' }, template: '<story />' }
}

// Admin: the Theme toolbar switches Quasar's real dark mode.
const adminTheme = (story, ctx) => {
  showProduct(ctx.id)
  return productOf(ctx.id) === 'admin' ? withQuasarTheme(story, ctx) : story()
}

/** @type { import('@storybook/vue3-vite').Preview } */
const preview = {
  decorators: [prestoInline, adminTheme],
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: '#ffffff' },
        grey: { name: 'grey', value: '#f5f5f7' },
        dark: { name: 'dark', value: '#141218' }
      }
    },
    // Mobile presets for the booking site, which is designed for 360 to 414.
    viewport: {
      options: {
        mobileSm: { name: 'Mobile — 360', styles: { width: '360px', height: '800px' } },
        mobile: { name: 'Mobile — 390 (target)', styles: { width: '390px', height: '844px' } },
        mobileLg: { name: 'Mobile — 414', styles: { width: '414px', height: '896px' } },
        tablet: { name: 'Tablet — 768', styles: { width: '768px', height: '1024px' } },
      },
    },
    // Accessibility panel: every story is checked against WCAG 2.2 A and AA.
    a11y: {
      test: 'todo',
      config: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
        },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // "On this page". Keep Storybook's own ignore list (headings inside
    // rendered stories, .skip-toc) or the panel fills with dead links.
    docs: {
      toc: { title: 'On this page', headingSelector: 'h2, h3', ignoreSelector: '.docs-story *, .skip-toc, .sh-noc, .cs-noc' },
    },
  },

  initialGlobals: {
    backgrounds: {
      value: 'light'
    }
  }
}

export default preview

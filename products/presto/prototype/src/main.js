// Prototype bootstrap. It sets Quasar up the way the Storybook does (same
// plugins, same global Q-component registration, same Presto stylesheets), so
// the components render here exactly as they do in the library.
import { createApp } from 'vue'
import { Quasar, Notify, Dialog, Loading } from 'quasar'
import * as QComponents from 'quasar'

// Icon + font extras (same as Storybook).
import '@quasar/extras/material-icons/material-icons.css'
import '@quasar/extras/roboto-font/roboto-font.css'

// Quasar core styles from SASS source so the brand variables apply.
import 'quasar/src/css/index.sass'

// The design system's global styles + component overrides.
import '@lib/css/app.scss'

import App from './App.vue'
import { journey, bootstrapFromUrl } from './store.js'

// Optional deep-link/demo entry (?screen=…); no-op for the normal Landing start.
bootstrapFromUrl()
// Expose the journey state for debugging in the console.
if (typeof window !== 'undefined') window.__journey = journey

const app = createApp(App)

app.use(Quasar, { plugins: { Notify, Dialog, Loading } })

// Register every Q* component globally so library templates using <q-*> tags
// work without per-file imports.
for (const [name, component] of Object.entries(QComponents)) {
  if (
    /^Q[A-Z]/.test(name) &&
    component &&
    (component.render || component.setup || component.__name || component.name)
  ) {
    app.component(name, component)
  }
}

app.mount('#app')

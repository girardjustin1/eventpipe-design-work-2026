/**
 * FOUNDATIONS / Border Radius
 * Tokens: --ds-radius-sm/md/lg/pill (tokens.scss). $generic-border-radius and
 * $button-border-radius (quasar.variables.scss) drive Quasar components.
 */
const meta = {
  id: 'eventpipe-admin-foundations-border-radius', title: 'Design System/Foundations/Border Radius',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The corner radius sits on a small token scale. Small, medium and large all resolve to 4px.

| Token | px | Use |
| --- | --- | --- |
| \`--ds-radius-sm\` | 4 | checkboxes, the file field, legend swatches |
| \`--ds-radius-md\` | 4 | outlined fields, toasts, choice chips |
| \`--ds-radius-lg\` | 4 | cards, modals, the data table |
| \`--ds-radius-button\` | 4 | buttons |
| \`--ds-radius-pill\` | 999 | rounded buttons, status pills |

## Implementation
Quasar's global radius comes from \`$generic-border-radius\`, set to 4px in
\`quasar.variables.scss\`. Per-component overrides sit in \`app.scss\`.
`,
      },
    },
  },
}
export default meta

export const Scale = {
  render: () => ({
    setup: () => ({ radii: ['sm', 'md', 'lg', 'pill'] }),
    template: `
      <div class="row q-gutter-lg">
        <div v-for="r in radii" :key="r" class="column items-center q-gutter-xs">
          <div class="bg-primary" :style="{ width: '88px', height: '88px', borderRadius: 'var(--ds-radius-' + r + ')' }"></div>
          <div class="text-caption">--ds-radius-{{ r }}</div>
        </div>
      </div>`,
  }),
}

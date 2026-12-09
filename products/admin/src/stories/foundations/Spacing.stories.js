/**
 * FOUNDATIONS / Spacing
 * Tokens: --ds-space-1..6 (tokens.scss). Quasar spacing classes map to
 * xs=4 sm=8 md=16 lg=24 xl=48. Use tokens in CSS, classes in templates.
 */
const meta = {
  id: 'eventpipe-admin-foundations-spacing', title: 'Design System/Foundations/Spacing',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The admin has one spacing scale with six steps. Use the **token scale**
(\`--ds-space-1..6\`) in custom CSS and
**Quasar spacing classes** (\`q-pa-*\`, \`q-ma-*\`, \`q-gutter-*\`) in templates.

| Token | px | Quasar class size | Use (guidance) |
| --- | --- | --- | --- |
| \`--ds-space-1\` | 4 | \`xs\` | icon gaps, dense chips |
| \`--ds-space-2\` | 8 | \`sm\` | gaps between inline elements |
| \`--ds-space-3\` | 12 | none | compact stacks |
| \`--ds-space-4\` | 16 | \`md\` | default padding; the default in Stack, Box and Container |
| \`--ds-space-5\` | 24 | \`lg\` | section padding |
| \`--ds-space-6\` | 32 | none | large gaps between sections |

Quasar's \`xl\` is 48px and has no token.

## Implementation
Defined as CSS custom properties in \`src/css/tokens.scss\`. \`DsStack\`, \`DsBox\` and
\`DsContainer\` read them through their \`gap\` and \`padding\` props, and
\`DsDateRangePicker\` uses them in its own styles.
`,
      },
    },
  },
}
export default meta

export const Scale = {
  render: () => ({
    setup: () => ({ steps: [1, 2, 3, 4, 5, 6] }),
    template: `
      <div class="column q-gutter-sm">
        <div v-for="s in steps" :key="s" class="row items-center q-gutter-md">
          <div class="text-caption" style="width:120px">--ds-space-{{ s }}</div>
          <div class="bg-primary" :style="{ height: '16px', width: 'var(--ds-space-' + s + ')', borderRadius: '4px' }"></div>
        </div>
      </div>`,
  }),
}

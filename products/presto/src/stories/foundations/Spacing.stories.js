/**
 * FOUNDATIONS / Spacing
 * Tokens: --ds-space-1..6 (tokens.scss). Quasar spacing classes map to
 * xs=4 sm=8 md=16 lg=24 xl=48. Use tokens in CSS, classes in templates.
 */
const meta = {
  title: 'Design System/Foundations/Spacing',
  id: 'presto-booking-foundations-spacing',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Presto has one spacing scale, and it has six steps that run from 4 px at the small end to 32 px at the large end.

## Design
You get to it two ways. If you're writing CSS you use the tokens, \`--ds-space-1\` to \`--ds-space-6\`, and if you're writing a template you use Quasar's spacing classes (\`q-pa-*\`, \`q-ma-*\`, \`q-gutter-*\`).

They don't match step for step. There are tokens for 12 px and 32 px but Quasar has no class for either, and going the other way Quasar's \`xl\` is 48 px and there's no token for it. If a layout ever needs 48 px as a token, add \`--ds-space-7\`.

| Token | px | Quasar class size | Typical use |
| --- | --- | --- | --- |
| \`--ds-space-1\` | 4 | \`xs\` | icon gaps, dense chips |
| \`--ds-space-2\` | 8 | \`sm\` | inline element gaps |
| \`--ds-space-3\` | 12 | none | compact stacks |
| \`--ds-space-4\` | 16 | \`md\` | default padding |
| \`--ds-space-5\` | 24 | \`lg\` | section padding |
| \`--ds-space-6\` | 32 | none | large section gaps |

## Rules
- Tokens in CSS, classes in templates.
- Pick the step by its job in the table.

## Implementation
The tokens are in \`src/css/tokens.scss\` as CSS custom properties, and \`DsStack\`, \`DsBox\` and \`DsContainer\` read them through their \`gap\` and \`padding\` props.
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

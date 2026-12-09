/**
 * FOUNDATIONS / Elevation
 * Tokens: --ds-shadow-1..4 (tokens.scss). Quasar also ships .shadow-1..24.
 * Prefer the 4-step DS token scale for consistency; Quasar's 24 steps are
 * available for edge cases.
 */
const meta = {
  title: 'Design System/Foundations/Elevation',
  id: 'presto-booking-foundations-elevation',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A shadow tells you which surface is sitting on top of which. Presto defines four levels, and each level goes with a kind of surface.

| Token | Use |
| --- | --- |
| \`--ds-shadow-1\` | resting cards, list rows |
| \`--ds-shadow-2\` | raised cards, menus, popovers |
| \`--ds-shadow-3\` | dialogs, drawers |
| \`--ds-shadow-4\` | modals over content |

## Design
Quasar comes with 24 shadow steps. Presto has four tokens of its own instead.

Three defaults come from overrides in \`app.scss\`: a \`QCard\` sits at level 2, buttons get no shadow in any state, and the shadow on Quasar's standout input is taken off.

## Rules
- Pick the level by what the surface is, and then keep it.
- Quasar's own classes (\`.shadow-1\` to \`.shadow-24\`, \`.shadow-up-*\`, \`.no-shadow\`) haven't gone anywhere, but save them for edge cases.

## Implementation
The four tokens are in \`src/css/tokens.scss\`, as CSS custom properties.
`,
      },
    },
  },
}
export default meta

export const Scale = {
  render: () => ({
    setup: () => ({ levels: [1, 2, 3, 4] }),
    template: `
      <div class="row q-gutter-xl q-pa-md">
        <div v-for="l in levels" :key="l" class="column items-center q-gutter-sm">
          <div class="bg-white flex flex-center"
               :style="{ width: '120px', height: '88px', borderRadius: '12px', boxShadow: 'var(--ds-shadow-' + l + ')' }">
            Level {{ l }}
          </div>
          <div class="text-caption">--ds-shadow-{{ l }}</div>
        </div>
      </div>`,
  }),
}

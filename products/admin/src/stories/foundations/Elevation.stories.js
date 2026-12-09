/**
 * FOUNDATIONS / Elevation
 * Tokens: --ds-shadow-1..4 (tokens.scss). Quasar also ships .shadow-1..24.
 * Prefer the 4-step DS token scale for consistency; Quasar's 24 steps are
 * available for edge cases.
 */
const meta = {
  id: 'eventpipe-admin-foundations-elevation', title: 'Design System/Foundations/Elevation',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A shadow shows which surface sits above which. The admin defines four levels,
plus a separate glow token for cards.

| Token | Use |
| --- | --- |
| \`--ds-shadow-1\` | reached only through the Box \`elevation\` prop |
| \`--ds-shadow-2\` | hovered cards, the app shell panel, chart tooltips |
| \`--ds-shadow-3\` | toasts, search results, editor menus |
| \`--ds-shadow-4\` | modals, dialogs, side panels |
| \`--ds-shadow-card\` | the even glow on cards |

## Rules
- Pick the level by what the surface is, and then keep it.
- Quasar's own classes (\`.shadow-1\` to \`.shadow-24\`, \`.shadow-up-*\`, \`.no-shadow\`) still work. Save them for edge cases.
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

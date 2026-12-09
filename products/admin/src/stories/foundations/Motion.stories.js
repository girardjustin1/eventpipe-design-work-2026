import { ref } from 'vue'

/**
 * FOUNDATIONS / Motion
 * Tokens: --ds-duration-* and --ds-ease-* (tokens.scss). Quasar ships
 * transition props (transition-show / transition-hide) on overlays.
 */
const meta = {
  id: 'eventpipe-admin-foundations-motion', title: 'Design System/Foundations/Motion',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Four durations and four easing curves, defined as tokens. Use them, and don't pick a timing per feature.

| Duration | ms | Use |
| --- | --- | --- |
| \`--ds-duration-instant\` | 80 | Press and toggle feedback, not used yet |
| \`--ds-duration-fast\` | 150 | hover and focus changes |
| \`--ds-duration-base\` | 240 | the digit pop in the code inputs |
| \`--ds-duration-slow\` | 400 | Large surfaces such as a side panel or full-screen modal, not used yet |

| Easing | Curve | Use |
| --- | --- | --- |
| \`--ds-ease-standard\` | (0.2,0,0,1) | most transitions |
| \`--ds-ease-emphasized\` | (0.2,0,0,1.2) | the code input digits, with a slight overshoot |
| \`--ds-ease-decelerate\` | (0,0,0,1) | Things entering the screen, not used yet |
| \`--ds-ease-accelerate\` | (0.3,0,1,1) | Things leaving the screen, not used yet |

Quasar overlays accept named transitions: \`transition-show="jump-up"\`,
\`transition-hide="fade"\` and so on. Respect \`prefers-reduced-motion\`.
`,
      },
    },
  },
}
export default meta

export const Durations = {
  render: () => ({
    setup: () => ({ on: ref(true) }),
    template: `
      <div class="column q-gutter-md">
        <q-btn color="primary" :label="on ? 'Animate out' : 'Animate in'" @click="on = !on" style="width:160px" />
        <div class="row q-gutter-lg">
          <div v-for="d in ['fast','base','slow']" :key="d" class="column items-center q-gutter-xs">
            <div class="bg-primary"
              :style="{ width:'56px', height:'56px', borderRadius:'12px',
                        opacity: on ? 1 : 0.15,
                        transform: on ? 'translateY(0)' : 'translateY(16px)',
                        transition: 'all var(--ds-duration-' + d + ') var(--ds-ease-standard)' }"></div>
            <div class="text-caption">{{ d }}</div>
          </div>
        </div>
      </div>`,
  }),
}

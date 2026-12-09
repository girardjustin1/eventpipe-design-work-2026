import { ref } from 'vue'

/**
 * FOUNDATIONS / Motion
 * Tokens: --ds-duration-* and --ds-ease-* (tokens.scss). Quasar ships
 * transition props (transition-show / transition-hide) on overlays.
 */
const meta = {
  title: 'Design System/Foundations/Motion',
  id: 'presto-booking-foundations-motion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The motion tokens are short, and the longest duration is 400 ms. There are four durations and four easing curves.

## Design
In the components, most transitions run on \`--ds-duration-fast\` with \`--ds-ease-standard\`.

| Duration | ms | Use |
| --- | --- | --- |
| \`--ds-duration-instant\` | 80 | hover, ripple |
| \`--ds-duration-fast\` | 150 | toggles, small reveals |
| \`--ds-duration-base\` | 240 | menus, dialogs, tabs |
| \`--ds-duration-slow\` | 400 | drawers, full-screen |

| Easing | Curve | Use |
| --- | --- | --- |
| \`--ds-ease-standard\` | \`cubic-bezier(0.2, 0, 0, 1)\` | most transitions |
| \`--ds-ease-emphasized\` | \`cubic-bezier(0.2, 0, 0, 1.2)\` | confirmations, with a slight overshoot |
| \`--ds-ease-decelerate\` | \`cubic-bezier(0, 0, 0, 1)\` | elements entering |
| \`--ds-ease-accelerate\` | \`cubic-bezier(0.3, 0, 1, 1)\` | elements leaving |

## Rules
- Use a duration token with an easing token, and don't write a timing by hand.
- Quasar overlays take named transitions, for example \`transition-show="jump-up"\` and \`transition-hide="fade"\`.
- Check \`prefers-reduced-motion\` before adding movement.

## Implementation
The tokens are CSS custom properties in \`src/css/tokens.scss\`, and the example below runs the fast, base and slow durations on the standard curve.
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

import { useQuasar } from 'quasar'
import { computed } from 'vue'

/**
 * FOUNDATIONS / Breakpoints
 * Quasar provides the breakpoint system + $q.screen reactive helper.
 */
const meta = {
  title: 'Design System/Foundations/Breakpoints',
  id: 'presto-booking-foundations-breakpoints',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Presto uses Quasar's five breakpoints, with no width changed. Layout classes and the \`$q.screen\` helper use the same five names.

| Name | Range (px) | Typical screen |
| --- | --- | --- |
| \`xs\` | 0–599 | phones |
| \`sm\` | 600–1023 | large phones, small tablets |
| \`md\` | 1024–1439 | tablets |
| \`lg\` | 1440–1919 | desktop |
| \`xl\` | 1920+ | large displays |

## Design
In script, the components check one of the five lines: 600 px, which is \`$q.screen.lt.sm\`. Anything narrower gets the phone layout.

## Rules
- If it's only the layout that changes, a class will do: \`col-12 col-md-6 col-lg-4\` on the grid, or \`gt-sm\`, \`lt-md\` and \`xs-only\` to show and hide.
- If the logic changes as well, read \`$q.screen\` in the script.

## Implementation
\`\`\`js
import { useQuasar } from 'quasar'
const $q = useQuasar()
$q.screen.lt.md   // true below 1024
$q.screen.gt.sm   // true above 1023
$q.screen.name    // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
\`\`\`
`,
      },
    },
  },
}
export default meta

/** Live readout. Resize the canvas to watch the values change. */
export const LiveScreen = {
  render: () => ({
    setup() {
      const $q = useQuasar()
      const rows = computed(() => [
        ['screen.name', $q.screen.name],
        ['lt.md (<1024)', String($q.screen.lt.md)],
        ['gt.sm (>1023)', String($q.screen.gt.sm)],
        ['width', $q.screen.width + 'px'],
      ])
      return { rows }
    },
    template: `
      <q-markup-table flat bordered style="max-width:360px;border-radius:12px;overflow:hidden">
        <tbody>
          <tr v-for="[k,v] in rows" :key="k"><td class="text-grey-8">{{ k }}</td><td class="text-weight-medium">{{ v }}</td></tr>
        </tbody>
      </q-markup-table>`,
  }),
}

import { useQuasar } from 'quasar'
import { computed } from 'vue'

/**
 * FOUNDATIONS / Breakpoints
 * Quasar provides the breakpoint system + $q.screen reactive helper.
 */
const meta = {
  id: 'eventpipe-admin-foundations-breakpoints', title: 'Design System/Foundations/Breakpoints',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Quasar's breakpoint system, with no overrides. The reactive \`$q.screen\` helper
drives responsive logic in script, and the \`*-<bp>-*\` classes handle layout.

| Name | Range (px) | Target surface |
| --- | --- | --- |
| \`xs\` | 0–599 | phones |
| \`sm\` | 600–1023 | large phones, small tablets |
| \`md\` | 1024–1439 | tablets, small laptops |
| \`lg\` | 1440–1919 | desktop |
| \`xl\` | 1920+ | large displays |

## Implementation
\`\`\`js
import { useQuasar } from 'quasar'
const $q = useQuasar()
$q.screen.lt.md   // true below 1024
$q.screen.gt.sm   // true above 1023
$q.screen.name    // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
\`\`\`
Grid classes: \`col-12 col-md-6 col-lg-4\`. Visibility: \`gt-sm\`, \`lt-md\`, \`xs-only\`.
`,
      },
    },
  },
}
export default meta

/** Live readout. Resize the canvas to watch it change. */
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

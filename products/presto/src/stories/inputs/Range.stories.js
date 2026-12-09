// INPUTS / Range — dual-handle range slider with a min/max readout.
import { ref } from 'vue'
import DsRange from '../../components/DsRange.vue'

export default {
  title: 'Design System/Components/Forms/Range',
  id: 'presto-booking-components-forms-range',
  component: DsRange,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Range is a slider with two handles and a readout under it, one box for the low end and one for the high end. It was extracted from the budget filter on Browse Hotels.

## Design
It's Quasar's **QRange** with two bordered boxes below it, labeled Min and Max. \`v-model\` is an object, \`{ min, max }\`.

The readout puts \`prefix\` in front of each number and adds thousands separators. When a handle is at the top of the scale the number gets a plus sign, so a ceiling of 850 reads "$ 850+".

The slider is drawn in Quasar's \`dark\` color on a \`grey-4\` track.

## Implementation
\`DsRange.vue → QRange\`. Props: \`min\` (default 0), \`max\` (100), \`step\` (1), \`prefix\`, \`minLabel\` and \`maxLabel\`.

In this Storybook it's mounted on this page only. The budget filter in **Search & Filters** has its own QRange.

\`\`\`html
<ds-range v-model="budget" :min="20" :max="850" prefix="$ " />
\`\`\`
` } } },
}

export const Budget = {
  render: () => ({
    components: { DsRange },
    setup: () => ({ v: ref({ min: 120, max: 600 }) }),
    template: `<div style="max-width:420px"><ds-range v-model="v" :min="20" :max="850" :step="10" prefix="$ " /></div>`,
  }),
}

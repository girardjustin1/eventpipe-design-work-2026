// INPUTS / Choice Chips — single or multi-select chip toggle group.
import { ref } from 'vue'
import DsChoiceChips from '../../components/DsChoiceChips.vue'

export default {
  title: 'Design System/Components/Forms/Choice Chips',
  id: 'presto-booking-components-forms-choice-chips',
  component: DsChoiceChips,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Choice chips are a row of toggle buttons for picking one option or several. The component was extracted from the Browse Hotels filters (star rating, hotel class), and the first example is a star rating.

## Design
Each chip is a bordered button at least 48 px tall. A selected chip fills with the brand color and its text turns white. An option can carry an icon, and it sits after the label.

The group is multi-select unless \`multiple\` is set to false. In single-select mode, clicking the selected chip a second time clears it and the value goes back to \`null\`.

## Implementation
The component is \`DsChoiceChips.vue\`. \`options\` takes plain strings or \`{ value, label, icon }\` objects. \`v-model\` is an array when \`multiple\` is on, and a single value when it's off. The wrapper has \`role="group"\`, and each chip reports its state through \`aria-pressed\`.

\`\`\`html
<ds-choice-chips v-model="stars" :options="[{value:5,label:'5',icon:'star'}]" multiple />
\`\`\`

In Presto the component is mounted on this page only. The star rating and hotel class filters in \`browse/Filter.vue\` still draw their own controls.
` } } },
}

export const StarRating = {
  render: () => ({
    components: { DsChoiceChips },
    setup: () => ({ v: ref([4, 5]), opts: [1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n), icon: 'star' })) }),
    template: `<div style="max-width:420px"><ds-choice-chips v-model="v" :options="opts" multiple /></div>`,
  }),
}

export const SingleSelect = {
  name: 'Single select',
  render: () => ({
    components: { DsChoiceChips },
    setup: () => ({ v: ref('any'), opts: [{ value: 'any', label: 'Any' }, { value: 'free', label: 'Free cancellation' }, { value: 'breakfast', label: 'Breakfast' }] }),
    template: `<div style="max-width:420px"><ds-choice-chips v-model="v" :options="opts" :multiple="false" /></div>`,
  }),
}

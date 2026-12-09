// INPUTS / Choice Chips — single or multi-select chip toggle group.
import { ref } from 'vue'
import DsChoiceChips from '../../components/DsChoiceChips.vue'

export default {
  id: 'eventpipe-admin-components-forms-choice-chips', title: 'Design System/Components/Forms/Choice Chips',
  component: DsChoiceChips,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Choice chips are a row of toggle buttons for picking one option or several. In the admin Storybook they're in the filter panel of the Payments Disputes screen, for status, payment method and dispute type, and they also sit in a chart card's header as a single-select switch.

## Design
Each chip is a bordered button at least 48 px tall. A selected chip fills with the brand color and its text turns white. An option can carry an icon, and it sits after the label.

The group is multi-select unless \`multiple\` is set to false. In single-select mode, clicking the selected chip a second time clears it and the value goes back to \`null\`.

## Rules
- Use chips for a short fixed list.
- Where the labels are long, use a **Select**. The Disputes filter panel does both.

## Implementation
The component is \`DsChoiceChips.vue\`. \`options\` takes plain strings or \`{ value, label, icon }\` objects. \`v-model\` is an array when \`multiple\` is on, and a single value when it's off. The wrapper has \`role="group"\`, and each chip reports its state through \`aria-pressed\`.

\`\`\`html
<ds-choice-chips v-model="stars" :options="[{value:5,label:'5',icon:'star'}]" multiple />
\`\`\`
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

/** INPUTS / Slider → Quasar: QSlider (+ QRange) (native) */
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Forms/Slider',
  id: 'presto-booking-components-forms-slider',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A guest drags a slider to set a number without typing it. In Presto that number is the search radius in miles, in the Browse Hotels filters and on the hotel map. The two-handle version sets the budget range in the same filters.

## Design
It's Quasar's **QSlider**, and **QRange** when there are two handles. Nothing in \`app.scss\` restyles either of them.

Each slider in the Presto components has its value written next to it. The radius shows its miles by the track, and the budget range has Minimum and Max fields above it.

The radius slider in the filter rail doesn't filter while it moves. The value is staged, and it's applied when the guest presses Apply Radius Filter.

## Rules
- Use it for an approximate value where dragging helps, such as a search radius or a price range.
- When the guest knows the exact value, use a number **Text Field**.

## Implementation
\`Slider → QSlider\`, used directly. The range variant is \`QRange\`. \`step\` with \`markers\` gives the stepped version in **Stepped**. The range with a labeled minimum and maximum readout is \`DsRange\`, on the **Range** page.
` } } },
}

export const Basic = {
  render: () => ({ setup: () => ({ v: ref(40) }), template: `<q-slider v-model="v" :min="0" :max="100" color="primary" style="max-width:360px" />` }),
}

export const Stepped = {
  render: () => ({ setup: () => ({ v: ref(60) }), template: `<q-slider v-model="v" :min="0" :max="100" :step="10" markers label label-always color="accent" style="max-width:360px" />` }),
}

export const Range = {
  render: () => ({ setup: () => ({ v: ref({ min: 20, max: 70 }) }), template: `<q-range v-model="v" :min="0" :max="100" label color="primary" style="max-width:360px" />` }),
}

/** INPUTS / Slider → Quasar: QSlider (+ QRange) (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-slider', title: 'Design System/Components/Forms/Slider',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A slider sets a number by dragging, and with two handles it sets a range. The examples run from 0 to 100.

## Design
It's Quasar's **QSlider**, and **QRange** when there are two handles. Nothing in \`app.scss\` restyles either of them.

Outside this page the admin source has one slider: the QRange inside \`DsRange\`, which adds a minimum and maximum readout (see **Range**).

## Rules
- Use it for an approximate value where dragging helps, such as a price range.
- When the exact value is known, use a number **Text Field**.

## Implementation
\`Slider → QSlider\`, used directly. The range variant is \`QRange\`. \`step\` with \`markers\` gives the stepped version in **Stepped**.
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

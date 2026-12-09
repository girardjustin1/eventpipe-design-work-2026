/** INPUTS / Checkbox → Quasar: QCheckbox (native) */
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Forms/Checkbox',
  id: 'presto-booking-components-forms-checkbox',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A checkbox lets the guest tick any number of independent options, or switch a single thing on or off. The example is "Accept terms".

## Design
It's Quasar's **QCheckbox** with one override. \`app.scss\` gives the box 4 px corners so it matches the boxes in **Checkbox Tree**, and the two read as one checkbox.

The **States** example has four of them: checked, unchecked, indeterminate and disabled. The indeterminate one starts from a \`null\` value, and \`toggle-indeterminate\` keeps that third state in the click cycle.

## Rules
- Use it for independent on/off choices, a "select all" list, or accepting terms.
- One choice from a set is a **Radio Group**.
- A setting that applies as soon as it's flipped is a **Switch**.

## Implementation
\`Checkbox → QCheckbox\` (native). The override is on \`.q-checkbox__bg\` in \`app.scss\`, where \`border-radius\` is \`--ds-radius-sm\`.
` } } },
}

export const Basic = {
  render: () => ({ setup: () => ({ v: ref(true) }), template: `<q-checkbox v-model="v" label="Accept terms" color="primary" />` }),
}

export const States = {
  render: () => ({ setup: () => ({ a: ref(true), b: ref(false), c: ref(null) }), template: `
    <div class="column q-gutter-sm">
      <q-checkbox v-model="a" label="Checked" color="primary" />
      <q-checkbox v-model="b" label="Unchecked" color="primary" />
      <q-checkbox v-model="c" label="Indeterminate" toggle-indeterminate color="accent" />
      <q-checkbox :model-value="true" label="Disabled" disable />
    </div>` }),
}

/** INPUTS / Switch → Quasar: QToggle (native) */
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Forms/Switch',
  id: 'presto-booking-components-forms-switch',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A guest flips a switch to turn one setting on or off. It's meant for a change that takes effect right then, with no Save button after it.

## Design
It's Quasar's **QToggle**, and nothing in \`app.scss\` restyles it.

Presto has it in two places. In the Browse Hotels filter rail it's Exact Matches Only, which hides hotels that don't match every filter. In Manage Booking it's the list of things the guest can be contacted about, one switch per row.

## Rules
- Use it for a preference that applies the moment it changes, such as a notification setting.
- A choice that waits for a Save button is a **Checkbox**.

## Implementation
\`Switch → QToggle\`, used directly. \`checked-icon\` and \`unchecked-icon\` put an icon in the thumb, as in **States**.
` } } },
}

export const Basic = {
  render: () => ({ setup: () => ({ v: ref(true) }), template: `<q-toggle v-model="v" label="Online ordering" color="primary" />` }),
}

export const States = {
  render: () => ({ setup: () => ({ a: ref(true), b: ref(false) }), template: `
    <div class="column q-gutter-sm">
      <q-toggle v-model="a" label="On" color="primary" />
      <q-toggle v-model="b" label="Off" color="primary" />
      <q-toggle v-model="a" label="With icons" checked-icon="check" unchecked-icon="clear" color="accent" />
      <q-toggle :model-value="true" label="Disabled" disable />
    </div>` }),
}

/** INPUTS / Switch → Quasar: QToggle (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-switch', title: 'Design System/Components/Forms/Switch',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A switch turns one setting on or off. It's meant for a change that takes effect right then, with no Save button after it.

## Design
It's Quasar's **QToggle**, and nothing in \`app.scss\` restyles it. The examples show on, off, a thumb with icons, and disabled.

## Rules
- Use it for a preference that applies the moment it changes, such as a notification setting.
- A choice that waits for a Save button is a **Checkbox**.
- One exception exists. The admin app's existing settings forms use switches that wait for Save, and the **GB Reminder Controls** and **Multiple Secondary Fees** design requests match those forms so the screens stay consistent. New work follows the rule above.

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

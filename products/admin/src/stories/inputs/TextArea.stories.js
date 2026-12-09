/** INPUTS / Text Area → Quasar: QInput type="textarea" (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-text-area', title: 'Design System/Components/Forms/Text Area',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Staff write longer text here: a fee description, producer notes, a non-compliance policy.

## Design
It's Quasar's **QInput** with \`type="textarea"\`, outlined like the other fields. With \`autogrow\` the box grows as the text does.

\`DsInput\` has no textarea in its type list. In the design requests a text area is written the long way: a bare QInput, wrapped in \`DsField\` for the label above it.

Admin holds dense outlined fields to 40 px. Text areas are left out of that rule, because they have to grow.

## Rules
- Use it for free text that runs past a line: a description, a note, a policy.
- A short single value goes in a **Text Field**.

## Implementation
\`Text Area → QInput type="textarea"\`. It's the same QInput as **Text Field**, with a different \`type\`.
` } } },
}

export const Basic = {
  render: () => ({ setup: () => ({ v: ref('') }), template: `<q-input v-model="v" outlined type="textarea" label="Order notes" style="max-width:360px" />` }),
}

export const Autogrow = {
  render: () => ({ setup: () => ({ v: ref('') }), template: `<q-input v-model="v" outlined autogrow label="Auto-growing" hint="Grows as you type" style="max-width:360px" />` }),
}

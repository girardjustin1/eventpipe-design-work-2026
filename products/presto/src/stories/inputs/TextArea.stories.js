/** INPUTS / Text Area → Quasar: QInput type="textarea" (native) */
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Forms/Text Area',
  id: 'presto-booking-components-forms-text-area',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A text area is where a guest writes more than one line, such as a special request on a reservation.

## Design
It's Quasar's **QInput** with \`type="textarea"\`, outlined like the other fields. With \`autogrow\` the box grows as the guest types.

In this Storybook the QInput version is on this page, on **Text Field** and in one Forms example. The checkout components don't use it. Their special-request boxes are a native \`<textarea>\` with their own styles.

## Rules
- Use it for free text that runs past a line: a note, a special request, a comment.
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

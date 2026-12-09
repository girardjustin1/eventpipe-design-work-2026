/** BASE COMPONENTS / Inputs / Pin Input → DsPinInput.vue (segmented code). */
import { ref } from 'vue'
import DsPinInput from '../../components/DsPinInput.vue'
import DsField from '../../components/DsField.vue'

export default {
  id: 'eventpipe-admin-components-forms-pin-input', title: 'Design System/Components/Forms/Pin Input',
  component: DsPinInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Pin Input is a row of single-character boxes for a verification code, and the example on this page asks for the 6-digit code sent by email.

## Design
It's \`DsPinInput.vue\`, written from plain inputs with no Quasar control underneath. Type a character and focus moves to the next box, and Backspace in an empty box steps back one. The left and right arrow keys move between boxes as well.

Paste a code and it's spread across the boxes starting from the first. In \`number\` mode anything that isn't a digit gets dropped, when it's typed and when it's pasted.

Each box is 48 by 56 px with a 4 px corner, and on focus its border takes \`--ds-color-border-focused\` with a 3 px ring around it.

## Rules
- \`v-model\` is the joined string, not an array of characters.
- \`length\` is the number of characters in the code and it defaults to 6.
- When the code needs a label and helper text, put the boxes in **Form Field** the way the **In Field** example does.

## Implementation
\`DsPinInput.vue\`. Props: \`length\` (default 6), \`type\` (\`text\` or \`number\`, default \`text\`) and \`disabled\`. It emits \`complete\` with the code once every box is filled, which the **Default** example shows under the boxes. Each box has \`aria-label="Verification digit"\`, and \`number\` mode sets \`inputmode="numeric"\`.

In this Storybook it's mounted on this page only.
` } } },
  argTypes: { length: { control: 'number' }, type: { control: 'select', options: ['text', 'number'] } },
  args: { length: 6, type: 'number' },
}

export const Default = {
  render: (args) => ({
    components: { DsPinInput },
    setup: () => ({ args, v: ref(''), done: ref('') }),
    template: `<div><ds-pin-input v-model="v" v-bind="args" @complete="done = $event" @update:model-value="done = ''" /><p class="text-caption q-mt-sm" style="min-height:20px">{{ done ? 'complete: ' + done : '' }}</p></div>`,
  }),
}

export const InField = {
  render: () => ({
    components: { DsPinInput, DsField },
    setup: () => ({ v: ref('') }),
    template: `
      <ds-field label="Verification code" sublabel="Enter the 6-digit code sent to your email." hint="Didn't get it? Resend in 0:42.">
        <ds-pin-input v-model="v" :length="6" type="number" />
      </ds-field>`,
  }),
}

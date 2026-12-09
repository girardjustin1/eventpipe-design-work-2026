// INPUTS / Phone Field — text input with a country-code dropdown.
import { ref } from 'vue'
import PhoneField from '../../components/checkout/PhoneField.vue'

export default {
  title: 'Design System/Components/Forms/Phone Field',
  id: 'presto-booking-components-forms-phone-field',
  component: PhoneField,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Phone Field is where a guest gives a phone number at checkout. There's a country-code button in front of the number input, and the two share one bordered field.

## Design
The button shows the dial code, which is \`+1\` to begin with, and it opens a menu of four countries (USA, Canada, United Kingdom, Mexico). Each row in the menu has a radio mark, a flag, the country's name and its code.

What comes back through \`v-model\` is the number as the guest typed it. The country they picked stays inside the component, so it isn't part of the value.

The field is 46 px high with a 4 px corner, and if you pass \`error\` its border turns to the danger color.

It began in the checkout contact forms and was promoted so any form can reuse it, though the file still lives in \`components/checkout/\`. Six components mount it now: the contact and guest forms at checkout, the team checkout versions of those, and the profile editor in Manage Booking.

## Implementation
\`checkout/PhoneField.vue\`. Props: \`modelValue\` and \`error\`. It emits \`update:modelValue\` and \`blur\`, and the input is \`type="tel"\`.

\`\`\`html
<phone-field v-model="phone" :error="!!err" @blur="touched = true" />
\`\`\`
` } } },
}

export const Basic = {
  render: () => ({ components: { PhoneField }, setup: () => ({ v: ref('') }), template: `<div style="max-width:420px"><phone-field v-model="v" /></div>` }),
}

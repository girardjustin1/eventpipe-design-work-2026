/** BASE COMPONENTS / Inputs / Input Payment → currency amount + card details. */
import { ref } from 'vue'
import DsInput from '../../components/DsInput.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-payment', title: 'Design System/Components/Forms/Input Payment',
  component: DsInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
There are two payment inputs here. One is a money amount with a \`$\` in front of it. The other is card details: a card number, an expiry and a CVC.

## Design
The amount is **Input** with \`type="currency"\`, which makes it a number field and puts the \`$\` prefix on unless a \`prefix\` prop asks for something else. You can see it on the Edit Event screen under Design Requests, behind Event Net Income Goal and Target Hotel Rebate.

Card details isn't a component. What's on the page is three plain QInputs with input masks, a \`credit_card\` icon in the first, and a label above them that was written by hand.

## Rules
- The masks only shape what's typed: four groups of four digits for the number, two and two for the expiry, up to four digits for the CVC.
- Nothing in the example checks whether the card is valid.

## Implementation
Currency amount: \`DsInput.vue\` with \`type="currency"\`. Card details: \`QInput\` with \`mask="#### #### #### ####"\`, \`mask="##/##"\` and \`mask="####"\`.
` } } },
}

export const Currency = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ a: ref(''), b: ref('') }),
    template: `
      <div class="column q-gutter-lg" style="max-width:340px">
        <ds-input v-model="a" type="currency" label="Event Net Income Goal" placeholder="0.00" />
        <ds-input v-model="b" type="currency" label="Additional Reservation Fee" placeholder="0.00" hint="Charged per reservation." />
      </div>`,
  }),
}

export const CardDetails = {
  render: () => ({
    setup: () => ({ card: ref(''), exp: ref(''), cvc: ref('') }),
    template: `
      <div style="max-width:360px">
        <div style="font-size:0.8125rem; font-weight:700; color:var(--ds-color-text-subtle); margin-bottom:6px;">Card details</div>
        <q-input v-model="card" outlined dense placeholder="1234 5678 9012 3456" mask="#### #### #### ####" hide-bottom-space>
          <template #prepend><q-icon name="credit_card" /></template>
        </q-input>
        <div class="row q-gutter-sm q-mt-sm">
          <q-input v-model="exp" outlined dense placeholder="MM/YY" mask="##/##" style="flex:1" hide-bottom-space />
          <q-input v-model="cvc" outlined dense placeholder="CVC" mask="####" style="width:96px" hide-bottom-space />
        </div>
      </div>`,
  }),
}

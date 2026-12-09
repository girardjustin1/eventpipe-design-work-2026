/** BASE COMPONENTS / Inputs / Input Group → compound fields (control + add-on). */
import { ref } from 'vue'
import DsField from '../../components/DsField.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-group', title: 'Design System/Components/Forms/Input Group',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
An input group is two controls that answer one question, and they sit under one label. There are three on this page: a unit with a value, a fee type with an amount, and two values with the word "Per" between them.

## Design
None of them is a component. Each one is a plain row of Quasar controls (a QSelect and a QInput, or two QInputs) dropped into a single **Form Field**, which gives the pair one label.

The select keeps a fixed width, so the input gets whatever is left of the row. In the ratio pair the two inputs share the row evenly and "Per" sits in gray between them, which is also how the Edit Event screen under Design Requests lays out Target Comp Ratio.

## Implementation
\`QSelect\` and \`QInput\`, both \`outlined dense\` with \`hide-bottom-space\`, in a \`row no-wrap q-gutter-sm\` inside \`DsField.vue\`.
` } } },
}

export const UnitAndValue = {
  parameters: { docs: { description: { story: 'A unit select first, then the amount.' } } },
  render: () => ({
    components: { DsField },
    setup: () => ({ unit: ref('Days'), val: ref('') }),
    template: `
      <div style="max-width:340px">
        <ds-field label="Target Hotel Rebate">
          <div class="row no-wrap q-gutter-sm">
            <q-select v-model="unit" :options="['Days','Nights','%']" outlined dense style="width:110px" hide-bottom-space />
            <q-input v-model="val" outlined dense placeholder="Data" class="col" hide-bottom-space />
          </div>
        </ds-field>
      </div>`,
  }),
}

export const TypeAndAmount = {
  parameters: { docs: { description: { story: 'A fee-type select, then an amount with a $ prefix.' } } },
  render: () => ({
    components: { DsField },
    setup: () => ({ type: ref('Flat Fee'), amount: ref('') }),
    template: `
      <div style="max-width:380px">
        <ds-field label="Additional Reservation Fee">
          <div class="row no-wrap q-gutter-sm">
            <q-select v-model="type" :options="['Flat Fee','Percentage','Per Night']" outlined dense style="width:150px" hide-bottom-space />
            <q-input v-model="amount" outlined dense prefix="$" placeholder="0.00" class="col" hide-bottom-space />
          </div>
        </ds-field>
      </div>`,
  }),
}

export const RatioPair = {
  parameters: { docs: { description: { story: 'Two values with "Per" between them.' } } },
  render: () => ({
    components: { DsField },
    setup: () => ({ a: ref(''), b: ref('') }),
    template: `
      <div style="max-width:380px">
        <ds-field label="Target Comp Ratio">
          <div class="row no-wrap items-center q-gutter-sm">
            <q-input v-model="a" outlined dense placeholder="Data" class="col" hide-bottom-space />
            <span class="text-grey-7">Per</span>
            <q-input v-model="b" outlined dense placeholder="Data" class="col" hide-bottom-space />
          </div>
        </ds-field>
      </div>`,
  }),
}

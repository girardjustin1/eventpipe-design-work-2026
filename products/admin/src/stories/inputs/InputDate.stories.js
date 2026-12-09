/** BASE COMPONENTS / Inputs / Input Date → DsInput.vue (type=date). */
import { ref } from 'vue'
import DsInput from '../../components/DsInput.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-date', title: 'Design System/Components/Forms/Input Date',
  component: DsInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Input Date is a text field with a calendar behind the icon. Staff can type a date or pick one, and a picked date is written as \`MM/DD/YYYY\`.

## Design
It's **Input** with \`type="date"\`, so there's no separate date component. The field stays a text input, and the \`event\` icon at its end opens a QDate calendar in a popup that covers the field. A flat Close button shuts it.

The Edit Event screen under Design Requests uses it for the event dates and the housing-open dates.

## Rules
- The **Range** example is two separate fields in a row, and nothing links the two values.
- Typed text isn't checked against the format. Only the calendar writes \`MM/DD/YYYY\`.

## Implementation
\`Input Date → DsInput.vue\` with \`type="date"\` → \`QInput\` + \`QPopupProxy\` + \`QDate\` (\`mask="MM/DD/YYYY"\`).
` } } },
  args: { label: 'Start Date', placeholder: 'MM/DD/YYYY' },
}

export const Default = { render: (args) => ({ components: { DsInput }, setup: () => ({ args, v: ref('') }), template: `<div style="max-width:340px"><ds-input v-model="v" type="date" v-bind="args" /></div>` }) }

export const Range = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ start: ref(''), end: ref('') }),
    template: `
      <div class="row q-col-gutter-md" style="max-width:520px">
        <div class="col"><ds-input v-model="start" type="date" label="Default Check-in Date" placeholder="MM/DD/YYYY" required /></div>
        <div class="col"><ds-input v-model="end" type="date" label="Default Check-out Date" placeholder="MM/DD/YYYY" /></div>
      </div>`,
  }),
}

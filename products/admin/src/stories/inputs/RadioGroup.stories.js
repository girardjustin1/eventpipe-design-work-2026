/** INPUTS / Radio Group → Quasar: QOptionGroup (type=radio) / QRadio (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-radio-group', title: 'Design System/Components/Forms/Radio Group',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A radio group is one choice from a short list that stays in view. On the Edit Event screen under Design Requests, Cancellation Window is one, with two options: Effective Date and Effective Days Prior to Check-in.

## Design
There's nothing custom here. It's Quasar's **QOptionGroup** with \`type="radio"\` when the options come from a list, or separate **QRadio** controls when they're written out by hand. The two examples on this page use booking content, a rate plan and a bed type, and both use \`color="primary"\`.

## Rules
- Use it for two to five options, where seeing every choice at once helps the decision.
- With many options, use **Select**.
- For on or off, use **Switch** or **Checkbox**.

## Implementation
\`Radio Group → QOptionGroup type="radio"\`, or individual \`QRadio\`.
` } } },
}

export const RatePlan = {
  render: () => ({
    setup: () => ({ picked: ref('flex'), options: [
      { label: 'Free cancellation · $189/night', value: 'flex' },
      { label: 'Partially refundable · $169/night', value: 'semi' },
      { label: 'Non-refundable · $149/night', value: 'nonref' },
    ] }),
    template: `<q-option-group v-model="picked" :options="options" type="radio" color="primary" />`,
  }),
}

export const BedType = {
  render: () => ({
    setup: () => ({ picked: ref('king') }),
    template: `
      <div class="q-gutter-sm">
        <q-radio v-model="picked" val="king" label="1 King bed" color="primary" />
        <q-radio v-model="picked" val="twin" label="2 Twin beds" color="primary" />
      </div>`,
  }),
}

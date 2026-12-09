/** BASE COMPONENTS / Inputs / Input Number → DsInput.vue (type=number). */
import { ref } from 'vue'
import DsInput from '../../components/DsInput.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-number', title: 'Design System/Components/Forms/Input Number',
  component: DsInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Input Number is the numeric field on admin forms, for a count of days or a group maximum. It can carry a unit after the value and a pair of step buttons.

## Design
It's **Input** with \`type="number"\`, not a component of its own. The \`unit\` prop puts a word such as \`days\` after the value, using QInput's suffix.

Turn on \`stepper\` and two small buttons appear, stacked at the end of the field, each with an \`aria-label\` (Increase, Decrease). A press moves the value by \`step\`, and it stops at \`min\` or \`max\` when those are set.

## Rules
- The limits apply to the step buttons. A typed value isn't checked against \`min\` or \`max\`.
- For a money amount use \`type="currency"\`, which is on the **Input Payment** page.

## Implementation
\`Input Number → DsInput.vue\` with \`type="number"\`. The number props are \`unit\`, \`stepper\`, \`step\` (default 1), \`min\` and \`max\`.
` } } },
  args: { label: 'Group Max', placeholder: '0', type: 'number' },
  argTypes: {
    label: { control: 'text' }, unit: { control: 'text' }, stepper: { control: 'boolean' },
    step: { control: 'number' }, min: { control: 'number' }, max: { control: 'number' },
  },
}

export const Default = { render: (args) => ({ components: { DsInput }, setup: () => ({ args, v: ref(null) }), template: `<div style="max-width:340px"><ds-input v-model="v" v-bind="args" /></div>` }) }

export const Variations = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ a: ref(60), b: ref(45), c: ref(2) }),
    template: `
      <div class="column q-gutter-lg" style="max-width:340px">
        <ds-input v-model="a" type="number" label="Days" sublabel="Number of days prior to check-in" unit="days" stepper :min="0" />
        <ds-input v-model="b" type="number" label="Reservation Reminder" unit="Days" :min="0" tooltip="Days before arrival to send the reminder." />
        <ds-input v-model="c" type="number" label="Guests" stepper :min="1" :max="20" />
      </div>`,
  }),
}

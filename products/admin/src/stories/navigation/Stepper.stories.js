/** NAVIGATION / Stepper: Quasar QStepper + QStep */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-navigation-stepper', title: 'Design System/Components/Navigation/Stepper',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
You use a stepper when a task has to happen in order. It shows the steps, and where someone is in them.

## Design
There's nothing custom here. It's Quasar's **QStepper** and **QStep** with no changes. The example is a booking in four steps: dates and guests, room, guest details, payment. Once you've passed a step it's marked done, and the Continue and Back buttons are in the stepper's own navigation slot.

This page is the only place QStepper appears in the admin Storybook.

## Rules
- Use it when the steps have an order.
- Views that can be opened in any order are **Tabs**.

## Implementation
\`Stepper → QStepper + QStep\` (native).
` } } },
}
export const Basic = {
  render: () => ({ setup: () => ({ step: ref(1) }), template: `
    <q-stepper v-model="step" color="primary" animated style="max-width:600px">
      <q-step :name="1" title="Dates & guests" icon="event" :done="step > 1">Choose check-in/check-out and number of guests.</q-step>
      <q-step :name="2" title="Choose room" icon="king_bed" :done="step > 2">Pick a room type and rate plan.</q-step>
      <q-step :name="3" title="Guest details" icon="person" :done="step > 3">Enter the lead guest's contact info.</q-step>
      <q-step :name="4" title="Payment" icon="payments">Pay securely and confirm your reservation.</q-step>
      <template #navigation>
        <q-stepper-navigation>
          <q-btn v-if="step < 4" color="primary" label="Continue" @click="step++" />
          <q-btn v-if="step > 1" flat color="primary" label="Back" class="q-ml-sm" @click="step--" />
        </q-stepper-navigation>
      </template>
    </q-stepper>` }),
}

/** INPUTS / Time Picker → Quasar: QTime (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-time-picker', title: 'Design System/Components/Forms/Time Picker',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Staff pick a time of day on a clock face. The examples are a registration close time inside a field, the bare clock, and a clock limited to the check-in hours on a hotel record.

## Design
It's Quasar's **QTime** in the primary color. Inside a field it opens from a \`schedule\` icon, in a popup that covers the field and has a Close button under the clock.

One admin design request uses it. That's the expiration time on Registration Settings in Team Name Qualifiers, where a clock button next to the date field opens QTime in a menu.

## Rules
- Use it for a time of day.
- For a date, use the **Date Picker**.

## Implementation
\`Time Picker → QTime\`, used directly. \`format24h\` switches to a 24-hour clock, and \`:hour-options\` limits the hours that can be picked, as in **Check-in window**.
` } } },
}

/** The time team registration closes, inside a field. */
export const ArrivalTime = {
  name: 'Registration close time',
  render: () => ({ setup: () => ({ time: ref('17:00') }), template: `
    <q-input v-model="time" outlined label="Registration closes at" hint="Teams can't register after this time on the close date" style="max-width:320px">
      <template #append>
        <q-icon name="schedule" class="cursor-pointer">
          <q-popup-proxy cover transition-show="scale" transition-hide="scale">
            <q-time v-model="time" color="primary">
              <div class="row items-center justify-end"><q-btn v-close-popup label="Close" color="primary" flat /></div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>` }),
}

/** The bare clock, inline. */
export const Basic = {
  render: () => ({ setup: () => ({ time: ref('15:00') }), template: `<q-time v-model="time" color="primary" />` }),
}

/** A hotel's check-in time on its hotel record: only the hours from 15:00 to 22:00 can be picked. */
export const CheckInWindow = {
  render: () => ({ setup: () => ({ time: ref('15:00'), hours: [15,16,17,18,19,20,21,22] }), template: `<q-time v-model="time" format24h :hour-options="hours" color="primary" />` }),
}

/** INPUTS / Time Picker → a simple 30-minute-interval dropdown (QSelect).
 *  Replaces the clock UI (QTime) with a scannable list of times — the pattern
 *  people expect for arrival time / pickup / reservation slots. */
import { ref } from 'vue'

// 30-minute interval options across the day, 12-hour AM/PM labels.
const buildTimes = (startHour = 0, endHour = 24) => {
  const out = []
  for (let h = startHour; h < endHour; h++) {
    for (const m of [0, 30]) {
      const ampm = h < 12 ? 'AM' : 'PM'
      const hr = h % 12 === 0 ? 12 : h % 12
      out.push(`${hr}:${String(m).padStart(2, '0')} ${ampm}`)
    }
  }
  return out
}
const allTimes = buildTimes()
const windowTimes = buildTimes(15, 22).concat('10:00 PM') // 3:00 PM – 10:00 PM

export default {
  title: 'Design System/Components/Forms/Time Picker',
  id: 'presto-booking-components-forms-time-picker',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A guest picks a time of day from a dropdown of half-hour slots. The examples are an estimated arrival and a check-in time.

## Design
There's no clock face on this page. Quasar has one, **QTime**, but here a plain list of times replaces it. The reason is that the times a booking flow needs are coarse (an arrival, a transfer pickup, a reservation slot), so a list of half-hour slots does the job.

It's a **QSelect** with a \`schedule\` clock icon in front of it. The list is built in the story file by a small helper, \`buildTimes\`, which makes a slot every 30 minutes from 12:00 AM to 11:30 PM and labels them the 12-hour way. For the check-in window it only makes the slots from 3:00 PM to 10:00 PM.

## Rules
- If it's a date you need, that's the **Date Picker**.
- If the time has to be exact to the minute, use a **Text Field** with validation.

## Implementation
\`Time Picker → QSelect\` with \`behavior="menu"\`. The pattern only exists on this page, since no Presto component has a time field.
` } } },
}

/** Estimated arrival: the dropdown of 30-minute slots, with a hint under the field. */
export const ArrivalTime = {
  render: () => ({
    setup: () => ({ time: ref('3:00 PM'), allTimes }),
    template: `
      <q-select v-model="time" :options="allTimes" outlined label="Estimated arrival"
        hint="Check-in from 3:00 PM" style="max-width:320px" behavior="menu">
        <template #prepend><q-icon name="schedule" /></template>
      </q-select>`,
  }),
}

/** The same dropdown with only a label. */
export const Basic = {
  render: () => ({
    setup: () => ({ time: ref('9:00 AM'), allTimes }),
    template: `
      <q-select v-model="time" :options="allTimes" outlined label="Time"
        style="max-width:240px" behavior="menu">
        <template #prepend><q-icon name="schedule" /></template>
      </q-select>`,
  }),
}

/** Check-in window: the list is limited to 3:00 PM through 10:00 PM. */
export const CheckInWindow = {
  render: () => ({
    setup: () => ({ time: ref('3:00 PM'), windowTimes }),
    template: `
      <q-select v-model="time" :options="windowTimes" outlined label="Check-in time"
        hint="Front desk staffed 3:00 PM – 10:00 PM" style="max-width:320px" behavior="menu">
        <template #prepend><q-icon name="schedule" /></template>
      </q-select>`,
  }),
}

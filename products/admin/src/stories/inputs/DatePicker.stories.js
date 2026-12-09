/** INPUTS / Date Picker → Quasar: QDate (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-date-picker', title: 'Design System/Components/Forms/Date Picker',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The date picker is Quasar's **QDate** calendar. On this page it picks stay dates, a check-in day and a check-out day.

## Design
There's nothing custom here. **Stay dates** puts a range calendar behind a field. The field shows the stay as text ("Jun 2 – Jun 6 · 4 nights"), the arrow icon opens the calendar in a popup, and a flat **Apply** button closes it. That text is fixed in the example, so it doesn't follow the calendar.

The other three examples are the calendar inline: one date, a range, and one with every day before June 2, 2026 switched off.

## Rules
- Use it for choosing a check-in and a check-out, or for changing the dates on a reservation that already exists.
- A reporting period is a **Date Range Picker**, and a single date in a form is **Input Date**.
- An arrival time is a **Time Picker**, and a typed number is a **Text Field**.
- To rule out past dates, pass \`:options\` a function that turns off the days before today, and do the same for a minimum stay or a sold-out night.

## Implementation
\`Date Picker → QDate\` (native). The value is a string in a mask, \`YYYY/MM/DD\` unless you change it, and a range is an object with \`from\` and \`to\`. In \`src/components\` QDate is mounted in one place, the calendar popup that \`DsInput\` opens when its \`type\` is \`date\`.
` } } },
}

/** Stay dates: a range picked inside a field. */
export const StayDates = {
  parameters: { docs: { description: { story: 'A check-in to check-out range, picked inside a field.' } } },
  render: () => ({
    setup() {
      const range = ref({ from: '2026/06/02', to: '2026/06/06' })
      const label = ref('Jun 2 – Jun 6 · 4 nights')
      return { range, label }
    },
    template: `
      <q-input :model-value="label" readonly outlined label="Check-in - Check-out" style="max-width:340px">
        <template #prepend><q-icon name="event" /></template>
        <template #append>
          <q-icon name="expand_more" class="cursor-pointer">
            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
              <q-date v-model="range" range color="primary">
                <div class="row items-center justify-end"><q-btn v-close-popup label="Apply" color="primary" flat /></div>
              </q-date>
            </q-popup-proxy>
          </q-icon>
        </template>
      </q-input>`,
  }),
}

/** Inline single-date calendar. */
export const Basic = {
  render: () => ({ setup: () => ({ date: ref('2026/06/02') }), template: `<q-date v-model="date" color="primary" />` }),
}

/** Range: select a stay span. */
export const Range = {
  render: () => ({ setup: () => ({ range: ref({ from: '2026/06/02', to: '2026/06/06' }) }), template: `<q-date v-model="range" range color="primary" />` }),
}

/** No past dates. The example disables every day before June 2, 2026. */
export const NoPastDates = {
  render: () => ({
    setup() {
      const date = ref('2026/06/10')
      const notPast = (d) => d >= '2026/06/02'
      return { date, notPast }
    },
    template: `<q-date v-model="date" :options="notPast" color="primary" />`,
  }),
}

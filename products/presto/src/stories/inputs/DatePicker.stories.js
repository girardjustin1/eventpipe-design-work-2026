/** INPUTS / Date Picker → Quasar: QDate (native) + the custom booking calendar */
import { ref } from 'vue'
import DateRangeCalendar from '../../components/DateRangeCalendar.vue'
export default {
  title: 'Design System/Components/Forms/Date Picker',
  id: 'presto-booking-components-forms-date-picker',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The date picker is where the guest sets check-in and check-out. In the Booking Widget that's a custom two-month range calendar, and the plain **QDate** on this page has been restyled to match it.

## Design
That custom calendar is \`DateRangeCalendar\`. It shows two months side by side, and at 600 px or less it stacks them. There's one pair of arrows, out at the edges, and they move both months together. Days before today are disabled, and the guest can't page back past the current month.

Check-in and check-out are navy circles with a light navy band running under them from one to the other. Today gets a navy ring. A click after a range is finished starts a new one, and so does a click on a day before check-in.

\`app.scss\` recolors QDate so it looks the same: the light navy band, the ring on today, a bold number on the selected day and a light navy hover.

**Stay dates** puts the restyled QDate in a popup behind a read-only field. That text is fixed in the example, so it doesn't follow the calendar.

## Rules
- Use it for choosing check-in and check-out, or for changing the dates on a reservation that already exists.
- An arrival time is a **Time Picker**, and a typed number is a **Text Field**.
- To rule out past dates, pass \`:options\` a function that turns off the days before today, and do the same for a minimum stay or a sold-out night.

## Implementation
\`Date Picker → QDate\` (native). The value is a string in a mask, \`YYYY/MM/DD\` unless you change it, and a range is an object with \`from\` and \`to\`. \`DateRangeCalendar.vue\` takes that same \`{ from, to }\` shape through \`v-model\`.

In Presto the Booking Widget and the team Booking Widget both mount \`DateRangeCalendar\`. QDate itself only turns up in the examples on this page and on **Text Field**.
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

/** The custom two-month range calendar from the Booking Widget: navy circles on
 *  check-in and check-out, joined by a light navy band. */
export const BookingRangeCalendar = {
  name: 'Booking Range Calendar',
  parameters: { docs: { description: { story: 'The custom two-month range calendar from the Booking Widget. Check-in and check-out are navy circles, joined by a light navy band that runs under them.' } } },
  render: () => ({
    components: { DateRangeCalendar },
    setup: () => ({ range: ref({ from: '2026/07/16', to: '2026/07/19' }) }),
    template: `<div style="padding:24px 8px"><date-range-calendar v-model="range" /></div>`,
  }),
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

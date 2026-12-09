/** DATA DISPLAY / Table: Quasar QTable (native) */
import { ref } from 'vue'
const columns = [
  { name: 'guest', label: 'Guest', field: 'guest', align: 'left', sortable: true },
  { name: 'room', label: 'Room', field: 'room', align: 'left', sortable: true },
  { name: 'checkin', label: 'Check-in', field: 'checkin', align: 'left', sortable: true },
  { name: 'nights', label: 'Nights', field: 'nights', align: 'center', sortable: true },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'total', label: 'Total', field: 'total', align: 'right', sortable: true },
]
const rows = [
  { guest: 'Ada Lovelace', room: 'Deluxe King', checkin: 'Jun 2', nights: 4, status: 'Confirmed', total: '$756' },
  { guest: 'Alan Turing', room: 'Twin/Double', checkin: 'Jun 3', nights: 2, status: 'Confirmed', total: '$298' },
  { guest: 'Grace Hopper', room: 'Ocean Suite', checkin: 'Jun 5', nights: 3, status: 'Pending', total: '$987' },
  { guest: 'Katherine Johnson', room: 'Family Room', checkin: 'Jun 6', nights: 5, status: 'Cancelled', total: '$1,120' },
]
export default {
  title: 'Design System/Components/Layout & Structure/Table',
  id: 'presto-booking-components-layout-structure-table',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A table is for records with several columns, where someone has to scan across, sort, or pick out rows. Both examples here are a list of reservations.

## Design
It's Quasar's **QTable** with nothing added. Both examples are \`flat bordered\` with sortable columns. The second one also puts a checkbox on every row, shows five rows to a page, and drops a chip into the Status column in the \`positive\`, \`warning\` or \`negative\` color.

## Rules
- Use a table when records have several columns and need scanning, sorting or bulk actions. Reservations are the example.
- If each row is one column of content, that's a **List**.

## Implementation
\`Table → QTable\` (native).
` } } },
}
export const Basic = {
  render: () => ({ setup: () => ({ columns, rows }), template: `<q-table title="Reservations" :rows="rows" :columns="columns" row-key="guest" flat bordered style="max-width:760px" />` }),
}
export const WithStatusChips = {
  render: () => ({ setup: () => ({ columns, rows, selected: ref([]) }), template: `
    <q-table title="Reservations" :rows="rows" :columns="columns" row-key="guest" selection="multiple"
      v-model:selected="selected" flat bordered :pagination="{ rowsPerPage: 5 }" style="max-width:820px">
      <template #body-cell-status="props">
        <q-td :props="props">
          <q-chip dense text-color="white"
            :color="props.value==='Confirmed'?'positive':props.value==='Pending'?'warning':'negative'">{{ props.value }}</q-chip>
        </q-td>
      </template>
    </q-table>` }),
}

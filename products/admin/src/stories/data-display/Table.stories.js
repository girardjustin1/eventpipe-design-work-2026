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
  id: 'eventpipe-admin-components-layout-structure-table', title: 'Design System/Components/Layout & Structure/Table',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A table is for records with several columns, where staff have to scan across, sort, or act on a lot of rows at once. All three examples here are lists of reservations.

## Design
It's Quasar's **QTable**. The first two examples leave it close to stock, \`flat bordered\` with sortable columns, and the second one adds row selection and a colored chip in the Status column.

The third is the EventPipe table, and one class does all of it. Put \`class="ds-table"\` on a QTable and the header goes brand blue with white text, the rows get zebra stripes and there's a 1 px outline around the whole table. A selected row keeps its stripe, so the checkbox is the only thing telling you it's selected.

There's a \`ds-table--muted\` too, which trades the blue header for graphite. It's meant for secondary or nested tables, and this page doesn't show it.

## Rules
- Use a table when records have several columns and need scanning, sorting or bulk actions. Reservations are the example.
- If each row is one column of content, that's a **List**.

## Implementation
\`Table → QTable\` (native). The \`.ds-table\` styles are in \`app.scss\`.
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

/** EventPipe data table — brand-blue header, row selection, zebra rows
 *  (the "Select Reservations to Move" table). Apply `class="ds-table"`. */
const epColumns = [
  { name: 'guest', label: 'Guest Name', field: 'guest', align: 'left' },
  { name: 'hotel', label: 'Hotel', field: 'hotel', align: 'left' },
  { name: 'pipe', label: 'Pipe ID', field: 'pipe', align: 'left' },
  { name: 'block', label: 'Group Block ID', field: 'block', align: 'left' },
  { name: 'team', label: 'Team', field: 'team', align: 'left' },
  { name: 'org', label: 'Organization', field: 'org', align: 'left' },
  { name: 'checkin', label: 'Check In', field: 'checkin', align: 'left' },
  { name: 'nights', label: 'Nights', field: 'nights', align: 'left' },
]
const epRows = [
  { guest: 'John Smith', hotel: 'The Summit Lodge Denver.', pipe: 'R-01337893', block: 'G-00081615', team: 'Engineering', org: 'Acme Corp', checkin: 'Thu, 05/01/2025', nights: 3 },
  { guest: 'Emily Johnson', hotel: 'Pinnacle Hotel Denver.', pipe: 'R-01337912', block: 'G-00081623', team: 'Product', org: 'Acme Corp', checkin: 'Fri, 05/02/2025', nights: 2 },
  { guest: 'Michael Brown', hotel: 'Mountain View Inn Denver.', pipe: 'R-01337925', block: 'G-00081634', team: 'Product', org: 'Acme Corp', checkin: 'Sat, 05/03/2025', nights: 2 },
  { guest: 'Sarah Davis', hotel: 'Skyline Suites Denver.', pipe: 'R-01337941', block: 'G-00081645', team: 'Product', org: 'Acme Corp', checkin: 'Sun, 05/04/2025', nights: 3 },
  { guest: 'David Wilson', hotel: 'Alpine Retreat Denver.', pipe: 'R-01337956', block: 'G-00081652', team: 'Engineering', org: 'Acme Corp', checkin: 'Mon, 05/05/2025', nights: 1 },
  { guest: 'Ashley Martinez', hotel: 'Canyon Crest Hotel Denver.', pipe: 'R-01337968', block: 'G-00081667', team: 'Engineering', org: 'Acme Corp', checkin: 'Tue, 05/06/2025', nights: 1 },
]
export const EventPipe = {
  parameters: { docs: { description: { story: 'A brand-blue header, row selection and zebra rows, all from `class="ds-table"`.' } } },
  render: () => ({ setup: () => ({ epColumns, epRows, selected: ref([epRows[0], epRows[1]]) }), template: `
    <q-table class="ds-table" :rows="epRows" :columns="epColumns" row-key="pipe" selection="multiple"
      v-model:selected="selected" flat hide-bottom :pagination="{ rowsPerPage: 0 }" />` }),
}

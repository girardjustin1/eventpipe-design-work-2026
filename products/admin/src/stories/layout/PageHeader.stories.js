/** APPLICATION COMPONENTS / Page Header → DsPageHeader + DsInfoGrid + Tabs. */
import { ref } from 'vue'
import DsPageHeader from '../../components/DsPageHeader.vue'
import DsInfoGrid from '../../components/DsInfoGrid.vue'

export default {
  id: 'eventpipe-admin-app-chrome-page-header', title: 'Design System/App Chrome/Page Header',
  component: DsPageHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { description: { component: `
## Overview
The page header opens a record or an edit screen in the admin platform. It holds the title, and around it the breadcrumb, a status badge, the page's actions, a block of record details and a tab bar.

## Design
Only the title is required. Everything else is a slot, and a slot that's left empty takes up no space. So the same header serves a full record page and a plain edit form, as the two examples show.

The details block and the tabs aren't built in. They're passed in as separate pieces, **Info Grid** and Quasar's QTabs, and put together screen by screen.

The title is an \`h1\`. The badge sits next to it, and the actions sit at the right end of the same row. When the row runs out of width the actions wrap under the title.

## Implementation
\`DsPageHeader.vue\`. Props: \`title\` (required), \`badge\` and \`badge-color\` (a Quasar color name, default \`positive\`). Slots: \`breadcrumb\`, \`badge\`, \`actions\`, \`meta\` and \`tabs\`. The default badge is a rounded QBadge, and the \`badge\` slot replaces it.

In the examples the breadcrumb is QBreadcrumbs, the actions are QBtn and the details block is \`DsInfoGrid\`.
` } } },
}

const META = [
  { label: 'Created by:', value: 'Justin Girard' },
  { label: 'Hotel Name:', value: 'Best Western Plus Normandy Inn & Suites' },
  { label: 'Event Name:', value: 'Northwest Super Cup' },
  { label: 'Assigned to:', value: 'Drew Sandoval' },
  { label: 'Hotel Contact:', value: "Ron Dawson (test@example.com)" },
  { label: 'Event Start Date:', value: 'Fri, 04/11/2025' },
  { label: 'Request Created:', value: 'Tue, 04/01/2025 09:45 AM EST' },
  { label: 'Pipe ID:', value: 'PIPE-100318' },
  { label: 'Event End Date:', value: 'Sun, 04/13/2025' },
  { label: 'Request ID:', value: 'R-00010427' },
  { label: 'Group Block ID:', value: 'GB-NWSC-NORMANDY-01' },
  { label: 'Watchers:', value: '2 users' },
]

export const RecordHeader = {
  render: () => ({
    components: { DsPageHeader, DsInfoGrid },
    setup: () => ({ meta: META, tab: ref('details') }),
    template: `
      <ds-page-header title="NWSC 2025 – Best Western Plus Normandy – Inventory Request"
        badge="Approved by Hotel" badge-color="positive">
        <template #breadcrumb>
          <q-breadcrumbs active-color="primary" gutter="sm" class="text-body2">
            <template #separator><q-icon name="chevron_right" size="18px" color="grey-5" /></template>
            <q-breadcrumbs-el label="Inventory Requests" />
            <q-breadcrumbs-el label="REQUEST # R-00010427" class="text-grey-6" />
          </q-breadcrumbs>
        </template>
        <template #actions>
          <q-btn outline no-caps color="primary" label="Duplicate" />
          <q-btn unelevated no-caps color="primary" label="Edit" />
        </template>
        <template #meta><ds-info-grid :items="meta" min-col-width="320px" label-width="120px" /></template>
        <template #tabs>
          <q-tabs v-model="tab" no-caps active-color="primary" indicator-color="primary" align="left" class="text-grey-7">
            <q-tab name="details" label="Request Details" />
            <q-tab name="notes" label="Notes" />
            <q-tab name="activity" label="Activity Log" />
          </q-tabs>
        </template>
      </ds-page-header>`,
  }),
}

export const WithSaveActions = {
  render: () => ({
    components: { DsPageHeader },
    template: `
      <ds-page-header title="Edit Refund Policy">
        <template #breadcrumb>
          <q-breadcrumbs active-color="primary" gutter="sm" class="text-body2">
            <template #separator><q-icon name="chevron_right" size="18px" color="grey-5" /></template>
            <q-breadcrumbs-el label="Events" />
            <q-breadcrumbs-el label="Inventory Testing" />
            <q-breadcrumbs-el label="Refund Policy" class="text-grey-6" />
          </q-breadcrumbs>
        </template>
        <template #actions>
          <q-btn outline no-caps color="primary" label="Discard Changes" />
          <q-btn unelevated no-caps color="primary" label="Save" />
        </template>
        <template #meta><p class="text-grey-7 q-mb-none">All fields marked with * are required to save the event.</p></template>
      </ds-page-header>`,
  }),
}

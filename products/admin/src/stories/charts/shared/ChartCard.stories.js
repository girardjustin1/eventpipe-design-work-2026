/** COMPONENTS / Charts / Shared Elements / Chart Card → DsChartCard.vue */
import { ref } from 'vue'
import DsChartCard from '../../../components/charts/DsChartCard.vue'
import DsBarChart from '../../../components/charts/DsBarChart.vue'
import { frame, DARK } from '../_shared.js'
import { CHANNEL_PERIODS } from '../fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-chart-card', title: 'Design System/Components/Charts/Shared Elements/Chart Card',
  component: DsChartCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Chart Card is the standard container for a chart. It's a **DsCard** surface with the **Header** on top and the chart in the body, and there's an optional footer for a source or an as-of note.

## Design
Turn \`tableToggle\` on and the header gets a **View more** button, which opens the chart's data as a table in a **DsModal**. That button used to carry its label, but it was too heavy, so now it's an icon with no border and the words live in the tooltip and the \`aria-label\`.

The card renders its default slot twice: once in the card with \`view: 'chart'\`, and once more in the modal with \`view: 'data'\`. All the chart inside has to do is bind the slot's \`view\`.

When the modal opens, focus moves to the row search, and when it closes focus goes back to the button.

## Rules
- Bind \`:view="view"\` on the chart in the default slot, or the modal draws the chart a second time and never shows the table.
- Filters go in \`#actions\`, which keeps them in one row above the plot so they aren't scattered around it.

## Props
| Prop / slot | Notes |
| --- | --- |
| \`title\` / \`subtitle\` | Header text. \`headingLevel\` (2 to 4) fits the page outline. Also the data modal's title / subtitle. |
| \`tableToggle\` | Adds a **View more** button (accessible name "View more: *title* data") that opens a DsModal (\`lg\`) with the chart's data as an interactive table: row search, sortable columns (\`aria-sort\`), show / hide series columns, a live "Showing N of M rows" count. The prop keeps its historical name. The card no longer has a Chart / Table switch of its own. |
| \`dataOpen\` | The data modal is open. \`v-model:data-open\`. Focus moves to the row search on open and back to View more on close. |
| \`view\` | What the card body's slot receives. Always \`chart\` in practice; \`view="table"\` is still honored for backward compatibility. |
| \`#actions\` | Filters (period select, DsChoiceChips): one row, right of the title, before View more. |
| \`#default="{ view }"\` | The chart. Bind \`:view="view"\`. The card renders this slot twice: in the card with \`view: 'chart'\`, in the modal with \`view: 'data'\` (the interactive table). |
| \`#footer\` | Source / as-of / comparison note. |

## Implementation
\`DsChartCard.vue\`. The View more button is a flat Quasar \`QBtn\` with the \`open_in_full\` icon, and its hit area is 40 by 40 px. The chart on this page is showing sample data.
`,
      },
    },
  },
  args: { title: 'By booking channel', subtitle: 'Sep 2026 vs Sep 2025 · synthetic', tableToggle: true, dataOpen: false },
}

export const Default = {
  render: (args) => ({
    components: { DsChartCard, DsBarChart },
    setup: () => ({ args, data: CHANNEL_PERIODS }),
    template: frame(`
      <ds-chart-card v-bind="args">
        <template #default="{ view }"><ds-bar-chart :labels="data.labels" :series="data.series" :view="view" /></template>
        <template #footer>Source: synthetic fixture · as of Sep 30, 2026</template>
      </ds-chart-card>`),
  }),
}

/** A header filter (Quasar select) beside View more, with the modal state held
 *  outside the card via v-model:data-open. */
export const WithFilters = {
  name: 'With Filters',
  render: () => ({
    components: { DsChartCard, DsBarChart },
    setup() {
      const dataOpen = ref(false)
      const period = ref('September 2026')
      return { dataOpen, period, data: CHANNEL_PERIODS }
    },
    template: frame(`
      <ds-chart-card v-model:data-open="dataOpen" title="By booking channel" subtitle="Synthetic" table-toggle>
        <template #actions>
          <q-select v-model="period" :options="['September 2026', 'August 2026']" outlined dense options-dense style="min-width:170px" aria-label="Period" />
        </template>
        <template #default="{ view }"><ds-bar-chart :labels="data.labels" :series="data.series" :view="view" /></template>
      </ds-chart-card>
      <p style="margin-top:8px; font-size:13px; color:var(--ds-color-text-subtle)">Data modal open: {{ dataOpen }}</p>`),
  }),
}

/** View more, opened: the same chart rendered as an interactive table in a
 *  DsModal. Search rows, sort a column, show or hide a series. (Export name kept
 *  as `TableView` so the story id stays stable.) */
export const TableView = {
  name: 'View more (data modal open)',
  parameters: { docs: { story: { inline: false, height: '640px' } } },
  render: () => ({
    components: { DsChartCard, DsBarChart },
    setup: () => ({ dataOpen: ref(true), data: CHANNEL_PERIODS }),
    template: frame(`
      <ds-chart-card v-model:data-open="dataOpen" title="By booking channel" subtitle="Sep 2026 vs Sep 2025 · synthetic" table-toggle>
        <template #default="{ view }"><ds-bar-chart :labels="data.labels" :series="data.series" :view="view" /></template>
      </ds-chart-card>`),
  }),
}

export const Dark = { parameters: DARK, render: (args) => Default.render(args) }

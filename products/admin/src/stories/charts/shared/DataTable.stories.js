/** COMPONENTS / Charts / Shared Elements / Data Table → DsChartDataTable.vue */
import DsChartDataTable from '../../../components/charts/DsChartDataTable.vue'
import { VALUE_FORMATS, LABEL_FORMATS } from '../../../components/charts/chartFormat.js'
import { CHECKINS_MISSING, CHANNEL_PERIODS } from '../fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-data-table', title: 'Design System/Components/Charts/Shared Elements/Data Table',
  component: DsChartDataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Every canvas chart carries its numbers a second time, as a table, and this is that table.

## Design
The line, area, bar, stacked bar and donut charts each render it visually hidden beside the canvas, for screen readers. They show it in the open when \`view\` is \`table\`.

Values go through the same formatter as the chart, and a missing value reads "No data", never 0.

With \`interactive\` it becomes the table in the Chart Card's **View more** modal, which is a chart's \`view="data"\`. That adds a row search, sortable column headers, a show and hide toggle for each series column, and a live "Showing N of M rows" count. When nothing matches the search it says so and offers Clear search.

The search is a case-insensitive match on the row label or on any visible value as it's formatted. Sorting puts missing values last in either direction, and at least one series column always stays visible.

The visible table is styled to match \`.ds-table\`, the design system's data table. An earlier version read as cramped beside the other Payments tables.

## Implementation
\`DsChartDataTable.vue\`. The row model for the interactive mode (build, filter, sort, column toggles) is in \`chartTable.js\`, which has unit tests. Sort headers are buttons, and the \`th\` carries \`aria-sort\`.

The static table takes \`tabindex="0"\` whenever it's visible, and it scrolls inside \`maxHeight\` when one is set. The interactive table ignores \`maxHeight\`: the modal scrolls and the header row sticks.
`,
      },
    },
  },
  argTypes: { valueFormat: { control: 'select', options: VALUE_FORMATS }, labelFormat: { control: 'select', options: LABEL_FORMATS } },
  args: {
    caption: 'Daily check-ins, September 2026 (synthetic)',
    labels: CHECKINS_MISSING.labels,
    series: CHECKINS_MISSING.series,
    labelFormat: 'day',
    valueFormat: 'number',
    categoryHeader: 'Date',
    maxHeight: 320,
  },
}

export const Default = {
  render: (args) => ({ components: { DsChartDataTable }, setup: () => ({ args }), template: `<div style="max-width:560px"><ds-chart-data-table v-bind="args" /></div>` }),
}

/** `interactive` is the View more modal's table: search, sort, series columns. */
export const Interactive = {
  args: {
    interactive: true,
    caption: '',
    labels: CHANNEL_PERIODS.labels,
    series: CHANNEL_PERIODS.series,
    labelFormat: 'category',
    valueFormat: 'currency',
    categoryHeader: 'Channel',
    maxHeight: 0,
  },
  render: (args) => ({ components: { DsChartDataTable }, setup: () => ({ args }), template: `<div style="max-width:760px"><ds-chart-data-table v-bind="args" /></div>` }),
}

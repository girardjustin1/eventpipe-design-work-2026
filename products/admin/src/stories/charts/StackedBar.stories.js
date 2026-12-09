/** COMPONENTS / Charts / Stacked Bar → DsStackedBarChart.vue
 *  All data is SYNTHETIC (fixtures/chartFixtures.js). */
import DsStackedBarChart from '../../components/charts/DsStackedBarChart.vue'
import DsChartCard from '../../components/charts/DsChartCard.vue'
import { cartesianArgTypes, hiddenSeriesControl, frame, mobileFrame, DARK } from './_shared.js'
import { STATUS_BY_EVENT, STATUS_EDGE_CASES, SHARE_SINGLE, ROOM_TYPES_MONTHLY } from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-stacked-bar', title: 'Design System/Components/Charts/Stacked Bar',
  component: DsStackedBarChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A stacked bar is about composition: how the parts add up to each category's total, reservation status per event for instance. Turn \`percent\` on and what it shows is each part's share of that total.

## Design
With \`percent\` every bar is scaled to 100%. The tooltip then gives the share, and the raw value next to it.

Some categories have nothing to split. Their parts add up to zero, or all of them are missing, so there's no composition, and a bar at 0% would be claiming a measurement. Those categories get no bar. In \`percent\` mode a note under the chart names them.

A part that's missing is left out of its category's total, and the tooltip and the table both mark it "No data".

Between segments there's a 1 px stroke in the surface color. Segment ends are square.

\`bare\` strips off the axes and the grid and lets the bar fill the height. Put \`horizontal\`, \`percent\` and a single label with it, and what you have is a one-row share bar.

Hover a bar and every part of that category shows. Keyboard and legend behave as they do on **Bar**.

## Rules
- It's for two to five parts per category, in the cases where the total and the split both matter.
- When it's only the split that matters (totals that differ wildly between categories, for instance), use \`percent\`.

## Props
Everything in **Line** plus:

| Prop | Type | Notes |
| --- | --- | --- |
| \`horizontal\` | \`boolean\` | Bars run left to right. |
| \`percent\` | \`boolean\` | Scale each bar to 100%. Tooltip shows share **and** raw value. |

## Implementation
\`DsStackedBarChart.vue\` sets \`kind="bar"\` and \`stacked\` on the shared \`internal/CartesianChart.vue\`, and the shares are worked out by \`toShares\` in \`chartData.js\`.

The one-row share bar is used on the Payments Balances and Disputes pages in this Storybook. The numbers on this page are sample data.

\`\`\`html
<ds-stacked-bar-chart :labels="events" :series="[confirmed, pending, cancelled]" />
<ds-stacked-bar-chart percent horizontal :labels="['Disputed amount']" :series="byMethod" bare :height="28" :show-grid="false" />
\`\`\`
`,
      },
    },
  },
  argTypes: { ...cartesianArgTypes, horizontal: { control: 'boolean' }, percent: { control: 'boolean' }, ...hiddenSeriesControl(STATUS_BY_EVENT) },
  args: {
    labels: STATUS_BY_EVENT.labels,
    series: STATUS_BY_EVENT.series,
    height: 280,
    valueFormat: 'number',
    labelFormat: 'category',
    showLegend: true,
    showGrid: true,
    horizontal: false,
    percent: false,
    loading: false,
    error: '',
    view: 'chart',
    hiddenSeries: [],
  },
}

const bound = (args) => ({ components: { DsStackedBarChart }, setup: () => ({ args }), template: frame(`<ds-stacked-bar-chart v-bind="args" />`) })

export const Default = { render: (args) => bound(args) }

/** Reservation status per event, in the standard card. */
export const CategoryComposition = {
  name: 'Category Composition',
  render: () => ({
    components: { DsStackedBarChart, DsChartCard },
    setup: () => ({ data: STATUS_BY_EVENT }),
    template: frame(`
      <ds-chart-card title="Reservations by status" subtitle="Per event · synthetic" table-toggle>
        <template #default="{ view }">
          <ds-stacked-bar-chart horizontal :labels="data.labels" :series="data.series" :height="260" :view="view" :max-label-length="22" />
        </template>
      </ds-chart-card>`),
  }),
}

/** Each bar scaled to 100%. */
export const PercentageBreakdown = {
  name: 'Percentage Breakdown',
  args: { percent: true, labels: ROOM_TYPES_MONTHLY.labels, series: ROOM_TYPES_MONTHLY.series, labelFormat: 'month' },
  render: (args) => bound(args),
}

/** The one-row share bar, as the Payments Balances and Disputes pages use it.
 *  "Other methods" takes the neutral comparison color. */
export const ShareBar = {
  name: 'Share Bar (single row)',
  render: () => ({
    components: { DsStackedBarChart, DsChartCard },
    setup: () => ({ data: SHARE_SINGLE }),
    template: frame(`
      <ds-chart-card title="Disputes by payment method" subtitle="Last 12 months · synthetic" table-toggle>
        <template #default="{ view }">
          <ds-stacked-bar-chart percent horizontal :labels="data.labels" :series="data.series" value-format="currency"
            bare :height="28" :show-grid="false" :view="view" />
        </template>
      </ds-chart-card>`, 560),
  }),
}

/** "Winter Invitational" has zero reservations of every status. That is no
 *  composition, so no bar. "Heartland State Games" is missing its pending count. */
export const ZeroAndMissing = {
  name: 'Zero and Missing',
  args: { labels: STATUS_EDGE_CASES.labels, series: STATUS_EDGE_CASES.series, percent: true },
  render: (args) => bound(args),
}

export const Loading = { args: { loading: true }, render: (args) => bound(args) }

export const Mobile = {
  render: () => ({
    components: { DsStackedBarChart, DsChartCard },
    setup: () => ({ data: STATUS_BY_EVENT }),
    template: mobileFrame(`
      <ds-chart-card title="Reservations by status" subtitle="Synthetic">
        <ds-stacked-bar-chart horizontal :labels="data.labels" :series="data.series" :height="280" />
      </ds-chart-card>`),
  }),
}

export const Dark = {
  parameters: DARK,
  render: () => ({
    components: { DsStackedBarChart, DsChartCard },
    setup: () => ({ data: STATUS_BY_EVENT }),
    template: frame(`
      <ds-chart-card title="Reservations by status" subtitle="Per event · synthetic" table-toggle>
        <template #default="{ view }"><ds-stacked-bar-chart :labels="data.labels" :series="data.series" :view="view" /></template>
      </ds-chart-card>`),
  }),
}

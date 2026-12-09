/** COMPONENTS / Charts / Area → DsAreaChart.vue
 *  All data is SYNTHETIC (fixtures/chartFixtures.js). */
import DsAreaChart from '../../components/charts/DsAreaChart.vue'
import DsChartCard from '../../components/charts/DsChartCard.vue'
import { cartesianArgTypes, hiddenSeriesControl, frame, mobileFrame, DARK } from './_shared.js'
import { REVENUE_DAILY, GROWTH_WEEKLY, ROOM_TYPES_MONTHLY, CHECKINS_MISSING, ALL_ZERO } from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-area', title: 'Design System/Components/Charts/Area',
  component: DsAreaChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
An area chart is a line chart where the fill carries the meaning. The meaning is either cumulative growth or, once \`stacked\` is on, the way the parts build a total over time.

## Design
The fill is the series color turned down to a low opacity, 14% on a single layer and 50% when stacked. It's kept that low so the gridlines can still be read through it.

A missing value leaves a gap, and the fill breaks in the same place the line does. That's fine until the chart is stacked. Then a gap in a lower layer shifts every layer sitting above it, which is why stacked data has to be complete.

Hover, keyboard stepping and the legend are the same as on **Line**.

## Rules
- It's a fit for a cumulative or volume measure, where "how much" matters as much as "which way".
- \`stacked\` is for the composition of a total over time, two to four layers, and the top edge reads as the total.
- If the series overlap heavily, put them on a **Line** chart. Translucent fills on top of each other turn muddy.
- If stacked data is sparse, show the card's **View more** table or an unstacked **Line**.

## Props
Everything in **Line** (\`labels · series · valueFormat · labelFormat · height · showLegend · showGrid · hiddenSeries · loading · error · view · ariaLabel\`) plus:

| Prop | Type | Notes |
| --- | --- | --- |
| \`stacked\` | \`boolean\` | Stack layers so the top edge is the total. |

## Implementation
\`DsAreaChart.vue\` sets \`kind="area"\` on the shared \`internal/CartesianChart.vue\`. Chart.js stacks by index in stacked mode, so a gap moves the layers above it. The numbers on this page are sample data.

\`\`\`html
<ds-area-chart :labels="weeks" :series="[{ key: 'reg', label: 'Registrations', data }]" label-format="day" />
<ds-area-chart stacked :labels="months" :series="roomTypes" label-format="month" />
\`\`\`
`,
      },
    },
  },
  argTypes: { ...cartesianArgTypes, stacked: { control: 'boolean' }, ...hiddenSeriesControl(ROOM_TYPES_MONTHLY) },
  args: {
    labels: REVENUE_DAILY.labels,
    series: REVENUE_DAILY.series,
    height: 280,
    valueFormat: 'currency',
    labelFormat: 'day',
    showLegend: true,
    showGrid: true,
    beginAtZero: true,
    stacked: false,
    loading: false,
    error: '',
    view: 'chart',
    hiddenSeries: [],
  },
}

const bound = (args) => ({ components: { DsAreaChart }, setup: () => ({ args }), template: frame(`<ds-area-chart v-bind="args" />`) })

export const Default = { render: (args) => bound(args) }

/** Cumulative registrations across a 12-week window, in the standard card. */
export const GrowthOverTime = {
  name: 'Growth Over Time',
  render: () => ({
    components: { DsAreaChart, DsChartCard },
    setup: () => ({ data: GROWTH_WEEKLY }),
    template: frame(`
      <ds-chart-card title="Registrations" subtitle="Cumulative · weekly · synthetic" table-toggle>
        <template #default="{ view }">
          <ds-area-chart :labels="data.labels" :series="data.series" label-format="day" :view="view" />
        </template>
        <template #footer>Registration opened Jun 1, 2026.</template>
      </ds-chart-card>`),
  }),
}

/** Room nights by room type. The top edge is the total. */
export const Stacked = {
  args: { labels: ROOM_TYPES_MONTHLY.labels, series: ROOM_TYPES_MONTHLY.series, stacked: true, valueFormat: 'number', labelFormat: 'month' },
  render: (args) => bound(args),
}

/** Unstacked area with a reporting outage: the fill breaks with the line. */
export const MissingData = {
  name: 'Missing Data',
  args: { labels: CHECKINS_MISSING.labels, series: [CHECKINS_MISSING.series[0]], valueFormat: 'number', labelFormat: 'day' },
  render: (args) => bound(args),
}

export const AllZeroValues = {
  name: 'All Zero Values',
  args: { labels: ALL_ZERO.labels, series: ALL_ZERO.series, valueFormat: 'currency', labelFormat: 'day' },
  render: (args) => bound(args),
}

export const Loading = { args: { loading: true }, render: (args) => bound(args) }

export const Mobile = {
  render: () => ({
    components: { DsAreaChart, DsChartCard },
    setup: () => ({ data: ROOM_TYPES_MONTHLY }),
    template: mobileFrame(`
      <ds-chart-card title="Room nights by type" subtitle="Synthetic">
        <ds-area-chart stacked :labels="data.labels" :series="data.series" label-format="month" :height="220" />
      </ds-chart-card>`),
  }),
}

export const Dark = {
  parameters: DARK,
  render: () => ({
    components: { DsAreaChart, DsChartCard },
    setup: () => ({ data: ROOM_TYPES_MONTHLY }),
    template: frame(`
      <ds-chart-card title="Room nights by type" subtitle="Stacked · synthetic" table-toggle>
        <template #default="{ view }">
          <ds-area-chart stacked :labels="data.labels" :series="data.series" label-format="month" :view="view" />
        </template>
      </ds-chart-card>`),
  }),
}

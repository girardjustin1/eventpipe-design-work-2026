/** COMPONENTS / Charts / Line → DsLineChart.vue
 *  All data is SYNTHETIC (fixtures/chartFixtures.js). */
import { ref, computed } from 'vue'
import DsLineChart from '../../components/charts/DsLineChart.vue'
import DsChartCard from '../../components/charts/DsChartCard.vue'
import { cartesianArgTypes, hiddenSeriesControl, frame, mobileFrame, PERIODS, DARK, LIGHT } from './_shared.js'
import {
  REVENUE_DAILY, REVENUE_MONTHLY, CHANNELS_MONTHLY, CHECKINS_MISSING, DENSE_DAILY,
  ALL_ZERO, ALL_MISSING, EMPTY,
} from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-line', title: 'Design System/Components/Charts/Line',
  component: DsLineChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
This is the chart for a measure that moves over time: revenue by day, bookings by month, this year against last year. It's meant for one to five series. Every number on this page is sample data.

## Design
If a value is missing, the line has a gap there. It doesn't get bridged and it doesn't get dropped to zero. A single reported value between two gaps keeps a dot, so it doesn't vanish.

The lines are straight segments, 2 px wide, and they aren't smoothed, because smoothing invents values between the points. You only see the points themselves on hover.

A series with \`comparison: true\` is treated as the baseline (the previous period, say). It goes behind the current series, dashed, in the neutral comparison color.

Colors are handed out by series, in a fixed order, and not by rank. So if someone hides a series from the legend, none of the others get repainted. There are five categorical colors. A sixth series falls back to the neutral color and no extra hue is generated.

On hover there's one tooltip, and it lists every visible series at that point, with "No data" for a missing value.

The canvas can take keyboard focus too. Left and Right step through the points, Home and End jump to either end, and Esc dismisses the tooltip. Each legend item is a toggle button with \`aria-pressed\`, though the last visible series can't be hidden.

## Rules
- It's meant for a continuous measure over ordered time.
- If the categories have no order, that's a **Bar** chart. If the volume under the line is the point, that's **Area**.
- For this period against the last one, mark the baseline series \`comparison: true\`.
- Once there are more than five series, split the chart into small multiples.
- One value axis only. Two measures on different scales are two charts, not a dual axis.

## Props
| Prop | Type | Notes |
| --- | --- | --- |
| \`labels\` | \`string[]\` | X categories. ISO dates (\`YYYY-MM-DD\`) with a date \`labelFormat\`. |
| \`series\` | \`{ key, label, data, comparison?, color? }[]\` | \`data\` is \`(number \\| null)[]\`. **null = missing**, drawn as a gap. |
| \`valueFormat\` | \`number · compact · currency · currency-compact · percent\` | Axis ticks use a shorter form; tooltip and table use the full one. \`percent\` expects ratios. |
| \`labelFormat\` | \`category · day · month · month-year\` | Dates format in UTC (en-US). |
| \`height\` | \`number\` | Plot height in px; width always fills the container. |
| \`showLegend\` / \`showGrid\` / \`beginAtZero\` | \`boolean\` | Legend renders for 2+ series only. |
| \`hiddenSeries\` | \`string[]\` | \`v-model:hidden-series\`. The legend toggles it; the last visible series cannot be hidden. |
| \`loading\` / \`error\` / \`emptyText\` | | State props. \`@retry\` fires from the error state. |
| \`view\` | \`chart · table · data\` | \`table\` shows the data as a static table. \`data\` makes that table interactive (search, sort, series columns); the Chart Card's **View more** modal renders the chart with it. |
| \`ariaLabel\` | \`string\` | The canvas \`aria-label\`. Generated from the data when omitted. |

## Implementation
\`DsLineChart.vue\` sets \`kind="line"\` on \`internal/CartesianChart.vue\`, and that one file is the implementation behind Line, Area, Bar and Stacked Bar. The drawing is done by Chart.js 4 on a canvas. \`internal/chartjs.js\` is the only module that imports it, and no public prop takes a Chart.js config object.

\`\`\`html
<ds-line-chart :labels="months" :series="[
  { key: 'current', label: '2026', data: revenue2026 },
  { key: 'previous', label: '2025', data: revenue2025, comparison: true },
]" value-format="currency" label-format="month" />
\`\`\`
`,
      },
    },
  },
  argTypes: { ...cartesianArgTypes, ...hiddenSeriesControl(REVENUE_MONTHLY) },
  args: {
    labels: REVENUE_DAILY.labels,
    series: REVENUE_DAILY.series,
    height: 280,
    valueFormat: 'currency',
    labelFormat: 'day',
    currency: 'USD',
    showLegend: true,
    showGrid: true,
    beginAtZero: true,
    loading: false,
    error: '',
    view: 'chart',
    hiddenSeries: [],
  },
}

const bound = (args, width) => ({
  components: { DsLineChart },
  setup: () => ({ args }),
  template: frame(`<ds-line-chart v-bind="args" />`, width),
})

/** One series, bound to Controls. */
export const Default = { render: (args) => bound(args) }

/** The standard composition: the chart inside DsChartCard with a period filter
 *  and the View more data modal. Current year vs. the previous year. */
export const RevenueOverTime = {
  name: 'Revenue Over Time',
  render: (args) => ({
    components: { DsLineChart, DsChartCard },
    setup() {
      const period = ref(PERIODS[0])
      const data = computed(() => (period.value === PERIODS[0] ? REVENUE_MONTHLY : REVENUE_DAILY))
      const labelFormat = computed(() => (period.value === PERIODS[0] ? 'month' : 'day'))
      return { args, period, data, labelFormat, PERIODS }
    },
    template: frame(`
      <ds-chart-card title="Booking revenue" subtitle="Synthetic data · USD" table-toggle>
        <template #actions>
          <q-select v-model="period" :options="PERIODS" outlined dense options-dense style="min-width:170px" aria-label="Period" />
        </template>
        <template #default="{ view }">
          <ds-line-chart :labels="data.labels" :series="data.series" value-format="currency"
            :label-format="labelFormat" :view="view" :height="args.height" :show-grid="args.showGrid"
            :hidden-series="args.hiddenSeries" />
        </template>
        <template #footer>Compared with the same months of 2025.</template>
      </ds-chart-card>`),
  }),
}

/** Three channels. Color is assigned by series in a fixed order, so hiding a
 *  series from the legend never repaints the others. */
export const MultipleSeries = {
  name: 'Multiple Series',
  args: { labels: CHANNELS_MONTHLY.labels, series: CHANNELS_MONTHLY.series, valueFormat: 'number', labelFormat: 'month' },
  argTypes: hiddenSeriesControl(CHANNELS_MONTHLY),
  render: (args) => bound(args),
}

/** A four-day reporting outage and two isolated gaps. Nulls are gaps, never
 *  bridged and never dropped to zero. An isolated reported value keeps a dot so
 *  it does not vanish between gaps. The tooltip reads "No data" in the gaps. */
export const MissingData = {
  name: 'Missing Data',
  args: { labels: CHECKINS_MISSING.labels, series: CHECKINS_MISSING.series, valueFormat: 'number', labelFormat: 'day' },
  render: (args) => bound(args),
}

/** Every reported value is a real zero. The line sits on the baseline and a
 *  note under the chart says so. This is a different case from Missing and Empty. */
export const AllZeroValues = {
  name: 'All Zero Values',
  args: { labels: ALL_ZERO.labels, series: ALL_ZERO.series, valueFormat: 'currency', labelFormat: 'day' },
  render: (args) => bound(args),
}

/** Every slot exists but nothing was reported. The chart reads "No values
 *  reported", which is not the same claim as zero. */
export const AllMissing = {
  name: 'All Missing',
  args: { labels: ALL_MISSING.labels, series: ALL_MISSING.series, valueFormat: 'currency', labelFormat: 'day' },
  render: (args) => bound(args),
}

/** No categories and no series. */
export const Empty = {
  args: { labels: EMPTY.labels, series: EMPTY.series },
  render: (args) => bound(args),
}

export const Loading = {
  args: { loading: true },
  render: (args) => bound(args),
}

export const ErrorState = {
  name: 'Error',
  args: { error: 'The revenue service did not respond. Try again in a moment.' },
  render: (args) => bound(args),
}

/** 90 daily points against the previous 90 days. Ticks auto-skip; points only
 *  appear on hover. */
export const DenseData = {
  name: 'Dense Data',
  args: { labels: DENSE_DAILY.labels, series: DENSE_DAILY.series, valueFormat: 'number', labelFormat: 'day' },
  render: (args) => bound(args),
}

/** A 360px column. Ticks thin out, the legend wraps and the card header stacks. */
export const Mobile = {
  render: () => ({
    components: { DsLineChart, DsChartCard },
    setup: () => ({ data: REVENUE_MONTHLY }),
    template: mobileFrame(`
      <ds-chart-card title="Booking revenue" subtitle="Synthetic · USD" table-toggle>
        <template #default="{ view }">
          <ds-line-chart :labels="data.labels" :series="data.series" value-format="currency" label-format="month" :height="220" :view="view" />
        </template>
      </ds-chart-card>`),
  }),
}

const cardStory = {
  components: { DsLineChart, DsChartCard },
  setup: () => ({ data: REVENUE_MONTHLY }),
  template: frame(`
    <ds-chart-card title="Booking revenue" subtitle="Synthetic data · USD" table-toggle>
      <template #default="{ view }">
        <ds-line-chart :labels="data.labels" :series="data.series" value-format="currency" label-format="month" :view="view" />
      </template>
    </ds-chart-card>`),
}

/** Forced light, the pair to Dark. Same component, same fixture. */
export const Light = { parameters: LIGHT, render: () => cardStory }

/** Forced dark via the real Quasar Dark state (Canvas) or a local dark scope
 *  (Docs). Chart, card, legend and tooltip all read the dark tokens. */
export const Dark = { parameters: DARK, render: () => cardStory }

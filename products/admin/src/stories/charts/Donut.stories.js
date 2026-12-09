/** COMPONENTS / Charts / Donut → DsDonutChart.vue
 *  All data is SYNTHETIC (fixtures/chartFixtures.js). */
import DsDonutChart from '../../components/charts/DsDonutChart.vue'
import DsChartCard from '../../components/charts/DsChartCard.vue'
import { VALUE_FORMATS } from '../../components/charts/chartFormat.js'
import { frame, mobileFrame, DARK, LIGHT } from './_shared.js'
import { CHANNEL_SEGMENTS, MANY_SEGMENTS, SEGMENTS_MISSING, SEGMENTS_ZERO, SEGMENTS_ALL_MISSING } from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-donut', title: 'Design System/Components/Charts/Donut',
  component: DsDonutChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Use a donut when there are a few parts to one total: bookings by channel, say, or how a balance splits. Every value and share is listed in its legend, so the ring is never the only way to read them.

## Design
Five colors is the ceiling. If there are more parts than \`maxSegments\`, the smallest get folded into one neutral "Other" slice, and no sixth hue is made up for them. Hover "Other" and it lists what's inside.

A \`null\` value means that part is missing. The legend lists it as "No data", the ring leaves it out, and it's never drawn as a zero-width slice. If all the values are zero there's no composition to show, so the ring is an empty track with a note.

The number in the middle isn't canvas text. It's HTML laid over the canvas, which is how it gets the theme's text tokens, and unless it's set it shows the formatted total.

Hover a slice for its value and share. When the ring has focus, the arrow keys move from one slice to the next.

## Rules
- A donut is for two to five parts of one total, when what matters is which part dominates.
- If the parts need comparing precisely, that's a **Bar** chart.
- Composition compared across categories is a **Stacked Bar**.
- Use values of zero or more.

## Props
| Prop | Type | Notes |
| --- | --- | --- |
| \`segments\` | \`{ key, label, value }[]\` | Non-negative values; \`null\` = missing (listed as "No data", excluded from the ring). |
| \`size\` | \`number\` | Ring diameter in px. |
| \`valueFormat\` / \`currency\` | | As the other charts. |
| \`centerValue\` / \`centerLabel\` | \`string\` | Center metric. \`centerValue\` defaults to the formatted total. |
| \`showLegend\` / \`legendPosition\` | \`boolean\` / \`right · bottom\` | Legend lists value and share. |
| \`maxSegments\` | \`number\` | With more parts than this, the smallest fold into "Other". Capped at 5. |
| \`loading\` / \`error\` / \`emptyText\` / \`view\` / \`ariaLabel\` | | State props, the table view and the canvas \`aria-label\`. |

## Implementation
\`DsDonutChart.vue\` draws a Chart.js doughnut, through \`internal/chartjs.js\`, with the cutout at 70%. Its legend is the static **Legend**, and there's a visually hidden **Data Table** carrying the same values. The numbers on this page are sample data.

\`\`\`html
<ds-donut-chart :segments="channels" center-label="Bookings" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    size: { control: { type: 'range', min: 120, max: 320, step: 10 } },
    valueFormat: { control: 'select', options: VALUE_FORMATS },
    legendPosition: { control: 'inline-radio', options: ['right', 'bottom'] },
    maxSegments: { control: { type: 'number', min: 2, max: 5 } },
    view: { control: 'inline-radio', options: ['chart', 'table', 'data'] },
    loading: { control: 'boolean' },
    error: { control: 'text' },
    segments: { control: false },
  },
  args: {
    segments: CHANNEL_SEGMENTS,
    size: 200,
    valueFormat: 'number',
    centerLabel: '',
    showLegend: true,
    legendPosition: 'right',
    maxSegments: 5,
    loading: false,
    error: '',
    view: 'chart',
  },
}

const bound = (args, width = 640) => ({ components: { DsDonutChart }, setup: () => ({ args }), template: frame(`<ds-donut-chart v-bind="args" />`, width) })

export const Default = { render: (args) => bound(args) }

export const ChannelBreakdown = {
  name: 'Channel Breakdown',
  render: () => ({
    components: { DsDonutChart, DsChartCard },
    setup: () => ({ segments: CHANNEL_SEGMENTS }),
    template: frame(`
      <ds-chart-card title="Bookings by channel" subtitle="September 2026 · synthetic" table-toggle>
        <template #default="{ view }">
          <ds-donut-chart :segments="segments" center-label="Bookings" :view="view" />
        </template>
      </ds-chart-card>`, 640),
  }),
}

/** The center metric is HTML laid over the ring, so it follows the theme. Here
 *  it shows a currency total in place of the default count. */
export const CenterMetric = {
  name: 'Center Metric',
  args: {
    segments: [
      { key: 'available', label: 'Available', value: 48210.55 },
      { key: 'pending', label: 'Pending', value: 12904.1 },
      { key: 'reserved', label: 'Reserve', value: 3200 },
    ],
    valueFormat: 'currency',
    centerLabel: 'Total balance',
    size: 220,
  },
  render: (args) => bound(args),
}

/** Seven channels become the top four plus "Other · 3". Hover "Other" to see its members. */
export const ManySegments = {
  name: 'Many Segments (folds to Other)',
  args: { segments: MANY_SEGMENTS, centerLabel: 'Bookings' },
  render: (args) => bound(args),
}

export const MissingData = {
  name: 'Missing Data',
  args: { segments: SEGMENTS_MISSING, centerLabel: 'Reported' },
  render: (args) => bound(args),
}

export const AllZeroValues = {
  name: 'All Zero Values',
  args: { segments: SEGMENTS_ZERO, centerLabel: 'Bookings' },
  render: (args) => bound(args),
}

export const AllMissing = { name: 'All Missing', args: { segments: SEGMENTS_ALL_MISSING }, render: (args) => bound(args) }

export const Empty = { args: { segments: [] }, render: (args) => bound(args) }

export const Loading = { args: { loading: true }, render: (args) => bound(args) }

export const ErrorState = { name: 'Error', args: { error: 'Channel totals are unavailable (synthetic error).' }, render: (args) => bound(args) }

export const LongLabels = {
  name: 'Long Labels',
  args: {
    segments: [
      { key: 'a', label: 'Downtown Convention Center Hotel & Suites', value: 2140 },
      { key: 'b', label: 'Riverside Marriott, Conference Wing', value: 1780 },
      { key: 'c', label: 'Airport Hilton Garden Inn (Shuttle Partner)', value: 1320 },
    ],
    centerLabel: 'Room nights',
  },
  render: (args) => bound(args, 560),
}

export const Mobile = {
  render: () => ({
    components: { DsDonutChart, DsChartCard },
    setup: () => ({ segments: CHANNEL_SEGMENTS }),
    template: mobileFrame(`
      <ds-chart-card title="Bookings by channel" subtitle="Synthetic">
        <ds-donut-chart :segments="segments" center-label="Bookings" legend-position="bottom" :size="180" />
      </ds-chart-card>`),
  }),
}

const cardStory = {
  components: { DsDonutChart, DsChartCard },
  setup: () => ({ segments: CHANNEL_SEGMENTS }),
  template: frame(`
    <ds-chart-card title="Bookings by channel" subtitle="September 2026 · synthetic">
      <ds-donut-chart :segments="segments" center-label="Bookings" />
    </ds-chart-card>`, 640),
}
export const Light = { parameters: LIGHT, render: () => cardStory }
export const Dark = { parameters: DARK, render: () => cardStory }

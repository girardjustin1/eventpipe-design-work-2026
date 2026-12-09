/** COMPONENTS / Charts / Sparkline → DsSparkline.vue
 *  All data is SYNTHETIC (fixtures/chartFixtures.js). */
import DsSparkline from '../../components/charts/DsSparkline.vue'
import { SPARK_UP, SPARK_DOWN, SPARK_FLAT, SPARK_MISSING, SPARK_PREV } from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-sparkline', title: 'Design System/Components/Charts/Sparkline',
  component: DsSparkline,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A sparkline is the small trend line that goes next to a number (see **Metric Card**). It's got no axes and no tooltip, so the shape is all it shows, and the amount is left to the number beside it.

## Design
This one is inline SVG. That was on purpose, and it's why it doesn't go through the Chart.js renderer the line, bar and donut charts use: there's no interaction in a sparkline for Chart.js to power, a dashboard might have a dozen of them on it, and an SVG stroke reads \`var(--ds-color-*)\` directly, so switching theme takes no JavaScript.

The scale is per sparkline. Each one stretches between its own lowest and highest value, which is why you only get shape out of it and not magnitude, and why the number has to sit next to it.

Where a value is missing the line breaks, same as on the full **Line** chart, and if one point is left stranded between two gaps it still gets a dot. A flat series isn't treated as empty either. It draws as a flat line along the baseline, because "nothing changed" is a result and not an empty box.

## Rules
- Two sparklines can't be compared by height, because each is on its own scale. Don't do it.
- If you set \`tone\`, put the trend in text as well. The color by itself isn't the trend.

## Props
| Prop | Type | Notes |
| --- | --- | --- |
| \`data\` | \`(number \\| null)[]\` | \`null\` breaks the line (gap). |
| \`comparison\` | \`(number \\| null)[]\` | Previous period, neutral and dashed, behind. |
| \`tone\` | \`brand · positive · negative · neutral\` | Color of the main line. |
| \`area\` / \`showEndPoint\` | \`boolean\` | Light fill under the line; dot on the latest value. |
| \`height\` | \`number\` | Width fills the container. |
| \`ariaLabel\` / \`decorative\` | | Auto summary ("Trend up, from 12 to 29"); \`decorative\` hides it when adjacent text says the same. |

## Implementation
The file is \`DsSparkline.vue\`, and every number on this page is sample data.
`,
      },
    },
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['brand', 'positive', 'negative', 'neutral'] },
    height: { control: { type: 'range', min: 24, max: 96, step: 4 } },
    data: { control: false },
    comparison: { control: false },
  },
  args: { data: SPARK_UP, comparison: [], tone: 'brand', height: 40, area: false, showEndPoint: true },
}

const inline = (args) => ({
  components: { DsSparkline },
  setup: () => ({ args }),
  template: `<div style="width:240px"><ds-sparkline v-bind="args" /></div>`,
})

export const Default = { render: (args) => inline(args) }

export const PositiveTrend = {
  name: 'Positive Trend',
  args: { data: SPARK_UP, comparison: SPARK_PREV, tone: 'positive', area: true },
  render: (args) => inline(args),
}

export const NegativeTrend = {
  name: 'Negative Trend',
  args: { data: SPARK_DOWN, tone: 'negative', area: true },
  render: (args) => inline(args),
}

/** A flat series draws a flat line on the baseline. "Nothing changed" is a
 *  result, not an empty box. */
export const FlatTrend = {
  name: 'Flat Trend',
  args: { data: SPARK_FLAT, tone: 'neutral' },
  render: (args) => inline(args),
}

/** Gaps where values were not reported; an isolated point keeps a dot. */
export const MissingData = {
  name: 'Missing Data',
  args: { data: SPARK_MISSING },
  render: (args) => inline(args),
}

/** In a table row, beside the number it belongs to. */
export const InTableRow = {
  name: 'In Table Row',
  render: () => ({
    components: { DsSparkline },
    setup: () => ({ rows: [
      { name: 'Cascade Premier Cup', value: '1,204', data: SPARK_UP, tone: 'brand' },
      { name: 'Heartland State Games', value: '862', data: SPARK_DOWN, tone: 'negative' },
      { name: 'Northwest Super Cup', value: '430', data: SPARK_FLAT, tone: 'neutral' },
    ] }),
    template: `
      <table class="ds-table" style="border-collapse:collapse; min-width:480px; color:var(--ds-color-text);">
        <thead><tr>
          <th style="text-align:left; padding:8px 12px; border-bottom:1px solid var(--ds-color-border);">Event (synthetic)</th>
          <th style="text-align:right; padding:8px 12px; border-bottom:1px solid var(--ds-color-border);">Room nights</th>
          <th style="padding:8px 12px; border-bottom:1px solid var(--ds-color-border);">12-week trend</th>
        </tr></thead>
        <tbody><tr v-for="r in rows" :key="r.name">
          <td style="padding:8px 12px; border-bottom:1px solid var(--ds-color-border);">{{ r.name }}</td>
          <td style="padding:8px 12px; text-align:right; font-variant-numeric:tabular-nums; border-bottom:1px solid var(--ds-color-border);">{{ r.value }}</td>
          <td style="padding:8px 12px; width:140px; border-bottom:1px solid var(--ds-color-border);"><ds-sparkline :data="r.data" :tone="r.tone" :height="28" /></td>
        </tr></tbody>
      </table>`,
  }),
}

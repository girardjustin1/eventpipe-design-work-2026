/** COMPONENTS / Charts / Metric Card → DsMetricCard.vue
 *  Composes DsCard + DsStat (Components/Layout & Structure/Stat) + DsSparkline.
 *  All data is SYNTHETIC. */
import DsMetricCard from '../../components/charts/DsMetricCard.vue'
import { VALUE_FORMATS } from '../../components/charts/chartFormat.js'
import { mobileFrame, DARK } from './_shared.js'
import { SPARK_UP, SPARK_DOWN, SPARK_PREV, SPARK_FLAT, SPARK_MISSING } from './fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-metric-card', title: 'Design System/Components/Charts/Metric Card',
  component: DsMetricCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A metric card is one headline number, with how it compares to the previous period and a small trend line under it.

## Design
It's a composition and not a new metric primitive. The surface is **DsCard**, and the number over its label is **DsStat**, the metric the design system already had (*Components / Layout & Structure / Stat*). A delta badge and a **Sparkline** are added to those two.

Whether "up" is good depends on the metric: more revenue is good and more disputes isn't. So the badge gets its color from \`polarity\` and not from the direction of the change.

The badge doesn't lean on color to say which way things went. It has a trend icon and the change as text, and its \`aria-label\` is a full sentence, such as "Up 14.2% vs. previous 30 days, from $42,210.00".

When the previous value is missing, the badge reads "No comparison" and never 0%. A change from a previous value of zero reads "New", since a percentage change from zero is undefined.

The value goes through the same formatter as the charts.

## Props
| Prop | Type | Notes |
| --- | --- | --- |
| \`label\` | \`string\` | Metric name. |
| \`value\` / \`previousValue\` | \`number \\| null\` | \`null\` = not reported. A missing previous value shows "No comparison", never 0%. |
| \`valueFormat\` / \`currency\` | | Same formatter as the charts. |
| \`comparisonLabel\` | \`string\` | For example "vs. previous 30 days". |
| \`polarity\` | \`up-is-good · down-is-good · neutral\` | Which direction is good. Disputes going **down** is good. |
| \`spark\` / \`sparkPrevious\` | \`(number \\| null)[]\` | Trend and its baseline. |
| \`rangeStart\` / \`rangeEnd\` | \`string\` | Captions under the sparkline. |
| \`loading\` / \`error\` | | States. |

## Implementation
\`DsMetricCard.vue\`. In this Storybook the Payments Dashboard page builds its six metric tiles from it. They took the place of a separate \`PaymentsStatCard\` component, which has since been deleted. The numbers on this page are sample data.
`,
      },
    },
  },
  argTypes: {
    valueFormat: { control: 'select', options: VALUE_FORMATS },
    polarity: { control: 'inline-radio', options: ['up-is-good', 'down-is-good', 'neutral'] },
    spark: { control: false },
    sparkPrevious: { control: false },
  },
  args: {
    label: 'Gross volume',
    value: 48210.55,
    previousValue: 42210.0,
    valueFormat: 'currency',
    comparisonLabel: 'vs. previous 30 days',
    polarity: 'up-is-good',
    spark: SPARK_UP,
    sparkPrevious: SPARK_PREV,
    rangeStart: 'Sep 1, 2026',
    rangeEnd: 'Sep 30, 2026',
    loading: false,
    error: '',
  },
}

const single = (args) => ({ components: { DsMetricCard }, setup: () => ({ args }), template: `<div style="max-width:360px"><ds-metric-card v-bind="args" /></div>` })

export const WithSparkline = { name: 'With Sparkline', render: (args) => single(args) }

/** No sparkline. The number and its period comparison only. */
export const WithPeriodComparison = {
  name: 'With Period Comparison',
  args: { spark: [], sparkPrevious: [], label: 'Room nights', value: 3812, previousValue: 3540, valueFormat: 'number', comparisonLabel: 'vs. September 2025' },
  render: (args) => single(args),
}

/** Disputes went down, which is good here: the badge takes the success color
 *  and a trending_down icon. */
export const DownIsGood = {
  name: 'Down Is Good',
  args: { label: 'Disputes', value: 34, previousValue: 41, valueFormat: 'number', polarity: 'down-is-good', spark: SPARK_DOWN, sparkPrevious: [] },
  render: (args) => single(args),
}

export const Unchanged = {
  args: { label: 'Active events', value: 20, previousValue: 20, valueFormat: 'number', spark: SPARK_FLAT, sparkPrevious: [] },
  render: (args) => single(args),
}

/** The previous period was not reported: "No comparison", not 0%. */
export const NoComparisonData = {
  name: 'No Comparison Data',
  args: { previousValue: null, sparkPrevious: [], spark: SPARK_MISSING },
  render: (args) => single(args),
}

/** A dashboard row: cards share height and wrap on narrow screens. */
export const DashboardRow = {
  name: 'Dashboard Row',
  render: () => ({
    components: { DsMetricCard },
    setup: () => ({ SPARK_UP, SPARK_DOWN, SPARK_PREV, SPARK_FLAT }),
    template: `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; max-width:1100px;">
        <ds-metric-card label="Gross volume" :value="48210.55" :previous-value="42210" value-format="currency" :spark="SPARK_UP" :spark-previous="SPARK_PREV" range-start="Sep 1" range-end="Sep 30" />
        <ds-metric-card label="Net volume" :value="45020.1" :previous-value="46110.4" value-format="currency" :spark="SPARK_DOWN" range-start="Sep 1" range-end="Sep 30" />
        <ds-metric-card label="Disputes" :value="34" :previous-value="41" polarity="down-is-good" :spark="SPARK_DOWN" range-start="Sep 1" range-end="Sep 30" />
        <ds-metric-card label="Conversion" :value="0.184" :previous-value="0.184" value-format="percent" :spark="SPARK_FLAT" range-start="Sep 1" range-end="Sep 30" />
      </div>`,
  }),
}

export const Loading = { args: { loading: true }, render: (args) => single(args) }

export const ErrorState = { name: 'Error', args: { error: 'Volume unavailable (synthetic error)' }, render: (args) => single(args) }

export const Mobile = {
  render: () => ({
    components: { DsMetricCard },
    setup: () => ({ SPARK_UP, SPARK_PREV }),
    template: mobileFrame(`<ds-metric-card label="Gross volume" :value="48210.55" :previous-value="42210" value-format="currency" :spark="SPARK_UP" :spark-previous="SPARK_PREV" range-start="Sep 1" range-end="Sep 30" />`),
  }),
}

export const Dark = { parameters: DARK, render: () => DashboardRow.render() }
